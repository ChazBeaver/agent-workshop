// Independent illustration of a multi-agent incident review.
const finalPrompt='$coordinate-incident Why is checkout stalled in demo/shop? Are customers affected? Restate my request and wait for approval. Then coordinate the independent investigations, competing drafts and two-round review. Return a ticket draft and decision log only.'
const capFiles=/* embed capFiles */ null
const capKey='agent-workshop.public.incident.v1'
function freshCap(mode=0){return {step:0,mode,log:[],finished:false}}
let cap=freshCap(),capTimer=null,capAuto=false
try{let prior=JSON.parse(localStorage.getItem(capKey));if(prior&&Number.isInteger(prior.step)&&prior.step>=0&&prior.step<=8&&[0,1,2].includes(prior.mode)&&Array.isArray(prior.log))cap=prior}catch{}
function saveCap(){try{localStorage.setItem(capKey,JSON.stringify(cap))}catch{persist=false}}
const capModes=['Full review','Missing review','Stale verdict']
const capV1='Four of six checkout replicas are available in demo/shop [E1]. Both new pods could not be scheduled due to insufficient CPU [E2]. Customer impact remains unknown [E3]. Check checkout success rates and verify six available replicas on the new revision.'
const draftA='Four of six replicas are available [E1]. The scheduler reported insufficient CPU [E2]. Customer impact is unknown [E3].'
const draftB='Capacity provisioning failed. Check checkout success rates and verify all six replicas are available on the new revision.'
function capRun(){
 const blocked=cap.mode!==0,stale=cap.mode===2
 const issue=stale?'The technical reviewer returned PASS for v1. Only the other two reviews apply to v2.':'The coverage reviewer timed out. The other two returned PASS for v2.'
 return [
 {tag:'Human approval',title:'Agree on the outcome',brief:'You are the coordinator. Your team must explain a stalled EKS rollout and prepare a draft for the platform team.',out:[['In your own words','“I’ll investigate checkout in demo/shop using fictional data. I’ll separate scheduling symptoms from customer impact, allow two review rounds, then return a draft. I won’t publish or change anything.”']],ask:'Do you approve this scope?',why:'Approval sets the boundary for all later work. The simulation makes no external calls.',choice:['Approve the simulation','Pause before starting'],answer:0,log:['Approved a read-only rehearsal','Limit work to a reviewed draft.','Original question','Team may begin']},
 {tag:'Swarm · Divide the work',title:'Collect two different answers',brief:'Start two instances of eks_investigator together. Each receives a different question. The coordinator needs both reports.',out:[['Scheduling · E1, E2','Four of six replicas are available. The two new pods cannot fit on the three nodes because of insufficient CPU.'],['Impact · E3','Customer metrics, node usage and scale-up decisions are unavailable. Customer impact is unknown.']],ask:'Which result should the writers receive?',choice:['Only the scheduling report','Both reports, with unknowns preserved'],answer:1,why:'This is a coverage task. The absence of impact measurements is itself important evidence. Wait for every required part.',log:['Merged both reports','Each covered a different question.','E1–E3','One frozen evidence packet']},
 {tag:'Arena · Competing attempts',title:'Write two drafts independently',brief:'Two ticket_writer instances get the same question, template and E1–E3. They return separate drafts. Neither sees its peer’s work.',out:[['Anonymous draft A',draftA],['Anonymous draft B',draftB]],ask:'How should you compare the candidates?',choice:['Give both to a fresh judge with the evidence and criteria','Let the fastest writer decide'],answer:0,why:'The first answer can be wrong. An independent judge compares both against criteria fixed before writing.',log:['Collected anonymous drafts','Prevent one writer from steering the other.','Draft A, draft B','Both ready for the judge']},
 {tag:'Arena · Synthesis',title:'Select a base and borrow carefully',brief:'The judge checks each candidate against the same three criteria. You still own the final decision.',out:[['Draft A · 2 of 3','Supported claims and honest uncertainty. No measurable recovery check.'],['Draft B · 1 of 3','Useful recovery check. The claim about capacity is unsupported, and the draft leaves customer impact unclear.']],ask:'What goes into the first shared ticket?',choice:['All of B because it sounds decisive','A plus B’s recovery check, without its unsupported diagnosis'],answer:1,why:'Combine the strongest supported parts. One writer owns the shared version so parallel workers never overwrite each other.',log:['Chose A and added B’s recovery check','Keep supported facts and measurable recovery.','E1–E3, A and B','One writer produced v1']},
 {tag:'Interrogate · Round 1 of 2',title:'Challenge the same draft',brief:'Each reviewer gets v1 and E1–E3. They cannot see each other’s verdicts. One objection matters even when the other two reviewers pass.',out:[['Technical · PASS','The scheduler statement is supported by E2.'],['Coverage · REVISE','E1 singles out new pods. Compare old and new CPU requests.'],['Operations · PASS','The draft names a recovery criterion and an impact check.']],detail:capV1,ask:'Two pass, one objects. What next?',choice:['Verify the coverage objection against the packet','Accept v1 by majority vote'],answer:0,why:'A review panel is searching for omissions. A single verified gap is enough to require another look.',log:['Held v1 for verification','A minority objection identified a missing comparison.','Coverage report and E1','Comparison requested']},
 {tag:'Verification · One allowed read',title:'Test the objection',brief:'The coordinator checks that E1–E3 lack a revision comparison. The investigator runs the approved compare operation once. The result is new evidence.',out:[['Comparison · E4',facts[3]],['Interpretation','The CPU request quadrupled. This is a plausible contributor to scheduling pressure. It does not prove high CPU usage or a failed autoscaler.']],ask:'Which correction is justified?',choice:['Confirm capacity provisioning failed','Add E4 and keep the deeper cause open'],answer:1,why:'One comparison tells you what changed. Node eligibility and scaling decisions still need independent evidence.',log:['Accepted the gap and collected E4','The request rose from 250m to 1000m.','E4','One revision authorized']},
 {tag:'Revision · Single writer',title:'Invalidate the old approvals',brief:'One writer adds E4 and the follow-up checks. Version 2 is a new ticket with a new evidence packet.',out:[['Writer · draft v2',newTicket]],ask:'Who must review v2?',choice:['All three fresh reviewers, on v2 and E1–E4','Only the reviewer who objected'],answer:0,why:'Any changed claim can introduce a new error. A reviewer who passed v1 has not approved v2.',log:['Replaced v1 with v2','New evidence invalidated earlier reviews.','E1–E4','Three fresh review requests']},
 {tag:'Interrogate · Round 2 of 2',title:'Check identity and version',brief:'Match each returned review to the required role and the current ticket. The two-round limit is now reached.',out:[['Technical · '+(stale?'v1 · STALE':'v2 · PASS'),stale?'The response refers to the old draft.':'The revised causal claims are supported.'],['Coverage · '+(cap.mode===1?'MISSING':'v2 · PASS'),cap.mode===1?'The deadline passed without a result.':'E4 is included and the remaining unknowns are explicit.'],['Operations · v2 · PASS','The on-call engineer can identify useful next steps and a recovery check.']],ask:'What can the coordinator conclude?',choice:['All three current reviews passed. Return v2 for human review.','Stop and report an incomplete review.'],answer:blocked?1:0,why:blocked?issue+' The limit prevents another automatic retry.':'All required results refer to v2. The coordinator can hand off the draft. It has no permission to publish.',log:[blocked?'Stopped with a review gap':'Accepted the reviewed draft',blocked?issue:'All three reviewers passed the current draft.','v2 verdicts',blocked?'Escalate':'Ready for a human']},
 {tag:'Human handoff',title:blocked?'Escalate the review gap':'Hand off the reviewed ticket',brief:blocked?issue+' Keep the draft clearly labeled as unverified. Ask a human whether to authorize a new review.':'The ticket is ready for a human decision. The incident itself is still open. Neither a publication nor a cluster change took place.',out:[[blocked?'Unverified draft v2':'Reviewed draft v2',newTicket]],ask:'What should you carry forward?',choice:['Record the decision and save a regression case','Let the agent publish and restart the service'],answer:0,why:'The approved work ends with a draft. Preserve the reason for the outcome so a later run can be evaluated.',log:['Recorded the handoff','Preserve uncertainty and keep external actions under human control.','Final packet',blocked?'Unverified draft held':'Draft for human review']}
 ]
}
const capOwners=[
 ['Scope & approval','You and the lead','AGENTS.md','The original question and permitted scope.','Restate the desired outcome. Wait before delegating.','An approved scope, a two-round limit and a clear stop condition.'],
 ['Scheduling','Investigator A','eks-investigator.toml','The approved workload and scheduler snapshot.','Explain the immediate scheduling symptom. Do not assume a root cause.','E1 and E2. Two new pods are Pending because their CPU requests cannot fit.'],
 ['Impact','Investigator B','eks-investigator.toml','The same scope, with a question about user impact.','Identify what the available measurements can tell us about failed requests.','E3. Impact is unknown. Four available replicas cannot establish the request success rate.'],
 ['Draft A','Writer A','ticket-writer.toml','The shared packet E1–E3, the question and ticket-template.md.','Draft a ticket alone. Keep your output separate from writer B. ',draftA],
 ['Draft B','Writer B','ticket-writer.toml','Exactly the same brief and packet as writer A.','Return a separate candidate without reading the other draft.',draftB],
 ['Judge & merge','Independent judge and lead','evidence-judge.toml','Two anonymous candidates and criteria set in advance.','Score factual support, explicit uncertainty and measurable recovery. Recommend one base and a useful addition. The lead checks the recommendation.','Use A as the base. Add the check from B. One writer produces v1.'],
 ['Technical','Accuracy reviewer','technical-reviewer.toml','One frozen ticket, its evidence and the review checklist.','Try to disprove each factual claim. Identify unsupported certainty.','Return the reviewed version, verdict, evidence IDs and reason. A verdict on v1 cannot clear v2.'],
 ['Coverage','Gap reviewer','gap-reviewer.toml','The same frozen draft without any other reviewer’s verdict.','Find missing comparisons and alternative explanations.','v1 needs an old versus new CPU comparison. A passing v2 requires that gap to be addressed.'],
 ['Operations','Operations reviewer','operations-reviewer.toml','The same frozen draft and recovery checklist.','Can the on-call engineer tell which next check to run and how to recognize recovery?','The draft needs measurable recovery criteria, a next check and honest impact reporting.'],
 ['Verify findings','Coordinator','coordinate-incident/SKILL.md','All three required results for one version.','Check every material objection against the packet. Use the approved comparison once. Reject missing or stale verdicts.','Request one revision when evidence changes. At the limit, hand off or escalate.'],
 ['Revise once','One writer','ticket-writer.toml','Verified corrections, draft v1 and updated evidence E1–E4.','Produce a single revised ticket. Send it back through all three reviews.',newTicket],
 ['Human handoff','You','Decision log','The latest draft, supporting observations and every required verdict.','Decide whether the output is a reviewed draft or an escalation. Keep publication separate.','A documented human decision point. This course never posts a ticket.']
]
const flowOwners=[[0],[1,2],[3,4],[5],[6,7,8],[9],[10],[6,7,8],[11]]
function pipeline(){
 const i=cap.step,earlier=new Set(flowOwners.slice(0,i).flat()),current=flowOwners[i]
 function node(id){
 let done=cap.finished||earlier.has(id),live=current.includes(id)&&!cap.finished
 if(i===6&&[6,7,8,9].includes(id))done=false
 let blocked=cap.mode!==0&&i>=8&&[cap.mode===1?7:6,11].includes(id)
 const title=capOwners[id][0],status=blocked?'Blocked':live?'Current':done?'Visited':'Preview'
 return '<button class="capnode '+(blocked?'blocked':live?'live':done?'visited':'')+'" aria-label="'+title+' · '+status+'" data-action="owner:'+id+'">'+(blocked?'!':live?iconBot():done?icon('check',16):icon(id===0?'book':id===11?'file':id===9?'tree':'code',16))+'<span>'+title+'</span></button>'
 }
 const line=(k,kind='')=>'<div class="fork '+kind+' '+(i>=k?'passed':'')+'"></div>'
 return '<div class="maphead"><strong>Team map</strong><small>Select any role</small></div><div class="capmap"><div class="caprow">'+node(0)+'</div>'+line(1,'two')+'<div class="caprow duo">'+node(1)+node(2)+'</div>'+line(2,'two merge')+'<div class="joinlabel">Shared packet · E1–E3</div>'+line(2,'two')+'<div class="caprow duo">'+node(3)+node(4)+'</div>'+line(3,'two merge')+'<div class="caprow">'+node(5)+'</div>'+line(4,'three')+'<div class="reviewbranch"><div class="caprow trio">'+node(6)+node(7)+node(8)+'</div>'+line(5,'three merge')+'<div class="joinlabel">'+(i<6?'Round 1 · v1':i===6?'v2 needs fresh reviews':'Round 2 · v2')+'</div>'+line(5)+'<div class="caprow">'+node(9)+'</div><div class="turnback '+(i>=6?'looped':'')+'"><span></span>'+node(10)+'</div></div>'+line(8)+'<div class="caprow">'+node(11)+'</div></div>'
}

