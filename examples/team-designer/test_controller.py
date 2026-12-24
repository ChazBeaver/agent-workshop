import copy
import unittest

from controller import CASES, TEAM, run, valid, validate, INCIDENT


class TeamTest(unittest.TestCase):
    def test_incidents(self):
        for name, _, status, rounds, _ in CASES:
            with self.subTest(case=name):
                out = run(name, approved=True)
                self.assertEqual((out["status"], out["rounds"]), (status, rounds))
                self.assertLessEqual(out["rounds"], TEAM["rounds"])
                if status == "ready":
                    self.assertEqual(out["drafts"][-1]["cause"], "Unverified")
                    self.assertTrue(out["drafts"][-1]["verification"])
                    for source in INCIDENT["required"]:
                        for ref, text in INCIDENT["sources"][source]:
                            self.assertEqual(out["drafts"][-1]["observations"][ref], text)

    def test_no_consent(self):
        out = run()
        self.assertEqual(out["status"], "paused")
        self.assertEqual(len(out["trace"]), 1)
        self.assertEqual(out["drafts"], [])

    def test_independence(self):
        edited = copy.deepcopy(TEAM)
        reviewers = validate(edited, INCIDENT)[2]
        reviewers[0]["inputs"].append(reviewers[-1]["id"])
        with self.assertRaises(ValueError):
            validate(edited, INCIDENT)

    def test_invalid_reference(self):
        vote = dict(role="r", version=1, verdict="pass", reason="", refs=["fake"])
        self.assertFalse(valid(vote, {"id": "r"}, 1, {"E1": "fact"}))

    def test_limit(self):
        edited = dict(TEAM, rounds=1)
        self.assertEqual(run("loop", True, edited)["rounds"], 1)
        for cap in [0, 4, True]:
            with self.assertRaises(ValueError):
                validate(dict(TEAM, rounds=cap), INCIDENT)


if __name__ == "__main__":
    unittest.main()

