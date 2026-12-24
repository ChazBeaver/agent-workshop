"""Offline controller. The workers are deterministic stand-ins. Python 3.9+."""
import argparse
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

BASE = Path(__file__).resolve().parent


def load(path):
    return json.loads((BASE / path).read_text(encoding="utf-8"))


TEAM = load("team.json")
INCIDENT = load("fixtures/incident.json")
CASES = load("fixtures/cases.json")


# Step 1 · Check the plan
def validate(team, incident):
    roles = team["roles"]
    gather = [r for r in roles if r["stage"] == "investigate"]
    writers = [r for r in roles if r["stage"] == "write"]
    reviewers = [r for r in roles if r["stage"] == "review"]
    if not (1 <= len(gather) <= 5 and len(writers) == 1 and 1 <= len(reviewers) <= 5):
        raise ValueError("Need one writer and 1–5 workers per parallel stage")
    ids = {r["id"] for r in roles}
    if len(ids) != len(roles) or len(roles) != len(gather) + 1 + len(reviewers):
        raise ValueError("Invalid stage or duplicate role")
    if type(team["rounds"]) is not int or not 1 <= team["rounds"] <= 3:
        raise ValueError("Invalid round limit")
    for r in roles:
        if type(r["retries"]) is not int or not 0 <= r["retries"] <= 2:
            raise ValueError("Invalid retry budget")
        if r["escalate"] not in ("lead", "owner"):
            raise ValueError("Missing escalation route")
    for r in gather:
        if r["tool"] not in incident["sources"] or r["inputs"] != ["scope"]:
            raise ValueError("Unexpected tool or input")
    writer = writers[0]
    if set(writer["inputs"]) != {r["id"] for r in gather}:
        raise ValueError("Connect each investigator to the writer")
    if writer["tool"] != "none" or any(
        r["inputs"] != [writer["id"]] or r["tool"] != "none"
        or r["lens"] not in ("facts", "coverage", "operations") for r in reviewers
    ):
        raise ValueError("Keep reviewers independent and restrict evidence tools")
    return gather, writer, reviewers


# Step 2 · Gather in parallel
def parallel(roles, worker):
    with ThreadPoolExecutor(max_workers=len(roles)) as pool:
        futures = {r["id"]: pool.submit(worker, r) for r in roles}
        return {name: job.result() for name, job in futures.items()}


def observe(role, incident):
    # Return only the assigned slice. No command, filesystem path or URL from a model.
    return dict(incident["sources"][role["tool"]])


# Step 3 · Build a versioned draft
def write(evidence, version, case, feedback, incident):
    ids = list(evidence)
    return {
        "version": version,
        "observations": {key: evidence[key] for key in
                         (ids[:-1] if version == 1 and case == "gap" else ids)},
        "cause": "Database failure" if version == 1 and case == "claim" else "Unverified",
        "verification": "" if version == 1 and case == "ops" else incident["check"],
        "revision_reason": feedback,
    }


# Step 4 · Bound retries
def attempt(role, operation):
    for index in range(role["retries"] + 1):
        try:
            return operation(index), index + 1
        except TimeoutError:
            if index == role["retries"]:
                return None, index + 1


def review(role, draft, evidence, fault, index):
    # A fixture injects a timeout. No real network or process is started.
    if fault == "missing" or (fault == "retry" and index == 0):
        raise TimeoutError
    reason = ""
    if role["lens"] == "facts" and draft["cause"] != "Unverified":
        reason = "Remove unsupported cause"
    if role["lens"] == "coverage" and draft["observations"] != evidence:
        reason = "Restore missing evidence"
    if role["lens"] == "operations" and not draft["verification"]:
        reason = "Add a recovery check"
    if fault == "loop":
        reason = "Same objection"
    if fault == "conflict":
        reason = "Conflicting observations"
    verdict = "escalate" if fault == "conflict" else "revise" if reason else "pass"
    result = {"role": role["id"], "version": draft["version"], "verdict": verdict,
              "reason": reason, "refs": list(evidence)}
    if fault == "stale":
        result["version"] -= 1
    if fault == "malformed":
        del result["verdict"]
    return result


# Step 5 · Validate each handoff
def valid(result, role, version, evidence):
    return (
        isinstance(result, dict)
        and result.get("role") == role["id"]
        and type(result.get("version")) is int and result["version"] == version
        and result.get("verdict") in ("pass", "revise", "escalate")
        and isinstance(result.get("reason"), str)
        and (bool(result["reason"].strip()) == (result["verdict"] != "pass"))
        and isinstance(result.get("refs"), list) and bool(result["refs"])
        and all(isinstance(ref, str) and ref in evidence for ref in result["refs"])
    )


# Step 6 · Own the loop
def run(case="clean", approved=False, team=TEAM, incident=INCIDENT):
    if case not in {row[0] for row in CASES}:
        raise ValueError("Unknown case")
    log, drafts = [], []

    def stop(status, reason):
        log.append(["gate", status, reason])
        return {"case": case, "status": status, "reason": reason,
                "rounds": len(drafts), "trace": log, "drafts": drafts}

    if not approved or case == "denied":
        return stop("paused", "Await explicit scope approval")
    gather, writer, reviewers = validate(team, incident)
    packets = parallel(gather, lambda r: attempt(r, lambda _: observe(r, incident)))
    evidence = {}
    for name in writer["inputs"]:
        packet, tries = packets[name]
        if not packet:
            return stop("escalate", "Missing packet from " + name)
        log.append([name, list(packet), tries])
        evidence.update(packet)
    if not set(incident["required"]) <= {r["tool"] for r in gather}:
        return stop("escalate", "Required source missing")

    previous = []
    for version in range(1, team["rounds"] + 1):
        draft, tries = attempt(writer, lambda _: write(evidence, version, case, previous, incident))
        if draft is None:
            return stop("escalate", "Writer unavailable, contact " + writer["escalate"])
        drafts.append(draft)
        log.append([writer["id"], version, tries])

        def inspect(role):
            fault = case if role["id"] == reviewers[0]["id"] else ""
            # A fresh copy prevents a reviewer from changing the shared input.
            return attempt(role, lambda i: review(role, json.loads(json.dumps(draft)),
                                                  dict(evidence), fault, i))

        votes = parallel(reviewers, inspect)
        problems, revisions = [], []
        for role in reviewers:
            name = role["id"]
            result, tries = votes[name]
            log.append([name, result, tries])
            if not valid(result, role, version, evidence):
                problems.append(f"{name} missing or invalid. Contact {role['escalate']}")
            elif result["verdict"] == "escalate":
                problems.append(result["reason"] + ". Contact " + role["escalate"])
            elif result["verdict"] == "revise":
                revisions.append(result["reason"])
        if problems:
            return stop("escalate", " | ".join(problems))
        if not revisions:
            return stop("ready", "Hand draft to human. No publishing or remediation.")
        if revisions == previous:
            return stop("escalate", "Repeated objection")
        previous = revisions
    return stop("escalate", "Round limit reached")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", choices=[c[0] for c in CASES], default="claim")
    args = parser.parse_args()
    print(INCIDENT["question"])
    print("I will read the fictional snapshots, draft a ticket and collect independent "
          f"reviews for up to {TEAM['rounds']} rounds. I will stop before publishing.")
    consent = input("Type go to approve this offline rehearsal: ").strip() == "go"
    print(json.dumps(run(args.case, consent), indent=2, ensure_ascii=False))

