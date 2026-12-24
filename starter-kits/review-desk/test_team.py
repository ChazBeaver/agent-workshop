"""These tests use disposable SQLite files. No real workspaces are opened."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

import reference
import team


def sample(name):
    return team.read(team.ROOT / "examples" / (name + ".json"))


class Desk(unittest.TestCase):
    def setUp(self):
        temporary = TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.path = Path(temporary.name) / "test.sqlite3"
        self.db = team.connect(self.path)
        self.addCleanup(self.db.close)
        self.profiles = team.profiles()
        self.brief = sample("brief")

    def start(self, answer="go"):
        job = team.prepare(self.brief, self.profiles)
        return team.start(self.db, job, answer)

    def step(self, action, data, version=None):
        return team.change(self.db, self.brief["id"], action, data, self.profiles, expected_version=version)

    def test_approval_idempotence_and_restart(self):
        with self.assertRaises(ValueError):
            self.start("maybe")
        with self.assertRaises(ValueError):
            team.load(self.db, "APP-1")
        self.start()
        with self.assertRaises(ValueError):
            self.start()
        self.step("review", sample("reviews-v1"))
        self.db.close()
        other = team.connect(self.path)
        self.addCleanup(other.close)
        self.assertEqual(team.load(other, "APP-1")["state"], "revise")

    def test_unknown_projects_and_unsafe_profiles(self):
        for project in ("other", "../appdots", "APPDOTS"):
            with self.assertRaises(ValueError):
                team.prepare(dict(self.brief, project=project), self.profiles)
        item = self.profiles["study-notes"]
        for override in ({"git_provider": "github"}, {"repository": "/tmp/other"},
                         {"review": {"required": list(team.LENSES), "max_rounds": True}},
                         {"review": {"required": ["technical"] * 3, "max_rounds": 3}}):
            with self.assertRaises(ValueError):
                team.validate_profile("study-notes", dict(item, **override))

    def test_review_revise_fresh_packets_and_human_handoff(self):
        self.start()
        with self.assertRaises(ValueError):
            self.step("handoff", "mock v1", 1)
        self.assertEqual(self.step("review", sample("reviews-v1"))["state"], "revise")
        job = self.step("revise", sample("revision"))
        self.assertEqual(team.status(job)["reviews"], {})
        for role in team.LENSES:
            packet = team.packet(job, role)
            self.assertEqual(packet["version"], 2)
            self.assertEqual(packet["result"]["role"], role)
            self.assertNotIn("reviews", packet)
            self.assertNotIn("notes", packet)
            self.assertNotIn("versions", packet)
        job = self.step("review", sample("reviews-v2"))
        self.assertEqual(job["state"], "human_review")
        for answer in ("mock v1", "", "go"):
            with self.assertRaises(ValueError):
                self.step("handoff", answer, 2)
        job = self.step("handoff", "mock v2", 2)
        self.assertEqual(team.status(job), {
            "id": "APP-1", "project": "appdots", "workflow": "development", "git_provider": "github",
            "state": "receipt", "version": 2, "approved": True, "target": "draft pull request",
            "reviews": dict.fromkeys(team.LENSES, "pass"), "receipt": True,
        })
        with self.assertRaises(ValueError):
            self.step("handoff", "mock v2", 2)

    def test_stale_or_invalid_review_batches_stop(self):
        for n, change in enumerate([{"role": "quality"}, {"id": "OTHER"}, {"version": 2},
                                    {"version": True}, {"refs": []}, {"refs": ["E404"]},
                                    {"finding": ""}, {"verdict": "blocked"}, {"verdict": "maybe"}, None]):
            with self.subTest(change=change):
                self.brief["id"] = f"CASE-{n}"
                self.start()
                rows = [dict(row, id=self.brief["id"]) for row in sample("reviews-v1")]
                if change is None:
                    rows.pop()
                else:
                    rows[0].update(change)
                job = self.step("review", rows)
                self.assertEqual(job["state"], "stopped")
                self.assertIn("reason", job)
                with self.assertRaises(ValueError):
                    self.step("revise", sample("revision"))

    def test_profile_changes_require_fresh_approval(self):
        self.start()
        self.profiles["appdots"]["review"]["max_rounds"] = 2
        job = self.step("review", sample("reviews-v1"))
        self.assertEqual(job["state"], "stopped")

    def test_repeated_findings_stop_even_with_different_case(self):
        self.start()
        first = sample("reviews-v1")
        self.step("review", first)
        self.step("revise", sample("revision"))
        again = [dict(row, version=2, finding=row["finding"].upper()) for row in first]
        job = self.step("review", again)
        self.assertEqual(job["reason"], "Repeated finding")

    def test_same_draft_cannot_cycle(self):
        self.start()
        self.step("review", sample("reviews-v1"))
        job = self.step("revise", dict(draft=self.brief["draft"], evidence=self.brief["evidence"], notes="Retry"))
        self.assertEqual(job["state"], "stopped")

    def test_third_round_stops_without_a_fourth_draft(self):
        self.start()
        for version in (1, 2, 3):
            rows = [dict(row, version=version) for row in sample("reviews-v1")]
            rows[1]["finding"] += f" New detail {version}"
            job = self.step("review", rows)
            if version < 3:
                self.step("revise", dict(sample("revision"), draft=f"Revision {version + 1}"))
        self.assertEqual(job["reason"], "Round limit reached")
        self.assertEqual(len(job["versions"]), 3)

    def test_new_project_and_draft_only_target(self):
        self.brief.update(id="NOTE-2", project="study-notes", outcome="Prepare a reading list")
        self.start()
        rows = [dict(r, id="NOTE-2", version=1) for r in sample("reviews-v2")]
        self.step("review", rows)
        job = self.step("handoff", "mock v1", 1)
        self.assertEqual(team.status(job)["target"], "local draft")
        self.assertEqual(reference.target("development", "gitlab"), "draft merge request")
        self.assertEqual(reference.target("research", "github"), "local draft")

    def test_incorrect_student_cannot_override_blocker_or_retry_limit(self):
        from types import SimpleNamespace
        policy = SimpleNamespace(next_state=lambda *args: "human_review")
        self.start()
        rows = [dict(r, version=1) for r in sample("reviews-v2")]
        rows[2]["verdict"] = "blocked"
        job = team.change(self.db, "APP-1", "review", rows, self.profiles, policy)
        self.assertEqual(job["state"], "stopped")
        with self.assertRaises(ValueError):
            self.step("handoff", "mock v1", 1)
        self.brief["id"] = "OTHER-2"
        self.profiles["appdots"]["review"]["max_rounds"] = 1
        self.start()
        rows = [dict(r, id="OTHER-2") for r in sample("reviews-v1")]
        policy.next_state = lambda *args: "revise"
        self.assertEqual(team.change(self.db, "OTHER-2", "review", rows, self.profiles, policy)["state"], "stopped")

    def test_student_cannot_change_research_target(self):
        from types import SimpleNamespace
        policy = SimpleNamespace(target=lambda *args: "draft merge request")
        self.brief.update(id="NOTE-3", project="study-notes")
        self.start()
        job = self.step("review", [dict(r, id="NOTE-3", version=1) for r in sample("reviews-v2")])
        with self.assertRaises(ValueError):
            team.status(job, policy)
        with self.assertRaises(ValueError):
            team.change(self.db, "NOTE-3", "handoff", "mock v1", self.profiles, policy, 1)
        self.assertNotIn("receipt", team.load(self.db, "NOTE-3"))

    def test_handoff_rechecks_current_votes_even_if_the_state_looks_ready(self):
        import json
        self.start()
        rows = [dict(r, version=1) for r in sample("reviews-v2")]
        job = self.step("review", rows)
        for change in ({"version": 2}, {"verdict": "blocked"}, {"verdict": "changes"}, {"refs": ["E999"]}):
            job["versions"][0]["reviews"] = [dict(rows[0], **change), *rows[1:]]
            with self.db:
                self.db.execute("UPDATE requests SET document = ? WHERE id = ?", (json.dumps(job), "APP-1"))
            with self.assertRaises(ValueError):
                self.step("handoff", "mock v1", 1)
            self.assertNotIn("receipt", team.load(self.db, "APP-1"))
