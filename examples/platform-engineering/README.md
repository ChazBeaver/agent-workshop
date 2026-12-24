# Agent Workshop · platform-engineering

This starter project uses a fictional Amazon EKS incident. No AWS or ticketing integration is included. Inspect the files before using them, especially if you edited them in the lesson. Hidden folders can be seen with ls -a.

## Setup and tools

Start in the offline workshop with no installation. For live model work, Codex is the agent harness that runs the sessions and provides tools. Codex can coordinate from a skill. Use Python when the program should check every response and enforce the review limit. The Python example uses its own two reviewers.

This starter targets Codex. To experiment with OpenCode 2.0 across model providers, adapt the TOML roles to OpenCode Markdown, verify skill discovery and delegation, and update the Python CLI integration.

## Offline practice

From the extracted platform-engineering directory, run these commands separately in Bash.

    bash .agents/skills/investigate-eks/scripts/collect-evidence.sh snapshot
    bash .agents/skills/investigate-eks/scripts/collect-evidence.sh compare
    python3 lab.py

Type go for a scripted replay. It uses Python 3.9+ and its standard library.

## Optional Codex CLI practice

This requires an installed, signed-in Codex CLI, network access and available usage. Review and trust only a project you understand. Open the platform-engineering folder in Codex or run codex there. Paste the next line into the Codex chat, never the shell.

    $investigate-eks Why is checkout stuck in demo/shop? Are customers affected? Prepare a draft only.

Read the restatement before deciding whether to approve. In the CLI, /skills lists skills and /subagents lets you inspect delegated threads. Start a new session after changing project guidance. No live infrastructure work is authorized.

## Optional Python orchestration

    python3 lab.py --codex

This separate example uses up to five Codex CLI sessions and your account. It starts with a deliberately flawed ticket and two inline reviewer roles. It does not use the five custom agents or SKILL.md. The scripted replay is deterministic. Live model outputs can differ. The program never files a ticket. A prompt or a local sandbox is not an AWS permission boundary.

## Further reading

- https://learn.chatgpt.com/docs/agent-configuration/agents-md
- https://learn.chatgpt.com/docs/agent-configuration/subagents
- https://learn.chatgpt.com/docs/build-skills
- https://learn.chatgpt.com/docs/non-interactive-mode
