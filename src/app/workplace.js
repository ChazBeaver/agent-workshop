// One work account, multiple repositories. The guide never runs commands.
const dayTabs=['Directory map','Daily workflows','Shared specialists','Rules & skills','Python & tools']
const dayGlobal=[
 'Explain my request in your own words before investigating.',
 'Wait for my approval before beginning an investigation.',
 'Separate verified facts from assumptions.',
 'Prefer existing skills for repeatable tasks.',
 'Never modify infrastructure without explicit approval.',
 'Never commit, push or publish without authorization.',
 'Delegate independent reviews when required by a skill.'
]
const dayProjects=[
 ['infrastructure','Terraform','Check the account, workspace and region. Compare configuration with an approved plan. Never apply a change during investigation.','terraform','inspect-approved-plan','Terraform conventions, plan review and restrictions on changes.'],
 ['kubernetes','Kubernetes','Confirm the cluster, context and namespace. Use approved read-only checks. Compare revisions before attributing a cause.','manifests','compare-rollout','Cluster-specific procedures, approved contexts and read boundaries.'],
 ['backend-api','Application code','Follow this service’s style. Run its documented tests and report failures before preparing a commit.','src','','Coding conventions and commands for testing the service.'],
 ['operations','Private operations workspace','Use approved storage for incident evidence and meeting records. Keep decisions, owners and due dates separate from guesses.','','','Incident documentation, ticket templates and meeting conventions.']
]
const dayOps=[
 ['incidents','Keep one folder per incident with the approved scope, sanitized observations, timeline and unresolved questions.'],
 ['tickets','Save drafts, evidence references and reviewer feedback here. Publishing to the tracker needs authorization.'],
 ['meetings','Store approved transcripts, concise notes and decisions under the company retention policy.'],
 ['tasks','Track action items with a source, owner, status and due date. Keep a task here until it moves to the team’s tracker.']
]
const dayRoles=[
 ['kubernetes-expert','Kubernetes expert','Compare pod events, rollout revisions and scheduling constraints. Cite observations and state what is still unknown.'],
 ['terraform-expert','Terraform expert','Compare the configuration and the approved plan. Separate proposed changes from verified drift. Never apply a plan.'],
 ['code-reviewer','Code reviewer','Review the proposed diff against the requested behavior. Cite affected lines and missing tests. Return findings without editing.'],
 ['security-reviewer','Security reviewer','Check changes for excessive permissions, exposed sensitive data and broken trust boundaries. Cite the relevant diff or plan.'],
 ['gap-reviewer','Gap reviewer','Find missing evidence, scope, impact or alternatives. Return the smallest check that would resolve each gap.'],
 ['ticket-writer','Ticket writer','Turn supplied evidence into a draft with impact, timeline, competing explanations, unknowns and a measurable recovery check. Stop before publication.'],
 ['meeting-scribe','Meeting scribe','Convert an approved transcript into decisions and action items. Preserve attribution and mark uncertain speakers, owners or dates as unknown.'],
 ['technical-reviewer','Technical reviewer','Independently trace each technical claim to a source. Flag contradictions, unsupported certainty and skipped alternatives.'],
 ['operations-reviewer','Operations reviewer','Check owner, operational impact, rollback considerations and how recovery will be verified. Keep actions separate from approval.']
]
const dayTasks=[
 ['investigate-kubernetes','Kubernetes','Why are my pods pending?',1,'Investigate Kubernetes cluster health, failed deployments, pending pods, scheduling failures and unexpected workload behavior.',
 ['Restate the request, cluster, namespace and read-only scope. Wait for approval.','Ask the Kubernetes expert to compare events, resource requests and rollout history using approved reads.','Return evidence, competing explanations and unknowns. Draft a ticket only if requested.'],'A report on scheduling and impact.'],
 ['investigate-terraform','Terraform','Why is Terraform showing unexpected changes?',0,'Investigate unexpected Terraform changes using configuration and approved plan evidence.',
 ['Restate the environment, scope and expected behavior. Wait for approval.','Ask the Terraform expert to compare configuration, module versions and the approved plan. Flag missing state or provider evidence.','Report supported differences and open questions. Do not apply.'],'A plan comparison with evidence.'],
 ['write-ticket','Write a ticket','Create a ticket draft from these findings.',3,'Draft a ticket from supplied findings or approved meeting notes.',
 ['Use the supplied material. Ask for missing scope or impact instead of inventing it.','Ask the ticket writer for a title, impact, timeline, evidence, unknowns and a recovery check.','Return the draft. Keep review and publication as distinct decisions.'],'A draft in operations/tickets/.'],
 ['review-ticket','Review a ticket','Independently review this existing ticket.',3,'Check a ticket against evidence with three independent reviewers.',
 ['Give the same question, evidence and ticket version to the technical, gap and operations reviewers in parallel. Withhold peer verdicts.','Collect all three results. Require evidence references and resolve conflicting findings explicitly.','Return consolidated corrections. Escalate missing reviews or unresolved contradictions. Stop before publication.'],'A consolidated list of supported findings.'],
 ['review-merge-request','Merge request','Review MR 1234 for defects and risks.',2,'Review a merge request for correctness, test coverage and security risks.',
 ['Identify the target repository, base revision and exact diff.','Ask the code reviewer and security reviewer to work independently. Use a technical reviewer for complex assumptions.','Combine duplicate findings. Include severity, file, line, evidence and a suggested test. Do not publish comments without approval.'],'Review findings with file and line references.'],
 ['implement-change','Edit code','Help me implement this feature. I’ll edit the handler myself.',2,'Plan or implement a scoped code change and verify it with project checks.',
 ['Agree on the behavior and identify which files the user will edit.','Follow the project rules. Leave user-owned edits untouched and change only the agreed scope.','Run the relevant checks, inspect the diff and report results. Leave Git publication separate.'],'A reviewed diff and test results.'],
 ['commit-and-push','Commit & push','Commit my approved changes and push the branch upstream.',2,'Prepare a scoped commit and push only to an authorized upstream branch.',
 ['Inspect the staged diff, repository, remote and branch. Exclude unrelated work and sensitive material.','Check tests and confirm exactly what the user authorized. Commit only the approved changes.','Push only when the target and push are authorized. Verify the remote result and report the commit ID.'],'An authorized commit and verified upstream result.'],
 ['process-meeting','Meeting notes','Transcribe this approved recording and extract my tasks.',3,'Transcribe approved meeting audio or process a supplied transcript into notes and actions.',
 ['Check recording permission and the approved storage location. Use an authorized transcription tool for audio, or start with a supplied transcript.','Ask the meeting scribe to capture decisions, action items, owners and dates. Mark unknowns rather than guessing.','Save notes in the private workspace. Ask the ticket writer for a follow-up draft only when requested.'],'Notes in operations/meetings/ and action items in operations/tasks/.']
]
const dayMental=[
 ['AGENTS.md','What rules must I follow?','Shared defaults and local constraints.'],
 ['Agents','Who should do the work?','Specialists named for expertise.'],
 ['Skills','How should the work be performed?','Repeatable activities and handoffs.'],
 ['Tools and scripts','What can I execute?','Approved reads, calculations and other capabilities.'],
 ['Repositories','What am I working on?','Code, infrastructure or documents with a clear owner.'],
 ['Orchestrator','What happens next?','Codex or a program coordinates the sequence.'],
 ['Workspace','Where do the results belong?','Private evidence, drafts, meeting notes and tasks.']
]
const dayPython=[
 ['Meeting notes','Skill','Use an approved transcription tool for audio. A scribe can organize the transcript.'],
 ['Writing tickets','Skill','Give the writer a template and evidence references.'],
 ['Editing code','Codex + repository rules','Let the project define formatting and verification. You can write the code yourself.'],
 ['Reviewing merge requests','Skill + specialist agents','Review the same diff independently and collect findings.'],
 ['Kubernetes investigation','Skill + agents + diagnostic scripts','Use repeatable, read-only checks to ground the investigation.'],
 ['Automated ticket review with strict limits','Python + Codex','Count rounds in code, validate replies and stop on missing results.'],
 ['Controlled infrastructure remediation','Python + Codex + approval gates','Bind approval to an exact change. Verify independently and define a rollback condition.']
]
const daySkillsUse=[
 [0,[0,7,4,5,8]],[1,[1,7,4,5,3,8]],[4,[2,7,3]],[3,[7,4,8]],[7,[6,5]],[2,[5]]
]
const dayPrinciple='Organize agents by expertise, skills by activity and repositories by ownership.'
const dayScope='Start Codex in the repository you are working on. User-level skills and agents stay available across projects. At launch, Codex reads global guidance and follows the path from the project root, usually the Git root, down to the working directory. More local rules take precedence when they conflict.'
const dayWarning='A shared parent such as ~/projects/work/AGENTS.md usually sits outside each separate Git repository. Do not count on it to govern sibling repositories. Start a new session in the target repository when you switch projects.'
const dayPrivate='For a dedicated work computer or work account, a private work-agentdots repository can hold the source for reusable rules, roles and skills. Use your workplace’s approved process to install or link them into the work account. A clone alone does not activate them. Keep company material separate from personal agentdots. Keep credentials, recordings and run history out of the configuration repository.'
const dayAuto='Codex can choose an available skill from a plain-language request. Give each skill a descriptive name and a precise description. For a predictable choice, name the skill explicitly, for example $investigate-kubernetes. A separate routing agent is optional. For parallel reviews, explicitly request delegation in the skill or prompt.'
const dayRulesText='# Working agreements\n\n'+dayGlobal.map(s=>'- '+s).join('\n')
const daySkillText=i=>{let t=dayTasks[i];return '---\nname: '+t[0]+'\ndescription: >\n  '+t[4]+'\n---\n\n# '+t[1]+'\n\n'+t[5].map((s,i)=>(i+1)+'. '+s).join('\n')}
const dayRoleText=i=>{let [id,name,job]=dayRoles[i];return 'name = "'+id.replaceAll('-','_')+'"\ndescription = '+JSON.stringify(name+' for platform engineering work.')+'\ndeveloper_instructions = '+JSON.stringify(job)}
function dayState(){
 return state.workday??={tab:0,node:'home',open:['home','codex','projects'],repo:1,task:0,ticket:true,review:true,git:false,follow:false,side:'role',match:7,tool:4,rule:0,tryIt:-1}
}
function dayTreeData(){
 let nodes=[]
 function add(id,parent,label,kind,info='',ref=-1){
  const p=nodes.find(x=>x.id===parent)
  nodes.push({id,parent,label,kind,info,ref,path:(p?.path||'')+label,level:p?p.level+1:0})
 }
 add('home',null,'~/','Work account')
 add('codex','home','.codex/','Codex configuration','Keep your work account’s standing rules and reusable specialist definitions here.')
 add('rules','codex','AGENTS.md','Global rules','Shared rules across this work account.')
 add('roles','codex','agents/','Shared roles','Each TOML file defines a specialist. A running agent is a separate instance created when Codex delegates a task.')
 dayRoles.forEach(([name,label,job],i)=>add('role'+i,'roles',name+'.toml','Specialist',job,i))
 add('skills','home','.agents/skills/','Shared skills','These procedures are available across repositories for this user. Select a skill to open its SKILL.md example.')
 dayTasks.forEach(([id,label,q,repo,desc],i)=>add('skill'+i,'skills',id+'/','Skill',desc,i))
 add('projects','home','projects/work/','Work projects','Keep each repository alongside the others. Launch Codex in the repository that owns the work. Use operations for cross-project documents.')
 dayProjects.forEach(([id,label,rule,folder,skill,about],i)=>{
  let key='repo'+i
  add(key,'projects',id+'/',i===3?'Private workspace':'Git repository',about,i)
  add(key+'rules',key,'AGENTS.md','Local rules',rule,i)
  if(skill)add(key+'skills',key,'.agents/skills/','Local skills','Use this folder for procedures that rely on this repository’s particular files, tools or conventions.',i)
  if(folder)add(key+'files',key,folder+'/','Project files',i===0?'Terraform configuration and modules belong to this infrastructure repository.':i===1?'Kubernetes manifests belong to the cluster configuration repository.':'Edit service code here. Apply this repository’s test and style rules.',i)
  if(i===3)dayOps.forEach(([name,what],j)=>add('ops'+j,key,name+'/','Private records',what,i))
 })
 add('private','projects','work-agentdots/','Optional private repository',dayPrivate)
 for(let a of nodes)a.children=nodes.filter(b=>b.parent===a.id).map(b=>b.id)
 return nodes
}
const dayNodes=dayTreeData()
const dayNode=id=>dayNodes.find(n=>n.id===id)
function dayTreeText(){
 function walk(id,prefix='',last=true){
  let n=dayNode(id),child=prefix+(id==='home'?'':last?'    ':'│   ')
  return [prefix+(id==='home'?'':last?'└── ':'├── ')+n.label+(n.id==='private'?'  (optional, private)':n.id==='role7'||n.id==='role8'?'  (optional review role)':'')].concat(...n.children.map((k,i)=>walk(k,child,i===n.children.length-1)))
 }
 return walk('home').join('\n')
}
function dayTree(){
 const s=dayState(),all=dayNodes.filter(n=>n.children.length).every(n=>s.open.includes(n.id))
 function asRow(k){
  const n=dayNode(k),opened=s.open.includes(k),folder=n.label.endsWith('/'),active=k===s.node,has=n.children.length>0
  return '<div class="dyLine '+(active?'chosen':'')+'" style="--depth:'+n.level+'">'+(has?'<button class="dyToggle" data-action="dyFold:'+k+'" aria-label="'+(opened?'Collapse ':'Expand ')+n.label+'" aria-expanded="'+opened+'">'+icon(opened?'down':'right',15)+'</button>':'<span class="dyToggle"></span>')+
  '<button class="dyLabel" data-action="dyNode:'+k+'" aria-pressed="'+active+'">'+icon(folder?'folder':'file',17)+'<span>'+n.label+'</span>'+(k==='home'?'<small>Work account</small>':(k==='roles'||k==='skills')?'<small>'+n.children.length+'</small>':'')+'</button></div>'+(opened?n.children.map(asRow).join(''):'')
 }
 return '<div class="dyTree"><div class="between"><span class="eyebrow">Work directory</span>'+textbtn(all?'Collapse all':'Expand all','dyAll:'+(all?0:1),all?'collapse':'expand')+'</div><div class="dyScroll" id="dyScroll">'+asRow('home')+'</div></div>'
}
function dayScopeBox(i){
 let p=dayProjects[i]
 return '<div class="dyScope"><div><span class="bubble">1</span><span><strong>Work account</strong><code>~/.codex/AGENTS.md</code></span></div><div><span class="bubble">2</span><span><strong>'+p[1]+'</strong><code>~/projects/work/'+p[0]+'/AGENTS.md</code></span></div></div><p>'+p[2]+'</p><p class="dyNote">Also available here · All shared roles and skills'+(p[4]?' plus the repository’s <code>'+p[4]+'</code> skill.':'.')+'</p>'
}
function dayContext(){
 const s=dayState(),n=dayNode(s.node),i=n.ref
 let body=''
 const list=(rows,key)=>'<div class="dyDirectoryList">'+rows.map(([id,name],i)=>'<button data-action="dyNode:'+key+i+'">'+icon(key==='skill'?'folder':'file',16)+esc(name)+'</button>').join('')+'</div>'
 if(n.id==='home'||n.id==='projects'){
  body='<h2>Which rules follow you?</h2><p>Choose where you start Codex. The shared layer stays the same. Each project adds its own rules.</p><div class="dyPills">'+dayProjects.map(([name],j)=>'<button data-action="dyRepo:'+j+'" aria-pressed="'+(s.repo===j)+'">'+name+'</button>').join('')+'</div>'+dayScopeBox(s.repo)+
  wsControls(textbtn('Explore this folder','dyNode:repo'+s.repo,'folder'))
 }else{
  body='<div class="eyebrow">'+n.kind+'</div><h2>'+esc(n.kind==='Specialist'?dayRoles[i][1]:n.kind==='Skill'?dayTasks[i][1]:n.label.replace(/\/$/,''))+'</h2><div class="path">'+esc(n.path)+'</div>'
  if(n.kind!=='Git repository'&&n.kind!=='Private workspace')body+='<p>'+esc(n.info)+'</p>'
  if(n.id==='codex')body+=wsControls(btn('Global rules','dyNode:rules'),btn('Shared agents','dyNode:roles'))
  if(n.id==='roles')body+=list(dayRoles,'role')+'<p class="dyNote">The technical and operations reviewers are optional extra definitions for the three-reviewer example.</p>'
  if(n.id==='skills')body+=list(dayTasks,'skill')+'<p class="dyNote">Each folder has a SKILL.md file. Add templates, references or scripts only when they help.</p>'
  if(n.id==='rules')body+=snippet(dayRulesText,'Global AGENTS.md','file')+textbtn('Compare project rules','dyTab:3','book')
  if(n.kind==='Specialist')body+=snippet(dayRoleText(i),n.label,'file')+wsControls(textbtn('Show related workflows','dyRole:'+i,'tree'))
  if(n.kind==='Skill')body+=snippet(daySkillText(i),'SKILL.md','file')+wsControls(btn('See this workflow','dyTask:'+i,'primary','tree'))
  if(n.kind==='Git repository'||n.kind==='Private workspace')body+=dayScopeBox(i)+wsControls(textbtn('Explore a typical task','dyTask:'+([1,0,4,7][i]),'tree'))
  if(n.kind==='Local rules')body+=snippet('# '+dayProjects[i][1]+' working rules\n\n- '+dayProjects[i][2],'Example AGENTS.md','file')+tip('This file adds to the account rules. Keep shared working agreements in the global file.')
  if(n.kind==='Local skills')body+=snippet(dayProjects[i][4]+'/\n├── SKILL.md\n└── scripts/\n    └── collect-evidence.sh','Example directory','file')+tip('Give a local skill a distinct name. Codex can list two skills with the same name without merging them.')
  if(n.kind==='Private records')body+=wsControls(textbtn('Open meeting workflow','dyTask:7','book'),textbtn('Open ticket workflow','dyTask:2','file'))
  if(n.kind==='Project files')body+=wsControls(textbtn('See the project rules','dyNode:repo'+i+'rules','file'))
  if(n.id==='private')body+=tip('A separate work account keeps user-level work skills out of personal projects. On a shared account, keep sensitive procedures in their approved work repositories.')
 }
 return '<section class="dyDetail" id="dyDetail" aria-live="polite">'+body+'</section>'
}
function dayDirectory(){
 return '<div class="dyExplorer">'+dayTree()+dayContext()+'</div>'+
 '<div class="dySub">'+textbtn('View full directory tree','dyFull','expand')+textbtn('Download the whole guide','dyGet','download')+'</div>'+
 tip('<strong>No configuration swaps.</strong> '+dayWarning)+
 '<details class="dyExtra"><summary>Where private work-agentdots fits</summary><p>'+dayPrivate+'</p></details>'
}


