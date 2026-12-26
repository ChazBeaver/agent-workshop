const previousChapters=[
 ['EKS starter files','folder','Create a workspace, define the rules and give each specialist a job.',[
  ['setup','Lab setup','Choose browser practice, Codex or Python for the checkout example.'],
  ['lesson:0','The workspace','Find the project root and create the platform-engineering directory.'],
  ['lesson:1','Project rules','Put the restatement and approval rule in AGENTS.md.'],
  ['lesson:2','Agent roles','Define a specialist and distinguish a role file from a running worker.'],
  ['lesson:3','Skills & workflows','Create SKILL.md and specify the order of work.']
 ]],
 ['Review one ticket','lab','Complete that workflow with evidence and a rubric. Rehearse it by hand.',[
  ['lesson:4','Templates & criteria','Give the writer a template and define measurable review criteria.'],
  ['lesson:5','Evidence scripts','Compare a rollout snapshot with the previous revision.'],
  ['files','Check the project files','Find the template, criteria and script referenced by the skill.'],
  ['guide:3','Where each part belongs','Check your understanding of rules, roles, procedures and scripts.'],
  ['lesson:6','Independent reviews','Send one frozen draft to three reviewers and withhold peer verdicts.'],
  ['lesson:7','The agent loop','Verify objections and choose when to revise, gather evidence or stop.'],
  ['lab','Practice lab','Coordinate a fictional EKS incident from approval to a reviewed draft or escalation.']
 ]],
 ['Organize your workday','tree','Reuse what worked for one incident across repositories and everyday tasks.',[
  ['dyTab:0','Directory map','Switch repositories and see which instructions follow you.'],
  ['dyTab:3','Rules & skills','Separate personal defaults from project rules and choose a skill.'],
  ['dyTab:1','Daily workflows','Trace a Kubernetes investigation, then a ticket or meeting on its own.'],
  ['dyTab:2','Shared specialists','Find roles that can serve more than one workflow.'],
  ['dyTab:4','Python & tools','Decide which tasks need code, a specialist or a simple checklist.']
 ]],
 ['Agent Team Engineering','pencil','Choose roles for a task, connect them and control what each worker can see.',[
  ['guide:0','Team strategies','Compare seven team structures and decide when one worker is enough.'],
  engLessons[2],engLessons[1],engLessons[0],
  ['wsPage:0','Team designer','Build the review team from readers, a writer and independent reviewers.'],
  ['wsPage:2','Agent context','Inspect each worker’s inputs and keep peer votes private.'],
  ['wsPage:3','Tool integration','Test an allowed read and a denied operation. Compare scripts, CLI, API and MCP.']
 ]],
 ['Automate and test','code','Turn the manual review into a Python loop. Use failures to build regression tests.',[
  engLessons[3],
  ['wsPage:1','Python controller','Implement the stopping rules through six small exercises.'],
  ['guide:1','Failure clinic','Choose a recurring mistake and change one part of the system.'],
  engLessons[4],
  ['wsPage:4','Evaluations','Run 11 scenarios and compare expected and actual results.'],
  ['wsPage:5','Debug a run','Trace a failed scenario to its first incorrect handoff.']
 ]],
 ['Run a local backlog','tree','Connect a Kanboard request to Python workers and recover a run with SQLite.',[
  engLessons[6],...localLessons
 ]],
 ['Evaluate and operate','lab','Measure the cost and benefit of the team, then plan for safe operation.',[
  ['wsPage:6','Models & cost','Estimate the cost of one run and of using every allowed retry.'],
  engLessons[5],
  ['wsPage:7','Production readiness','Reconcile an uncertain write and test your launch checklist.'],
  ['guide:2','Five project plans','Map the skills you learned to five optional workplace projects. Live work is separate.']
 ]],
 ['EKS rehearsal','lab','Guide a full incident, then build, test and resume a team of your own.',[
  ['cap','Guided investigation','Part 1 · Return to the original EKS case. Coordinate nine handoffs and save the decisions.'],
  ['wsPage:8','Independent investigation','Part 2 · Build an incident team for checkout timeouts, test it and rehearse a restart locally.']
 ]]
]
const milestones10=[
 ['build:0','Audit agentdots','Sort installed skills, repository files and experiments. Identify one improvement to test.'],
 ['build:1','Build a reusable skill','Write a small procedure, try a success and a near miss, then export it.'],
 ['build:2','Register a project','Give a repository its own checks and workflow without changing the controller.'],
 ['build:3','Plan a feature','Turn an appdots request into linked work. Inspect duplicates and decide what is ready.'],
 ['build:4','Take a change through review','Inspect a proposal, fix a rejected change and verify the exact reviewed version.'],
 ['build:5','Back up and restore','Stop new work, rehearse a restore and plan a move to a small home server.'],
 ['build:6','See what you’ll build','Follow a request through the same local team in four different projects.'],
 ['build:7','Code your first controller','Implement three Python functions and use them to run the appdots example.'],
 ['build:8','1 · Improve agentdots','Make one review rule testable. Prove that it catches a mistake even when the tests pass.'],
 ['build:9','2 · Deliver an appdots change','Use the local controller to turn review notes into a corrected proposal and a handoff.'],
 ['build:10','3 · Reuse your team','Onboard Catalog, keep research draft-only and collect your project evidence.']
]

