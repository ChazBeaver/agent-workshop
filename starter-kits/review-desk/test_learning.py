"""Disposable exercises for the learning ledger and its independent checks."""
from contextlib import redirect_stdout
import io
import unittest

import learning
import team


def example(name):
    return team.read(team.ROOT / "examples" / (name + ".json"))


class Learning(unittest.TestCase):
    def setUp(self):
        self.db = team.connect(":memory:")
        self.addCleanup(self.db.close)
        self.profiles = team.profiles()
        team.start(self.db, team.prepare(example("brief"), self.profiles), "go")
        learning.setup(self.db)
        self.lesson = example("lesson")

    def finish(self):
        for action, file in (("review", "reviews-v1"), ("revise", "revision"), ("review", "reviews-v2")):
            team.change(self.db, "APP-1", action, example(file), self.profiles)

    def decide(self, verdict):
        with redirect_stdout(io.StringIO()):
            learning.decide(self.db, "APP-1", 2, lambda _: verdict)

    def test_false_consensus(self):
        self.finish()
        job = team.load(self.db, "APP-1")
        job["state"] = "review"
        job["versions"][-1]["draft"] = "kubectl comes with lite [E1, E3]."
        votes = example("reviews-v2")
        for row in votes:
            row["refs"] = ["E1", "E3"]
        team.decide(job, votes, team.reference)
        self.assertEqual(job["state"], "human_review")
        evidence = job["versions"][-1]["evidence"]
        self.assertIn("No profile lists devops", evidence["E1"])
        self.assertIn("kubectl is under [devops]", evidence["E3"])
        self.assertEqual(self.lesson["replay"][0]["want"], "reject")
        votes[0]["refs"] = ["E99"]
        job["state"] = "review"
        team.decide(job, votes, team.reference)
        self.assertEqual(job["state"], "stopped")

    def test_decision_is_separate_and_only_once(self):
        with self.assertRaises(ValueError):
            learning.record(self.db, self.lesson)
        self.finish()
        learning.record(self.db, self.lesson)
        with self.assertRaises(ValueError):
            learning.record(self.db, self.lesson)
        with self.assertRaises(ValueError):
            self.decide("yes")
        self.assertEqual(self.db.execute("SELECT verdict FROM lessons").fetchone(), (None,))
        self.decide("escalate")
        with self.assertRaises(ValueError):
            self.decide("approve")
        self.assertEqual(self.db.execute("SELECT verdict FROM lessons").fetchone(), ("escalate",))
        self.assertEqual(team.load(self.db, "APP-1")["state"], "human_review")

    def test_mismatches_stop(self):
        self.finish()
        for field, value in (("project", "other"), ("version", True), ("target", "AGENTS.md"),
                             ("replay", []), ("proposal", "Write now"), ("extra", 1)):
            with self.subTest(field=field), self.assertRaises(ValueError):
                learning.record(self.db, dict(self.lesson, **{field: value}))

    def test_failed_counterexample_blocks_approval(self):
        self.finish()
        self.lesson["proposal"] = next(iter(learning.RULES))
        self.lesson["replay"][1]["after"] = "reject"
        with self.assertRaises(ValueError):
            learning.record(self.db, self.lesson)
        learning.record(self.db, dict(self.lesson, decision="reject"))
        with self.assertRaises(ValueError):
            self.decide("approve")
        self.decide("reject")

    def test_notes_keep_versions_and_cannot_replace_each_other(self):
        def note(version):
            learning.note(self.db, "APP-1", version, "source-check", "success", "skill", "Reader traced both files.")
        note(1)
        with self.assertRaises(ValueError):
            note(1)
        self.finish()
        with self.assertRaises(ValueError):
            note(1)
        note(2)
        self.assertEqual(self.db.execute("SELECT count(*) FROM lessons").fetchone(), (2,))
