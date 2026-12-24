import copy
import unittest

import handoff


class HandoffTests(unittest.TestCase):
    def test_withheld(self):
        result = handoff.rehearse("claim", False)
        self.assertEqual(result["status"], "paused")
        self.assertEqual(result["rounds"], 0)

    def test_version_gate(self):
        result = handoff.rehearse("claim", True)
        self.assertEqual(result["rounds"], 2)
        self.assertIn("retained", handoff.release(result, "mock v1"))
        self.assertIn("receipt", handoff.release(result, "mock v2"))
        self.assertEqual(result["advisory"] is not None, handoff.PLAN["staffing"] == "Hybrid")

    def test_stale(self):
        result = handoff.rehearse("stale", True)
        self.assertIn("Blocked", handoff.release(result, "mock v1"))

    def test_missing_reviewer(self):
        team = copy.deepcopy(handoff.TEAM)
        team["roles"] = [r for r in team["roles"] if r.get("lens") != "facts"]
        with self.assertRaises(ValueError):
            handoff.rehearse("clean", True, team)
