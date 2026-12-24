"""Your workbench. Run python3 practice.py after each edit."""


def route(project, registry):
    # 1. Look up the exact key in a dictionary of profiles.
    #    Raise ValueError if unknown. Never fall back to a different project.
    raise NotImplementedError("Choose a registered project")


def next_state(verdicts, version, limit, repeated):
    # 2. Input is a validated list of three pass / changes / blocked verdicts.
    #    blocked always stops. changes means revise until a repeat or the last round.
    #    All pass goes to human_review, including in the last round.
    #    Return one of "stopped", "revise", "human_review".
    raise NotImplementedError("Bound the review loop")


def target(workflow, provider):
    # 3. A research workflow or provider "none" gets "local draft".
    #    Otherwise github gets "draft pull request", gitlab gets "draft merge request".
    raise NotImplementedError("Choose a safe handoff")
