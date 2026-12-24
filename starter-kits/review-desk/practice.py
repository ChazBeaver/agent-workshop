"""Run only the learner exercises. The shipped CLI uses reference.py by default."""
import sys
import unittest

import starter


class Exercises(unittest.TestCase):
    def test_1_route(self):
        registry = {"appdots": {"workflow": "development"}, "agentdots": {"workflow": "maintenance"}}
        for project in registry:
            self.assertEqual(starter.route(project, registry), registry[project])
        for missing in ("app", "../appdots", "other"):
            with self.assertRaises(ValueError):
                starter.route(missing, registry)

    def test_2_next_state(self):
        changes = ["pass", "changes", "pass"]
        cases = [
            (["pass"] * 3, 1, 3, False, "human_review"),
            (["pass", "pass", "blocked"], 1, 3, False, "stopped"),
            (["blocked", "pass", "pass"], 2, 3, False, "stopped"),
            (["pass"] * 3, 3, 3, False, "human_review"),
            (["changes", "pass", "blocked"], 1, 3, False, "stopped"),
            (changes, 1, 3, False, "revise"),
            (changes, 1, 1, False, "stopped"),
            (changes, 2, 3, True, "stopped"),
            (changes, 3, 3, False, "stopped"),
        ]
        for votes, version, limit, repeated, expected in cases:
            self.assertEqual(starter.next_state(votes, version, limit, repeated), expected,
                             f"{votes}, version {version} of {limit}, repeated={repeated}")

    def test_3_target(self):
        self.assertEqual(starter.target("research", "none"), "local draft")
        self.assertEqual(starter.target("research", "github"), "local draft")
        self.assertEqual(starter.target("development", "none"), "local draft")
        self.assertEqual(starter.target("maintenance", "gitlab"), "draft merge request")
        self.assertEqual(starter.target("development", "github"), "draft pull request")


if __name__ == "__main__":
    failures = 0
    for name in unittest.defaultTestLoader.getTestCaseNames(Exercises):
        try:
            getattr(Exercises(name), name)()
            print("✓", name[5:])
        except (NotImplementedError, AssertionError, ValueError, KeyError, TypeError) as error:
            failures += 1
            print("○", name[5:], "→", error)
    if failures:
        print("Edit starter.py, then rerun this check. See reference.py for a worked answer.")
        sys.exit(1)
    print("All three pass. Try python3 team.py --student start examples/brief.json")
