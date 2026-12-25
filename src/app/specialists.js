// Keep the original lesson, guide and builder IDs so saved work survives a change in teaching order.

// Advanced chapter. Keep all new preferences under the existing browser key.
const engLessons=[
 ['eng:0','Persona engineering lab','Build a reviewer, inspect the generated TOML and try removing the persona line.'],
 ['eng:1','Dynamic team assembly','Choose a standing team, temporary specialists or a mix for three different requests.'],
 ['eng:2','Communication patterns','Trace the handoffs in nine team diagrams. See who learns what and when.'],
 ['eng:3','When to interrupt you','Practice the boundary between approved work and a new decision.'],
 ['eng:4','Memory & improvement','Turn one incorrect conclusion into a reusable check and test it against a second incident.'],
 ['eng:5','Do more agents help?','Compare a solo agent with two teams, then isolate the effect of persona wording.']
]
const engFields=[
 ['name','Agent name','incident_reviewer'],
 ['identity','Identity and expertise','You are a skeptical site reliability engineer familiar with Kubernetes.'],
 ['objective','Objective','Decide whether an incident ticket’s causal claims are supported.'],
 ['job','Responsibilities','Test each claim against the evidence. Give one competing explanation and a check that could distinguish it.'],
 ['limit','Constraints','Use the frozen draft and supplied observations only. No external access, publishing or changes.'],
 ['tools','Available tools','No tools. Read the evidence packet in the message.'],
 ['peer','Relationships','Report to the coordinator. Do not consult the writer or other reviewers.'],
 ['output','Expected output','Return the version, verdict (pass, revise or escalate), reason and evidence IDs.'],
 ['success','Success criteria','Every causal claim has a supporting observation. Pass a sound ticket without inventing defects.'],
 ['stop','Escalation conditions','Escalate missing packets, conflicting observations or a version mismatch.']
]
function engNew(){
 return {i:0,fields:Object.fromEntries(engFields.map(([k,,v])=>[k,v])),usePersona:true,part:0,
  scenario:0,teams:[[],[],[]],styles:[2,2,1],compared:[false,false,false],
  pattern:1,stage:0,gate:0,answers:{},incident:0,memory:{},tested:{},
  experiment:0,trial:0,imported:{},source:[0,0],}
}
function eng(){return state.engineering??=engNew()}
function engIntro(i,desc){
 return '<div class="pageintro"><div class="eyebrow">Team engineering lab</div><h1 class="plain">'+engLessons[i][1]+'</h1><p>'+desc+'</p></div>'
}
const engLink=(url,label)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'
const engTime=(sec,label)=>engLink('https://www.youtube.com/watch?v=Ghu6Od2nCuA&t='+sec+'s',label)
function engSource(sec,time,why,extra=''){
 return '<details class="enSource"><summary>'+icon('play',15)+'From the interview · '+time+'</summary><p>'+why+'</p><p>'+engTime(sec,'Play this segment')+' · '+engLink('https://lexfridman.com/boris-cherny-katelyn-lesse-transcript/','Lex Fridman #507 transcript')+extra+'. Links need internet. The exercise works offline.</p></details>'
}
function engPage(){
 const i=eng().i
 return '<div class="wsWrap enPage" id="enPage">'+[engPersona,engTeams,engPatterns,engGates,engMemory,engCompare,enBoardLesson][i]()+'</div>'
}
function enRefresh(a='',focusId){
 save()
 const section=$('enPage')
 if(!section)return
 section.outerHTML=engPage()
 const f=focusId?$(focusId):document.querySelector('#enPage [data-action="'+a+'"]')
 f?.focus({preventScroll:true})
}
function engChoices(items,act,value,right){
 return '<div class="choices">'+items.map((t,i)=>'<button class="choice '+(i===value?(i===right?'correct':'wrong'):'')+'" aria-pressed="'+(value===i)+'" data-action="'+act+':'+i+'"><span>'+('ABCD'[i])+'</span><span>'+t+'</span></button>').join('')+'</div>'
}
function enTabs(items,act,index){
 return '<div class="enTabs">'+items.map((label,i)=>'<button data-action="'+act+':'+i+'" aria-pressed="'+(i===index)+'">'+label+'</button>').join('')+'</div>'
}
function enJson(o,name){download(wsSerialize(o)+'\n',name+'.json','application/json')}
function enQuoted(v){return JSON.stringify(v).replace(/\u007f/g,'\\u007f')}
function enPrompt(persona=eng().usePersona){
 const f=eng().fields
 return engFields.slice(persona?1:2).map(([k,t])=>k==='identity'?f[k].trim():t+' — '+f[k].trim()).join('\n')
}
function enToml(){
 const f=eng().fields
 return 'name = '+enQuoted(f.name.trim())+'\ndescription = '+enQuoted(f.objective.trim())+'\ndeveloper_instructions = """\n'+enPrompt().split('\n').map(l=>enQuoted(l).slice(1,-1)).join('\n')+'\n"""\n\n[features]\nshell_tool = false\napps = false\nplugins = false\n'
}
function enError(){
 const {fields:f,usePersona}=eng()
 if(!/^[a-z][a-z0-9_-]{0,47}$/.test(f.name.trim()))return 'Start the name with a lowercase letter. Use up to 48 lowercase letters, digits, dashes or underscores.'
 let missing=engFields.find(([k])=>(usePersona||k!=='identity')&&!f[k].trim())
 return missing?'Fill in “'+missing[1]+'” before exporting.':''
}
function enPreview(){
 const issue=enError(),f=eng().fields
 return '<div class="between enFile">'+icon('file',16)+'<b>.codex/agents/'+esc(f.name.trim())+'.toml</b></div><pre>'+esc(enToml())+'</pre>'+
 (issue?wsReport(issue,false):'')+wsControls(btn('Save TOML','enSaveRole','primary','download',issue?'disabled':''),btn('Copy','enCopyRole','','copy',issue?'disabled':''))
}
function engPersona(){
 const {fields:f,usePersona,part}=eng(),groups=[[0,1,2],[3,4,5],[6,7,8,9]]
 return engIntro(0,'A persona sets a perspective. A role defines the work. Turn the persona off and see which instructions still make this reviewer useful.')+
 '<div class="enTwin"><section class="enEdit">'+enTabs(['Identity','Duties','Handoff'],'enPart',part)+
 '<p class="enFine">'+['Give the reviewer a name and a single decision to make.','Define what to inspect and which actions are out of scope.','Make the answer testable. Include a way to pass and a reason to stop.'][part]+'</p>'+
 groups[part].map(i=>{let [k,t]=engFields[i];return wsLabel(t,i===0?wsField('enF-name',f.name,'agent_name',48):wsBox('enF-'+k,f[k],380))}).join('')+
 '<label class="enCheck"><input type="checkbox" id="enIdentity" '+(usePersona?'checked':'')+'> Include the persona line</label>'+
 wsControls(btn(part===2?'Back to identity':'Next · '+['Duties','Handoff'][part],'enPart:'+((part+1)%3),'','right'))+
 '</section><section class="enCode" id="enPreview">'+enPreview()+'</section></div>'+
 tip('<strong>Try this test.</strong> A ticket blames the provisioner. E2 says only “Insufficient cpu.” What else could explain that event? A larger CPU request could prevent placement. Ask for a revision comparison and provisioning events before assigning cause.')+
 '<details class="enSource"><summary>Where this file goes and what it can enforce</summary><p>Save the file in your project’s <code>.codex/agents/</code> folder. Start a new session and explicitly ask Codex to delegate the review to the named role with the approved packet. A file defines a role. Each invocation starts a worker.</p><p>This example disables the shell, apps and plugins. The tools field describes policy. The parent session controls the sandbox, approvals and MCP servers. Restrict access there too. Use only fictional data here.</p><p>'+engLink('https://learn.chatgpt.com/docs/agent-configuration/subagents','Codex subagent configuration')+' · '+engLink('https://aclanthology.org/2025.emnlp-main.1364/','Research on persona prompting')+' (online)</p></details>'+
 engSource(3359,'55:59','Katelyn Lesse describes giving different model calls distinct jobs. An evaluator needs the draft, evidence and a test for success. A job title alone supplies none of those.')
}
const enModes=['Static','Dynamic','Hybrid']
const enRoster=[
 ['Terraform','A plan proposes 12 unexpected destroys after a module rename. Explain the risk without applying it.',
 [['Plan reviewer','Compare resource addresses and proposed actions.',1],['State specialist','Check whether old and new addresses describe the same objects.',2],['Kubernetes reader','Check pod events.'],['Change-risk reviewer','Flag destructive actions and require owner review.',1],['Meeting scribe','Turn a transcript into minutes.']],
 'Keep change review consistent. Bring in a state specialist for the rename. Ask for evidence before recommending any move.'],
 ['EKS','Two checkout pods are Pending. E2 reports insufficient CPU. A draft blames the node provisioner.',
 [['DNS specialist','Inspect failed name lookups.'],['Scheduling reader','Check CPU requests and node constraints.',1],['Provisioning specialist','Compare provisioning events with the scheduling window.',2],['Release reader','Compare the previous and current revisions.',1],['Transcript editor','Format meeting notes.']],
 'Investigate both demand and supply. A temporary provisioning specialist tests a hypothesis. Independent ticket review still happens downstream.'],
 ['Meeting notes','Summarize a short, approved transcript. Keep uncertain owners unassigned. No follow-up tickets were requested.',
 [['Ticket writer','Open a task for each action.'],['Notes editor','Extract decisions and explicit owners.',1],['Cost analyst','Estimate the infrastructure bill.'],['Incident reviewer','Test root-cause claims.']],
 'One editor can do this. Additional workers see sensitive text and add cost. Ask separately before sharing or filing anything.']
]
function enAssignment(){
 const e=eng(),j=e.scenario,roles=enRoster[j][2],choice=e.teams[j],style=e.styles[j]
 const items=roles.map(([label,,type],id)=>choice.includes(id)?[label,style===0?'Standing':style===1||type===2?'Temporary':'Standing']:null).filter(Boolean)
 return items
}
function engTeams(){
 const e=eng(),j=e.scenario,[,title,roles,reason]=enRoster[j],choice=e.teams[j],style=e.styles[j],staff=enAssignment()
 const extra=choice.filter(i=>!roles[i][2]).map(i=>roles[i][0]),missing=roles.filter((r,i)=>r[2]&&!choice.includes(i)).map(r=>r[0])
 return engIntro(1,'Who needs to work on this request? Choose the smallest useful group. Change the staffing strategy to see which roles you would keep between runs.')+
 enTabs(enRoster.map(r=>r[0]),'enScenario',j)+
 '<div class="enTwin"><section class="enEdit"><div class="eyebrow">Request '+(j+1)+' of 3</div><h3>'+title+'</h3>'+
 roles.map(([name,job],i)=>'<label class="enPick"><input type="checkbox" data-en-role="'+i+'" '+(choice.includes(i)?'checked':'')+'><span><strong>'+name+'</strong><small>'+job+'</small></span></label>').join('')+
 wsControls(btn('Compare my team','enMatch','primary','check'))+
 '</section><section class="enSlate">'+enTabs(enModes,'enStyle',style)+'<p class="enFine">'+['Save every selected role. Good for a stable checklist, with more definitions to maintain.','Delegate each job with a fresh brief. Keep the evidence and stop rules fixed.','Keep recurring jobs. Add a temporary expert when the evidence raises a new question.'][style]+'</p>'+
 '<div class="enOrg"><div class="enNode primaryNode">Coordinator</div><div class="enArrow">↓</div>'+
 (staff.length?'<div class="enRoster">'+staff.map(([name,kind])=>'<div class="enNode '+(kind==='Temporary'?'tempNode':'')+'">'+name+'<small>'+kind+'</small></div>').join('')+'</div>':'<div class="enNode tempNode">Select a role</div>')+
 '<div class="enArrow">↓</div><div class="enNode endNode">'+(j===2?'Private notes':'Evidence for one writer')+'</div></div>'+
 '<p class="enFine">'+staff.filter(r=>r[1]==='Standing').length+' saved definitions · '+staff.filter(r=>r[1]==='Temporary').length+' temporary briefs</p></section></div>'+
 (e.compared[j]?'<div id="enMatchResult">'+wsReport('<strong>'+(extra.length||missing.length?'Compare the coverage.':'You covered the request.')+'</strong> '+(missing.length?'Consider adding '+missing.join(', ')+'. ':'')+(extra.length?'Out of scope here — '+extra.join(', ')+'. ':'')+reason,!missing.length&&!extra.length)+'</div>':'')+
 '<details class="enSource"><summary>How do I request a temporary specialist?</summary><p>Explicitly ask the coordinator to delegate the narrow question. For example, give a temporary reviewer only the approved revisions and scheduler events. Ask it to compare CPU requests, cite IDs, flag unknowns and stop. Skip a permanent role file until that same check recurs.</p><p>In the workplace guide, the nine definitions are a library. Use the ones the task calls for. In the ticket workflow, all three independent checks stay required.</p></details>'+
 engSource(4020,'1:07:00','Boris Cherny describes letting Claude assemble specialists as a task unfolds. Try that approach for unusual cases. Keep reusable checks when they capture domain knowledge or a stable output format.')
}

