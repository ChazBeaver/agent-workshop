import tempfile
import unittest
from pathlib import Path

import board_api
import queue_lab


class QueueTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.path = Path(folder.name) / "test.sqlite3"
        self.db = queue_lab.connect(self.path)
        self.addCleanup(self.db.close)

    def test_approval(self):
        queue_lab.stage(self.db, 17, 1, "claim", False)
        with self.assertRaises(ValueError):
            queue_lab.resume(self.db, 17, 1)

    def test_resume_twice(self):
        queue_lab.stage(self.db, 17, 1, "claim", True)
        self.db.close()
        again = queue_lab.connect(self.path)
        self.addCleanup(again.close)
        result, cached = queue_lab.resume(again, 17, 1)
        self.assertFalse(cached)
        self.assertEqual(result["queue_state"], "human_review")
        self.assertEqual(result["rounds"], 2)
        queue_lab.stage(again, 17, 1, "claim", True)
        self.assertEqual(queue_lab.resume(again, 17, 1), (result, True))
        self.assertEqual(again.execute("SELECT COUNT(*) FROM runs").fetchone()[0], 1)

    def test_changed_request(self):
        queue_lab.stage(self.db, 17, 1, "claim", True)
        with self.assertRaises(ValueError):
            queue_lab.stage(self.db, 17, 1, "clean", True)
        queue_lab.stage(self.db, 17, 2, "clean", True)
        with self.assertRaises(ValueError):
            queue_lab.resume(self.db, 17, 1)

    def test_required_review(self):
        for i, case in enumerate(["stale", "missing"], 1):
            queue_lab.stage(self.db, 17, i, case, True)
            self.assertEqual(queue_lab.resume(self.db, 17, i)[0]["queue_state"], "blocked")


class BoardTests(unittest.TestCase):
    def setUp(self):
        self.card = dict(id="17", project_id="2", column_id="5", title="Example", swimlane_id="3")
        self.writes = []

    def rpc(self, method, **args):
        if method == "getColumns":
            return [dict(id="5", title="Backlog"), dict(id="9", title="Ready")]
        if method == "getAllTasks":
            return [self.card.copy()]
        if method == "moveTaskPosition":
            self.writes.append(args)
            return True
        raise AssertionError(method)

    def test_read_and_cancel(self):
        board_api.inspect(self.rpc, 2)
        board_api.promote(self.rpc, 2, 17, lambda _: "no")
        self.assertFalse(self.writes)

    def test_changed_card(self):
        def change(_):
            self.card["title"] = "Changed"
            return "move 2/17 to Ready"
        with self.assertRaises(ValueError):
            board_api.promote(self.rpc, 2, 17, change)
        self.assertFalse(self.writes)

    def test_move(self):
        board_api.promote(self.rpc, 2, 17, lambda _: "move 2/17 to Ready")
        self.assertEqual(self.writes, [dict(project_id=2, task_id=17, swimlane_id=3, position=1, column_id=9)])