const dayPaths=[
 [0,2,3],[1,2,3],[2,3],[3],[4],[5,6],[6],[7,2]
]
const dayNames=['Investigate Kubernetes','Investigate Terraform','Draft ticket','Review ticket','Review MR','Edit code','Commit & push','Process meeting']
function dayActive(){
 let s=dayState(),a=dayPaths[s.task].slice()
 if([0,1].includes(s.task)&&!s.ticket)a=[s.task]
 if(!s.review)a=a.filter(v=>v!==3||s.task===3)
 if(s.task===5&&!s.git)a=[5]
 if(s.task===7&&!s.follow)a=[7]
 return a
}
function dayFlow(){
 const s=dayState(),task=s.task,t=dayTasks[task],active=dayActive(),project=dayProjects[t[3]],invest=[0,1].includes(task)
 const box=(id,txt,parent='',on=true,act='',kind='',ic='')=>{
  let tag=act?'button':'div'
  return '<'+tag+' class="dyBox '+kind+(on?' lit':'')+'" id="dg-'+id+'" data-edge="'+parent+'" '+(act?'data-action="'+act+'" aria-pressed="'+(act==='dyTask:'+task)+'"':'')+'>'+(ic?icon(ic,16):'')+txt+'</'+tag+'>'
 }
 const job=(i,parent,css='',label=dayNames[i])=>box('task'+i,label,parent,active.includes(i),'dyTask:'+i,css)
 const hasReview=active.includes(3)
 const ticketInput=task===2?box('evidence','Existing findings','main')+job(2,'evidence'):task===3?box('draft','Existing ticket and evidence','main'):'<div class="dyTwo">'+job(0,'main')+job(1,'main')+'</div>'+box('task2',dayNames[2],'task0 task1',active.includes(2)&&task!==7,'dyTask:2')
 const overview='<div class="dyDiagram" id="dyWiring"><svg id="dyLinks" aria-hidden="true"></svg><div class="dyRoots">'+box('global','Global rules','',true,'dyNode:rules','','file')+box('user','Your request','',true,'','','shell')+box('local','Project rules','',true,'dyNode:repo'+t[3]+'rules','','file')+'</div>'+
 box('main','Codex coordinates','global user local',true,'','dyMain','tree')+
 '<div class="dyLanes"><div class="dyPairLane">'+ticketInput+job(3,task===3?'draft':'task2','dyReviewBtn','Review in parallel')+
 '<div class="dyThree">'+['Technical','Gaps','Operations'].map((txt,i)=>box('rev'+i,txt,'task3',hasReview,'dyRole:'+[7,4,8][i],'dyReviewer')).join('')+'</div>'+
 box('result','Consolidate findings','rev0 rev1 rev2',hasReview,'','dyEnd')+'</div>'+
 '<div class="dyLane">'+job(4,'main')+box('findings','Review findings','task4',task===4,'','dyEnd')+'</div>'+
 '<div class="dyLane">'+(task===6?box('pending','Existing changes','main'):job(5,'main'))+box('test','Test and verify',task===6?'pending':'task5',task===5||task===6)+box('approve','Check approval','test',active.includes(6),'','dyPause')+job(6,'approve','dyEnd')+'</div>'+
 '<div class="dyLane">'+job(7,'main')+box('notes','Notes and actions','task7',task===7,'',task===7&&s.follow?'':'dyEnd')+(task===7&&s.follow?box('followup','Draft ticket','notes',true,'dyTask:2','dyEnd'):'')+'</div></div></div>'
 const toggle=(key,label)=>'<label><input type="checkbox" data-dyoption="'+key+'" '+(s[key]?'checked':'')+'>'+label+'</label>'
 let opts=(invest?toggle('ticket','Draft a ticket'):'')+((invest&&s.ticket)||task===2?toggle('review','Request independent review'):'')+(task===5?toggle('git','Include authorized Git steps'):'')+(task===7?toggle('follow','Draft a follow-up ticket'):'')
 const stepNames=active.map(i=>dayNames[i])
 if(hasReview)stepNames.push('Consolidate findings')
 if(task===5)stepNames.splice(1,0,'Test and verify')
 if(task===6)stepNames.unshift('Test and verify')
 if(task===7)stepNames.splice(1,0,'Notes and actions')
 if(invest)stepNames.unshift('Confirm scope')
 if(active.includes(6))stepNames.splice(stepNames.indexOf(dayNames[6]),0,'Check approval')
 const last=dayTasks[active.at(-1)]
 return '<section class="dyWork"><div class="dyRequest"><div>'+wsLabel('Choose a daily request',wsSelect('dyRequest',Object.fromEntries(dayTasks.map((v,j)=>[j,innerWidth<750?v[1]:v[2]])),task))+(innerWidth<750?'<p class="dyNote">'+esc(t[2])+'</p>':'')+'</div><div><span>Start in</span><button data-action="dyNode:repo'+t[3]+'">'+icon('folder',17)+project[0]+'/</button></div></div>'+
 (opts?'<div class="dyOpts">'+opts+'</div>':'')+
 '<div class="dyTrail" aria-label="Selected sequence">'+stepNames.map((name,i)=>(i?icon('right',15):'')+'<strong>'+name+'</strong>').join('')+'</div>'+
 overview+
 '<div class="dyCompact"><div class="dyInputs">Your request · Global rules · Project rules</div>'+icon('down',18)+'<strong>Codex coordinates</strong>'+stepNames.map(name=>icon('down',18)+'<div>'+name+'</div>'+(name==='Review ticket'?'<div class="dyParallel">Technical · Gaps · Operations</div>':'')).join('')+'</div>'+
 '<div class="dyOutcome"><div><div class="eyebrow">Expected result</div><p>'+esc(last[6])+'</p></div>'+textbtn('See the skill','dyNode:skill'+task,'file')+'</div></section>'+
 '<p class="dyNote">The colored path follows your request. Choose another activity to start there. A ticket can be drafted from existing evidence, and an investigation can end with a report.</p>'+
 card('Try the request in Codex','<p>'+dayAuto+'</p>'+snippet(active.map(i=>'$'+dayTasks[i][0]).join(' ')+'\n'+t[2]+(invest?' First explain what you think I want, name the scope and wait for my approval.':'')+(active.includes(2)&&task!==2?' Draft a ticket from supported findings.':'')+(hasReview?' Delegate independent reviews of the same version to technical, gap and operations reviewers. Consolidate the findings and stop before publication.':'')+(s.git&&task===5?' After verification, check my authorization for the exact changes and destination before committing or pushing.':'')+(invest&&!s.ticket?' Stop with the investigation report.':''),'Example prompt · requires installed skills','prompt')+
 '<ol>'+t[5].map(line=>'<li>'+esc(line)+'</li>').join('')+'</ol><p class="dyNote">This is a teaching diagram. The page never runs commands, reads recordings or contacts your work systems.</p>')+
 '<details class="dyExtra"><summary>All eight requests and their skills</summary>'+wsTable(dayTasks.map((t,i)=>[textbtn(esc(t[2]),'dyTask:'+i),'<code>$'+t[0]+'</code>']),['Request','Skill'])+'</details>'
}
function dayReuse(){
 const s=dayState(),role=s.side==='role',key=s.match
 let roles=[7,4,3,5,8,0,1,2,6]
 const match=(k,i)=>k==='role'?(role?key===i:daySkillsUse.find(r=>r[0]===key)[1].includes(i)):(!role?key===i:daySkillsUse.find(r=>r[0]===i)[1].includes(key))
 const item=(k,i,txt,parent='')=>'<button id="dg-'+k+i+'" data-action="dyMatch:'+k+i+'" data-edge="'+parent+'" class="dyPeer '+(match(k,i)?'lit':'')+'" aria-pressed="'+(s.side===k&&key===i)+'">'+icon(k==='role'?'file':'tree',16)+'<span>'+txt+'</span></button>'
 const related=role?daySkillsUse.filter(row=>row[1].includes(key)).map(row=>row[0]):daySkillsUse.find(row=>row[0]===key)[1]
 return '<section class="dyWork"><div class="dyNetwork" id="dyWiring"><svg id="dyLinks" aria-hidden="true"></svg><div class="dyPeerCol"><div class="eyebrow">Skills</div>'+daySkillsUse.map(([i])=>item('skill',i,dayTasks[i][1])).join('')+'</div><div class="dyPeerCol"><div class="eyebrow">Specialists</div>'+roles.map(j=>item('role',j,dayRoles[j][1],daySkillsUse.filter(r=>r[1].includes(j)).map(r=>'skill'+r[0]).join(' '))).join('')+'</div></div>'+
 '<div class="dyOutcome"><div aria-live="polite"><div class="eyebrow">'+(role?'Can contribute to':'Can delegate to')+'</div><p>'+related.map(i=>esc(role?dayTasks[i][1]:dayRoles[i][1])).join(' · ')+'</p></div>'+textbtn(role?'See definition':'See skill','dyNode:'+s.side+key,'file')+'</div></section>'+
 '<p class="dyNote">Select either side to trace the connections. The links show possible assignments. A specialist only runs when the coordinator delegates work.</p>'+
 card('Reuse a role and start a fresh review','<p>A technical reviewer can challenge Kubernetes, Terraform and merge request claims. Keep one role definition and start a new reviewer for each job. Supply only the current draft, approved evidence and review criteria.</p><p>For a ticket, the technical, gap and operations reviewers receive the same version separately. The coordinator waits for all three and reconciles conflicting findings. A missing review needs escalation.</p>'+wsControls(btn('Explore ticket review','dyTask:3','','tree'),textbtn('Try the team designer','wsPage:0','code')))+
 tip('A role describes expertise. A skill chooses the roles, specifies their inputs and decides when to bring their work together. Routine code edits can stay with you and Codex.')
}
let dayObserver
function dayDraw(){
 dayObserver?.disconnect()
 const target=$('dyWiring'),svg=$('dyLinks')
 if(!target||!svg)return
 const horizontal=target.classList.contains('dyNetwork')
 function trace(){
  const base=target.getBoundingClientRect()
  if(!base.width)return
  const paths=[]
  for(let child of target.querySelectorAll('[data-edge]')){
   const c=child.getBoundingClientRect()
   for(let id of child.dataset.edge.split(' ').filter(Boolean)){
    let origin=$('dg-'+id)
    if(!origin)continue
    let b=origin.getBoundingClientRect(),lit=origin.classList.contains('lit')&&child.classList.contains('lit')
    let x=(horizontal?b.right:b.left+b.width/2)-base.left,y=(horizontal?b.top+b.height/2:b.bottom)-base.top,u=(horizontal?c.left:c.left+c.width/2)-base.left,v=(horizontal?c.top+c.height/2:c.top)-base.top
    let curve=horizontal?[x+(u-x)*.44,y,u-(u-x)*.44,v]:[x,(y+v)/2,u,(y+v)/2]
    paths.push([lit,'<path d="M'+x+' '+y+' C'+curve.join(' ')+' '+u+' '+v+'" fill="none" stroke="'+(lit?'var(--accent)':'var(--soft)')+'" opacity="'+(lit?1:horizontal?.18:.37)+'" stroke-width="'+(lit?2:1.25)+'"/>'+(lit?'<path d="M'+u+' '+v+(horizontal?' l-6 -3.3 v6.6Z':' l-3.3 -6 h6.6Z')+'" fill="var(--accent)"/>':'')])
   }
  }
  svg.innerHTML=paths.sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('')
 }
 dayObserver=new ResizeObserver(trace);dayObserver.observe(target)
 target.querySelectorAll('[data-edge]').forEach(e=>dayObserver.observe(e));trace()
}


