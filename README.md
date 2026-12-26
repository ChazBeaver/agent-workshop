# Agent Workshop

Build a small team of AI agents, one decision at a time. Practice with a visual workflow, then write the three Python functions that control a local review desk.

**Open [index.html](index.html) on your computer and choose Start with setup.** Clone this repository or use GitHub’s **Code → Download ZIP** and extract it first. You can also copy just `index.html`. The lessons, fonts and example downloads work offline in a modern browser with JavaScript enabled.

```text
                       ┌── Technical review ────┐
Request → Scope → Draft ├── Requirements review ┼→ Check results → Human decision
                  ↑    └── Quality review ──────┘        │
                  └────────── Revise with notes ──────────┘
                         Stop after three rounds
```

## Choose a starting point

| In the workshop | What you can try |
| --- | --- |
| **Learning path** | Follow 29 steps in 14 chapters. Take one request from a short memo through a reviewed change, a reader test and a decision about what to improve. |
| **Team map** | Inspect each handoff and compare four project workflows. |
| **Project files** | Read the examples, download the Python kit and build your own SQLite review desk. |
| **Optional labs** | Explore 44 activities, including workplace tasks, team design and fictional incident investigations. |

`agentdots`, `appdots`, `catalog` and `study-notes` are sample projects. The workshop supplies the evidence. You can complete the browser activities without other repositories, an AI account or cloud access.

### Choose how much help a task needs

In **Chapter 5 → Intelligent task routing**, follow a download button from a spelling fix to a question about shared files. Choose when to work solo, involve an independent reviewer, plan with specialists or pause for the owner. Tune two rules and export `route-task.zip` to test your skill in a separate practice folder. The skill recommends a team. The Python controller still requires all three reviews.

### Try the Python kit

1. Choose **Python kit** in the learning path. Extract it in a private folder outside this repository.
2. In the extracted `agent-orchestrator` folder, run `python3 -m unittest -v`, then `python3 practice.py`. Use Python 3.9+ with SQLite and a UTF-8 terminal.
3. Expect the tests to pass and **three unfinished exercises**. Edit `starter.py` and replay the example using the [kit guide](starter-kits/review-desk/README.md).

The kit checks decisions and records them locally. You provide the reviews. Git and ticket handoffs are simulated. Optional activities explain how to run a separate local Kanboard instance or call a configured Codex CLI. Those actions require your own setup and may use a network or a paid account. Reference links open external sites.

## Follow the feedback

```text
Memo → card → draft → independent reviews → acceptance checks → reader test
  ↑                                                                 ↓
next request ← owner decision ← replay a counterexample ← redacted observation
```

The **Test real behavior** activity compares sample trials or 5–10 of your own cases. **Watch a reader** measures time, mistakes and help. **Continuous learning** separates run history, work items, private notes and reviewed guidance. The final capstone collects the evidence from all three.

Use the [learning ledger](starter-kits/review-desk/README.md#4--learn-from-a-run) to record observations in the same local database as your practice run. A browser choice is a rehearsal. The CLI asks you to inspect the proposal again before saving a local decision. No agent can update its own rules through this exercise.

## Keep your work private

- The page saves progress and edits in your browser when local storage is available. Storage for local files varies by browser. Moving the file, switching profiles or clearing site data can leave you with a fresh session.
- Use fictional or redacted evidence. Personal exports can contain your journal, project settings and edited files. SQLite history is unencrypted. Keep those files out of Git and inspect downloads before sharing them.
- To share a clean workshop, send the unmodified `index.html` or the repository link. A fresh checkout contains no learner progress.

## Maintain the workshop

Edit the sources and rebuild the page with Python. No package installation is needed for these checks.

```sh
python3 scripts/build.py           # regenerate index.html
python3 scripts/build.py --check   # compare without writing
./doctor.sh                        # read-only health check
./test.sh                          # offline regression tests
```

For an optional browser check, run `node tests/browser.mjs` with Playwright and Chromium available. Set `CHROMIUM_PATH` to use an existing Chromium executable. The test opens the local page in a temporary offline profile.

| Location | Purpose |
| --- | --- |
| [src/app](src/app) · [src/styles](src/styles) · [src/index.html](src/index.html) | Lesson content, interactions, styles and page shell |
| [src/downloads.json](src/downloads.json) | Maps source files to their names inside the downloadable kits |
| [starter-kits/review-desk](starter-kits/review-desk) | Python controller, practice tasks, project profiles and tests |
| [examples](examples) | Optional lab templates. Use the in-page ZIPs for complete projects. The team designer and local queue need files created during export. |
| [scripts/build.py](scripts/build.py) | Ordered list of inputs and self-contained HTML builder |
| [tests](tests) | Checks for the page, downloads and scripted workflows |

Lab roles and skills are stored under neutral paths in this repository. Exporting a kit creates its example `.codex/` and `.agents/` paths. Inspect those files before using them with a live agent.

The application and lessons use the [MIT License](LICENSE). The embedded Adwaita fonts are distributed under the [SIL Open Font License 1.1](assets/fonts/OFL.txt).
