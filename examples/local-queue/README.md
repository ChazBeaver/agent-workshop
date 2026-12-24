# Run a local review queue

This is a learning project. Use a fresh extraction for each export. It includes a snapshot of a team, fictional evidence and Python's standard library controller. Python 3.9+ with sqlite3 is enough for the core exercises. No Kanboard, model, cloud account or network is required for this part.

## First run

Open a terminal in agent-orchestrator and run each line separately.

    python3 -m unittest -v
    python3 queue_lab.py stage
    python3 queue_lab.py status
    python3 queue_lab.py resume
    python3 queue_lab.py resume

At stage, read the restatement and type go to approve only this fictional request. Try any other response first to see the pause. Close your terminal after staging and reopen it in the same directory. The first resume runs the local fixture team. Look for human_review after two rounds. The next resume returns the saved result.

A card and request revision identify one job. The writer can make several draft versions inside a job. A scope change starts a new request revision and requires fresh approval.

    python3 queue_lab.py stage --revision 2 --case stale
    python3 queue_lab.py resume --revision 2
    python3 queue_lab.py status

The stale verdict blocks the handoff. A missing reviewer does too. Try --revision 3 --case missing on the stage command and --revision 3 on resume. To use a separate fictional card, pass the same --card number to stage and resume.

Read queue_lab.py alongside controller.py. The queue saves the approved request and the final report. A crash during the deterministic calculation can repeat the calculation. This exercise never repeats a real write. For live workers you would need per-step checkpoints, deadlines, claims with expiry, and a reconciliation step for uncertain writes. Keep the database private and outside Git.

## Optional local Kanboard sandbox

This is a separate adapter exercise. You control the link between the two demos by using the same fictional card number. The queue does not poll Kanboard. The adapter does not start workers, read your queue, publish findings or apply changes.

With Docker Engine and Compose available, review compose.yaml, then optionally run docker compose up -d. The first image pull needs internet. Open http://127.0.0.1:8080 and change the initial administrator password immediately. Keep the board local and use a dedicated practice project with invented data. Use a restricted project user and a personal access token for the API exercise. Never place credentials in the source or a card.

Create columns Backlog, Ready, In progress, AI review, Human approval, Done and Blocked. Add a practice card named Review synthetic checkout evidence to Backlog. Find the project ID in the board URL. Substitute your actual project and card IDs below.

    python3 board_api.py 2
    python3 board_api.py 2 --move 17
    python3 board_api.py 2

The first command lists active cards. The second asks before moving that exact Backlog card to Ready on your local practice board. The third verifies the move. If the response is uncertain, inspect the board before trying again. This is a single-user example. A final read cannot prevent a concurrent edit. No card content is executed.

Run docker compose stop to stop Kanboard and docker compose start to use it again. The named volume contains Kanboard's data. Do not point the queue at Kanboard's database.

## Going further

Keep the controller and tests in agent-orchestrator, the service definition in homelab if you manage one, shared instructions in agentdots, and optional AWS experiments in aws-labs. Never copy workplace data into this project. Use Git for reviewed code and sample fixtures, keeping runtime state and secrets out.

A future scheduler should read only a named project, ignore Backlog, validate allowed task types and stop when an approval, quota or review is missing. User notification is a request for attention. It grants no authority.

Official references (online)

- https://kanboard.org/
- https://docs.kanboard.org/v1/admin/docker/
- https://docs.kanboard.org/v1/api/
- https://docs.kanboard.org/v1/api/task_procedures/

