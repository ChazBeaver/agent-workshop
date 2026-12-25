engLessons.push(['eng:6','A task board for agents','Split a ticket into jobs, limit parallel work and run the board until a human decision is needed.'])
function enTicket(grad,v){
 const incident=grad?wsData.graduation:wsData.practice
 const draft=grad?[
  'Checkout timeouts · Incident 42',
  'From 09:13 to 09:16 UTC the load balancer recorded 19 HTTP 504s [A1]. All targets passed a health check [A2]. Two requests exceeded their deadline [E2].',
  v===1?'Database saturation caused the timeouts.':'Connections reached 98 of 100 [D1]. The timing overlaps the 504s, but missing traces [D2] prevent causal attribution. Compare connection waits and application deadlines. Check the earlier deployment [E1] separately.'
 ]:[
  'Pending checkout pods · EKS-17',
  'At 14:03 UTC two pods on revision 42 were Pending with insufficient CPU [E1]. Four older targets were healthy. Request errors and customer impact remain unknown [A1].',
  v===1?'Capacity provisioning failed.':'CPU requests doubled from 400m to 800m [E2]. Compare available node capacity and provisioning events to distinguish higher demand from a supply problem. Root cause remains open.'
 ]
 return ['# '+draft[0]+' · v'+v,'','## Impact and timeline',draft[1],'','## Assessment',draft[2],'','## Verification',incident.check,'','Fictional exercise. No infrastructure change or publication authorized.'].join('\n')
}
function enHandoff(b,grad){
 const ticket=enTicket(grad,b.version).split('\n')
 return '<article class="enTicket"><div class="eyebrow">Reviewed ticket · Draft only</div><h3>'+esc(ticket[0].slice(2))+'</h3>'+
 [2,5,8].map(index=>'<div><b>'+esc(ticket[index].slice(3))+'</b><p>'+esc(ticket[index+1])+'</p></div>').join('')+
 wsControls(btn('Save draft','enBTicket','','download'))+'</article>'
}
const enBoardTitles=['Ready','In progress','Waiting','Done']
function enFreshBoard(){
 return {status:'scope',wip:3,mode:2,fault:0,events:[],jobs:[],version:0,learned:-1}
}
function enBoardState(){
 const e=eng(),key=state.view==='ws'?'graduationBoard':'practiceBoard'
 return e[key]??=enFreshBoard()
}
function enPlan(grad){
 if(grad)return ws.graduation
 const t=wsNew()
 t.roles.find(r=>r.tool==='alb').name='Impact reader'
 return t
}
function enScope(grad){
 return grad?'I’ll use the coordinate-team skill to read the fictional EKS, load balancer and database packets, draft incident 42, and obtain independent reviews.':'I’ll use the EKS skill to compare the fictional checkout revisions and impact snapshot, draft a ticket, and collect three independent reviews.'
}
function enJob(b,id,name,owner,deps,accept,result){
 b.jobs.push({id,name,owner,deps,accept,result,status:'queued',version:b.version})
}
function enLog(b,id,event){b.events.push({step:b.events.length+1,id,event})}
function enDraftJobs(b,t,grad,deps){
 const v=++b.version,w=t.roles.find(r=>r.stage==='write'),draft='W'+v,roles=t.roles.filter(r=>r.stage==='review')
 enJob(b,draft,v===1?'Draft v1':'Revise to v'+v,w.name,deps,'Return one draft with evidence, impact and a recovery check.',enTicket(grad,v))
 const goals={facts:'Verify each causal claim against the packet.',coverage:'Check that every required observation is accounted for.',operations:'Require a measurable recovery check.'}
 roles.forEach((r,i)=>enJob(b,'R'+v+'-'+(i+1),wsLenses[r.lens]+' · v'+v,r.name,[draft],goals[r.lens]+' Return version and references.',b.fault&&v===2&&i===0?'Stale · v1':v===1&&r.lens==='facts'?'Revise · '+(grad?'D2 lacks a linked trace.':'E1 gives a symptom, not a provisioning cause.'):'Pass · v'+v+' · '+(grad?'E1–E2, A1–A2, D1–D2':'E1–E2, A1')))
 enJob(b,'G'+v,'Check all votes · v'+v,'Coordinator',roles.map((_,i)=>'R'+v+'-'+(i+1)),'Require every current verdict. Verify objections against the packet.','')
}
function enStart(b,t,grad){
 b.status='running'
 enLog(b,'Scope','Approved fictional reads and draft only · '+(grad?'coordinate-team':'investigate-eks')+' · '+enModes[b.mode]+' · WIP '+b.wip)
 const reads=t.roles.filter(r=>r.stage==='investigate'),incident=grad?wsData.graduation:wsData.practice
 reads.forEach((r,i)=>{
  const source=incident.sources[r.tool],ids=source.map(([id])=>id).join(', ')
  enJob(b,'T'+(i+1),'Read '+wsTools[r.tool],r.name,[],'Cite the approved snapshot IDs and identify missing evidence.',ids+' · '+source.map(([,s])=>s).join(' '))
 })
 const deps=reads.map((_,i)=>'T'+(i+1))
 if(b.mode===2){
  const id=grad?'D2':'E2'
  enJob(b,'Q1',grad?'Trace gap?':'Demand change?',grad?'Temporary trace expert':'Temporary CPU expert',deps.slice(),'Answer one question with '+id+'. No extra access.',grad?'D2 · No linked trace. Do not infer cause.':'E2 · Requests rose from 400m to 800m.')
  deps.push('Q1')
 }
 enDraftJobs(b,t,grad,deps)
}
function enLane(b,r){
 if(r.status==='done')return 3
 if(r.status==='active')return 1
 return r.deps.every(id=>b.jobs.find(j=>j.id===id)?.status==='done')?0:2
}
function enReviewClosed(b,r){return !r.id.startsWith('R')||b.jobs.some(k=>k.id==='G'+r.version&&k.status==='done')}
function enMove(b,t,grad,id){
 const r=b.jobs.find(x=>x.id===id)
 if(!r||b.status!=='running')return
 const lane=enLane(b,r)
 if(lane===0&&b.jobs.filter(k=>k.status==='active').length<b.wip){
  r.status='active';enLog(b,id,'Claimed by '+r.owner);return
 }
 if(lane!==1)return
 r.status='done'
 if(id.startsWith('G')){
  const votes=b.jobs.filter(j=>r.deps.includes(j.id))
  if(votes.some(v=>v.result.startsWith('Stale'))){
   b.status='escalated';r.result='Stale verdict. Keep v2 unverified and contact the incident lead.'
  }else if(votes.some(v=>v.result.startsWith('Revise'))){
   if(b.version>=t.rounds){b.status='escalated';r.result='Review limit reached. Escalate the unresolved claim.'}
   else {r.result='Verified objection. Revise and collect fresh votes.';enDraftJobs(b,t,grad,[id])}
  }else {r.result='All reviews apply to v'+b.version+'. Human decision required.';b.status='handoff'}
 }
 enLog(b,id,id.startsWith('W')?'Draft v'+r.version+' frozen for independent review.':enReviewClosed(b,r)?r.result:'Independent verdict sealed')
 if(id.startsWith('G'))for(const vote of b.jobs.filter(v=>r.deps.includes(v.id)))enLog(b,vote.id,vote.result)
}
function enAuto(b,t,grad,one=false){
 for(let step=0;step<100&&b.status==='running';step++){
  const active=b.jobs.filter(j=>enLane(b,j)===1),ready=b.jobs.find(j=>enLane(b,j)===0)
  const next=active.length<b.wip&&ready?ready:active[0]
  if(!next){b.status='escalated';enLog(b,'Stop','No runnable task. Check dependencies.');break}
  enMove(b,t,grad,next.id)
  if(one)break
 }
}
function enBoardPacket(b,grad){
 return {simulation:true,goal:enScope(grad),strategy:enModes[b.mode],reviewLimit:enPlan(grad).rounds,workInProgressLimit:b.wip,status:b.status,draftVersion:b.version,
  jobs:b.jobs.map(({result,...r})=>({...r,result:r.status==='done'?(enReviewClosed(b,r)?result:'Sealed'):null})),history:b.events}
}
function enBoardAction(act,x,el){
 const b=enBoardState(),grad=state.view==='ws',t=enPlan(grad),n=Number(x)
 switch(act){
 case 'enBMode':if(['paused','scope'].includes(b.status))b.mode=n*2;break
 case 'enBFault':if(['paused','scope'].includes(b.status))b.fault=n;break
 case 'enBWip':if(['paused','scope'].includes(b.status))b.wip=n+1;break
 case 'enBDeny':if(b.status==='scope'){enLog(b,'Scope','Withheld · zero workers started');b.status='paused'}break
 case 'enBApprove':if(['scope','paused'].includes(b.status))enStart(b,t,grad);break
 case 'enBMove':enMove(b,t,grad,x);break
 case 'enBAuto':case 'enBStep':enAuto(b,t,grad,act==='enBStep');break
 case 'enBRelease':{
  const job=b.jobs.find(j=>j.id===x)
  if(job?.status==='active'&&b.status==='running'){job.status='queued';enLog(b,x,'Worker stopped. Claim released after confirming no side effects.')}
  break}
 case 'enBFinish':if(b.status==='handoff'){b.status=n?'mock':'draft';enLog(b,'Human',n?'Approved a local mock receipt for v'+b.version+'. No request sent.':'Kept v'+b.version+' as a private draft.')}break
 case 'enBLearn':if(b.learned===1)break;b.learned=n;if(n===1)enLog(b,'Learning',b.status==='escalated'?'Test a stale or incomplete review before handoff.':'Replay an unsupported cause and require a corrected draft.');break
 case 'enBTicket':if(['handoff','draft','mock'].includes(b.status))download(enTicket(grad,b.version),(grad?'incident-42':'eks-17')+'-v'+b.version+'.md','text/markdown');return
 case 'enBLog':enJson(enBoardPacket(b,grad),grad?'incident-board':'eks-board');return
 case 'enBReset':popup('Restart this board?','<p>Replace this board and its event history with a fresh exercise. Your teams and other lessons will stay.</p>'+wsControls(btn('Cancel','close'),btn('Restart board','enBNew','primary')));return
 case 'enBNew':Object.assign(b,enFreshBoard());break
 }
 save()
 const open=$('enHistory')?.open
 $('enBoard').outerHTML=enBoard(grad)
 if(open&&$('enHistory'))$('enHistory').open=true
 const target=document.querySelector('#enBoard [data-action="'+el.dataset.action+'"]')||$('enBoardStatus')
 target?.focus({preventScroll:true})
 if(['enBAuto','enBApprove','enBFinish','enBNew'].includes(act)||b.status==='handoff'||b.status==='escalated')$('enBoard').scrollIntoView({block:'start'})
}
function enBoard(grad=false){
 const b=enBoardState(),t=enPlan(grad),count=b.jobs.filter(j=>j.status==='active').length,done=b.jobs.filter(j=>j.status==='done').length,
 scope=['scope','paused'].includes(b.status),active=b.status==='running',privateDraft=b.status==='draft',bad=b.status==='escalated',handoff=b.status==='handoff'
 const label=({scope:'Awaiting scope approval',paused:'Paused · no work started',running:'Work in progress',handoff:'Draft ready for a decision',draft:'Private draft retained',mock:'Mock receipt saved locally',escalated:'Escalated · no release'})[b.status]
 const stages=scope?'<div class="enSet"><div><b>Staffing</b>'+enTabs(['Fixed team','Hybrid'],'enBMode',b.mode?1:0)+'<p class="enFine">'+(b.mode?'Add one temporary expert to check '+(grad?'the missing trace.':'the CPU change.'):'Keep the extra check with the existing readers.')+'</p></div><div><b>Active task limit</b>'+enTabs(['1','2','3'],'enBWip',b.wip-1)+'<p class="enFine">Ready work waits when all slots are full.</p></div><div><b>Review outcome</b>'+enTabs(['Normal','Stale vote'],'enBFault',b.fault)+'<p class="enFine">Try a v1 verdict on v2.</p></div></div>'+
 '<blockquote>'+enScope(grad)+' I’ll stop after '+t.rounds+' review rounds or earlier if a required check fails. No live operations.</blockquote>'+
 wsControls(btn('Approve scope','enBApprove','primary','play'),btn('Withhold','enBDeny','','',''+(b.status==='paused'?'disabled':''))):
 (active?'<p class="enFine">Choose a card or let the coordinator work until a decision is needed. Release a claim to simulate a stopped worker. Confirm no side effects before retrying.</p>'+
 wsControls(btn('Run to decision','enBAuto','primary','play'),btn('One step','enBStep','','right')):handoff?
 enHandoff(b,grad)+'<p>This rehearsal can issue a local receipt. A real ticket needs approval for its version and destination. Infrastructure changes are separate.</p>'+
 wsControls(btn('Keep draft','enBFinish:0','primary','check'),btn('Approve mock publication','enBFinish:1')):
 (bad?'':enHandoff(b,grad))+'<p>'+(bad?'A required check failed. Send the incident lead the draft, evidence and reason. A majority cannot approve it.':privateDraft?'You stopped at the requested draft. No external system was contacted.':'The simulated publisher recorded v'+b.version+' locally. No ticket or infrastructure change occurred.')+'</p>'+
 '<h3>What will you carry forward?</h3>'+engChoices(['Always trust the majority.',bad?'Add a stale-verdict test that must block release.':'Add a test that a claim without causal evidence goes back for revision.'],'enBLearn',b.learned,1)+
 (b.learned===-1?'':wsReport(b.learned===1?'Test saved to the event history. Compare the next run against the same acceptance rule.':'One missing or invalid verdict can leave a critical gap. Try again.',b.learned===1)))
 return '<section class="card enBoard" id="enBoard"><div class="enTop"><h3>'+(grad?'Incident 42 · Your team':'EKS-17 · Checkout rollout')+'</h3><span class="tag">Offline rehearsal</span></div>'+
 '<div id="enBoardStatus" aria-live="polite" tabindex="-1"><strong>'+label+'</strong>'+(scope?'':'<span>'+count+' / '+b.wip+' active · '+done+' / '+b.jobs.length+' done · '+enModes[b.mode]+'</span>')+'</div>'+stages+
 (scope?'':(active?'':'<details class="enFinished"><summary>Inspect all '+done+' completed jobs</summary>')+'<div class="enBoardGrid">'+enBoardTitles.map((title,i)=>{
  if(!active&&i!==3)return ''
  const jobs=b.jobs.filter(r=>enLane(b,r)===i)
  return '<section class="enLane"><div><b>'+title+'</b> <span>'+jobs.length+'</span></div>'+jobs.map(r=>{
   const result=enReviewClosed(b,r)?r.result:'Verdict sealed until the gate opens.'
   return '<article><div class="enFine">'+r.id+' · '+esc(r.owner)+'</div><strong>'+r.name+'</strong>'+
    (i===2?'<small>Needs '+r.deps.filter(d=>b.jobs.find(a=>a.id===d)?.status!=='done').join(' · ')+'</small>':'')+
    '<details><summary>'+(i===3?'Result':'Done when')+'</summary><p>'+esc(i===3?result:r.accept)+'</p></details>'+
    (i<2&&active?btn(i?'Finish':count<b.wip?'Claim':'Limit reached','enBMove:'+r.id,i?'primary':'','',''+(!i&&count>=b.wip?'disabled':''))+(i?textbtn('Release claim','enBRelease:'+r.id):''):'')+'</article>'
  }).join('')+'</section>'
 }).join('')+'</div>'+(active?'':'</details>'))+
 (b.events.length?'<details id="enHistory"><summary>Handoff history · '+b.events.length+' events</summary><ol>'+b.events.map(v=>'<li><b>'+esc(v.id)+'</b> · '+esc(v.event)+'</li>').join('')+'</ol></details>':'')+
 wsControls(b.events.length?btn('Save board JSON','enBLog','','download'):'',textbtn('Restart board','enBReset','reset'))+'</section>'
}
function enBoardLesson(){
 return engIntro(6,'The incident ticket tells a human what happened. The task board tells each worker what to do next. Approve one scope, then watch the board coordinate the rest.')+
 enBoard()+card('What makes this more useful than a to-do list?',enDiagram([['Approved request'],['Evidence|Impact'],['One draft'],['Facts|Gaps|Recovery'],['Revise or hand off']],-1,'')+
 '<p><strong>Try a limit of one.</strong> Claim a task and see why the next worker must wait. Release its claim, reload the page and resume. Then try three slots and a stale vote. The old review must stop the handoff.</p>'+
 '<details><summary>What belongs on each work item?</summary>'+wsTable([
 ['Owner','One worker claims a job. Give the job a stable ID.'],['Dependencies','List the IDs and input version required before starting.'],['Definition of done','Name the required evidence, output and acceptance check.'],['Recovery','Record attempts, stop reason and the next owner. Check for side effects before retrying.'],['Audit trail','Record transitions, references, verdict versions and explicit approvals.']
 ],['Field','Purpose'])+'</details>'+
 '<details><summary>When would I use a real issue tracker?</summary><p>Use a checklist for one short task. Use a board when work spans sessions, owners or approvals. Keep internal jobs under one parent incident so reviewers do not create duplicate customer tickets.</p><p>Start with a Python controller and a local SQLite queue. Claim work in a transaction, expire abandoned claims and reject late results by claim ID and draft version. Set time, retry and cost limits. For an uncertain external write, reconcile its request key before retrying. Add a tracker integration when another team needs the shared view.</p><p>This board is a single-browser simulation. It demonstrates states and handoffs. A shared system also needs access controls, durable storage and safe concurrent claims.</p></details>')+
 tip('<strong>Automate the handoff.</strong> When a worker finishes, validate its result and release only jobs whose prerequisites are satisfied. Stop at a human decision or a failed check. Keep reviewer messages private until all votes arrive.')
}

