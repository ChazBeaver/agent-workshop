const wsData=/* embed wsData */ null;
const wsCases=/* embed wsCases */ null;
const wsController=/* embed wsController */ null;
const wsTests=/* embed wsTests */ null;
const wsCollector=/* embed wsCollector */ null;

// The builder has its own storage so it never changes the starter files or course progress.
const wsKey='agent-workshop.public.builder.v1'
const wsNames=['Team designer','Python controller','Agent context','Tool integration','Evaluations','Debug a run','Models & cost','Production readiness','Independent investigation']
const wsIntros=[
'Choose a role in the diagram, edit its job and connect its inputs. Rehearse the handoffs with fictional data, then take the team home as a Python project.',
'Build a controller in six steps. Each excerpt comes from the runnable controller.py in your team export.',
'Follow one packet from a specialist to the writer and reviewers. Decide what each worker needs to know and what it should never receive.',
'Give a worker the smallest useful capability. Try a request against your team’s read policy, then compare four ways to expose that capability.',
'Use the same incidents every time you change the team. A good test checks how the team reached a decision as well as where it stopped.',
'Replay a failure one handoff at a time. Look for the first broken contract, then follow the decision it caused.',
'Choose where to spend model effort. Compare a routine run with a run that uses every retry and review round.',
'Plan which actions can run unattended and which require a person. Rehearse the failure paths before connecting real services.',
'Apply what you learned in part 1 to a new incident. Start with a ticket writer and build your own team. You get the observations and acceptance criteria. The design is yours.'
]
const wsStages={investigate:'Investigator',write:'Ticket writer',review:'Reviewer'}
const wsTools={eks:'Kubernetes',alb:'AWS load balancer',db:'Database metrics'}
const wsLenses={facts:'Factual accuracy',coverage:'Evidence gaps',operations:'Recovery check'}
function wsRole(id,name,stage,choice='',inputs=[]){
 const lens=stage==='review'?choice:'',tool=stage==='investigate'?choice:'none'
 let prompt=({eks:'Compare rollout revisions and pod readiness. Cite times and evidence IDs.',alb:'Compare target health and request errors. State the limits of the sample.',db:'Compare connection counts to the baseline. Flag missing request-level correlation.',facts:'Challenge causal claims and cite the observations that support or contradict each one.',coverage:'Look for missing sources, omitted revisions and unreported uncertainty.',operations:'Require a measurable recovery check and separate approval for any change.'})[choice]||'Draft a ticket with impact, timeline, evidence IDs, competing explanations, unknowns and a recovery check.'
 return {id,name,stage,prompt,tool,lens,inputs,model:'',retries:1,escalate:'lead',
 input:({investigate:'Approved scope, time window and assigned snapshot',write:'Approved question, evidence packets and prior correction requests',review:'Approved question, evidence and one current draft without peer verdicts'})[stage],
 output:({investigate:'Observations with IDs and explicit unknowns',write:'One versioned ticket for human review',review:'Version, verdict, evidence IDs and a specific correction if needed'})[stage]}
}
function wsNew(grad=false){
 const writer=wsRole('ticket_writer','Ticket writer','write','',grad?[]:['eks_reader','aws_reader'])
 return {rounds:2,roles:grad?[writer]:[wsRole('eks_reader','EKS investigator','investigate','eks',['scope']),wsRole('aws_reader','AWS investigator','investigate','alb',['scope']),writer,wsRole('technical','Technical','review','facts',[writer.id]),wsRole('gaps','Gaps','review','coverage',[writer.id]),wsRole('operations','Operations','review','operations',[writer.id])]}
}
let ws={page:0,grad:false,practice:wsNew(),graduation:wsNew(true),selected:'eks_reader',steps:[],chapter:0,choice:'claim',position:0,access:0,interface:0,ready:[],decision:-1,cost:[1500,350,2,8,6,24,25,10],rates:{},done:[],shown:{},contextAnswer:-1,drill:-1}
try{Object.assign(ws,JSON.parse(localStorage.getItem(wsKey)||'{}'))}catch{}
const wsWhich=()=>ws.grad?'graduation':'practice',wsTeam=()=>ws[wsWhich()],wsIncident=()=>wsData[wsWhich()]
const wsGroup=stage=>wsTeam().roles.filter(r=>r.stage===stage)
const wsBy=id=>wsTeam().roles.find(r=>r.id===id)
function wsSave(){try{localStorage.setItem(wsKey,JSON.stringify(ws))}catch{persist=false}}
const wsLabel=(name,body)=>'<label class="wsLabel"><span>'+name+'</span>'+body+'</label>'
const wsOpt=(opts,sel)=>Object.entries(opts).map(([key,v])=>'<option value="'+esc(key)+'" '+(String(sel)===key?'selected':'')+'>'+esc(v)+'</option>').join('')
const wsSelect=(id,opts,sel,attr='')=>'<span class="wsSelect"><select id="'+id+'" '+attr+'>'+wsOpt(opts,sel)+'</select>'+icon('down',16)+'</span>'
const wsField=(id,v,ph='',lim=110)=>'<input id="'+id+'" value="'+esc(v)+'" placeholder="'+esc(ph)+'" maxlength="'+lim+'">'
const wsBox=(id,v,lim=900)=>'<textarea id="'+id+'" rows="3" maxlength="'+lim+'">'+esc(v)+'</textarea>'
const wsReport=(text,ok=true)=>'<div class="feedback '+(ok?'success':'caution')+'" role="status">'+text+'</div>'
const wsControls=(...items)=>'<div class="controls">'+items.join('')+'</div>'
const wsCasesOpts=()=>Object.fromEntries(wsCases.map(c=>[c[0],c[1]]))
const wsName=id=>wsBy(id)?.name||id
const wsId=()=>wsBy(ws.selected)||wsTeam().roles[0]
const wsSerialize=v=>JSON.stringify(v,null,2)
function wsPage(){
 let i=ws.page
 return '<div class="wsWrap"><div class="wsMobile">'+orderedBuilderNav(i)+'</div><div class="pageintro"><div class="eyebrow">'+(i===8?'EKS rehearsal · Part 2 of 2 · Independent':'Builder · '+(ws.grad?'Incident team':'Practice team'))+'</div><h1 class="plain">'+wsNames[i]+'</h1><p>'+wsIntros[i]+'</p></div>'+
 (ws.grad&&i!==8?'<div class="between wsNotice">Editing your incident team. '+textbtn('Return to part 2','wsPage:8','book')+textbtn('Switch to practice','wsSwitch:0')+'</div>':'')+
 [wsDesigner,wsPython,wsContext,wsToolsPage,wsEval,wsDebug,wsCost,wsReady,wsGrad][i]()+
 '</div>'
}
function wsIssues(){
 let r=[],t=wsTeam(),a=wsGroup('investigate'),b=wsGroup('write')[0],c=wsGroup('review')
 if(!a.length)r.push('Add an investigator.')
 if(a.some(x=>!b.inputs.includes(x.id)))r.push('Open Ticket writer and connect every investigator or remove unused roles.')
 if(!c.length)r.push('Add a reviewer.')
 for(let x of t.roles)if(!x.name.trim()||!x.prompt.trim()||!x.input.trim()||!x.output.trim()||!/^[-a-zA-Z0-9_./:]*$/.test(x.model))r.push('Complete '+(x.name||x.id)+' and use a model ID without spaces.')
 if(new Set(t.roles.map(r=>r.name.trim().toLowerCase())).size!==t.roles.length)r.push('Give each role a different name.')
 return r
}
function wsGraph(){
 const team=wsTeam(),writer=wsGroup('write')[0],sel=wsId()
 const node=(r,i)=>'<button class="wsNode '+r.stage+'" id="wn-'+r.id+'" data-action="wsNode:'+r.id+'" aria-pressed="'+(sel.id===r.id)+'"><span>'+icon(r.stage==='investigate'?'shell':r.stage==='review'?'check':'pencil',16)+esc(r.name||r.id)+'</span><small>'+esc(r.stage==='investigate'?wsTools[r.tool]:r.stage==='review'?wsLenses[r.lens]:'Merge evidence')+'</small></button>'
 const row=stage=>'<div class="wsLane">'+(wsGroup(stage).map(node).join('')||'<button class="wsEmpty" data-action="wsAdd:'+stage+'">'+icon('plus',16)+'Add '+wsStages[stage].toLowerCase()+'</button>')+'</div>'
 return '<div class="wsFlow" id="wsFlow"><svg aria-hidden="true" id="wsWires"></svg><div class="wsAnchor" id="wn-scope">'+icon('tree',17)+'Coordinator <small>Approval required</small></div>'+row('investigate')+row('write')+row('review')+'<div class="wsAnchor wsGate" id="wn-gate">'+icon('check',17)+'Decision gate <small>'+team.rounds+' round'+(team.rounds>1?'s':'')+' max</small></div></div><div class="wsLegend"><span>Pass to human</span><span>Revise draft</span><span>Escalate</span></div>'
}
let wsObserver
function wsDraw(){
 wsObserver?.disconnect()
 const map=$('wsFlow')
 if(!map)return
 function lines(){
  const b=map.getBoundingClientRect(),s=$('wsWires')
  if(!s||!b.width)return
  let d=''
  function link(l,r,back=false){
   const left=$('wn-'+l),right=$('wn-'+r)
   if(!left||!right)return
   let a=left.getBoundingClientRect(),z=right.getBoundingClientRect(),x=a.left-b.left+a.width/2,y=a.bottom-b.top,u=z.left-b.left+z.width/2,v=z.top-b.top,m=(y+v)/2
   let path='M'+x+' '+y+' C'+x+' '+m+' '+u+' '+m+' '+u+' '+v
   if(back){x=a.right-b.left;y=a.top-b.top+a.height/2;u=z.right-b.left;v=z.top-b.top+z.height/2;let end=b.width-9;path='M'+x+' '+y+' H'+(end-8)+' q8 0 8 -8 V'+(v+8)+' q0 -8 -8 -8 H'+u}
   let color=back?'var(--warn)':l===wsId().id||r===wsId().id?'var(--accent)':'var(--soft)'
   d+='<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="1.6" '+(back?'stroke-dasharray="4 4"':'')+'/><path d="M'+u+' '+v+(back?' l6 -4 v8Z':' l-4 -6 h8Z')+'" fill="'+color+'"/>'
  }
  for(let r of wsTeam().roles){for(let id of r.inputs)link(id,r.id);if(r.stage==='review')link(r.id,'gate')}
  if(wsTeam().rounds>1)link('gate',wsGroup('write')[0].id,true)
  s.innerHTML=d
 }
 wsObserver=new ResizeObserver(lines);wsObserver.observe(map);map.querySelectorAll('button,.wsAnchor').forEach(x=>wsObserver.observe(x));lines()
}
function wsEditor(){
 let r=wsId(),writer=r.stage==='write',invest=r.stage==='investigate'
 return '<div class="between"><div class="eyebrow">'+wsStages[r.stage]+'</div>'+(!writer?textbtn('Remove','wsRemove'):'')+'</div>'+
 wsLabel('Role name',wsField('wr-name',r.name,'Role name',32))+
 (invest?wsLabel('Allowed snapshot',wsSelect('wr-tool',wsTools,r.tool)):writer?'<fieldset class="wsLinks"><legend>Connect evidence inputs</legend>'+ (wsGroup('investigate').map(i=>'<label><input type="checkbox" data-link="'+i.id+'" '+(r.inputs.includes(i.id)?'checked':'')+'>'+esc(i.name)+'</label>').join('')||'<p>Add an investigator first.</p>')+'</fieldset>':wsLabel('Review criterion',wsSelect('wr-lens',wsLenses,r.lens)))+
 wsLabel('Instructions',wsBox('wr-prompt',r.prompt))+
 '<details class="wsMore" '+(ws.more?'open':'')+' id="wr-more"><summary>Inputs, output & model</summary><p class="wsSmall">'+(invest?'Receives scope from the coordinator.':writer?'Receives the connected evidence packets.':'Receives only the writer’s draft and evidence. Peers cannot be connected.')+' Describe the handoff for Codex below.</p>'+wsLabel('Expected input',wsBox('wr-input',r.input,350))+wsLabel('Expected output',wsBox('wr-output',r.output,350))+wsLabel('Codex model ID · optional',wsField('wr-model',r.model,'Inherit from parent',80))+'</details>'+
 '<div class="wsPair">'+wsLabel('Timeout retries',wsSelect('wr-retries',['0','1','2'],r.retries))+wsLabel('On failure, contact',wsSelect('wr-escalate',{lead:'Incident lead',owner:'Service owner'},r.escalate))+'</div>'+
 '<div class="wsSmall" id="wsSaveStatus">'+(persist?'Saved in this browser':'Session only')+' · '+textbtn('Preview role file','wsPreview')+'</div>'
}
function wsDesigner(){
 const t=wsTeam(),issues=wsIssues()
 return '<section class="wsDesk"><div class="wsBar"><div class="row"><strong>'+t.roles.length+' roles</strong>'+wsSelect('wsRounds',{1:'1 round',2:'2 rounds',3:'3 rounds'},t.rounds,'aria-label="Maximum review rounds"')+'</div><div class="row">'+btn('Add role','wsAdd','','plus')+btn('Rehearse','wsRehearse','primary','play')+'</div></div><div class="wsLayout"><div class="wsCanvas">'+wsGraph()+'</div><div id="wsEditor">'+wsEditor()+'</div></div></section>'+
 '<div id="wsIssues">'+(issues.length?wsReport(esc(issues.join(' ')),false):'')+'</div>'+
 '<div class="wsSub between">'+textbtn('Restore this team','wsRestore','reset')+textbtn(ws.grad?'Use practice team':'Open incident brief',ws.grad?'wsSwitch:0':'wsPage:8','book')+'</div>'+
 card('Try breaking the team','<p>Select <strong>Ticket writer</strong> and disconnect an investigator. Follow the missing line. Reconnect it, then set the first reviewer’s retries to zero and run the <strong>Transient timeout</strong> test. What changed?</p>'+wsControls(btn('Run evaluations','wsPage:4','','lab'),btn('Inspect a handoff','wsPage:2','','file')))+
 card('Take your design into Python','<p>Export a separate ZIP with your current roles, skill, controller and tests. The drawing uses fixed stages. Add up to five investigators and five reviewers. All reviewers receive the same draft, never one another’s votes.</p><p>The simulator uses source assignments, review criteria, retry settings and round limits. Role wording and model IDs shape the optional Codex run. Only use fictional data in this builder.</p>'+wsControls(btn('Export team','wsExport','primary','download'),textbtn('Study the code','wsPage:1')))+
 tip('The dashed line sends a draft back for revision. A new version requires fresh reviews. A missing, malformed or stale result stops the run.')
}


