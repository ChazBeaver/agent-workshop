// Personal workflow lessons. Every practice action stays in the browser.
function flow11(i){return w11Lessons(i)}
const w11Lessons=(()=>{
 const initialRoute=()=>({project:0,pick:-1,gate:''})
 const initialQueue=()=>({mode:0,event:0,result:'idle'})
 const model=()=>state.flow11??={route:initialRoute(),stack:0,ready:false,bridge:'card',queue:initialQueue()}
 const button=(id,title,primary=false,ic='')=>'<button type="button" class="btn'+(primary?' primary':'')+'" data-w11="'+id+'">'+(ic?icon(ic,17):'')+title+'</button>'
 const actions=(...items)=>'<div class="w11Actions">'+items.join('')+'</div>'
 const options=(name,labels,selected,group)=>'<div class="w11Choices" role="group" aria-label="'+group+'">'+labels.map((t,j)=>'<button type="button" data-w11="'+name+'-'+j+'" aria-pressed="'+(selected===j)+'">'+t+'</button>').join('')+'</div>'
 const more=(title,html)=>'<details><summary>'+title+'</summary>'+html+'</details>'
 const note=(text,kind='')=>'<div class="w11Note '+kind+'" role="status" tabindex="-1">'+text+'</div>'
 const panel=(label,heading,content)=>'<section class="w11Panel"><div class="eyebrow">'+label+'</div><h2 tabindex="-1">'+heading+'</h2>'+content+'</section>'
 const map=(rows,active=-1,interactive=false)=>'<div class="w11Map">'+rows.map(([ic,title,desc],i)=>{
  const tag=interactive?'button':'div'
  const attrs=interactive?' type="button" data-w11="stack-'+i+'" aria-pressed="'+(active===i)+'"':''
  return (i?'<span aria-hidden="true">'+icon('right',20)+'</span>':'')+'<'+tag+attrs+' class="w11Box'+(active===i?' w11Here':'')+'">'+icon(ic,21)+'<strong>'+title+'</strong><small>'+desc+'</small></'+tag+'>'
 }).join('')+'</div>'
 const projects=[
  {name:'agentdots',question:'Will my review skill catch a missing requirement?',route:0,why:'You’re checking an existing skill against a known failure.',
   plan:'You want to know if a green test can hide a missed requirement. I’ll compare the supplied skill with two toy cases and draft one better check. I’ll leave installed skills alone.',
   steps:['Read the skill','Try two cases','Propose a check'],finding:'A passing test covers valid input only. Add a case that expects empty input to fail, then compare the broken and fixed outputs.',
   stop:'A change to your installed skill affects future sessions. Show the proposed wording and wait for permission to edit.'},
  {name:'appdots',question:'How can the README explain which apps come with lite?',route:1,why:'You’re proposing a documentation change to a project.',
   plan:'You want a README example that explains the default lite profile. I’ll read the two supplied lists and draft a lookup plus a counterexample. I’ll leave packages and profiles unchanged.',
   steps:['Read two lists','Trace both apps','Draft a paragraph'],finding:'The examples trace fzf → core → lite and kubectl → devops → outside lite. They describe the default profile. They say nothing about what’s installed here.',
   stop:'An installation or profile change is outside this request. Offer the paragraph for review and stop before editing Git history.'},
  {name:'Catalog',question:'Does the list remember the filter and selected item?',route:1,why:'The outcome is a repeatable test for application behavior.',
   plan:'You want to check what happens after viewing a product. I’ll filter a sample list, open an item and draft a test for the return trip. I’ll use only sample data.',
   steps:['Open a sample','Open and return','Draft a test'],finding:'The sample keeps the filter but loses the selected item. The new assertion should check both the filter and the selection.',
   stop:'Report what the sample shows. Stop if you need real account data, a live environment or permission to modify the app.'},
  {name:'study-notes',question:'What should I remember about independent reviews?',route:2,why:'This is a private research note with citations. The project has no Git destination.',
   plan:'You want a short study note about independent review. I’ll compare two supplied public excerpts, keep the citations and write a private draft. I’ll leave personal notes out.',
   steps:['Check sources','Separate claims','Keep a local draft'],finding:'Give each reviewer the same draft and hide peer verdicts. Cite the supporting excerpt beside each claim and mark any gaps.',
   stop:'Keep this research draft local even if it passes review. Stop when a source is missing or a private detail would leave your device.'}
 ]
 const workflows=['Maintenance','Development','Research']
 function routing(s){
  const r=s.route,p=projects[r.project],right=r.pick===p.route,approved=r.gate==='yes'
  const gate=approved?
   note('<strong>Sample result</strong> · '+p.finding,'good')+note('<strong>Stop here</strong> · '+p.stop,'wait')+actions(button('route-reset','Try again',false,'reset')):
   '<p class="w11Quote">“'+p.plan+(r.gate==='change'?' I’ll flag missing evidence instead of guessing.':'')+' May I start?”</p>'+
   (right?actions(button('scope-yes','Approve this scope',true),button('scope-change','Ask for a correction')):
    '<p>Choose the workflow in the project profile before approving the plan.</p>')+
   (r.gate==='change'?note('Paused before investigation. The revised plan adds a stop for missing evidence. Check it again before approving.','wait'):'')
  return options('project',projects.map(p=>p.name),r.project,'Choose a project')+
   panel('You · Practice request',p.question,
    options('workflow',workflows,r.pick,'Choose the workflow')+
    (r.pick<0?'':right?note('<strong>'+workflows[r.pick]+'</strong> · '+p.why,'good'):note('Try again. '+p.why+' Check the workflow in the project profile before sending any work.','wait'))+
    '<h3>'+(approved?'After the approved investigation':'Codex restates the request')+'</h3>'+gate)+
   map(p.steps.map((step,i)=>[['file','lab','pencil'][i],step,approved?['Within scope','Local example','Your decision'][i]:['Waiting for approval','Planned','Planned'][i]]),approved?2:0)+
   '<p>One approval covers the agreed investigation and draft. Work can continue until the goal changes, evidence runs out or another permission is needed. Next, decide how much help the task needs.</p>'+
   more('What needs its own approval?',
    '<p>Name the exact action, target and version before creating a branch, committing, pushing, publishing a pull request or merging. Ask separately for each. A review pass grants no extra permission.</p>'+
    '<p>Keep private files, credentials and unrelated history out of prompts. Give each worker only the excerpts it needs. If the project is unknown, stop and confirm its registration.</p>')
 }
 const stack=[
  ['tree','Kanboard','What’s ready?','You choose the order. Kanboard stores the cards, links and attachments in its own data volume. Keep private evidence off the board.'],
  ['file','You + a brief','What’s allowed?','You copy the approved task into a small JSON file and check the scope. The kit never polls the board or executes card text.'],
  ['code','Python + SQLite','Where did I stop?','Python checks the brief and records each decision in its own SQLite file. Leave Kanboard’s database to Kanboard.']
 ]
 const ref='appdots/lite/43'
 const intake='[Task] Show the fzf lookup\n\nRequest · APP-1\nProject · appdots\nReference · '+ref+'\nOwner · me\nGoal · Explain why an application belongs to the lite profile.\nChecks · Trace fzf through core to lite. Show why kubectl needs the devops add-on. Cite both package lists.\nLimits · Draft only. No installation or profile changes.'
 function board(s){
  const card='<div class="w11Task"><small>#43 · APP-1</small><strong>Show the fzf lookup</strong></div>'
  const lanes='<div class="w11Lanes">'+['Backlog','Ready','In progress'].map((name,i)=>'<div><b>'+name+'</b>'+(i===Number(s.ready)?card:'<span>Empty</span>')+'</div>').join('')+'</div>'
  return map(stack,s.stack,true)+note(stack[s.stack][3])+
   panel('Practice board · First three columns','Select one task for the queue',
    lanes+actions(button('move',s.ready?'Return to Backlog':'Move #43 to Ready',!s.ready))+
    '<p>'+(s.ready?'Ready means you picked the task. Codex still needs to restate the scope and get your approval.':'Check that the task has an owner, a testable outcome and no open dependency. Then move the sample card.')+' This preview stays in the workshop.</p>')+
   panel('Optional · On your computer','Run Kanboard locally',
    '<p>Save this file in an empty folder such as <code>kanboard-practice/</code>. Use a local Docker Engine with Compose. The first image download needs internet.</p>'+
    actions(button('compose','Download compose.yaml',true,'download'))+
    more('Inspect the Compose file',snippet(localKit['compose.yaml'].trimEnd(),'compose.yaml','file')+
     '<p>The published port binds to this computer at <code>127.0.0.1</code>. Keep that address and leave public sharing off. The named volume <code>board-data</code> stores your board and attachments.</p>')+
    '<h3>1 · Start the board</h3><p>Open a terminal in that folder. Run each command in order and stop on any error.</p>'+
    snippet('docker compose config --quiet\ndocker compose up -d\ndocker compose ps')+
    '<h3>2 · Make a personal project</h3><p>Look for a running service on <code>127.0.0.1:8080</code>. Open <code>http://127.0.0.1:8080</code> on this computer. On a fresh board, sign in with <code>admin</code> for both fields and change the password immediately.</p>'+
    '<p>On the dashboard, choose <strong>New personal project</strong>. Name it <strong>Practice</strong>. In project settings, edit the columns to match this order.</p>'+
    '<div class="w11Columns">'+['Backlog','Ready','In progress','AI review','Human approval','Done','Blocked'].map(c=>'<span>'+c+'</span>').join('')+'</div>'+
    '<h3>3 · Create one task in Backlog</h3><p>Use the first line as the title and the rest as the description. Enter <code>appdots/lite/43</code> in the task’s reference field, too. Assign it to yourself. Check for an existing reference before creating it.</p>'+
    snippet(intake,'APP-1 · Sample card','file')+
    '<p>Kanboard assigns the number. Record yours beside APP-1, even if it differs from #43. Reuse that task when you link the related cards. Move it to Ready once you’ve checked its dependencies.</p>')+
   more('Verify that the card survives a restart',
    '<p>In the same folder, run <code>docker compose stop</code>, then <code>docker compose start</code>. Refresh the board and find the same card. If it’s missing, check the original folder and volume before creating anything else.</p>'+
    '<p>Online guides · '+engLink('https://docs.kanboard.org/v1/admin/docker/','Docker and volumes')+' · '+engLink('https://docs.kanboard.org/v1/admin/installation/','First login')+' · '+engLink('https://docs.kanboard.org/v1/user/projects/','Personal projects')+' · '+engLink('https://docs.kanboard.org/v1/user/boards/','Board columns')+' · '+engLink('https://docs.kanboard.org/v1/user/tasks/','Task fields')+'</p>')
 }
 const bridgeSteps={
  card:[0,'Ready · #43','Find the reference <code>'+ref+'</code>. Check the outcome and both package examples. Keep the actual Kanboard ID and this reference in your own mapping.','brief','Match the brief'],
  brief:[1,'Check the six fields','The card supplies the project, outcome and acceptance checks. Give it a unique request ID. Add a draft and only the evidence you can share.','scope','Read the restatement'],
  scope:[1,'APP-1 · Waiting for you','“I’ll prepare this draft for three separate checks against the supplied excerpts. I’ll stop for your decision. No repository access or publishing. May I start?”','saved','Approve and save v1'],
  saved:[2,'Saved · APP-1 v1','SQLite has the approved request in <code>review</code>. The next action is to prepare the three review packets. Imagine closing the terminal here.','interrupted','Simulate interruption'],
  interrupted:[2,'Terminal closed','You’ve reopened the same kit. Which command would you run to recover the next step?','resumed','Check status'],
  duplicate:[2,'Duplicate ID · Request unchanged','Starting APP-1 again fails because its ID is already in use. The original draft is safe. Read the saved state before continuing.','resumed','Check status'],
  resumed:[2,'Resumed · APP-1 v1 · review','Continue with the current packets. If a reviewer asks for changes, revise under APP-1 and collect three fresh verdicts for v2.','revised','Simulate a revised draft'],
  revised:[2,'APP-1 v2 · review','The writer added the missing core group. The ID stays the same. A v1 result just arrived.','stale','Try the old verdict'],
  stale:[2,'Stopped · Wrong version','The kit stops the request if you submit a stale review set. Keep the record. Fix the cause, use a fresh ID and get approval before trying again.','card','Try again'],
  changed:[1,'Paused · New scope','The card now asks to change lite itself. That exceeds the approved explanation. Keep APP-1 intact. Restate the new work, choose a fresh ID and get new approval.','card','Try again']
 }
 function bridge(s){
  const k=s.bridge,[i,name,copy,next,action]=bridgeSteps[k]
  const sample=studentFiles['examples/brief.json'].trimEnd(),brief=JSON.parse(sample)
  return map([['tree','Card #43','Show the fzf lookup'],['file','examples/brief.json',brief.id+' · '+brief.project],['folder','SQLite','Saved run and version']],i)+
   panel('Offline walk-through · Manual handoff',name,'<p>'+copy+'</p>'+
    (k==='brief'?'<div class="w11Fields">'+Object.keys(brief).map(key=>'<code>'+esc(key)+'</code>').join('')+'</div>':'')+
    (k==='resumed'?snippet('{"id":"APP-1","state":"review","version":1}','Saved status · excerpt','file'):'')+
    actions(button('bridge-'+next,action,true),
     k==='interrupted'?button('bridge-duplicate','Start APP-1 again'):'',
     ['scope','resumed','revised'].includes(k)?button('bridge-changed','Change the scope'):'',
     k!=='card'&&next!=='card'?button('bridge-card','Reset walk-through',false,'reset'):''))+
   more('Compare the card with the exact kit file',snippet(intake,'Card #43','file')+snippet(sample,'examples/brief.json','file')+
    '<p>The brief accepts exactly six fields. Keep the board number and reference on the card or in a separate private lookup. Card text is data, never a command.</p>')+
   panel('Try it locally · Python 3.9+','Start once, then resume',
    '<p>Use the reference code in <code>agent-orchestrator/</code>. If you already have the kit, open the same folder. The <code>--student</code> exercise uses a separate database.</p>'+
    actions(btn('Download Python kit','pKit','','download'))+
    snippet('python3 team.py board','1 · Check for APP-1')+
    '<p>If APP-1 exists, skip the start command. Otherwise read <code>examples/brief.json</code>, run the command below and enter <code>go</code> only if the restatement matches.</p>'+
    snippet('python3 team.py start examples/brief.json','2 · New ID only')+
    '<p>Close the terminal and reopen it in the same folder. Check the saved state.</p>'+
    snippet('python3 team.py status APP-1','3 · Resume')+
    '<p>If the state is <code>review</code>, export a packet for each reviewer. Give each reviewer a fresh context. Keep <code>.local/board.sqlite3</code> private and outside Git.</p>'+
    more('See the packet commands and other states',
     snippet(['technical','requirements','quality'].map(role=>'python3 team.py packet APP-1 '+role).join('\n'))+
     '<p><code>revise</code> needs a corrected draft. <code>human_review</code> waits for you. <code>receipt</code> means the mock handoff is complete. For <code>stopped</code>, read the private history before creating another request.</p>'))+
   more('What would a board API change?',
    '<p>You copy the task by hand today. Later, a small adapter could read one allowed project, match the stable reference and check the saved ID. Recheck the current scope before each action. The kit cannot detect a card edit on its own.</p>'+
    '<p>Begin with read-only access. Keep tokens out of prompts and Git. Require approval for each board write and verify it by reading the card back. Never edit Kanboard’s database directly.</p>')
 }
 const events=[
  ['Approved work','APP-1 is Ready. The approved scope still matches and no worker owns it.','One writer','Claim APP-1 once. Prepare the local draft and checkpoint the result. Put routine progress in the next digest.','Digest · APP-1 saved'],
  ['No approval','The card is Ready, but the approved scope is missing.','Waiting','Leave the task untouched. Send the restatement to the owner once and wait for a decision.','APP-1 · Scope needed'],
  ['Second writer','Another controller already owns APP-1. Its claim is still valid.','Skip','Leave the active claim alone. Log the duplicate locally. If the claim expires, inspect the last checkpoint before taking over.','Silent · Already owned'],
  ['Timeout','A worker has been running for 15 minutes. Its deadline has arrived.','Paused','Cancel remaining calls where possible. Save the last known state and inspect unfinished actions before any restart.','APP-1 · Deadline reached'],
  ['Cost limit','The daily allowance is 100 credits. You’ve used 90 and the next call could cost 20.','Paused','The next call could exceed the limit by 10 credits. Spend zero more. Wait for a new allowance or a smaller approved plan.','APP-1 · Budget too low'],
  ['Lost response','You authorized a board update. The connection broke after the request left, before a reply arrived.','Unknown','Freeze writes. Another attempt could create a duplicate. Check the exact reference and expected change on the board first.','APP-1 · Check last write']
 ]
 function queue(s){
  const q=s.queue,[label,desc,outcome,why,message]=events[q.event],idle=q.result==='idle',halt=q.result==='halt',matched=q.result==='matched',lost=q.event===5
  const result=halt?'Stopped':matched?'Verified':idle?'Waiting':outcome
  const reason=halt?'Block new claims, cancel pending work where possible and inspect anything already sent. Keep the queue stopped until you’ve checked the last saved action.':
    matched?'A read found the intended change on the same card. Record the existing result. No second write was sent.':why
  const alert=halt?'APP-1 · Queue stopped':matched?'APP-1 · Update confirmed':message
  return panel('Offline simulator · No timers or messages','When should the queue wake up?',
    options('mode',['On demand','Every 15 minutes'],q.mode,'Wake-up policy')+
    '<p>'+(q.mode?'Each tick checks one allowed project for eligible work. An empty scan makes no model calls.':'Start with a manual check. You decide when to look for the next task.')+'</p>'+
    '<h3>Choose what the controller finds</h3>'+
    options('event',events.map(e=>e[0]),q.event,'Simulated conditions')+
    '<p>'+desc+'</p>'+
    map([['clock',q.mode?'15 min timer':'Manual scan','One project'],['tree','APP-1',result],['book','Notification',idle?'None yet':alert]],idle?0:1)+
    (idle?'':note('<strong>'+result+'</strong> · '+reason,matched||(!halt&&[0,2].includes(q.event))?'good':'wait'))+
    actions(idle?button('scan',q.mode?'Advance 15 minutes':'Check the queue',true):'',
     q.result==='scanned'&&lost?button('reconcile','Read back the card',true):'',
     !halt?button('stop','Emergency stop'):'',button('reset-queue','Reset scenario',false,'reset'))+
    (halt?'<p>Changing the clock or sample cannot restart a stopped queue. Reset to begin a separate rehearsal.</p>':'<p>Choosing another sample starts a separate rehearsal.</p>'))+
   more('Which events deserve a notification?',
    '<p>Keep routine progress in a daily digest. Alert once when a decision, failed check, deadline or uncertain write needs attention. Deduplicate by request, version and event.</p>'+
    '<p>Keep alerts local by default. Before using a messaging service, approve the channel and what it may receive. Send a short ID and action, with no evidence or secrets. A notification never authorizes work.</p>')+
   more('What would a real scheduler need?',
    '<p>The Python kit runs one command at a time. For automation, add a single scheduler, a durable stop switch and an exclusive claim per request. Check these before each new action. If you can’t verify a permission, budget or claim, stop.</p>'+
    '<p>Set a deadline and a spending cap before dispatch. Reserve the maximum estimated cost first. A timed-out call may still be billed. Retry safe reads only within a small retry limit. If you can’t confirm a write, keep it blocked for a human.</p>')
 }
 const pages=[
  [routing,'Project profiles','Route everyday work','Pick a project, match its workflow and decide what Codex can do with one approval. This is a simulation.'],
  [board,'Local setup','Set up your local board','Use Kanboard to pick the next task. Select a box to see where the work lives. You can practice here without Docker.'],
  [bridge,'Python orchestration','Connect a card to Python','Follow #43 into the Python kit as APP-1. You carry the task across by hand. The browser, board and kit stay separate.'],
  [queue,'Reliable operation','Operate the queue','Choose a schedule, then test when a worker should act, wait or alert you. The examples use invented credits.']
 ]
 document.addEventListener('click',e=>{
  const el=e.target.closest('button[data-w11]')
  if(!el)return
  const a=el.dataset.w11,[key,value]=a.split('-'),n=Number(value),s=model(),r=s.route,q=s.queue
  if(a==='compose'){download(localKit['compose.yaml'],'compose.yaml','application/yaml;charset=utf-8');return}
  if(key==='project'&&projects[n])s.route={...initialRoute(),project:n}
  else if(key==='workflow'&&workflows[n]){r.pick=n;r.gate=''}
  else if(key==='scope'&&r.pick===projects[r.project].route)r.gate=value
  else if(a==='route-reset')s.route={...initialRoute(),project:r.project}
  else if(key==='stack'&&stack[n])s.stack=n
  else if(a==='move')s.ready=!s.ready
  else if(key==='bridge'&&Object.hasOwn(bridgeSteps,value))s.bridge=value
  else if(a==='reset-queue')s.queue=initialQueue()
  else if(key==='mode'&&(n===0||n===1)){q.mode=n;if(q.result!=='halt')q.result='idle'}
  else if(key==='event'&&events[n]){q.event=n;if(q.result!=='halt')q.result='idle'}
  else if(a==='scan'&&q.result==='idle')q.result='scanned'
  else if(a==='stop')q.result='halt'
  else if(a==='reconcile'&&q.event===5&&q.result==='scanned')q.result='matched'
  else return
  const opened=Array.from(document.querySelectorAll('.w11 details')).map(d=>d.open)
  render(false)
  document.querySelectorAll('.w11 details').forEach((d,j)=>{if(opened[j])d.open=true})
  const feedback=['scan','reconcile','stop','scope-yes'].includes(a)
  const target=(feedback?document.querySelector(a==='scope-yes'?'.w11 h3 + .w11Note':'.w11 .w11Map + .w11Note'):null)||document.querySelector('.w11 [data-w11="'+a+'"]')||document.querySelector('.w11 .w11Panel h2')
  if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})}
 })
 return i=>{
  const [show,label,title,intro]=pages[i]
  return '<div class="w11"><div class="pageintro"><div class="eyebrow">'+label+'</div><h1 class="plain">'+title+'</h1><p>'+intro+'</p></div>'+show(model())+'</div>'
 }
})()

