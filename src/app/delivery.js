// Three scripted labs. Every side effect is confined to the workshop's saved state.
const d10Goal='Explain why an application belongs to the lite profile'
const d10Cards=[
 {id:41,kind:'Epic',name:'Explain profile membership',test:'A reader can trace an included app and recognize an exception.',help:'An outcome large enough to split into stories.'},
 {id:42,parent:41,kind:'Story',name:'Trace a default package',test:'As a new user, I can explain why lite includes fzf without installing it.',help:'A result someone cares about.'},
 {id:43,parent:42,kind:'Task',name:'Show the fzf lookup',test:'Show fzf → core → lite and kubectl → devops → outside lite. Never infer live installation or change a profile.',help:'A small, testable piece of a story.'},
 {id:44,parent:41,kind:'Story',name:'Handle exceptions',test:'As a user, I can tell an unknown name from a known add-on.',help:'Another outcome under the same epic.'},
 {id:45,parent:44,after:43,kind:'Bug',name:'Unknown name shows core',test:'The fictional prototype returns core for fake-app. Reproduce it, then expect “unknown” with no match.',help:'An observed mismatch. This defect is in our practice fixture only.'}
]
function d10NewPlan(){return {step:0,pick:43,notice:'',warn:false,repeat:0}}
function d10NewRun(){return {step:'scope',rev:0,round:0,checks:[],ci:0,events:[],fixed:false,notice:'',warn:false}}
function d10NewOps(){return {stage:0,parts:[],fault:false,notice:'',warn:false,spent:0,minutes:0,paused:false,reason:''}}
function d10State(){return state.delivery10??={plan:d10NewPlan(),run:d10NewRun(),ops:d10NewOps()}}
function d10Button(action,title,primary=false){
 return '<button type="button" class="btn'+(primary?' primary':'')+'" data-d10="'+action+'">'+esc(title)+'</button>'
}
function d10Main(action,title){return d10Button(action,title,true)}
function d10Actions(...items){return '<div class="d10Actions">'+items.join('')+'</div>'}
function d10Tell(s,msg,warn=false){s.notice=msg;s.warn=warn}
function d10Report(s){return '<div role="status" tabindex="-1" class="d10Report '+(s.warn?'d10Warn':'')+'">'+esc(s.notice)+'</div>'}
function d10Detail(title,content){return '<details class="d10Extra"><summary>'+title+'</summary>'+content+'</details>'}
function d10Refs(...items){return '<div class="d10Refs">Online guides '+items.map(([url,title])=>engLink(url,title)).join('')+'</div>'}
function d10Path(stages,current){
 return '<ol class="d10Path" aria-label="Practice steps">'+stages.map((name,i)=>'<li '+(current===i?'aria-current="step"':'')+' class="'+(i<current?'done':'')+'"><span>'+(i<current?'✓':i+1)+'</span>'+name+'</li>').join('')+'</ol>'
}
function d10Top(title,desc,reset){
 return '<div class="pageintro"><div class="eyebrow">Offline simulation · appdots</div><h1 class="plain">'+title+'</h1><p>'+desc+'</p></div><div class="d10Header"><small>Scripted practice only. No tools, accounts or files are changed.</small>'+d10Button(reset,'Reset this lab')+'</div>'
}
function d10Ref(id){return 'appdots/lite/'+id}
function d10PlanExample(item){
 const call=(method,params,id)=>JSON.stringify({jsonrpc:'2.0',method,params,id},null,2)
 const params={project_id:7,reference:d10Ref(item.id)}
 return '<p>Use a private test project. Replace 7 with its ID. Give one worker exclusive access to each reference and check for a match first.</p>'+
 snippet(call('getTaskByReference',params,1),'1 · Look up the selected card','file')+
 '<p>On a confirmed miss, check approval and create the card once. Save the returned ID. On a timeout, pause and look up the reference before retrying.</p>'+
 snippet(call('createTask',{...params,title:'['+item.kind+'] '+item.name,description:item.test},2),'2 · Example request after approval','file')+
 '<p>Use <code>getAllLinks</code> to find the correct relation and direction. Check existing links, then call <code>createTaskLink</code> with the returned task IDs. Verify the result with <code>getAllTaskLinks</code>. Keep credentials outside prompts.</p>'+
 d10Refs(['https://docs.kanboard.org/v1/api/task_procedures/','Kanboard tasks'],['https://docs.kanboard.org/v1/api/internal_task_link_procedures/','Internal links'])
}
function d10Plan(){
 const p=d10State().plan,selected=d10Cards.find(t=>t.id===p.pick)||d10Cards[2],ready=p.step===3,created=p.step>=2
 const flow=d10Path(['Goal','Proposal','Backlog','Ready'],p.step)
 const node=t=>'<button type="button" class="d10Node" data-d10="pick-'+t.id+'" aria-pressed="'+(t.id===selected.id)+'"><small>'+t.kind+' · '+(created?'#':'Draft ')+t.id+'</small><b>'+t.name+'</b>'+(t.after?'<span>Waits for #'+t.after+'</span>':ready&&t.id===43?'<span>✓ Ready</span>':'')+'</button>'
 const tree='<div class="d10Tree">'+node(d10Cards[0])+'<div>'+[1,3].map(i=>'<div>'+node(d10Cards[i])+node(d10Cards[i+1])+'</div>').join('')+'</div></div>'
 const info='<div class="d10Info"><div class="eyebrow">'+(created?'Card #':'Proposal ')+selected.id+(selected.parent?' · Child of '+selected.parent:' · Parent')+'</div><h3>'+selected.kind+'</h3><p>'+selected.help+'</p><h4>Acceptance criteria</h4><p>'+selected.test+'</p><code>'+d10Ref(selected.id)+'</code></div>'
 const goal='<div class="d10Goal"><small>Your goal</small><b>'+d10Goal+'</b></div>'
 const intro='<div class="d10Map"><div><small>01 · You</small><b>Choose a goal</b><p>Explain one profile in appdots.</p></div><div><small>02 · Planner</small><b>Restate and split</b><p>Propose cards and links.</p></div><div><small>03 · You</small><b>Inspect and approve</b><p>Allow one batch on the board.</p></div></div>'
 const preview='<div class="d10Split">'+tree+info+'</div>'
 const list='<div class="d10Ledger">'+[['Backlog',ready?'#41 · #42 · #44':'#41 · #42 · #43 · #44'],['Ready',ready?'#43':'Empty'],['Blocked','#45 needs #43']].map(([stage,ids])=>'<div><small>'+stage+'</small><b>'+ids+'</b></div>').join('')+'</div>'
 const controls=p.step===0?d10Actions(d10Main('propose','Ask the planner')):p.step===1?d10Actions(d10Main('create','Approve 5 simulated cards'),d10Button('reset-plan','Return to goal')):d10Actions(!ready?d10Main('ready','Move selected card to Ready'):'',d10Button('replay','Replay the creation request'),d10Button('export-plan','Save example JSON'))
 const copy=p.step===0?'<p>Start with one goal. Ask the planner to return a proposal before you allow any writes.</p>':p.step===1?'<p><strong>Planner</strong> · “You want to trace the default profile from the package lists. I’ll draft five linked cards. Installation and profile edits are out of scope.”</p>':ready?'<p>#43 is Ready. Replay the same request to check for duplicates before moving on.</p>':'<p>Select a card. Only a small, testable task or bug with no open dependencies can enter Ready. Try the bug first.</p>'
 const build='<ol><li>Open a scratch Kanboard project. Use title prefixes for the four types. Each node is a Kanboard task.</li><li>Enter the five examples. Link each child to its parent and mark #45 as dependent on #43.</li><li>Keep the external reference stable. Save the board ID beside it in SQLite. Replay the same request and count the cards.</li></ol>'+
 snippet('Goal — '+d10Goal+'. First restate the scope. Propose one epic, user stories and testable tasks. Include bugs only with a reproduction. Give each card a reference, parent, acceptance criteria and dependencies. Stop before writing.','Planner prompt · adapt for your own project','file')
 return d10Top('Turn a goal into a backlog','Plan small pieces, check their dependencies and release one task to your team.','reset-plan')+memoHandoff()+flow+
 '<section class="card">'+goal+copy+(p.step?preview:intro)+(created?list:'')+d10Report(p)+controls+'</section>'+
 d10Detail('Build along · Make the same board by hand',build)+d10Detail('Under the hood · API requests for '+(created?'#':'draft ')+selected.id,d10PlanExample(selected))
}
function d10PlanAct(action){
 const all=d10State(),p=all.plan
 if(action==='reset-plan'){all.plan=d10NewPlan();return}
 if(action==='propose'&&p.step===0){p.step=1;d10Tell(p,'Draft only. Select any card to inspect its acceptance criteria.');return}
 if(action.startsWith('pick-')&&p.step){
  const item=d10Cards.find(t=>t.id===Number(action.slice(5)))
  if(item){p.pick=item.id;d10Tell(p,item.kind+' '+item.id+' selected. '+(item.after?'Dependency #43 is still open.':item.parent?'Parent #'+item.parent+'.':'Top-level outcome.'),!!item.after)}
  return
 }
 if(action==='create'&&p.step===1){p.step=2;d10Tell(p,'Five cards created. Four parent links and one dependency verified.');return}
 if(p.step<2)return
 if(action==='replay'){p.repeat++;d10Tell(p,'Replay '+p.repeat+' · 5 matching references found. 0 new cards. The original links and statuses are intact.');return}
 if(action==='ready'&&p.step===2){
  if(p.pick===43){p.step=3;d10Tell(p,'#43 is Ready. Approve its scope separately before starting Git work.')}
  else d10Tell(p,p.pick===45?'Blocked. #45 needs the lookup from #43. Inspect #43 next.':'This card groups smaller work. Select the leaf task #43.',true)
 }
}


