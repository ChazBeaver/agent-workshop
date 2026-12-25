"""A deterministic teaching model. No model calls, cloud tools or writes.

Run from the extracted project with Python 3.9 or newer.
python3 rehearsal/replay.py
python3 rehearsal/replay.py --missing-review
python3 rehearsal/replay.py --stale-review
"""
import argparse
import json
from concurrent.futures import ThreadPoolExecutor


EVIDENCE = {
    "E1": "14:05 UTC, demo/shop/checkout. 6 desired, 4 available, 2 new pods Pending.",
    "E2": "14:06 UTC, FailedScheduling. All three nodes reported insufficient CPU.",
    "E3": "Customer request metrics, node utilization and autoscaler decisions unavailable.",
    "E4": "14:08 UTC, pod CPU requests increased from 250m to 1000m."
}
REQUIRED = {"technical", "coverage", "operations"}


def parallel(jobs):
    """Submit every independent job before waiting for the results."""
    with ThreadPoolExecutor(max_workers=len(jobs)) as pool:
        pending = {name: pool.submit(work) for name, work in jobs.items()}
        return {name: job.result() for name, job in pending.items()}


def gather(*ids):
    return {key: EVIDENCE[key] for key in ids}


def write_candidate(packet, candidate):
    # Two intentionally different scripted outputs on the same inputs.
    assert set(packet) == {"E1", "E2", "E3"}
    if candidate == "A":
        return {"facts": "Four of six available [E1]. Insufficient CPU [E2].",
                "impact": "Customer impact is unknown [E3]."}
    return {"facts": "Capacity provisioning failed.",
            "recovery": "Check checkout success rates and verify six available on the new revision."}


def review(role, ticket, evidence, version):
    if role == "coverage" and "E4" not in evidence:
        return version, "REVISE", "Compare old and new CPU requests."
    if role == "technical" and "Capacity provisioning failed" in ticket["facts"]:
        return version, "REVISE", "Unsupported autoscaler diagnosis."
    if role == "operations" and not ticket.get("recovery"):
        return version, "REVISE", "No measurable recovery criterion."
    return version, "PASS", "Fixture check passed."


def run(missing=False, stale=False):
    # The calling program has obtained approval. The following workers are scripted.
    work = parallel({"scheduling": lambda: gather("E1", "E2"),
                     "impact": lambda: gather("E3")})
    packet = {**work["scheduling"], **work["impact"]}
    print("Swarm collected", packet)
    options = parallel({key: lambda key=key: write_candidate(packet.copy(), key)
                        for key in ("A", "B")})
    print("Arena candidates", options)
    # Fixed teaching judgment for these two fixtures. A real judge must inspect both.
    ticket = {**options["A"], "recovery": options["B"]["recovery"]}
    print("Judge kept A and borrowed the recovery check from B.")
    for version in (1, 2):
        print("Draft", version, json.dumps(ticket))
        results = parallel({role: lambda role=role: review(role, ticket.copy(),
                                                           packet.copy(), version)
                            for role in sorted(REQUIRED)})
        if version == 2 and missing:
            del results["coverage"]  # Simulate a dropped result.
        if version == 2 and stale:
            results["technical"] = (1, "PASS", "Older ticket.")
        print("Review", version, results)
        if set(results) != REQUIRED or any(v != version or status not in {"PASS", "REVISE"}
                                          for v, status, reason in results.values()):
            return "BLOCKED — missing, stale or invalid review"
        if all(status == "PASS" for _, status, _ in results.values()):
            return "READY — present the draft to a human"
        if version == 2 or results["coverage"][1] != "REVISE" or "E4" in packet:
            return "BLOCKED — no approved revision remains"
        # Accept one named comparison only. Never execute suggested command text.
        packet.update(gather("E4"))
        ticket = {**ticket, "change": packet["E4"] + " [E4]",
                  "next": "Compare eligible capacity and scaling decisions. Cause unverified."}
        print("Updated evidence invalidates the earlier verdicts.")
    return "BLOCKED — round limit"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    cases = parser.add_mutually_exclusive_group()
    cases.add_argument("--missing-review", action="store_true")
    cases.add_argument("--stale-review", action="store_true")
    args = parser.parse_args()
    print("Explain the demo checkout rollout using fictional evidence. Prepare a draft only.")
    if input("Type go to approve the simulation > ").strip().lower() == "go":
        outcome = run(args.missing_review, args.stale_review)
        print(outcome)
        if outcome.startswith("BLOCKED"):
            raise SystemExit(2)
    else:
        print("Stopped before starting any work.")