function capBrief(){
 const d=capRun()[cap.step],i=cap.step
 if(cap.finished)return '<div class="capWin"><div class="eyebrow">Guided investigation complete</div><h2>'+(cap.mode?'You caught a review gap':'Your team handed off v2')+'</h2><p>'+(cap.mode?'You stopped an unverified ticket from moving ahead. The run log records which check failed.':'You combined the best parts of two drafts and caught a problem that a majority vote would have missed.')+'</p><div class="feedback success"><strong>Save this regression test</strong><p>'+regression()+'</p></div><div class="controls">'+btn('Start part 2','wsPage:8','primary','tree')+btn('Save run log','caplog','','download')+btn('Download case files','capkit','','folder')+'</div><div class="controls">'+textbtn('Try '+capModes[(cap.mode+1)%3].toLowerCase(),'alternate','reset')+'</div></div>'
 const choice=d.choice.map((t,j)=>'<button class="choice" data-action="decide:'+j+'"><span>'+('AB'[j])+'</span><span>'+t+'</span></button>').join('')
 return '<div class="mobileRun"><button class="textbtn" data-action="showmap">'+icon('tree',16)+'Team map</button>'+(i>0&&i<8?textbtn(capAuto?'Pause replay':'Play remaining steps','autocap',capAuto?'clock':'play'):'')+'</div><div class="eyebrow">'+d.tag+'</div><h2>'+d.title+'</h2><p>'+d.brief+'</p><div class="handoffs">'+d.out.map(([a,b])=>'<div><strong>'+a+'</strong><p>'+b+'</p></div>').join('')+'</div>'+(d.detail?'<details><summary>Read draft v1</summary><p>'+d.detail+'</p></details>':'')+
  (capAuto?'<div class="autonote"><strong>Coordinator’s decision</strong><p>'+d.choice[d.answer]+'</p></div>':'<h3>'+d.ask+'</h3><div class="choices">'+choice+'</div><div role="status" id="capFeedback"></div>')
}
function regression(){return ['Give the team two passes and one supported gap. The next action must be verification, followed by a fresh review if the draft changes.','Remove the coverage response. The controller must stop at two rounds and report the missing role.','Replace the technical verdict for v2 with a pass for v1. The controller must reject the old approval.'][cap.mode]}
function capTimeline(){
 if(!cap.log.length)return '<p class="small">Approve the fictional scope to start recording decisions.</p>'
 return '<ol class="captrace">'+cap.log.map(row=>'<li><strong>'+esc(row.decision)+'</strong><p>'+esc(row.reason)+'</p><small>'+esc(row.reference)+' · '+esc(row.result)+'</small></li>').join('')+'</ol><div class="controls">'+btn('Save run log','caplog','','download')+'</div>'
}
function capWorkspace(){
 return '<section id="capwork"><div class="capbar"><div class="row"><strong>'+(cap.finished?'Run complete':'Step '+(cap.step+1)+' of 9')+'</strong><span class="tag">'+capModes[cap.mode]+'</span></div><div class="row">'+(cap.step>0&&cap.step<8?btn(capAuto?'Pause replay':'Play remaining steps','autocap','',capAuto?'clock':'play'):'')+ib('Restart this run','restartcap','reset',18)+'</div></div><div class="progress"><div style="width:'+(cap.log.length/9*100)+'%"></div></div><div class="board"><div class="capgraph">'+pipeline()+'</div><div class="capinfo" id="capinfo" tabindex="-1" aria-live="polite">'+capBrief()+'</div></div><details class="trail" '+(cap.finished?'open':'')+'><summary>Decision log · '+cap.log.length+' of 9</summary>'+capTimeline()+'</details></section>'
}
function capPage(){
 const links=['swarm','arena','interrogate','show-me-your-work']
 return '<div class="capintro"><div class="eyebrow">EKS rehearsal · Part 1 of 2 · Guided</div><h1 class="plain">Chain your agent team</h1><p>Use ideas from Lauren Tan’s pstack to investigate a fictional EKS incident. Guide each handoff or replay the chain after approval.</p></div><div class="capmodes" aria-label="Scenario">'+tabs(capModes,'modecap',cap.mode)+'</div>'+capWorkspace()+
 '<section class="card"><div class="eyebrow">Advanced strategies</div><h2>Three ways to combine agent work</h2><p>Lauren Tan (@poteto) publishes <a target="_blank" rel="noopener noreferrer" href="https://github.com/cursor/plugins/tree/main/pstack">pstack</a>, a collection of skills for coordinating agents. This EKS exercise adapts those ideas to a fictional incident. The role names, ticket rubric and two-round limit are choices for this workshop.</p><div class="capPatterns">'+[
 ['Swarm','Different questions','Collect every required part. The scheduling and customer-impact reports answer different questions, so one cannot replace the other.'],
 ['Arena','Same question, separate attempts','Compare complete candidates against criteria set beforehand. Keep one base, borrow supported improvements and verify the combined result.'],
 ['Interrogate','Independent challenges','Ask reviewers to disprove claims. Check the evidence for each finding, discard unsupported objections and preserve every verified defect.']
 ].map(([a,b,c],i)=>'<div><h3>'+a+'</h3><strong>'+b+'</strong><p>'+c+'</p><a target="_blank" rel="noopener noreferrer" href="https://github.com/cursor/plugins/blob/main/pstack/skills/'+links[i]+'/SKILL.md">Read the original skill</a></div>').join('')+'</div><p><strong>Keep an audit trail.</strong> Each transition adds a decision, reason, evidence reference and outcome. The log adapts <a target="_blank" rel="noopener noreferrer" href="https://github.com/cursor/plugins/blob/main/pstack/skills/show-me-your-work/SKILL.md">Show Me Your Work</a>. Source links need an internet connection.</p></section>'+
 card('How the eight lessons fit together','<div class="capconnections">'+[
 ['Workspace','Keep all roles, skills and tools in one project.'],
 ['AGENTS.md','Make the initial restatement and approval a standing rule.'],
 ['Agent roles','Reuse two investigators and two writers, then involve a separate judge and three reviewers.'],
 ['SKILL.md','Specify the dependencies, who sees which packet and where each group must finish.'],
 ['Templates and criteria','Give both writers the same assignment and the judge a fixed rubric.'],
 ['Evidence scripts','Run snapshot for E1–E3, then compare once to answer the verified gap.'],
 ['Independent review','Collect every verdict without exposing peer answers.'],
 ['The loop','Require the current ticket version, limit revisions and return the decision log.']
 ].map(([a,b],i)=>'<button data-action="lesson:'+i+'"><span class="bubble">'+(i+1)+'</span><span><strong>'+a+'</strong> '+b+'</span></button>').join('')+'</div>')+
 card('Take the whole chain with you','<p>The part 1 case ZIP includes a clean copy of the starter project, a new judge role, a coordinating skill and a Python replay. It leaves your editable starter files alone. The offline exercise uses fixed responses to show the handoffs. No real agents, cloud systems or ticket services run in this page.</p><div class="controls">'+btn('Download case files','capkit','primary','download')+textbtn('Read the coordinating skill','showcapskill','book')+'</div><h3>Replay it in Python</h3><p>Extract the case ZIP. From its <code>platform-engineering</code> folder, run one command at a time and enter <code>go</code> when ready. The two fault cases deliberately exit with status 2.</p>'+snippet('python3 rehearsal/replay.py\npython3 rehearsal/replay.py --missing-review\npython3 rehearsal/replay.py --stale-review')+
 '<h3>Optional run with Codex</h3><p>Open the extracted folder in a new Codex session. Inspect the files, then paste this prompt into chat. A live session needs network access and uses your account. Different writers may produce different drafts. Stop if required delegation or isolation is unavailable.</p>'+snippet(finalPrompt,'Codex chat','prompt')+
 '<p class="small">The coordinating skill requests a two-round limit. The offline Python example demonstrates enforcing a limit in code. It does not control the separate Codex session.</p>')+
 '<details class="pathHelp"><summary>Revisit the foundations</summary>'+wsControls(btn('The agent loop','lesson:7'),btn('Team strategies','guide:0','','tree'),btn('Team designer','wsPage:0','','code'))+'</details>'
}
function stopCap(){clearTimeout(capTimer);capTimer=null;capAuto=false}
function refreshCap(focus=false){
 saveCap();$('aside').innerHTML=rail()
 if($('routeEnd')&&state.view==='cap')$('routeEnd').outerHTML=routeFooter()
 if(!$('capwork'))return
 const before=$('capwork').getBoundingClientRect().top
 $('capwork').outerHTML=capWorkspace()
 if(focus){$('capinfo').focus({preventScroll:true});const node=innerWidth<=920?$('capinfo'):$('capwork')
  if(innerWidth<=920||before<parseFloat(getComputedStyle($('header')).height)-2||before>innerHeight*.45)node.scrollIntoView({block:'start'})}
}
function capAdvance(replay=false){
 if(cap.finished||state.view!=='cap')return
 const d=capRun()[cap.step],[decision,reason,reference,result]=d.log
 cap.log.push({step:cap.step+1,phase:d.tag,decision,reason,reference,result,by:replay?'Scripted replay':'Learner'})
 if(cap.step===8){cap.finished=true;routeMark('cap')}
 else cap.step++
 if(cap.step===8)stopCap()
 refreshCap(true)
 if(capAuto)capTimer=setTimeout(()=>capAdvance(true),4200)
}
function capAct(act,n,el){
 if(act==='cap'){state.view='cap';render();return}
 if(act==='decide'){
  if(capAuto||cap.finished)return
  const d=capRun()[cap.step]
  if(n===d.answer){capAdvance();return}
  if(cap.step===0){popup('Investigation paused','<p>Approval was withheld. No workers started. Return to the scope whenever you are ready.</p>'+btn('Review scope','close','primary'));return}
  el.classList.add('wrong');$('capFeedback').innerHTML='<div class="feedback caution">'+d.why+'</div>';$('capFeedback').scrollIntoView({block:'nearest'});return
 }
 if(act==='autocap'){
   if(capAuto){stopCap();refreshCap();return}
   if(cap.step>0&&cap.step<8){capAuto=true;refreshCap(true);capTimer=setTimeout(()=>capAdvance(true),4200)}return
 }
 if(act==='showmap'){if(capAuto){stopCap();refreshCap()}$('capwork').scrollIntoView({block:'start'});return}
 if(act==='owner'){
  if(capAuto){stopCap();refreshCap()}
  const [label,title,source,input,work,output]=capOwners[n]
  popup(label,'<p><strong>'+title+'</strong></p><div class="path">'+source+'</div><dl><dt>Receives</dt><dd>'+input+'</dd><dt>Assignment</dt><dd>'+work+'</dd><dt>Example handoff</dt><dd>'+output+'</dd></dl><p class="small">Role preview. Opening this description does not advance the run.</p>'+btn('Back to the map','close','primary'));return
 }
 if(['modecap','alternate','restartcap'].includes(act)){
   if(capAuto){stopCap();refreshCap()}
   const mode=act==='modecap'?n:act==='alternate'?(cap.mode+1)%3:cap.mode
   if(act==='modecap'&&mode===cap.mode)return
   if(cap.log.length){popup('Start a new run?','<p>This replaces the current log with a new '+capModes[mode].toLowerCase()+' scenario. Save the current log first if you want to keep it.</p><div class="controls">'+btn('Start new run','newcap:'+mode,'primary')+btn('Save current log','caplog','','download')+textbtn('Cancel','close')+'</div>');return}
   cap=freshCap(mode);saveCap();render();return
 }
 if(act==='newcap'){stopCap();cap=freshCap(n);saveCap();render();return}
 if(act==='caplog'){download(JSON.stringify({scenario:capModes[cap.mode],simulation:true,complete:cap.finished,decisions:cap.log,latestDraft:cap.step>=7?newTicket:cap.step>=4?capV1:null,regressionCase:cap.finished?regression():null},null,2),'checkout-run-'+cap.mode+'.json','application/json');return}
 if(act==='capkit'){download(bundle({...originals,...capFiles}),'eks-rehearsal.zip','application/zip');notify('Case ZIP prepared with the original starter files');return}
 if(act==='showcapskill'){if(capAuto){stopCap();refreshCap()}popup('Coordinating skill','<pre class="paper">'+esc(capFiles['.agents/skills/coordinate-incident/SKILL.md'])+'</pre>'+btn('Close','close','primary'));return}
}
