"""Optional incident exercise. Only local fixtures and simulated decisions."""
import argparse
import json

from controller import CASES, TEAM, INCIDENT, load, run, validate

PLAN = load("handoff.json")


def checks(team, incident):
    readers, _, reviewers = validate(team, incident)
    if {role["lens"] for role in reviewers} != {"facts", "coverage", "operations"}:
        raise ValueError("Every independent review criterion is required")
    if not {"eks", "alb", "db"} <= {r["tool"] for r in readers}:
        raise ValueError("An evidence source is missing")
    if PLAN["staffing"] not in {"Static", "Hybrid"}:
        raise ValueError("Unknown staffing strategy")


def rehearse(case, approved, team=TEAM, incident=INCIDENT):
    if approved is not True or case == "denied":
        return run(case, False, team, incident)
    checks(team, incident)
    # The expert reuses a supplied packet. Its advice cannot overrule a reviewer.
    notes = dict(incident["sources"]["db"])
    advisor = None
    if PLAN["staffing"] == "Hybrid" and notes.get("D2", "").startswith("No request trace"):
        advisor = {"owner": "Temporary trace expert", "refs": ["D2"],
                   "finding": "No linked trace. Keep the cause unverified."}
    report = run(case, True, team, incident)
    report["advisory"] = advisor
    return report


def release(report, reply):
    if report["status"] != "ready":
        return "Blocked. Keep the draft unverified."
    version = report["drafts"][-1]["version"]
    if reply != f"mock v{version}":
        return "Draft retained. No publication."
    return f"Local simulation receipt for v{version}. Nothing posted."


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", choices=[c[0] for c in CASES], default="claim")
    args = parser.parse_args()
    print(INCIDENT["question"])
    print("I will use only the fictional checkout packets, draft one ticket and gather "
          f"independent reviews for up to {TEAM['rounds']} rounds. I will stop for a decision.")
    data = rehearse(args.case, input("Type go to approve the scope: ").strip() == "go")
    print(json.dumps(data, indent=2))
    if data["status"] == "ready":
        v = data["drafts"][-1]["version"]
        print(release(data, input(f"Type mock v{v} for a local receipt, or Enter to keep the draft: ")))
        print("Regression check: an unsupported causal claim must trigger a revision.")
    elif data["status"] == "escalate":
        print("Keep the stop reason as a regression case. No release decision is available.")