function dayRuleGuide(){
 const s=dayState()
 return '<div class="dySplit"><div><div class="eyebrow">Always available</div><h3>One work account</h3><p>Keep shared preferences in <code>~/.codex/AGENTS.md</code>. Put reusable agents in <code>~/.codex/agents/</code> and skills in <code>~/.agents/skills/</code>.</p></div><div><div class="eyebrow">Project scope</div><h3>One file per distinct set of rules</h3><p>Use <code>AGENTS.md</code> at each project root. Add a nested file only where conventions differ. Local <code>.codex/agents/</code> and <code>.agents/skills/</code> can keep a specialist or procedure inside that repository.</p></div></div>'+
 card('What changes when I switch projects?','<p>'+dayScope+'</p>'+wsTable([['<code>~/.codex/AGENTS.md</code>','How you always want Codex to behave on this account.'],...dayProjects.map(([id,n,rule,f,k,about],j)=>[textbtn(id+'/AGENTS.md','dyNode:repo'+j+'rules'),about])],['Rules file','Responsibility'])+tip(dayWarning)+
 '<details open><summary>Example global instructions</summary>'+snippet(dayRulesText,'~/.codex/AGENTS.md','file')+'</details><p class="dyNote">In this example, investigations require an initial restatement and approval. Give tools only the permissions they need. Written instructions alone cannot restrict a credential.</p>')+
 card('How Codex picks a skill','<p>'+dayAuto+'</p><p>Codex looks for project skills from your starting directory up to the repository root. User-level skills stay available across projects. Each skill folder has a <code>SKILL.md</code> with a name, a description and the actual procedure.</p>'+
 wsLabel('Read a skill example',wsSelect('dyRule',Object.fromEntries(dayTasks.map((t,i)=>[i,t[0]])),s.rule))+
 snippet(daySkillText(s.rule),'~/.agents/skills/'+dayTasks[s.rule][0]+'/SKILL.md','file')+
 snippet('$'+dayTasks[s.rule][0]+' '+dayTasks[s.rule][2],'Explicit invocation · Codex chat','prompt')+
 wsControls(btn('Trace this request','dyTask:'+s.rule,'','tree'),textbtn('Explore the inside of a skill','lesson:3','book')))+
 card('Keep home and work separate','<p>'+dayPrivate+'</p><p>One operating-system account per environment is the simplest way to separate user-level guidance. If both kinds of work share an account, keep employer-specific rules and tools in approved work repositories and use only neutral global defaults.</p>')+dayQuick()
}
const dayQuiz=[
 ['You open backend-api after investigating Kubernetes. What should you do?',['Swap every agent definition.','Start Codex in backend-api and keep the shared skills.','Copy the Kubernetes rules into the new repository.'],1,'The new session discovers the service’s rules. The same account still has the shared skills and roles.'],
 ['You already have a ticket. How do you get independent feedback?',['Run the whole investigation again.','Let the author sign off.','Invoke $review-ticket with the draft and evidence.'],2,'Start at the review skill. Ask for fresh technical, gap and operations reviews of the same version.'],
 ['Which layer should guarantee a maximum of three review rounds?',['A Python controller with an explicit bound.','A request in the writer’s prompt.','The project directory name.'],0,'Check the count in code. A prompt can request a limit, but the controller must enforce it.']
]
function dayQuick(){
 let s=dayState(),i=s.quiz||0,[q,options,ok,why]=dayQuiz[i],a=s.tryIt
 return '<div class="quiz" id="dyQuick"><div class="eyebrow">Try it · '+(i+1)+' of 3</div><h3>'+q+'</h3><div class="choices">'+options.map((txt,j)=>'<button aria-pressed="'+(a===j)+'" class="choice '+(a===j?(j===ok?'correct':'wrong'):'')+'" data-action="dyAnswer:'+j+'"><span>'+('ABC'[j])+'</span>'+txt+'</button>').join('')+'</div>'+(a<0?'':wsReport((a===ok?'Correct. ':'Try again. ')+why,a===ok))+wsControls(textbtn(i===2?'First question':'Next question','dyQuiz:'+((i+1)%3)))+'</div>'
}
function dayTools(){
 const s=dayState(),choice=dayPython[s.tool]
 return '<section class="dyToolPick"><div class="dyChoose">'+dayPython.map(([name],i)=>'<button data-action="dyTool:'+i+'" aria-pressed="'+(s.tool===i)+'">'+icon(['book','file','code','tree','shell','reset','check'][i],17)+name+'</button>').join('')+'</div><div class="dyChoice" aria-live="polite"><div class="eyebrow">Recommended starting point</div><h2>'+choice[1]+'</h2><p>'+choice[2]+'</p>'+(s.tool===6?'<p class="dyNote">A person approves the exact target and change. A separate verifier checks the outcome. Pause on uncertainty.</p>':'')+wsControls(s.tool>=5?btn('Build a controller','wsPage:1','','code'):btn('Show this workflow','dyTask:'+([7,2,5,4,0][s.tool]),'','tree'))+'</div></section>'+
 tip('<strong>Start with the smallest useful workflow.</strong> Codex can coordinate routine requests. Introduce Python where software must enforce a limit, validate a handoff or wait for approval.')+
 card('Seven questions to remember','<p>'+dayPrinciple+'</p>'+wsTable(dayMental.map(([name,ask,answer])=>['<strong>'+name+'</strong>',ask,answer]),['Component','Ask yourself','Example']))+
 card('Keep a copy for your own setup','<p>Download this guide as a Markdown reference. It includes the directory tree, two workflow maps, all eight example procedures, role definitions and the Python decision guide. It does not install anything.</p>'+wsControls(btn('Download guide','dyGet','primary','download'),textbtn('Build your own team','wsPage:0','code')))
}
function dayDownload(){
 let fence=String.fromCharCode(96).repeat(3),block=(txt,type='')=>fence+type+'\n'+txt+'\n'+fence
 let list=rows=>rows.map(([a,b,c])=>'- **'+a+'** — '+b+(c?' '+c:'')).join('\n')
 let guide=['# One setup for your workday',dayPrinciple,'## 1. Directory architecture', 'This example assumes a dedicated work computer or work account. The last two reviewer files are optional additions for the independent ticket review team.',block(dayTreeText()),dayScope,dayWarning,dayPrivate,
 '## 2. How requests flow',block(['You + global AGENTS.md + project AGENTS.md','  │','  Codex coordinator','  │','  ├─ Kubernetes or Terraform investigation','  │  ├─ Stop with findings','  │  └─ Optional ticket draft','  │     ├─ Technical review   ┐','  │     ├─ Gap review         ├─ Consolidate findings','  │     └─ Operations review  ┘','  ├─ Merge request review → review findings','  ├─ Edit code → test and verify → check authorization → commit and push','  └─ Meeting → notes and tasks → optional follow-up draft'].join('\n')),
 'Use any workflow independently. You can draft from supplied evidence, review an existing ticket, or stop after an investigation. Only delegate the parts the request needs.','## 3. Rules by scope',block(dayRulesText,'md'),
 ...dayProjects.map(([id,label,rule,folder,skill,about])=>'### '+id+'/AGENTS.md\n\n'+about+'\n\n- '+rule+(skill?'\n- Example repository skill: '+skill:'')),
 '### Private operations records',list(dayOps),'## 4. Skill selection',dayAuto,'A skill directory contains SKILL.md and may include scripts, templates and references. Team-specific workflows belong under the project’s .agents/skills/ directory. Use distinct descriptive names.',
 ...dayTasks.map((t,i)=>['### '+t[1],'Start in ~/projects/work/'+dayProjects[t[3]][0]+'/','> $'+t[0]+' '+t[2],block(daySkillText(i),'md'),'Expected result — '+t[6]].join('\n\n')),
 '## 5. Shared specialists',block(daySkillsUse.map(([i,ids])=>dayTasks[i][0]+' → '+ids.map(j=>dayRoles[j][1]).join(', ')).join('\n')),
 'Each role definition can serve multiple teams. Start fresh instances for independent reviews. Share the same version and evidence without exposing peer verdicts. Collect every required reply. The skill describes which workers to delegate to and when.',
 ...dayRoles.map(([id,name],i)=>'### ~/.codex/agents/'+id+'.toml\n\n'+block(dayRoleText(i),'toml')),
 '## 6. Moving between repositories',dayScope,dayWarning,'Use a work account for company-specific user defaults. If your account is shared across work and home, keep sensitive rules, roles and procedures within approved work projects. Enforce tool access with scoped permissions.',
 '## 7. Where Python fits',list(dayPython),'## Seven questions to remember',list(dayMental),dayPrinciple,'## Quick checks',...dayQuiz.map(([q,answers,correct,why])=>'**'+q+'**\n\n'+answers[correct]+' '+why),
 '## Official guides',...['AGENTS.md','Subagents','Skills'].map((n,i)=>'- ['+n+']('+docs[i]+')')]
 download(guide.join('\n\n')+'\n','workplace-architecture.md','text/markdown;charset=utf-8')
}
function dayPage(){
 const i=dayState().tab
 return '<div class="dyPage"><div class="pageintro"><div class="eyebrow">Workplace guide · '+(orderFor('dyTab').indexOf(i)+1)+' of 5</div><h1 class="plain">One setup for your workday</h1><p>'+[
  'Keep roles and skills side by side on a dedicated work account. Select a folder to see its purpose, or switch projects to compare the rules Codex reads.',
  'Pick a request to follow it through Codex. Combine steps when you need a longer workflow, or stop as soon as you have the result you asked for.',
  'One specialist can join several teams. Select a skill or a role to see where it fits. Each job gets its own context.',
  'Write a rule once at the right level. Then give each repeatable activity a clear skill name so Codex can find it.',
  'Choose a task to see when a skill is enough and when a Python controller earns its place.'
 ][i]+'</p></div><div class="dyTabs">'+sortedTabs(dayTabs,'dyTab',i,orderFor('dyTab'))+'</div><div id="dyPanel">'+[dayDirectory,dayFlow,dayReuse,dayRuleGuide,dayTools][i]()+'</div>'+
 '<details class="source"><summary>Official Codex guides · online</summary>'+['AGENTS.md discovery','Custom agents','Skill discovery'].map((t,j)=>'<a href="'+docs[j]+'" target="_blank" rel="noopener noreferrer">'+t+'</a>').join('')+'</details></div>'
}
function dayAct(act,x,el){
 const s=dayState(),n=Number(x),go=i=>{s.tab=i;state.view='workday';render()}
 let before=$('dyScroll')?.scrollTop||0
 if(act==='dyOpen')return go(s.tab)
 if(act==='dyTab')return go(n)
 if(act==='dyGet')return dayDownload()
 if(act==='dyFull')return popup('Work directory','<pre class="paper">'+esc(dayTreeText())+'</pre>'+wsControls(btn('Download guide','dyGet','primary','download'),textbtn('Close','close')))
 if(act==='dyFold')s.open=s.open.includes(x)?s.open.filter(v=>v!==x):[...s.open,x]
 if(act==='dyAll')s.open=n?dayNodes.filter(v=>v.children.length).map(v=>v.id):['home']
 if(act==='dyRepo')s.repo=n
 if(act==='dyNode'){
  s.node=x;let k=dayNode(x)
  if(k.id.startsWith('repo'))s.repo=k.ref
  while(k){if(k.children.length&&!s.open.includes(k.id))s.open.push(k.id);k=dayNode(k.parent)}
  if(s.tab!==0){go(0);$('dyScroll').querySelector('.chosen')?.scrollIntoView({block:'nearest'});if(innerWidth<=750)$('dyDetail').scrollIntoView({block:'start'});return}
 }
 if(act==='dyTask'){s.task=n;if(s.tab!==1)return go(1)}
 if(act==='dyRole'){s.side='role';s.match=n;return go(2)}
 if(act==='dyMatch'){s.side=x.startsWith('role')?'role':'skill';s.match=Number(x.slice(s.side.length))}
 if(act==='dyRule')s.rule=n
 if(act==='dyTool')s.tool=n
 if(act==='dyAnswer')s.tryIt=n
 if(act==='dyQuiz'){s.tryIt=-1;s.quiz=n}
 let top=el?.getBoundingClientRect().top,fromLookup=el?.closest(".dyExtra")
 render(false)
 if($('dyScroll'))$('dyScroll').scrollTop=before
 let target=el?.id?$(el.id):el?.dataset?.action?document.querySelector('#dyPanel [data-action="'+el.dataset.action+'"]'):el?.dataset?.dyoption?document.querySelector('[data-dyoption="'+el.dataset.dyoption+'"]'):null
 if(target){target.focus({preventScroll:true});if(top!==undefined&&act!=='dyTask'&&act!=='dyNode'&&act!=='dyFold'&&act!=='dyAll')window.scrollBy(0,target.getBoundingClientRect().top-top)}
 if(act==='dyNode'){
   $('dyScroll').querySelector('.chosen')?.scrollIntoView({block:'nearest'})
   if(innerWidth<=750)$('dyDetail').scrollIntoView({block:'start'})
 }
 if(act==='dyTask'&&(top>innerHeight*.75||fromLookup))$('dyPanel').scrollIntoView({block:'start'})
 if(act==='dyAnswer')$('dyQuick').querySelector('.feedback')?.scrollIntoView({block:'nearest'})
 if(act==='dyTool'&&innerWidth<=650)document.querySelector('.dyChoice').scrollIntoView({block:'nearest'})
}
document.addEventListener('change',e=>{
 const f=e.target
 if(f.id==='dyRequest'||f.id==='dyRule')dayAct(f.id==='dyRequest'?'dyTask':'dyRule',f.value,f)
 if(f.dataset.dyoption){dayState()[f.dataset.dyoption]=f.checked;dayAct('dyOption','',f)}
})



