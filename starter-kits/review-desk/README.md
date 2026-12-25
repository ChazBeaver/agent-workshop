# Build your local review desk

Python 3.9+ · standard library · one computer · run commands from this folder.

```text
brief → approve scope → SQLite board → one frozen draft
                                      ├── technical
                                      ├── requirements
                                      └── quality
                                            ↓
                       stop ← collect three results → all pass → human → mock receipt
                                      ↓ changes
                           next draft + notes ↺  (up to 3 drafts)
```

The CLI prepares packets, checks evidence keys and records decisions. You supply the draft and run the reviews separately. It never contacts an agent, reads a registered repository, runs a listed check, changes Git or posts to a board.

Use a UTF-8 terminal. If Python cannot print the exercise symbols, try <code>python3 -X utf8 practice.py</code>.

All four project profiles are samples. The paths under `~/projects/` serve as labels. No other repository is needed.

## 1 · Trace a complete example

Run each line separately. For the first prompt inspect the scope and type `go`. At the last prompt inspect v2 and type `mock v2`.

```sh
python3 -m unittest -v
python3 team.py start examples/brief.json
python3 team.py packet APP-1 technical
python3 team.py review APP-1 examples/reviews-v1.json
python3 team.py revise APP-1 examples/revision.json
python3 team.py review APP-1 examples/reviews-v2.json
python3 team.py handoff APP-1
python3 team.py board
python3 team.py status APP-1
```

Predict which reviewer will catch the missing link in **fzf → core → lite**. The supplied results are teaching fixtures. Compare both rounds with `python3 team.py history APP-1`. To resume later, check `board` and continue at the saved step. Each request ID is used once.

## 2 · Build the three decisions

1. Run `python3 practice.py`. Three unfinished exercises are expected at first.
2. Edit **starter.py** one function at a time. Rerun the check after every edit.
3. Compare with **reference.py**. Once green, replay the example with `python3 team.py --student` before each action. This uses your code on a separate practice board. The CLI compares your decisions with the reference rules as a safety check. A wrong state transition stops that ID. A wrong target prevents a handoff. Correct your code and rerun practice.py. Keep the original record and choose a fresh ID for a stopped job.

| Function | Experiment |
|---|---|
| route | Change the project to an unknown name. Why stop here? |
| next_state | Give a project one round. What happens when a reviewer asks for changes? |
| target | Switch to study-notes. What happens to the Git handoff? |

## 3 · Use your own work

Copy **examples/brief.json** to a private location. Choose a new uppercase ID such as `DOC-7`. Set a project, outcome, acceptance checks, draft and redacted evidence. To add a project, copy a profile under **projects/** and match its filename, slug and repository path. Verification entries are labels only.

```sh
python3 team.py start my-brief.json
python3 team.py packet DOC-7 technical
python3 team.py packet DOC-7 requirements
python3 team.py packet DOC-7 quality
```

Give each output to a separate reviewer in a fresh context. Keep their responses private until all three finish. Ask each for only the completed **result** object. Save those three JSON objects separately, then collect them together.

```sh
python3 team.py review DOC-7 technical.json requirements.json quality.json
python3 team.py status DOC-7
```

| State | Your next move |
|---|---|
| review | Export all three current packets. A new version needs fresh reviews. |
| revise | Read findings, prepare a changed draft with notes like **examples/revision.json**, then run `python3 team.py revise DOC-7 my-revision.json`. |
| stopped | Inspect history. Resolve the underlying issue and start a fresh ID with new approval. |
| human_review | Inspect the evidence yourself before `python3 team.py handoff DOC-7`. Press Enter to decline. |
| receipt | The local simulation is complete. Real publication needs its own decision. |

A blocked, stale, missing or invalid result stops the request. Repeated change requests with matching text or a repeated draft and evidence also stop it. The desk checks structure and references. You verify reviewer independence and whether the cited evidence really supports each claim.

**Privacy** · Keep real briefs, packets and reviews outside Git. The hidden **.local/** folder holds unencrypted SQLite history next to this kit. Close the CLI before copying the folder for a private backup. To share progress, inspect `status` first. It includes IDs and project names, and omits excerpts, paths and notes. Keep `history` private.

## 4 · Learn from a run

The board remembers what happened. A short observation captures what you learned.
Use an approved request at its current version. Keep the text anonymous and free of secrets.

```sh
python3 learning.py note APP-1 2 missing-group failure skill
python3 learning.py note APP-1 2 clear-answer success notes
python3 learning.py note APP-1 2 confusing-label feedback board
python3 learning.py list APP-1
```

Enter the observation at the prompt. For example, “Naming core let a reader explain why fzf is included.” Use a unique topic per version. A retry under the same key stops. The `home` label names the intended destination. You still decide whether to create a task, private note, or reviewed change.

### Check a proposed improvement

Finish the supplied APP-1 walkthrough through all three v2 passes. Run the independent exercise on what happens if the verdicts agree on a false claim. Inspect the old and proposed results in `examples/lesson.json`.

```sh
python3 -m unittest -v test_learning.Learning.test_false_consensus
python3 learning.py record examples/lesson.json
python3 learning.py list APP-1
python3 learning.py decide APP-1 2
```

Use your browser download `lesson.json` **instead of** the supplied example to record your own rehearsal. The personal ZIP stores that file in `inbox/` when available. Work in the folder that already contains your board. For the learner board use `python3 learning.py --student` before each subcommand.

The sample proposal is deliberately limited to APP-1 v2 and the two teaching rules. The program checks the evidence and replay against an independent answer key. Inspect the proposal and type `approve`, `reject` or `escalate`. Practice choices never authorize a local decision. Each board accepts one immutable proposal per APP-1 version. Use a fresh extraction to rehearse a different proposal.

The `lessons` table sits beside `requests` in the same unencrypted SQLite file. It records decisions, timestamps and scope. It never edits a repository or sends a ticket. Preserve the database in a private backup and verify entries with `list` after restoring. For another project start with `note`. Compare recurring topics across approved runs, write a new fixture with a valid counterexample and ask the owner to review the smallest change. Retire a rule if later results regress.