const lessons11=[
 ['core:0','Setup & tools','Choose how to practice. Learn when to use an agent harness and when to add Python.'],
 ['core:1','Four building blocks','Place the rules, roles, skills and scripts. Try starting a worker from its definition.'],
 ['core:2','Your personal workspace','Keep shared guidance in agentdots. Pick the right instructions for each project.'],
 ['core:3','Inside a skill','Follow a procedure through its template, review criteria and evidence script.'],
 ['core:4','Build a team','Assign one writer and independent readers. Give each a role, specific inputs and a clear boundary.'],
 ['core:5','Team strategies','Compare a solo worker with parallel, sequential and adaptive teams.'],
 ['core:6','Review one change','Inspect one version of APP-1. Return a missing link to the writer and check a new version.'],
 ['core:7','Failures into tests','Compare two versions of a review rule and check whether the new one catches a repeat mistake.'],
 ['core:8','Route everyday work','Choose a workflow, tools and stopping points for a personal request.'],
 ['core:9','Set up your local board','See how Kanboard, Python and SQLite fit together. Set up a private practice board.'],
 ['core:10','Connect a card to Python','Turn one ready task into a brief. Identify the same task after an interruption.'],
 ['core:11','Operate the queue','Choose when a worker can continue on its own and when it must alert you.']
]
const chapters=[
 ['Agent fundamentals','book','See the system you’ll build and try the four basic components.',[lessons11[0],milestones10[6],lessons11[1]]],
 ['Workspace architecture','folder','Map your repositories. Trace shared skills back to their source.',[lessons11[2],milestones10[0]]],
 ['Skill engineering','pencil','Turn a repeated task into a procedure that you can test and export.',[lessons11[3],milestones10[1]]],
 ['Team engineering','tree','Choose the smallest useful team and give reviewers separate assignments.',[lessons11[4],lessons11[5],lessons11[6]]],
 ['Workflow design','lab','Choose a workflow, decide how much help to bring in and register the project.',[
  lessons11[8],
  ['core:17','Intelligent task routing','Choose the smallest safe team. Reassess when the facts change and build a reusable routing skill.'],
  milestones10[2]
 ]],
 ['Engineering memos','pencil','Decide how much planning a change needs. Agree on a testable outcome before splitting work.',[
  ['core:12','Scope the request','Interview the owner, try a short path for a tiny change and approve a memo for APP-1.']
 ]],
 ['Project management','tree','Build a Kanboard backlog and pick one ready appdots task.',[lessons11[9],milestones10[3]]],
 ['Python orchestration','code','Connect a card to a local brief. Write three functions and start a SQLite run.',[lessons11[10],milestones10[7]]],
 ['Software delivery','pencil','Follow a rejected change through revision, independent review and a human decision.',[milestones10[4]]],
 ['Evaluation engineering','lab','Test whether a new check catches the same mistake without rejecting good work.',[lessons11[7],
  ['core:13','Test real behavior','Compare two reviewer rules. A critical mistake can block a release even with a high total score.']
 ]],
 ['Reliable operation','clock','Limit work, recover from interruptions and rehearse a restore on a second machine.',[lessons11[11],milestones10[5]]],
 ['Product experience','lab','Find out whether a reader can use the result without your help.',[
  ['core:14','Watch a reader','Try two versions of the answer. Gather feedback, simplify and decide what to keep.']
 ]],
 ['Continuous learning','tree','Preserve the evidence. Change one part of the team and retest it.',[
  ['core:15','Where lessons belong','Sort observations into history, work, notes, instructions, tools and regression tests.'],
  ['core:16','Improve the team','Review a learning proposal, test a counterexample and record a human decision in a local ledger.']
 ]],
 ['Personal capstone','check','Improve agentdots, deliver an appdots proposal and reuse your controller for Catalog and research.',[milestones10[8],milestones10[9],milestones10[10]]]
]
const bridges=[
 'Now decide which rules should follow you across projects.',
 'Pick one repeated task from the audit. Give it a procedure and an example.',
 'Decide who should perform that procedure and who should check the result.',
 'Route more than one kind of work through your team.',
 'Turn one request into a testable goal before asking the planner to split it.',
 'Take the agreed scope to your board. Separate the outcome from the work needed to reach it.',
 'Take the ready card into a local Python run.',
 'Trace how the team handles a proposed change after a reviewer objects.',
 'Turn a rejected change into a repeatable test.',
 'Plan for a slow worker, a lost response or a machine failure.',
 'Once you can recover a run, check whether its result helps a new reader.',
 'Keep a short observation. Separate the work to do from the evidence behind it.',
 'Bring your decision, evaluation and reader observations to the capstone.'
]
const labChapters=previousChapters
