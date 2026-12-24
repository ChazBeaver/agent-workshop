"""Three small policy decisions. Compare these with your own work in starter.py."""


def route(project, registry):
    """Return the exact registered project. Never guess a repository from prose."""
    if project not in registry:
        raise ValueError("Unknown project. Register a project before routing it.")
    return registry[project]


def next_state(verdicts, version, limit, repeated):
    """The caller has checked the roles, versions and evidence of all three reviews."""
    if "blocked" in verdicts:
        return "stopped"
    if "changes" in verdicts:
        if repeated or version >= limit:
            return "stopped"
        return "revise"
    return "human_review"


def target(workflow, provider):
    """Choose wording for a pretend receipt. No Git commands are run."""
    if workflow == "research" or provider == "none":
        return "local draft"
    if provider == "github":
        return "draft pull request"
    return "draft merge request"
