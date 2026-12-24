# Agent Workshop · optional EKS rehearsal

Use a fresh extraction. The main project README explains the earlier exercises. Start here for the advanced chain.

## Offline run

From the folder containing AGENTS.md, run one command and type go to approve the fictional investigation.

    python3 rehearsal/replay.py
    python3 rehearsal/replay.py --missing-review
    python3 rehearsal/replay.py --stale-review

Python 3.9 or newer is sufficient. The program uses real parallel tasks with scripted answers, without calling a model. Follow run() to see how the program waits for every result, compares two candidates, and checks review identities and versions. The full run returns status 0. The missing and stale review examples should both stop with status 2. The scripted judge is specific to this fixture.

## Optional model-driven exercise

Use an authenticated Codex CLI session in the extracted project. Read the supplied skill and agent definitions. This path consumes account usage. Enter the next line in Codex chat.

    $coordinate-incident Why is checkout stalled in demo/shop? Are customers affected? Restate my request and wait for approval. Coordinate the work after approval and return a reviewed draft and decision log.

The two investigators and two writers are separate instances of existing roles. The new judge compares the candidate drafts. The writer owns the combined draft, and three fresh reviewers challenge it independently. A verified objection can cause one revision. Review the revised version again. Escalate missing or stale results. No live services or publication are authorized.

The coordinating skill uses the templates and local script from the earlier lessons. Its two-round policy is an instruction. The Python replay is separate and shows how to enforce the limit in code. The comparison evidence is a teaching fixture. Real model responses can differ from the replay.

## Sources

The educational EKS example adapts Swarm, Arena, Interrogate and Show Me Your Work from Lauren Tan’s pstack. This kit does not install pstack.

https://github.com/cursor/plugins/tree/main/pstack/skills
