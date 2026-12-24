"""A single-machine review queue. Uses only the team's local fixture workers."""
import argparse
import json
import sqlite3
from contextlib import closing
from pathlib import Path
import controller

BASE = Path(__file__).resolve().parent
DB = BASE / "runs.sqlite3"


def connect(path=DB):
    db = sqlite3.connect(path, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("""CREATE TABLE IF NOT EXISTS runs (
        card INTEGER, revision INTEGER, scenario TEXT NOT NULL,
        packet TEXT NOT NULL, state TEXT NOT NULL, report TEXT,
        PRIMARY KEY (card, revision))""")
    return db


def snapshot():
    return json.dumps([controller.INCIDENT, controller.TEAM], sort_keys=True)


def stage(db, card, revision, scenario, approved):
    """A repeat of the same approved request cannot insert a second row."""
    if approved is not True:
        return "Waiting for scope approval. No job created."
    if scenario not in {"claim", "stale", "missing", "clean"}:
        raise ValueError("Unknown fixture")
    if type(card) is not int or card < 1 or type(revision) is not int or revision < 1:
        raise ValueError("Use positive identifiers")
    with db:
        db.execute("BEGIN IMMEDIATE")
        last = db.execute("SELECT MAX(revision) FROM runs WHERE card=?", (card,)).fetchone()[0]
        if last and last > revision:
            raise ValueError("Newer request exists")
        db.execute("INSERT OR IGNORE INTO runs VALUES (?,?,?,?,?,NULL)",
                   (card, revision, scenario, snapshot(), "approved"))
        row = fetch(db, card, revision)
        if row["scenario"] != scenario or row["packet"] != snapshot():
            raise ValueError("New scope or fixture. Increment the request revision and reapprove.")
        return row["state"]


def fetch(db, card, revision):
    row = db.execute("SELECT * FROM runs WHERE card=? AND revision=?", (card, revision)).fetchone()
    if not row:
        raise ValueError("No approved request at this revision")
    return row


def resume(db, card, revision):
    # This small exercise holds a transaction across a short, deterministic calculation.
    # Never hold a database lock over a model call or network request.
    with db:
        db.execute("BEGIN IMMEDIATE")
        row = fetch(db, card, revision)
        if db.execute("SELECT 1 FROM runs WHERE card=? AND revision>?", (card, revision)).fetchone():
            raise ValueError("Superseded request")
        if row["packet"] != snapshot():
            raise ValueError("Team or incident changed. Stage a new revision.")
        if row["report"] is not None:
            return json.loads(row["report"]), True
        if row["state"] != "approved":
            raise ValueError("Approval missing")
        _, _, reviewers = controller.validate(controller.TEAM, controller.INCIDENT)
        if {r["lens"] for r in reviewers} != {"facts", "coverage", "operations"}:
            raise ValueError("All three independent checks are required")
        report = controller.run(row["scenario"], approved=True)
        state = "human_review" if report["status"] == "ready" else "blocked"
        report["queue_state"] = state
        db.execute("UPDATE runs SET state=?, report=? WHERE card=? AND revision=?",
                   (state, json.dumps(report), card, revision))
        return report, False


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["stage", "resume", "status"])
    parser.add_argument("--card", type=int, default=17)
    parser.add_argument("--revision", type=int, default=1)
    parser.add_argument("--case", choices=["claim", "clean", "stale", "missing"], default="claim")
    args = parser.parse_args()
    key = args.card, args.revision
    with closing(connect()) as db:
        if args.action == "stage":
            print(controller.INCIDENT["question"])
            print(f"For local card {args.card} request {args.revision}, I will use only the "
                  f"fictional {args.case} fixture. I will draft and independently review for up to "
                  f"{controller.TEAM['rounds']} rounds. I cannot post or change anything.")
            ok = input("Type go to approve the scope: ").strip() == "go"
            print(stage(db, *key, args.case, ok))
        elif args.action == "resume":
            report, reused = resume(db, *key)
            print("Reused saved result" if reused else "Completed local calculation")
            print(json.dumps(report, indent=2))
        else:
            for row in db.execute("SELECT card, revision, scenario, state FROM runs ORDER BY card,revision"):
                print(dict(row))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, sqlite3.Error) as exc:
        raise SystemExit(str(exc))