const d10Stages={
 scope:[0,'Confirm the scope','“You want a read-only explanation in the README. I’ll compare two package lists and show a counterexample. I’ll leave your machine and the profile definitions alone.”','Approve scope','scope-ok'],
 tree:[0,'Isolate the edit','A worktree is another checkout of the same repository. Let one writer use a fresh branch and folder while your current work stays in place.','Authorize branch and worktree','tree-ok'],
 draft:[1,'Inspect the proposed diff','The writer changed one line in README.md. Check it against the acceptance criteria.','Run local checks','test'],
 commit:[1,'Record this exact diff','The isolated tests passed. Your local commit records only the inspected README change.','Authorize commit','commit'],
 push:[1,'Share just this branch','A push sends the reviewed commit to a remote. Approval covers only this revision and the pilot branch.','Authorize push','push'],
 pr:[1,'Open a draft pull request','GitHub calls this a pull request (PR). GitLab calls it a merge request (MR). Both ask a human to consider a branch for integration.','Authorize mock PR','open-pr'],
 review:[2,'Freeze and fan out','Give each reviewer the same request, diff, evidence and revision. Each works alone. Compare their answers only after all three return.','Run 3 independent reviews','review'],
 repair:[2,'Return one clear finding','Send the evidence and the missing acceptance check to the writer. An unchanged finding on the next review stops the loop.','Apply evidence notes','repair'],
 ci:[3,'Check this head in CI','Continuous integration (CI) tests the submitted revision. Human approval requires fresh results on the same head.','Run passing CI','ci-pass'],
 human:[3,'Your merge decision','The current revision has all three passes and green CI. Check the diff and the target branch again before merging.','Approve simulated merge','merge'],
 verify:[4,'Check what landed','A fresh verifier reads the merged default branch, repeats both lookups and checks that package definitions stayed untouched.','Verify merged result','verify'],
 close:[4,'Attach proof to the card','Both traces match the merged README. Link the merged PR and the verifier’s result. Keep sibling work open.','Close simulated card','close'],
 done:[5,'#43 closed with evidence','The parent story still needs a human outcome check. The bug can now be considered for Ready.','Save run log','export-run'],
 stopped:[2,'Escalated to you','Further attempts are paused. Inspect the evidence, choose a new scope and start a new run only after approval.','Save run log','export-run'],
 blocked:[4,'Verification failed','Keep the task open. Attach the failed check and propose a follow-up or rollback for separate approval.','Save run log','export-run']
}
function d10Head(n){return 'r'+n}
function d10ReviewRows(r){
 const active=r.checks.length>0
 return '<div class="d10Fan"><b>Frozen packet · #43 / '+d10Head(r.rev)+'</b><div class="d10Map">'+['Technical','Requirements','Quality'].map((name,i)=>{
  const row=r.checks[i]
  return '<div class="'+(row?row.pass?'d10Good':'d10Warn':'')+'"><small>'+name+'</small><b>'+(row?row.pass?'Pass':'Changes':'Pending')+'</b><p>'+(row?row.note:['Check both source files.','Check every required trace.','Check scope and clarity.'][i])+'</p></div>'
 }).join('')+'</div><b>'+(active?r.checks.every(x=>x.pass)?'3 / 3 passed → CI':'2 / 3 passed → revise':'Wait for all three verdicts')+'</b></div>'
}
function d10GitGuide(){
 return d10Detail('Build along · Rehearse the handoffs', '<ol><li>Read the project rules in <code>AGENTS.md</code>. Check the baseline on an approved clone with no pending edits.</li><li>Ask before creating a branch or worktree. The example assumes your current HEAD is the approved base and the new path is unused.</li></ol>'+
 snippet('git status --short --branch\ngit rev-parse HEAD','Read-only preflight')+
 snippet('git worktree add -b docs/explain-lite ../appdots-lite HEAD\ncd ../appdots-lite','Only with branch and worktree approval')+
 '<p>Draft the example in README.md. Inspect the file and run your project checks. The doctor checks the installed machine. Record any baseline drift separately and stop on unexpected failures.</p>'+
 snippet('git diff -- README.md\ngit diff --check\n./test.sh\n./doctor.sh\n./install.sh list','Review and check · no installation')+
 '<p>Capture the proposed change, then request separate permission for commit, push and opening the PR. Re-read the PR head after every push. Require CI and a fresh human decision before merge.</p>'+
 snippet('Review #43 at <head SHA>. Check the supplied diff and evidence independently. Return {role, head, verdict, finding, refs}. Cite evidence for every pass or change. If evidence is missing, return blocked. Never edit or merge.','Reviewer prompt · assign one role per call','file')+
 d10Refs(['https://git-scm.com/docs/git-worktree','Git worktrees'],['https://docs.github.com/en/pull-requests/reference/pull-requests','GitHub PRs'],['https://docs.gitlab.com/user/project/merge_requests/','GitLab MRs']))+
 d10Detail('Your Python exercise · APP-1','<p>In the learner kit, open <code>examples/brief.json</code>. APP-1 is the kit’s version of #43. It uses the same two package examples to practice the missing-group finding. Implement <code>next_state</code> and <code>target</code> in <code>starter.py</code>. The kit stops at a local handoff.</p>'+snippet('python3 practice.py','Run from the learner kit')+d10Actions('<button class="btn" data-action="build:7">Open the Python exercise</button>'))
}
function d10Run(){
 const {plan:p,run:r}=d10State(),stage=r.step,step=d10Stages[stage],cardReady=p.step===3||r.sample
 const [idx,title,desc,main,action]=step,finished=['done','blocked','stopped'].includes(stage)
 const controls=[d10Main(action,main)]
 if(stage==='review')controls.push(d10Button('timeout','Simulate a missing reviewer'))
 if(stage==='repair')controls.push(d10Button('repeat','Retry unchanged'))
 if(stage==='ci')controls.push(d10Button('ci-fail','Simulate failing CI'))
 if(stage==='human')controls.push(d10Button('stale','Simulate another push'),d10Button('decline','Decline merge'))
 if(stage==='verify')controls.push(d10Button('fail-verify','Simulate a missing line'))
 if(!finished&&stage!=='scope')controls.push(d10Button('halt','Stop run'))
 const two='<div class="d10Ledger"><div><small>E1 · profiles.txt</small><b>lite = core</b></div><div><small>E2 · groups.txt</small><b>[core] → fzf</b></div><div><small>E3 · groups.txt</small><b>[devops] → kubectl</b></div></div>'
 const diff='<div class="d10Diff"><small>README.md · proposed addition</small><p>+ '+(r.fixed?'The default lite profile includes core, which contains fzf [E1, E2]. kubectl belongs to devops, outside lite [E1, E3]. Local selections can differ.':'The default lite profile includes fzf. kubectl needs the devops add-on [E1, E3].')+'</p></div>'
 const fan=['review','repair','ci','human'].includes(stage)?d10ReviewRows(r):''
 const links='<div class="d10Ledger"><div><small>Board</small><b>#43 · '+(stage==='done'?'Done':finished?'Blocked':idx===0?'Ready':idx===1?'In progress':idx===2?'AI review':idx===3?'Human gate':'Verifying')+'</b></div><div><small>GitHub</small><b>'+(r.pr?'PR #8 · '+d10Head(r.rev):'No PR yet')+'</b></div><div><small>Review cap</small><b>'+r.round+' / 3 rounds</b></div></div>'
 const body=cardReady?links+'<h3>'+title+'</h3><p>'+desc+'</p>'+(stage==='scope'?'<p><b>Accept when</b> · '+d10Cards[2].test+'</p>':'')+(stage==='tree'?'<div class="d10Ledger"><div><small>Current checkout</small><b>appdots/</b></div><div><small>New worktree</small><b>appdots-lite/</b></div><div><small>Branch</small><b>docs/explain-lite</b></div></div>':'')+(r.rev&&!finished?two+diff:'')+fan+d10Report(r)+d10Actions(...controls):
 '<h3>Begin with a Ready task</h3><p>Move #43 to Ready in the backlog lab or try a separate practice copy here. Using a copy leaves your board unchanged.</p>'+d10Actions(d10Main('sample','Load a practice copy of #43'),'<button class="btn" data-action="build:3">Open the backlog lab</button>')
 return d10Top('Take one card through review','Practice when agents can continue, when they must stop and what a human approves.','reset-run')+
 d10Path(['Scope','Write','Review','Merge','Verify'],idx)+'<section class="card">'+body+'</section>'+
 (r.events.length?d10Detail('Run log · '+r.events.length+' events','<ol>'+r.events.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'):'')+d10GitGuide()
}
function d10RunAct(action){
 const all=d10State(),r=all.run
 if(action==='reset-run'){all.run=d10NewRun();return}
 if(action==='sample'&&r.step==='scope'){r.sample=true;return}
 if(all.plan.step!==3&&!r.sample&&r.step==='scope')return
 const go=(step,msg,warn=false)=>{r.step=step;r.events.push(msg);d10Tell(r,msg,warn)}
 const head=d10Head(r.rev),stop=msg=>go('stopped',msg,true)
 if(['stopped','blocked','done'].includes(r.step))return
 if(action==='halt'){stop('Human stop. Keep the current branch, evidence and approvals on record.');return}
 if(r.step==='scope'&&action==='scope-ok'){r.sample=true;go('tree','Scope accepted. Read the package lists and edit README.md only.')}
 else if(r.step==='tree'&&action==='tree-ok'){r.rev=1;go('draft','Created a separate branch and worktree from the approved base.')}
 else if(r.step==='draft'&&action==='test')go('commit',head+' · Mock diff check, tests, doctor and read-only list passed. A green test suite can still miss a requirement.')
 else if(r.step==='commit'&&action==='commit')go('push',head+' committed locally. Nothing has been pushed yet.')
 else if(r.step==='push'&&action==='push')go(r.pr?'review':'pr',head+' pushed to docs/explain-lite. '+(r.pr?'The existing PR now points to this revision.':'No PR exists yet.'))
 else if(r.step==='pr'&&action==='open-pr'){r.pr=true;go('review','Draft PR #8 links to card #43. Save the full Git SHA in a real run.')}
 else if(r.step==='review'&&action==='timeout'){r.round++;stop('Quality reviewer timed out on '+head+'. Incomplete evidence blocks merge.')}
 else if(r.step==='review'&&action==='review'){
  if(r.round>=3){stop('Three rounds used. Escalate before more work.');return}
  r.round++
  r.checks=[{pass:true,note:'E1–E3 support both membership claims.'},{pass:!!r.fixed,note:r.fixed?'E1–E3 show both traces.':'Trace fzf through core and cite E1 + E2.'},{pass:true,note:'E1 + E3 distinguish defaults from add-ons.'}]
  const msg=head+' · '+r.checks.map(v=>v.note).join(' ')
  if(r.fixed)go('ci',msg)
  else if(r.round>=3)stop('Round limit reached. '+msg)
  else go('repair',msg,true)
 }
 else if(r.step==='repair'&&action==='repeat'){r.round++;stop('Same requirement failed twice on '+head+'. Stop early and ask the human to resolve the missing evidence.')}
 else if(r.step==='repair'&&action==='repair'){r.rev++;r.fixed=true;r.checks=[];go('draft','Revision note · traced fzf through core and cited E1 + E2. Kept the kubectl comparison. Test again before committing.')}
 else if(r.step==='ci'&&action==='ci-fail')stop(head+' · CI failed. Preserve the log and diagnose the failure before authorizing a new run.')
 else if(r.step==='ci'&&action==='ci-pass'){r.ci=r.rev;go('human',head+' · Required CI checks passed on the reviewed head.')}
 else if(r.step==='human'&&action==='stale'){
  r.rev++;r.checks=[];r.ci=0
  const msg=head+' is stale. Simulated formatting push to '+d10Head(r.rev)+' invalidated all verdicts and CI.'
  if(r.round>=3)stop(msg+' Three review rounds used.')
  else go('review',msg,true)
 }
 else if(r.step==='human'&&action==='decline')stop('Merge declined. Retain the draft and ask what needs to change.')
 else if(r.step==='human'&&action==='merge'&&r.ci===r.rev&&r.checks.length===3&&r.checks.every(v=>v.pass))go('verify','Human approved '+head+'. PR #8 merged. The board stays open until independent verification.')
 else if(r.step==='verify'&&action==='fail-verify')go('blocked','Merged README lacks the kubectl counterexample. #43 remains open.',true)
 else if(r.step==='verify'&&action==='verify')go('close','Fresh checkout · fzf → core → lite and kubectl → devops → outside lite. Both package files unchanged.')
 else if(r.step==='close'&&action==='close')go('done','Closed #43 in this run with PR #8, '+head+' and two verified traces. The planning lab keeps its original snapshot.')
}


const d10Pieces=[
 ['Kanboard data','SQLite, files and the data volume'],
 ['Controller state','Jobs, approvals and run history'],
 ['Recovery notes','Versions, paths and checksums']
]
const d10OpsSteps=[
 ['Pause both writers','Stop polling, drain active jobs and pause board writes. Record the last card and run IDs.','Freeze source','freeze'],
 ['Select a complete snapshot','Pick all the pieces you need. Keep the bundle private and encrypted.','Check the snapshot','snapshot'],
 ['Restore somewhere isolated','Make an encrypted off-device copy. Restore into a fresh local volume on the second device with outbound integrations and timers disabled.','Restore a clean copy','restore'],
 ['Test the copy','Before cutover, compare card counts, attachments, the last review and the saved job ID. Replay a completed job in dry-run mode.','Verify restored state','check'],
 ['Choose one active host','The rehearsal passed. Keep the old host frozen. Review changed external state and renew permissions before allowing writes.','Approve simulated cutover','switch'],
 ['One writer is active','Run on your laptop or a small home server. Retain the previous encrypted snapshot and practice restoring it again.','Save recovery checklist','export-ops']
]
const d10Runbook=[
 'Record source versions, permissions, volume paths, last board reference, last job ID and expected counts. Set a recovery deadline.',
 'Stop new jobs, drain or reconcile uncertain work, freeze board writes, stop Kanboard and pause all schedulers.',
 'Capture the entire stopped Kanboard data volume, controller SQLite snapshots, attachments, configuration and any custom plugins. Store secrets separately and protect the backups as sensitive data.',
 'Record checksums. Encrypt before off-device transfer. Preserve the original files and an older good backup.',
 'On an isolated target, match software versions and restore into fresh local storage. Disable external writes, workers and timers.',
 'Compare checksums, database integrity, cards, links, attachments, job history and recorded learning decisions. Replay a completed job without side effects. Check for changes at the Git provider.',
 'On mismatch or deadline, stop and use a known-good snapshot. Before cutover, resume the old host only if the target never wrote. After cutover, reconcile all newer writes first.',
 'With explicit approval, enable exactly one controller. Verify the next checkpoint and record how long recovery took.'
]
function d10BackupGuide(){
 const example='from pathlib import Path\nfrom contextlib import closing\nimport sqlite3\nimport tempfile\n\nsource = Path(".local/board.sqlite3").resolve(strict=True)\nfolder = Path(tempfile.mkdtemp(prefix="restore-drill-", dir=source.parent))\ncopy = folder / "board.sqlite3"\nwith closing(sqlite3.connect(source.as_uri() + "?mode=ro", uri=True)) as old, \\\n     closing(sqlite3.connect(copy)) as new:\n    old.backup(new)\n    if new.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:\n        raise RuntimeError("Integrity check failed")\n    print(copy, "requests:", new.execute("SELECT count(*) FROM requests").fetchone()[0])'
 return d10Detail('Build along · Test one SQLite copy','<p>Finish a run in the Python learner kit first. Save this as <code>check_copy.py</code> beside <code>team.py</code>. For <code>--student</code> change the source to <code>.local/practice.sqlite3</code>.</p>'+
 snippet(example,'check_copy.py · Python standard library','file')+snippet('python3 check_copy.py','Run locally')+
 '<p>Expect a fresh path and the same request count as your board. This local rehearsal covers only the kit database. Keep the copy private and outside Git. For recovery, also keep an encrypted copy on another device.</p>'+
 d10Refs(['https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup','SQLite backup API']))+
 d10Detail('From laptop to mini PC · Recovery checklist','<p>On the optional Kanboard setup, the Compose volume <code>board-data</code> mounts at <code>/var/www/app/data</code>. Include the whole stopped volume. Back up the private <code>.local/</code> folder from your Python kit separately, with the controller stopped.</p>'+
 '<ol>'+d10Runbook.map(x=>'<li>'+x+'</li>').join('')+'</ol><p>Example targets · back up daily to risk at most a day of work, then rehearse restoration within 30 minutes. Verify that the new host supports your pinned images. For a Pi, check CPU architecture before migration.</p>'+
 d10Refs(['https://docs.kanboard.org/v1/admin/docker/','Kanboard volumes'],['https://docs.kanboard.org/v1/admin/sqlite/','SQLite recovery']))
}
function d10Ops(){
 const o=d10State().ops,[title,body,label,act]=d10OpsSteps[o.stage]
 const host='<div class="d10Map"><div><small>01 · Laptop</small><b>'+(o.stage?'Frozen':'Running')+'</b><p>Kanboard + Python</p></div><div><small>02 · Snapshot</small><b>'+(o.stage<2?o.parts.length+' / 3 pieces':'Encrypted copy')+'</b><p>Private backup</p></div><div><small>03 · Mini PC</small><b>'+(o.stage===5?'Active':o.stage===4?'Verified':o.stage===3?'Isolated':'Empty')+'</b><p>Own local disk</p></div></div>'
 const parts=o.stage===1?'<div class="d10Pick">'+d10Pieces.map(([name,desc],i)=>'<button type="button" data-d10="part-'+i+'" aria-pressed="'+o.parts.includes(i)+'"><b>'+(o.parts.includes(i)?'✓ ':'+ ')+name+'</b><small>'+desc+'</small></button>').join('')+'</div>':''
 const buttons=o.fault?d10Actions(d10Main('recover','Restore known-good backup')):d10Actions(d10Main(act,label),o.stage===3?d10Button('corrupt','Simulate a lost attachment'):'')
 const bars=[['Model calls',o.spent,3],['Run minutes',o.minutes,15]].map(([k,val,max])=>'<label>'+k+' · '+val+' / '+max+'<progress max="'+max+'" value="'+val+'">'+val+'</progress></label>').join('')
 const monitor='<section class="card d10Monitor"><div class="eyebrow">Separate drill · Worker limits</div><h3>When should the controller stop?</h3><p>One simulated job gets 3 model calls or 15 minutes. Try exhausting either limit, then try an emergency stop.</p><div class="d10Bars">'+bars+'</div><div class="d10Budget '+(o.paused?'d10Warn':'')+'" role="status" tabindex="-1">'+esc(o.reason||'Idle · permission to run one test job')+'</div>'+
 (o.paused?d10Actions(d10Button('budget-reset','Authorize a new test job')):d10Actions(d10Main('budget-call','Use 1 call'),d10Button('budget-delay','Wait 5 minutes'),d10Button('budget-stop','Emergency stop')))+'</section>'
 return d10Top('Restore your team on a second device','Practice a move to a mini PC or Raspberry Pi with local storage and one active controller.','reset-ops')+
 d10Path(['Pause','Pack','Restore','Check','Switch'],o.stage)+
 '<section class="card">'+host+'<h3>'+(o.fault?'Restore rejected':title)+'</h3><p>'+(o.fault?'Keep both writers off. Discard the damaged rehearsal copy and restore the previous complete snapshot into a fresh location.':body)+'</p>'+parts+d10Report(o)+buttons+'</section>'+monitor+d10BackupGuide()
}
function d10OpsAct(a){
 const all=d10State(),o=all.ops
 if(a==='reset-ops'){all.ops=d10NewOps();return}
 if(a==='budget-reset'){Object.assign(o,{spent:0,minutes:0,paused:false,reason:'New job approved. Counters reset.'});return}
 if(a.startsWith('budget-')){
  if(o.paused)return
  if(a==='budget-call')o.spent++
  if(a==='budget-delay')o.minutes+=5
  o.paused=a==='budget-stop'||o.spent>=3||o.minutes>=15
  const cause=a==='budget-stop'?'Emergency stop':o.spent>=3?'Call budget exhausted':'Deadline reached'
  o.reason=o.paused?cause+'. Stop new work, cancel outstanding calls where possible and reconcile any uncertain writes before restarting.':'Checkpoint saved. Check both limits before scheduling again.'
  return
 }
 if(a==='freeze'&&!o.stage){o.stage=1;d10Tell(o,'Both writers stopped. Expect 5 cards, 1 attachment and a completed run for #43.')}
 else if(o.stage===1&&a.startsWith('part-')){
  const i=Number(a.slice(-1))
  if(d10Pieces[i])o.parts=o.parts.includes(i)?o.parts.filter(j=>j!==i):[...o.parts,i]
  d10Tell(o,o.parts.length+' of 3 snapshot components selected.')
 }
 else if(o.stage===1&&a==='snapshot'){
  const omitted=d10Pieces.filter((v,i)=>!o.parts.includes(i)).map(x=>x[0])
  if(omitted.length)d10Tell(o,'Incomplete backup. Add '+omitted.join(' and ')+'.',true)
  else{o.stage=2;d10Tell(o,'Snapshot complete. Checked the manifest and kept an older recovery copy.')}
 }
 else if(o.stage===2&&a==='restore'){o.stage=3;d10Tell(o,'Copied to a fresh target. The source stays frozen and the target cannot publish.')}
 else if(o.stage===3&&a==='corrupt'){o.fault=true;d10Tell(o,'Expected 1 attachment, found 0. Cutover blocked. The original is intact.',true)}
 else if(o.stage===3&&a==='recover'&&o.fault){o.fault=false;d10Tell(o,'Restored the previous copy in isolation. Repeat all checks before enabling writes.')}
 else if(o.stage===3&&a==='check'&&!o.fault){o.stage=4;d10Tell(o,'Integrity OK · 5 cards · 1 attachment · #43 matches. A replay found the saved result and created 0 duplicates.')}
 else if(o.stage===4&&a==='switch'){o.stage=5;d10Tell(o,'The mini PC now owns the next job. The laptop stays paused. Never run both against one shared SQLite file.')}
}
function delivery10(i){
 return '<div class="d10" data-d10-lab="'+i+'">'+(i===3?d10Plan():i===4?d10Run():d10Ops())+'</div>'
}
document.addEventListener('click',event=>{
 const control=event.target.closest('button[data-d10]')
 if(!control)return
 const root=control.closest('[data-d10-lab]')
 if(!root)return
 const a=control.dataset.d10,id=Number(root.dataset.d10Lab),s=d10State()
 if(a==='export-plan'){
  const cards=d10Cards.map(({help,...t})=>({...t,reference:d10Ref(t.id),status:t.after?'Blocked':t.id===43&&s.plan.step===3?'Ready':'Backlog'}))
  download(JSON.stringify({example:true,project:'appdots',goal:d10Goal,cards},null,2)+'\n','appdots-plan.json','application/json');return
 }
 if(a==='export-run'){download(JSON.stringify({simulation:true,card:43,...s.run},null,2)+'\n','appdots-review.json','application/json');return}
 if(a==='export-ops'){download(d10Runbook.map((x,i)=>(i+1)+'. '+x).join('\n\n')+'\n','recovery-checklist.txt','text/plain');return}
 if(id===3)d10PlanAct(a)
 if(id===4)d10RunAct(a)
 if(id===5)d10OpsAct(a)
 render(false)
 const panel=document.querySelector('[data-d10-lab="'+id+'"]')
 if(!panel)return
 const keep=/^(pick-|part-|budget-)/.test(a)
 const target=(keep?panel.querySelector('[data-d10="'+a+'"]'):null)||
  (a.startsWith('budget-')?panel.querySelector('.d10Budget'):null)||
  panel.querySelector('.d10Report:not(:empty)')||panel.querySelector('.d10Actions .btn')
 if(target){target.focus({preventScroll:true});const box=target.getBoundingClientRect();if(box.top<90||box.bottom>window.innerHeight-48)target.scrollIntoView({block:'center'})}
})


