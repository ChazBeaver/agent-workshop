"""Private learning ledger for the local desk. No project files are changed."""
import argparse
from contextlib import closing
import json
import re
import sqlite3
import sys

import team
from team import check

# The independent answer key is kept outside the proposed reviewer instruction.
CASES = [
    ("kubectl · included", "reject", "pass"),
    ("kubectl · add-on", "pass", "pass"),
    ("fzf · included", "pass", "pass"),
    ("unknown-app · included", "stop", "stop"),
]
RULES = {
    "Reject any answer that mentions kubectl.": ["reject", "reject", "pass", "stop"],
    "For each default or add-on claim, compare the package group with the groups selected by lite. "
    "Cite both sources. Stop on missing evidence.": ["reject", "pass", "pass", "stop"],
}
HOMES = ("history", "board", "notes", "rule", "skill", "role", "script", "fixture", "decision")
DECISIONS = ("approve", "reject", "escalate")


def setup(db):
    db.execute("""CREATE TABLE IF NOT EXISTS lessons (
        request TEXT, version INTEGER, topic TEXT, body TEXT NOT NULL,
        recorded TEXT DEFAULT CURRENT_TIMESTAMP, verdict TEXT, decided TEXT,
        PRIMARY KEY(request, version, topic))""")


def source(db, key, version):
    job = team.load(db, key)
    check(job.get("approved") is True and type(version) is int and version == len(job["versions"]),
          "Check the approved request and current version")
    return job


def store(db, item, topic):
    with db:
        db.execute("BEGIN IMMEDIATE")
        job = source(db, item["id"], item["version"])
        if topic == "profile-claims":
            verify(job, item)
        else:
            item["project"] = job["profile"]["project"]
        try:
            db.execute("INSERT INTO lessons(request,version,topic,body) VALUES (?,?,?,?)",
                       (item["id"], item["version"], topic, json.dumps(item, ensure_ascii=False)))
        except sqlite3.IntegrityError as error:
            raise ValueError("Already recorded. Inspect the existing entry with list.") from error


def verify(job, item):
    check(set(item) == {"id", "version", "project", "topic", "target", "observation", "proposal",
                        "replay", "decision", "rollback"} and item["id"] == "APP-1"
          and item["version"] == 2 and item["project"] == job["profile"]["project"] == "appdots"
          and item["topic"] == "profile-claims" and item["target"] == ".codex/agents/technical-reviewer.toml"
          and job["state"] in ("human_review", "receipt"), "Finish the supplied APP-1 v2 reviews first")
    team.require_passes(job)
    current = job["versions"][-1]
    revision = team.read(team.ROOT / "examples/revision.json")
    check(all(current[k] == revision[k] for k in ("draft", "evidence")), "Different draft or evidence")
    check(all(isinstance(item[k], str) and 0 < len(item[k].strip()) <= 300 and item[k].isprintable()
              for k in ("observation", "rollback", "proposal")), "Use short, redacted text")
    check(item["proposal"] in RULES and item["decision"] in DECISIONS, "Unknown proposal or decision")
    expected = [dict(input=name, want=want, before=before, after=after)
                for (name, want, before), after in zip(CASES, RULES[item["proposal"]])]
    check(item["replay"] == expected, "Replay does not match the independent fixture")
    check(item["decision"] != "approve" or all(x["want"] == x["after"] for x in expected),
          "A failing replay cannot be approved")


def record(db, item):
    check(isinstance(item, dict) and item.get("id") == "APP-1" and type(item.get("version")) is int,
          "Expected an APP-1 proposal")
    store(db, item, "profile-claims")


def note(db, key, version, topic, kind, home, text):
    check(re.fullmatch("[a-z][a-z0-9-]{0,39}", topic) and topic != "profile-claims",
          "Use a short topic like missing-link")
    check(kind in ("success", "failure", "feedback") and home in HOMES and text.isprintable()
          and 0 < len(text.strip()) <= 300, "Use one short redacted observation")
    store(db, dict(id=key, version=version, topic=topic, kind=kind, home=home, observation=text.strip()), topic)


def decide(db, key, version, ask=input):
    row = db.execute("""SELECT body FROM lessons WHERE request=? AND version=?
                      AND topic='profile-claims' AND verdict IS NULL""", (key, version)).fetchone()
    check(row, "No pending proposal for that request and version")
    item = json.loads(row[0])
    verify(source(db, key, version), item)
    print(json.dumps(item, ensure_ascii=False, indent=2))
    answer = ask(f"Local decision for {key} v{version} (approve/reject/escalate) → ")
    check(answer in DECISIONS, "No decision recorded")
    check(answer != "approve" or all(r["after"] == r["want"] for r in item["replay"]),
          "Counterexample failed. Reject or escalate.")
    with db:
        db.execute("BEGIN IMMEDIATE")
        verify(source(db, key, version), item)
        changed = db.execute("""UPDATE lessons SET verdict=?, decided=CURRENT_TIMESTAMP
                              WHERE request=? AND version=? AND topic='profile-claims'
                              AND body=? AND verdict IS NULL""", (answer, key, version, row[0]))
        check(changed.rowcount == 1, "Proposal changed. Inspect the ledger again.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--student", action="store_true")
    actions = parser.add_subparsers(dest="action", required=True)
    actions.add_parser("record").add_argument("file")
    for name in ("list", "decide", "note"):
        cmd = actions.add_parser(name)
        cmd.add_argument("id")
        if name != "list":
            cmd.add_argument("version", type=int)
        if name == "note":
            cmd.add_argument("topic")
            cmd.add_argument("kind", choices=("success", "failure", "feedback"))
            cmd.add_argument("home", choices=HOMES)
    args = parser.parse_args()
    path = team.ROOT / ".local" / ("practice.sqlite3" if args.student else "board.sqlite3")
    check(path.is_file(), "Start a request with team.py on this board first")
    with closing(team.connect(path)) as db:
        setup(db)
        if args.action == "record":
            record(db, team.read(args.file))
            print("Proposal saved for separate local review.")
        elif args.action == "note":
            note(db, args.id, args.version, args.topic, args.kind, args.home,
                 input("Short redacted observation, no identifiers or secrets → "))
            print("Observation saved. No destination file was changed.")
        elif args.action == "decide":
            decide(db, args.id, args.version)
            print("Local decision recorded. No rule was edited.")
        else:
            team.load(db, args.id)
            for body, recorded, verdict, decided in db.execute(
                    "SELECT body, recorded, verdict, decided FROM lessons WHERE request=? ORDER BY rowid", (args.id,)):
                print(json.dumps(dict(entry=json.loads(body), recorded=recorded, verdict=verdict, decided=decided),
                                 ensure_ascii=False, indent=2))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, EOFError, OSError, sqlite3.Error) as error:
        sys.exit(f"Stopped · {error}")
