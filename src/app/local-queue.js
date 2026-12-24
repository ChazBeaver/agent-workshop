// A local project is a separate export. It reuses the same fixture runner as the team designer.
const localLessons=[
 ['local:0','Your local stack','Place the board, controller, run history and workers. Keep optional AWS labs separate.'],
 ['local:1','Create a backlog','Set up one practice board and distinguish a parent request from the team’s internal jobs.'],
 ['local:2','Read and move a card','Trace a Kanboard API read, confirm a move and verify the result.'],
 ['local:3','Delegate one task','Restate card 17, approve a narrow scope and inspect one worker’s evidence.'],
 ['local:4','Resume with SQLite','Save an approved request and restart the controller without losing track of it.'],
 ['local:5','Review the right version','Run three independent checks, test a stale verdict and replay a saved result.'],
 ['local:6','Schedule and notify','Choose which events deserve attention and test a stop switch.']
]
const localKit=/* embed localKit */ null
function localFiles(graduation=false){
 const team=graduation?ws.graduation:wsNew()
 return {...localKit,'controller.py':wsController,'test_controller.py':wsTests,
  'team.json':wsSerialize(team)+'\n','fixtures/incident.json':wsSerialize(wsData[graduation?'graduation':'practice'])+'\n',
  'fixtures/cases.json':wsSerialize(wsCases)+'\n'}
}
function localZip(grad=false){
 download(bundle(localFiles(grad),'agent-orchestrator'),grad?'incident-queue.zip':'local-queue.zip','application/zip')
 notify('Extract into a new directory and open README.md')
}
function localNew(){
 return {page:0,part:0,repo:0,kind:0,board:0,read:false,stage:0,paused:false,saved:false,restarted:false,fault:0,cache:false,history:[],pausedTimer:false,signal:0,ticks:0}
}
function loc(){return state.localQueue??=localNew()}
const localStack=[
 ['Kanboard','The request','You choose what is in the backlog and when it is ready. The board shows the current status and links back to the reviewed draft.','Free, open source and self-hosted. Run it locally on existing hardware.'],
 ['Python','The next action','Read the approved card through the API. Start the right worker, enforce the review limit and decide when the team must wait.','The standard library is enough for this project.'],
 ['SQLite','The run history','Keep request revisions, approvals and prior results in runs.sqlite3. Retrieve a completed run instead of executing it twice.','A local file. No separate database service is required.'],
 ['Workers','The analysis','A reader extracts facts, a writer drafts and three reviewers check it independently. Use the same checks for simulated or real workers.','Scripted workers are free to run. Live model use can cost money. You can reuse the same controller for coding, research or review.']
]
const localFolders=[
 ['agentdots/','Shared guidance','Reusable rules and portable skills. Use an approved work account for any company-specific guidance.'],
 ['agent-orchestrator/','Your Python application','Track the controller, review rules and synthetic tests in Git. Ignore credentials, run history and databases.'],
 ['homelab/','Local services','Keep your Kanboard Compose file and backup procedure here. Keep its data volume separate from the controller database.'],
 ['aws-labs/','Optional cloud practice','Use this for a specific learning objective, such as an EKS read. Check pricing and plan cleanup first. Nothing in the personal workflow needs AWS.']
]
const localStages=['Backlog','Ready','In progress','AI review','Human approval','Done','Blocked']
const localAPI='https://docs.kanboard.org/v1/api/'
function localStart(n){
 return '<div class="pageintro"><div class="eyebrow">Local project · Offline practice</div><h1 class="plain">'+localLessons[n][1]+'</h1><p>'+localLessons[n][2]+'</p></div>'
}
function localLink(url,title){return engLink(url,title)}
function localOptions(title,body){return '<details class="loExtra"><summary>'+title+'</summary>'+body+'</details>'}
function localArchitecture(){
 const e=loc(),item=localStack[e.part],folder=localFolders[e.repo]
 const node=(n,ic)=>'<button data-action="loPart:'+n+'" aria-pressed="'+(e.part===n)+'">'+icon(ic,19)+'<strong>'+localStack[n][0]+'</strong><small>'+localStack[n][1]+'</small></button>'
 return '<div class="loTwin"><div class="loFlow"><div class="loYou">You · choose a goal</div><span>↓</span>'+node(0,'book')+'<span>↕ &nbsp; API</span><div class="loPair">'+node(1,'code')+'<span>↔</span>'+node(2,'file')+'</div><span>↕ &nbsp; Tasks and results</span>'+node(3,'tree')+'</div><div class="loCopy" aria-live="polite"><div class="eyebrow">Select a component</div><h2>'+item[0]+'</h2><p>'+item[2]+'</p>'+tip(item[3])+'</div></div>'+
 card('Where would you keep it?','<p>One possible home setup. The project ZIP works on its own, so you can start with a single folder.</p><div class="loFolders"><div><code>~/projects/</code>'+localFolders.map(([name],i)=>'<button aria-pressed="'+(i===e.repo)+'" data-action="loRepo:'+i+'">'+icon('folder',16)+name+'</button>').join('')+'</div><div><h3>'+folder[1]+'</h3><p>'+folder[2]+'</p></div></div>')+
 tip('<strong>Start on one machine.</strong> Your browser hosts this simulation. The optional project runs locally in Python. Docker hosts the real board only if you choose to set it up. Keep employer data and credentials in approved work systems.')
}
function localBoard(){
 const e=loc()
 return '<section class="card"><h3>One request, several jobs</h3><p>In the previous exercise you tracked the team’s internal jobs. Here the backlog holds the parent request. Select a view to see the difference.</p>'+
 enTabs(['Personal backlog','Internal jobs'],'loKind',e.kind)+
 (e.kind?'<div class="loMini">'+[['Collect evidence','EKS and impact readers'],['Draft v1','Ticket writer'],['Review v1','Facts · Gaps · Recovery']].map(([a,b])=>'<div><b>'+a+'</b><small>'+b+'</small></div>').join('')+'</div><p>These jobs all belong to card 17. Each has one purpose and a stopping condition. A review finding can trigger a new draft without creating a new parent card.</p>':
 '<div class="loMini">'+[['#17','Review synthetic checkout evidence'],['#18','Summarize practice meeting notes'],['#19','Review a sample Terraform plan']].map(([a,b],i)=>'<div class="'+(!i?'loOn':'')+'"><small>'+a+' · '+(!i?localStateName():'Backlog')+'</small><b>'+b+'</b></div>').join('')+'</div><p>We’ll work on card 17. Keep meeting notes and Terraform in Backlog until you select those requests.</p>')+
 '<h3>Choose the columns</h3>'+localStrip()+'<p class="loNote">Backlog holds ideas. Ready means you selected a request for consideration. It still needs scope approval. Blocked is a side path. A missing reviewer sends a card there from AI review. Only an explicit human decision can close the exercise.</p></section>'+
 localOptions('Optional build · Run Kanboard on your computer','<p>Use an existing Docker Engine and Compose installation. Extract the local kit into a fresh folder. Open a terminal in <code>agent-orchestrator/</code> and inspect this file. The first image pull needs internet.</p>'+snippet(localKit['compose.yaml'],'compose.yaml','file')+snippet('docker compose up -d')+
 '<p>Open <code>http://127.0.0.1:8080</code>, change the initial admin password immediately, and create a private practice project. Add the seven columns shown above and place a fictional card in Backlog. Use a restricted project user for API practice.</p><p>The service listens on your own device. The named volume holds Kanboard’s data. Use <code>docker compose stop</code> to pause the service and <code>docker compose start</code> to return.</p><p>'+localLink('https://kanboard.org/','Kanboard overview')+' · '+localLink('https://docs.kanboard.org/v1/admin/docker/','Official Docker instructions')+' (online)</p>')+
 localDownload()
}
function localStateName(){
 const e=loc()
 return e.stage===0?'Backlog':e.stage===1?'Ready':e.stage===2?'In progress':e.stage===3?'AI review':e.stage===4?'Human approval':e.stage===5?'Done':'Blocked'
}
function localStrip(){
 return '<div class="loStrip">'+localStages.map((name,i)=>'<span class="'+(name===localStateName()?'loCurrent':'')+'">'+(i===6?'↳ ':'')+name+'</span>').join('')+'</div>'
}
function localSummary(){
 const e=loc()
 return '<div class="loBar"><span class="tag">#17</span><strong>Review synthetic checkout evidence</strong><span class="loNote">Practice board · Simulation</span></div>'+localStrip()+
 (e.history.length?'<details class="loHistory"><summary>Card history · '+e.history.length+'</summary><ol>'+e.history.map(row=>'<li>'+esc(row)+'</li>').join('')+'</ol></details>':'')
}
function loJump(n){
 return btn('Resume · '+localLessons[n][1],'local:'+n,'','right')
}
function loCatchup(n){
 const e=loc()
 if(n>=3&&e.stage===0)return '<p>Card 17 is still in Backlog. Read it and confirm its move to Ready before delegating.</p>'+wsControls(loJump(2))
 if(n>=4&&e.stage===1)return '<p>The controller needs your decision on the scope first.</p>'+wsControls(loJump(3))
 if(n>=5&&!e.restarted)return '<p>Resume the approved request from its saved checkpoint first.</p>'+wsControls(loJump(4))
 return ''
}
function localDownload(){
 return '<div class="loDownload"><div><b>Local project kit</b><p>Python queue, tests, fictional team, optional Kanboard adapter and Compose file. Start with README.md.</p></div>'+btn('Download ZIP','loZip','primary','download')+'</div>'
}
function localCard(body){
 return '<section class="card loWork">'+localSummary()+'<div class="loWorkBody" aria-live="polite">'+body+'</div></section>'
}
function localAPIPage(){
 const e=loc()
 const result=e.stage>0?'The move is recorded. Only card 17 left the backlog. You still need to approve the investigation.':e.read?'Card 17 is in Backlog. Confirm an update to this practice board only.':'Read the columns and active cards before trying to move one.'
 const inspect={jsonrpc:'2.0',id:1,method:'getAllTasks',params:{project_id:2,status_id:1}}
 const move={jsonrpc:'2.0',id:2,method:'moveTaskPosition',params:{project_id:2,task_id:17,column_id:9,position:1,swimlane_id:3}}
 return localCard('<h3>From the board to Python</h3><p>'+result+'</p>'+
 wsControls(btn(e.read?'Read again':'Read board','loRead',e.read?'':'primary','book'),btn('Confirm move to Ready','loMove',e.read?'primary':'','right',e.read&&e.stage===0?'':'disabled'))+
 (e.read?wsTable([[17,localStateName(),'Review synthetic checkout evidence'],[18,'Backlog','Meeting notes'],[19,'Backlog','Terraform review']],['Card','Column','Title']):'')+
 (e.stage>0?wsReport('Verified · '+localStateName()+'. The board shows team intent. Starting work requires scope approval.'):'')+
 '<h3>Inspect the API messages</h3><p>Kanboard accepts JSON-RPC messages. The method names the operation. The parameters identify the project, card and destination. These IDs belong to the demo.</p>'+
 enTabs(['Read cards','Move card'],'loRPC',e.board)+snippet(wsSerialize(e.board?move:inspect),'POST /jsonrpc.php · example only','file')+
 '<p class="loNote">Resolve column IDs with getColumns. After a timeout, read the board before retrying. A successful move changes one card’s position.</p>')+
 localOptions('Optional build · Use the local API adapter','<p>The first command lists cards. The second can move an existing Backlog card to Ready only after an exact confirmation. The third reads it back. Replace 2 and 17 with IDs from your private sandbox.</p>'+snippet('python3 board_api.py 2\npython3 board_api.py 2 --move 17\npython3 board_api.py 2')+
 '<p>Supply your restricted Kanboard username and personal API token at the terminal prompts. Keep credentials out of this page, Git and ticket text. The adapter connects only to 127.0.0.1:8080. It is separate from the offline queue.</p><p>'+localLink(localAPI,'API permissions')+' · '+localLink(localAPI+'task_procedures/','Task operations')+' · '+localLink(localAPI+'column_procedures/','Columns')+' (online)</p>')
}
function localOne(){
 const e=loc()
 return localCard(loCatchup(3)||'<h3>Restate the request in your own words</h3><blockquote>I’ll use the fictional checkout snapshots to compare the rollout revisions, draft an incident ticket and run three independent reviews for up to two rounds. I’ll stop before publication. May I proceed?</blockquote>'+
 (e.stage===1?wsControls(btn('Approve scope','loApprove','primary','check'),btn('Withhold','loDeny'))+(e.paused?wsReport('Paused. No worker has started. Revisit the same request when you are ready.',false):''):
 wsReport('Scope approved. One scripted reader returned its evidence.')+wsTable(wsData.practice.sources.eks.map(([k,v])=>[k,esc(v)]),['ID','Kubernetes snapshot'])+
 '<p>The requests doubled. A scheduling event alone cannot explain the underlying cause. The next job adds the impact packet before the writer drafts anything.</p>'))+
 localOptions('Try a single Codex handoff later','<p>After an approved scope, use fictional data in a restricted session. This optional exercise requires model access and may incur charges. The offline simulation and Python queue use scripted workers.</p>'+
 snippet('Delegate to one read-only reviewer. Use only E1 and E2 below. Return the observed change, its IDs and one thing the evidence cannot establish. Do not use tools or publish anything.\n'+wsData.practice.sources.eks.map(r=>r.join(' · ')).join('\n'),'Optional prompt','file')+
 '<p>In a real controller, choose an allowed workflow by its ID. Treat card text as untrusted data. Never execute a command copied from a ticket.</p>')
}
function localLedger(){
 const e=loc()
 return localCard(loCatchup(4)||'<h3>What survives a restart?</h3><p>A request revision identifies the scope you approved. The writer can make v1 and v2 of a draft inside that same request. Only a scope change starts a new request revision.</p>'+
 wsControls(btn('Save checkpoint','loSave','primary','file',e.saved?'disabled':''),btn('Restart & resume','loResume',e.saved&&!e.restarted?'primary':'','reset',e.saved&&!e.restarted?'':'disabled'))+
 (e.saved?wsTable([['17','1',e.stage===6?'blocked':e.stage===5?'done':e.stage===4?'human_review':'approved',e.stage>3?'Stored':'Pending']],['Card','Request','State','Report']):'<p class="loNote">The simulated run table is empty. Save the approved request first.</p>')+
 (e.restarted?wsReport('Resumed card 17, request 1. The existing approval still covers this unchanged packet.'):e.saved?'<p>Now simulate restarting Python. Look up the same key before assigning more work.</p>':'')+
 '<p class="loNote">This visual uses browser storage. The downloaded Python project uses an actual SQLite database.</p>')+
 card('Run it in two terminals','<p>From the extracted project, stage the request and type <code>go</code> after checking the scope. Close the terminal, then reopen the same directory.</p>'+snippet('python3 queue_lab.py stage\npython3 queue_lab.py status','First terminal')+snippet('python3 queue_lab.py resume\npython3 queue_lab.py resume','Second terminal')+
 '<p>The first resume runs the fictional team. The second prints “Reused saved result.” The ZIP checkpoints the approval and final report. A crash mid-calculation may repeat the local calculation.</p>'+
 localOptions('See the database rule',snippet('CREATE TABLE runs (\n  card INTEGER, revision INTEGER, scenario TEXT NOT NULL,\n  packet TEXT NOT NULL, state TEXT NOT NULL, report TEXT,\n  PRIMARY KEY (card, revision)\n)','SQLite · controller database','file')+'<p>One primary key permits one row per request. The Python wrapper also checks the saved packet and team before reusing a report. Kanboard owns its own database.</p>'))+localDownload()
}
function localReview(){
 const e=loc()
 let body=loCatchup(5)
 if(!body){
  body='<h3>One writer, three independent checks</h3>'
  if(e.stage===2)body+='<p><strong>Impact packet A1.</strong> Four older targets were healthy. Request error data is missing. Add that observation to E1 and E2 from the reader.</p><p>Choose how the second review will behave. Each reviewer receives the same draft and evidence in a separate context.</p>'+enTabs(['Current votes','Stale vote'],'loFault',e.fault)+wsControls(btn('Draft and review v1','loFirst','primary','play'))
  if(e.stage>=3)body+=wsTable([['Facts','Revise · cause unverified',e.stage===3?'Pending':e.fault?'Stale v1':'Pass v2'],['Gaps','Pass v1',e.stage===3?'Pending':'Pass v2'],['Recovery','Pass v1',e.stage===3?'Pending':'Pass v2']],['Reviewer','Draft v1','Draft v2'])
  if(e.stage===3)body+='<p><strong>Draft v1</strong> claimed a database failure. The supplied EKS and impact packets cannot establish it. Remove that claim and rerun every check on v2.</p>'+wsControls(btn('Revise & review v2','loSecond','primary','play'))
  if(e.stage>3)body+=wsReport(e.stage===6?'Blocked. The facts verdict belongs to v1. Return the mismatch to the owner. No approval or publication.':e.stage===5?'Done. You accepted a private draft. Nothing was published.':'All three checks apply to v2. Replaying this request will return the stored report.',e.stage!==6)+
   (e.stage!==6?'<p><strong>Draft v2.</strong> Two pods are Pending [E1]. CPU requests doubled [E2]. Older targets were healthy but customer impact remains unknown [A1]. Check all six replicas and request errors together.</p>':'')+
   wsControls(btn('Replay request','loReplay','','reset'),e.stage===4?btn('Accept private draft','loAccept','primary','check'):'',textbtn('Try the other outcome','loOther'))+
   (e.cache?wsReport('Saved result reused. Zero new reviews and zero outbound writes.'):'')
 }
 return localCard(body)+localOptions('Reproduce a stale verdict in Python',snippet('python3 queue_lab.py stage --revision 2 --case stale\npython3 queue_lab.py resume --revision 2\npython3 queue_lab.py status')+'<p>Approve the changed fixture separately. The CLI injects the stale verdict during the first review. The browser shows the same version rule on the second review. Both stop the handoff.</p>')
}
function localNotify(){
 const e=loc(),signals=[
 ['Backlog','Other cards have not been requested.','Do nothing. No worker or message is needed.'],
 ['Ready','A new request needs scope approval.','Notify once with the restatement. Do not dispatch yet.'],
 ['Blocked','A reviewer returned a stale vote.','Stop. Include the card ID, draft version and reason in one escalation.'],
 ['Human approval','The current draft passed every check.','Send the reviewed version for a human decision. Keep publishing separate.']
 ],selected=signals[e.signal]
 return '<section class="card"><div class="loBar"><span class="tag">Simulated scheduler</span><strong>When should I hear from the team?</strong></div><p>Imagine a timer checking the board every five minutes. Pick an event, then run the timer twice. Try the stop switch.</p>'+
 enTabs(signals.map(v=>v[0]),'loSignal',e.signal)+'<p>'+selected[1]+'</p>'+
 wsControls(btn('Run one check','loTick','primary','clock'),btn(e.pausedTimer?'Resume timer':'Stop timer','loStop','',''+(e.pausedTimer?'play':'close')))+
 '<div class="loCounts" aria-live="polite">'+[[e.ticks,'Checks'],[e.ticks&&e.signal?1:0,'Alerts'],[0,'Workers started']].map(([v,t])=>'<div><b>'+v+'</b>'+t+'</div>').join('')+'</div>'+
 (e.pausedTimer?wsReport('Stopped. New checks cannot launch work while the timer is paused.',false):e.ticks?wsReport(selected[2]+(e.ticks>1?' The repeated event produces no additional alert.':'')):'')+'</section>'+
 card('Connect the pieces in small steps','<p>The browser rehearses the full design. The ZIP keeps the local board adapter and SQLite queue separate so you can learn each safely. A future scheduler would join them.</p>'+
 '<ol><li>Read one approved project. Match each Ready card to an allowed workflow.</li><li>Store the project, card and request revision. Ask once about the scope. Invalidate approval if the scope changes.</li><li>Claim work atomically. Set a deadline, a retry limit and a budget. Recover abandoned claims carefully.</li><li>Run the team, persist each result and reconcile uncertain writes before retrying. Alert only when the state changes or an owner must intervene.</li></ol>'+
 '<p>Nothing runs in the background here. A timer cannot approve an action on your behalf.</p>')+localDownload()
}
function localPage(){
 const i=loc().page
 return '<div class="wsWrap enPage loPage" id="loPage">'+localStart(i)+[localArchitecture,localBoard,localAPIPage,localOne,localLedger,localReview,localNotify][i]()+
 (i>=2&&i<=5?'<div class="loReset">'+textbtn('Restart card 17','loReset','reset')+'</div>':'')+'</div>'
}
function localPending(id){
 if(!id.startsWith('local:'))return false
 const e=loc()
 return ({'local:2':e.stage===0,'local:3':e.stage<2,'local:4':!e.restarted,'local:5':e.stage!==5&&e.stage!==6})[id]||false
}
function localAction(act,x,el){
 const e=loc(),n=Number(x),log=t=>e.history.push(t)
 switch(act){
 case 'local':e.page=n;state.view='local';render();return
 case 'loContinue':{
  const focus=document.querySelector('.loWorkBody button.primary:not(:disabled)')||document.querySelector('.loWorkBody button:not(:disabled)')
  if(focus){focus.scrollIntoView({block:'center'});focus.focus({preventScroll:true})}
  return}
 case 'loZip':localZip();return
 case 'loGradZip':localZip(true);return
 case 'loPart':e.part=n;break
 case 'loRepo':e.repo=n;break
 case 'loKind':e.kind=n;break
 case 'loRPC':e.board=n;break
 case 'loRead':if(!e.read)log('Read active cards and columns.');e.read=true;e.board=0;break
 case 'loMove':if(e.read&&!e.stage){e.stage=1;e.board=1;log('Confirmed Backlog → Ready and verified the new column.')}break
 case 'loDeny':if(e.stage===1&&!e.paused){e.paused=true;log('Scope withheld. No dispatch.')}break
 case 'loApprove':if(e.stage===1){e.paused=false;e.stage=2;log('Scope approved. Reader returned E1 and E2.')}break
 case 'loSave':if(e.stage===2&&!e.saved){e.saved=true;log('Saved approval for card 17, request 1.')}break
 case 'loResume':if(e.saved&&!e.restarted){e.restarted=true;log('Controller restarted. Loaded the approved request.')}break
 case 'loFault':e.fault=n;break
 case 'loFirst':if(e.restarted&&e.stage===2){e.stage=3;log('Draft v1 failed factual review.')}break
 case 'loSecond':if(e.stage===3){e.stage=e.fault?6:4;log(e.fault?'Blocked. Stale response for v1.':'All three checks passed for v2.')}break
 case 'loReplay':if(!e.cache){e.cache=true;log('Replayed the cached report without rerunning workers.')}break
 case 'loAccept':if(e.stage===4){e.stage=5;log('Human accepted the private draft. No publication.')}break
 case 'loOther':e.stage=2;e.fault=1-e.fault;e.cache=false;e.history=e.history.slice(0,e.history.findIndex(t=>t.startsWith('Draft v1')));log('Alternative simulation from the same pre-review checkpoint.');break
 case 'loSignal':e.signal=n;e.ticks=0;break
 case 'loTick':if(!e.pausedTimer)e.ticks++;break
 case 'loStop':e.pausedTimer=!e.pausedTimer;break
 case 'loReset':popup('Restart the fictional card?','<p>Clear this local exercise’s board and history. Your other teams, files and completion marks will stay.</p>'+wsControls(btn('Cancel','close'),btn('Restart card','loClear','primary')));return
 case 'loClear':state.localQueue={...localNew(),page:2};render();return
 }
 render(false)
 const target=document.querySelector('#loPage [data-action="'+el.dataset.action+'"]')
 if(target&&!target.disabled)target.focus({preventScroll:true})
 else document.querySelector('.loWorkBody')?.scrollIntoView({block:'nearest'})
}


