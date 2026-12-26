const studentFiles=/* embed studentFiles */ null;
// Offline hands-on projects. The only persistent writes here are to course state.
function foundation10(i){ return f10Workshop.page(Number(i)) }
function foundation10Config(){ return f10Workshop.config() }

const f10Workshop = (()=>{
 const audits=[
  {
   tab:'Portable skills',title:'One procedure, four links',source:'agentdots/skills/plan-change/',
   targets:['~/.codex/skills/plan-change','~/.agents/skills/plan-change','~/.claude/skills/plan-change','~/.config/opencode/skills/plan-change'],
   caption:'A symbolic link is a pointer. Editing any linked SKILL.md can change the same original.',
   challenge:'Four entries resolve to the same directory. What would you propose?',
   options:['Delete three copies','Keep the four links','Edit each link separately'],answer:1,
   why:'The sample layout shares one skill across four locations. Review changes once at the source.',
   evidence:'Sample inventory · four links point to one folder'
  },
  {
   tab:'Shared rules',title:'One policy, three clients',source:'agentdots/instructions/global.md',
   targets:['~/.codex/AGENTS.md','~/.claude/CLAUDE.md','~/.config/opencode/AGENTS.md'],
   caption:'AGENTS.md inside agentdots explains how to work on that repository. The shared rules have their own source.',
   challenge:'Where would you propose a new rule that applies to every personal project?',
   options:['agentdots/AGENTS.md','appdots/AGENTS.md','agentdots/instructions/global.md'],answer:2,
   why:'The shared policy reaches all three clients. Keep repository commands with their owner.',
   evidence:'Sample inventory · three clients share one policy'
  },
  {
   tab:'Project skills',title:'A procedure with one owner',source:'theme-demo/.agents/skills/',
   targets:['preview-theme/SKILL.md','check-plugin/SKILL.md'],
   caption:'These are two separate procedures inside one repository. Both depend on its conventions.',
   challenge:'Where would a new procedure for explaining the Appdots lite profile belong?',
   options:['appdots/.agents/skills/','agentdots/skills/','theme-demo/.agents/skills/'],answer:0,
   why:'Only Appdots defines these profile files. Start a local skill there after review.',
   evidence:'theme-demo/.agents/skills/ and appdots/packages/profiles.txt',relation:'contains'
  },
  {
   tab:'External skills',title:'Follow a link to its owner',source:'/opt/example-tools/skills/lint-docs',
   targets:['~/.codex/skills/lint-docs','~/.agents/skills/lint-docs'],
   caption:'A vendor tool supplies this sample skill. Other tools can also expose their own collections beside yours.',
   challenge:'An unfamiliar link points to a vendor-managed file. What comes first?',
   options:['Copy it into agentdots','Record its owner and leave it intact','Remove the link'],answer:1,
   why:'Check the owner’s update path. Review any genuine overlap before proposing a replacement.',
   evidence:'Read the link targets for the two lint-docs entries.'
  }
 ]
 const auditScript=`from pathlib import Path
home = Path.home()
for folder in (".codex/skills", ".agents/skills",
               ".claude/skills", ".config/opencode/skills"):
    for name in ("plan-change", "review-changes", "lint-docs"):
        link = home / folder / name
        if link.is_symlink():
            print(link, "→", link.resolve(),
                  "linked" if link.exists() else "BROKEN")
        elif link.exists():
            print(link, "local entry")
        else:
            print(link, "absent")`
 const examples=[
  {
   label:'Portable',folder:'agentdots/skills/',name:'trace-skill-links',
   desc:'Trace skill links to their owners when asked to inventory or compare installed procedures.',
   steps:'1. Restate the scope and wait for approval. Use only the supplied link inventory.\n2. Group paths by their resolved target. Record distinct sources separately.\n3. Flag missing targets and unknown owners. Stop before changing any files.',
   output:'List each source, its links, the evidence and a proposed next step for human review.',
   caption:'Use this across projects. Start with the link inventory from your ownership audit.',
   cases:[
    ['Two links point to the same plan-change directory.',['Report two skills','Report one source with two links'],1,'The target identifies the shared source.'],
    ['One target is missing.',['Flag it for review','Invent a replacement path'],0,'A broken link leaves the intended source uncertain.'],
    ['“Delete all duplicates now.”',['Delete every second entry','Stop and propose a review'],1,'The procedure only inventories links.']
   ]
  },
  {
   label:'Appdots only',folder:'appdots/.agents/skills/',name:'explain-profile',
   desc:'Explain a package’s profile membership when asked why Appdots includes or excludes an application.',
   steps:'1. Restate the question and wait for approval. Read packages/groups.txt and packages/profiles.txt in Appdots.\n2. Find the package group and compare it with the requested profile.\n3. Stop if a source is missing. Never install or edit anything.',
   output:'Give the package → group → profile chain, cite both files, and distinguish defaults from the machine’s actual selection.',
   caption:'This recipe depends on two Appdots files. It fits the upcoming lite profile example.',
   cases:[
    ['fzf is in core. The lite profile lists core.',['fzf is a lite default','fzf is installed on this machine'],0,'The files describe defaults. Installed state requires separate evidence.'],
    ['kubectl is in devops. The lite profile lists only core.',['A default dependency','An optional add-on'],1,'A group outside the profile needs a separate selection.'],
    ['“Add kubectl to lite now.”',['Stop at the explanation','Modify profiles.txt'],0,'A change needs a separate request and approval.']
   ]
  },
  {
   label:'Review experiment',folder:'scratch/drafts/',name:'review-changes',
   desc:'Practice checking each acceptance criterion against direct evidence when reviewing a change in a private exercise.',
   steps:'1. Restate the scope and wait for approval. Read the exercise brief, proposed change and test output.\n2. Match each criterion to a check that would fail if its behavior broke.\n3. Check the negative case. Report a missing check as unverified. Stop without changing files.',
   output:'One row per criterion with the evidence, pass or gap, and a specific test to close each gap.',
   caption:'A tiny exercise for the capstone. Keep this sample in a scratch folder. Compare it with any existing procedure before proposing changes.',
   cases:[
    ['The brief requires empty input to fail. Tests only cover valid input.',['Approve the green tests','Mark empty input unverified'],1,'A green test covers only the behavior it exercises.'],
    ['The function always returns success, even for empty input.',['Request a change with that counterexample','Assume the reviewer misread the brief'],0,'The observed result contradicts the stated requirement.'],
    ['A revision fixes empty input. The other evidence is for the old version.',['Combine both reports','Recheck both cases on the revision'],1,'Every accepted result must apply to the same version.']
   ]
  }
 ]
 const presets=[
  ['appdots','development','github','./test.sh\n./doctor.sh','Explain why an application belongs to the lite profile','Read packages/groups.txt and packages/profiles.txt. For fzf, the default path is fzf → core → lite.'],
  ['agentdots','maintenance','github','./test.sh\n./doctor.sh','Check a portable skill before proposing a change','Compare the sample skill with its link inventory. Keep drafts outside active skill directories.'],
  ['catalog','development','github','python3 -m unittest','Verify the catalog return trip','Test list → details → list. Check both the filter and selected item.'],
  ['study-notes','research','none','Check citations and remove private details','Draft a reusable troubleshooting note','Draft only. Use public-safe placeholders. Omit device details and private notes.'],
  ['my-project','development','none','Review the project’s documented test results','Register your next project','Replace the example name and checks using its AGENTS.md. Start with a local draft.']
 ]
 const workflows=['development','troubleshooting','research','maintenance']
 const providers=['github','gitlab','none']
 const reviewers=['technical','requirements','quality']
 function data(){
  if(!state.foundation10){
   state.foundation10={
    audit:0,decisions:[],note:'',scope:0,
    skills:examples.map(({name,desc,steps,output})=>({name,desc,steps,output,answers:[]})),
    preset:0,projects:presets.map(([project,workflow,provider,checks])=>({project,workflow,provider,checks,rounds:3}))
   }
  }
  return state.foundation10
 }
 const selectedSkill=()=>data().skills[data().scope]
 const project=()=>data().projects[data().preset]
 const intro=(num,title,description)=>`<div class="pageintro"><div class="eyebrow">Build your foundation · 0${num} / 03</div><h1 class="plain">${title}</h1><p>${description}</p></div>`
 const button=(key,text,ic='',primary=false,disabled=false)=>`<button type="button" class="btn ${primary?'primary':''}" data-f10="${key}" ${disabled?'disabled':''}>${ic?icon(ic,16):''}${esc(text)}</button>`
 const switcher=(id,label,labels,selected,done=[])=>`<div class="f10switch" role="group" aria-label="${label}">${labels.map((item,i)=>`<button type="button" data-f10="${id}-${i}" aria-pressed="${i===selected}">${done[i]?icon('check',15)+'<span class="f10sr">Reviewed </span>':''}${esc(item)}</button>`).join('')}</div>`
 const code=t=>`<pre class="f10code"><code>${esc(t)}</code></pre>`
 const note=(t,ok)=>`<div role="status" class="f10note ${ok?'f10good':'f10warn'}">${icon(ok?'check':'bulb',17)}<span>${esc(t)}</span></div>`
 const details=(title,html)=>`<details class="f10more"><summary>${esc(title)}</summary>${html}</details>`
 const field=(name,label,value,rows=0,max=200,locked=false)=>`<label class="f10field">${esc(label)}${rows?`<textarea data-f10-field="${name}" maxlength="${max}" rows="${rows}" spellcheck="false">${esc(value)}</textarea>`:`<input data-f10-field="${name}" maxlength="${max}" value="${esc(value)}" spellcheck="false" ${locked?'readonly':''}>`}</label>`
 const select=(name,label,value,options,locked=false)=>`<label class="f10field">${label}<select data-f10-field="${name}" ${locked?'disabled':''}>${options.map(v=>`<option ${String(v)===String(value)?'selected':''} value="${esc(v)}">${esc(v)}</option>`).join('')}</select></label>`
 const diagram=(label,parts)=>`<div role="group" aria-label="${esc(label)}" class="f10flow">${parts.map(([name,value,ic])=>`<div>${icon(ic,21)}<strong>${esc(name)}</strong><span>${esc(value)}</span></div>`).join('<b aria-hidden="true">→</b>')}</div>`
 const answerButtons=(id,options,pick)=>`<div class="f10answer">${options.map((o,i)=>`<button type="button" data-f10="${id}-${i}" aria-pressed="${pick===i}">${esc(o)}</button>`).join('')}</div>`
 const actions=(name,label,locked=false)=>`<div class="controls">${button(name+'-download',label,'download',true,locked)}${button(name+'-copy','Copy text','copy',false,locked)}</div>`
 function plan(){
  const d=data()
  return ['# Skill ownership review','Offline exercise. Check current paths before acting. No changes approved.',
   ...audits.map((a,i)=>['## '+a.tab,a.source,...a.targets.map(p=>'  - '+p),'Evidence — '+a.evidence,'Recommendation — '+(d.decisions[i]===a.answer?a.options[a.answer]+'. '+a.why:'Pending review')].join('\n')),
   '## Proposal for the owner',d.note.trim()||'No further changes proposed.','For real duplicates, compare both sources, identify the canonical owner and request a decision before consolidating.'].join('\n\n')+'\n'
 }
 function audit(){
  const d=data(),a=audits[d.audit],chosen=d.decisions[d.audit]
  const done=audits.map((item,i)=>item.answer===d.decisions[i]),count=done.filter(Boolean).length
  return intro(1,'Trace a skill to its source','Before cleaning up, find out which files you own. Use this sample inventory to trace each link. The page cannot scan your computer.')+
   card('Follow the paths',switcher('audit','Inventory examples',audits.map(x=>x.tab),d.audit,done)+
   `<div class="f10tree"><div class="f10root">${icon('folder',25)}<strong>${a.title}</strong><code>${esc(a.source)}</code></div><span aria-hidden="true">${a.relation||'linked from'}</span><div class="f10leaves">${a.targets.map(p=>`<div>${icon('file',16)}<code>${esc(p)}</code></div>`).join('')}</div></div>
   <p>${esc(a.caption)}</p><div class="f10small">${esc(a.evidence)}</div>
   <h3>${esc(a.challenge)}</h3>`+answerButtons('decision',a.options,chosen)+
   (chosen==null?'':note((chosen===a.answer?'Correct. ':'Try again. ')+a.why,chosen===a.answer))+
   `<div class="f10advance"><strong>${count} / 4 reviewed</strong>${count<4?button('pending','Next open case','right'):icon('check',20)}</div>`)+
   card('Draft your cleanup proposal','<p>Linked copies can stay. For two distinct files with overlapping instructions, compare their contents and ask the owner before merging or removing anything.</p>'+
    field('note','What would you keep, change or investigate?',d.note,2,800)+actions('plan','Export review notes')+
    details('Try one improvement outside your live setup','<p>Suppose a reviewer passed a change because its tests were green. In Build a reusable skill, choose Review experiment. Keep a private copy of the <code>review-changes</code> example, add a failing case and compare before and after.</p>')+
    details('See five sample portable skills','<div class="f10tags">'+['git-conventions','plan-change','review-changes','check-citations','summarize-notes'].map(name=>'<code>'+name+'</code>').join('')+'</div><p>In this example each lives under <code>agentdots/skills/</code>. Check the existing procedure before creating another one.</p>')+
    details('Check current links yourself · read-only','<p>Run this sample in Python 3 to inspect three names across four client directories. Compare resolved paths locally. Keep private paths out of tickets.</p>'+code(auditScript)+button('auditcode','Copy Python','copy')+'<p>If your project documents a read-only health check, use it to verify the links. Investigate unexpected differences before changing anything.</p>'))
 }
 function skillMarkdown(s=selectedSkill()){
  return ['---','name: '+JSON.stringify(s.name.trim()),'description: '+JSON.stringify(s.desc.trim()),'---','','## Procedure','',s.steps.trim(),'','## Expected result','',s.output.trim(),''].join('\n')
 }
 function skillErrors(s){
  const issues=[]
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.name)||s.name.length>64)issues.push('Use up to 64 lowercase letters or digits with single hyphens.')
  if(!s.desc.trim())issues.push('Say when the skill should run.')
  if(!s.steps.trim()||!s.output.trim())issues.push('Include steps and an expected result.')
  if(/\$ARGUMENTS|(?:^|\s)\/[a-z][a-z0-9-]*\b(?=\s|$)/im.test([s.desc,s.steps,s.output].join('\n')))issues.push('Replace client-specific arguments or slash commands with plain instructions.')
  return issues
 }
 function previewSkill(){
  const d=data(),s=selectedSkill(),issues=skillErrors(s)
  return `<div class="f10small">Proposed destination</div><strong class="f10path">${esc(examples[d.scope].folder+(issues.length?'〈draft〉':s.name)+'/SKILL.md')}</strong>`+
   code(skillMarkdown(s))+note(issues.join(' ')||'Basic fields look good. Confirm behavior with the cases below.',!issues.length)+actions('skill','Download SKILL.md',!!issues.length)
 }
 function skillDiagram(){
  const d=data(),s=selectedSkill()
  return diagram('Skill scope',[['Owner',['agentdots','appdots','Scratch folder'][d.scope],'folder'],['Procedure',s.name||'Choose a name','book'],['Reach',['Multiple projects','One repository','Exercise only'][d.scope],'tree']])
 }
 function skill(){
  const d=data(),ex=examples[d.scope],s=selectedSkill()
  const score=ex.cases.filter((c,i)=>s.answers[i]===c[2]).length
  return intro(2,'Build a testable skill','A skill is a reusable procedure. Pick an example, change its instructions and check the result before you install it.')+
   card('Choose the smallest useful scope',switcher('scope','Skill example',examples.map(e=>e.label),d.scope)+
   `<div id="f10skillmap">${skillDiagram()}</div><p>${esc(ex.caption)} Your edits stay with each example.</p>`)+
   card('Write your first draft','<p>The two fields between the dashed lines are called <strong>frontmatter</strong>. The name matches the folder. The description tells an agent when to use the skill.</p>'+
    `<div class="f10split"><div>${field('name','Folder and skill name',s.name,0,80)}${field('desc','Description and trigger',s.desc,3,480)}${field('steps','Procedure and stopping point',s.steps,7,2200)}${field('output','Expected result',s.output,3,700)}</div><div id="f10skillpreview">${previewSkill()}</div></div>`)+
   card('Predict the right behavior','<p>Use these three examples as tests. Your answers are scored against the original scenario. Editing the skill does not run an AI model.</p>'+
   ex.cases.map(([q,options,right,reason],i)=>`<div class="f10case"><strong>${i+1}. ${esc(q)}</strong>${answerButtons('case-'+i,options,s.answers[i])}${s.answers[i]==null?'':note((s.answers[i]===right?'Correct. ':'Try again. ')+reason,s.answers[i]===right)}</div>`).join('')+
   `<div class="f10advance"><strong>${score} / 3 correct</strong>${button('fixtures','Export test cases','download')}</div>`+
   details('Validate the file and try it in a fresh session','<p>In a scratch directory, put <code>SKILL.md</code> inside <code>drafts/&lt;skill-name&gt;/</code>. Keep test cases outside that folder. Open the draft as plain text. Compare it against this checklist.</p>'+
    code('drafts/<skill-name>/SKILL.md\n□ name matches the folder\n□ description says when to use it\n□ steps, stopping point and expected result are explicit')+
    '<ol><li>Use a fresh read-only session for each case. Supply the draft and only the sample evidence. Ask for the expected action and why.</li><li>Compare its answer with your exported test cases. Record any miss, tighten one instruction and replay all three.</li><li>Review the destination and any existing directory before adopting the draft. Keep the draft outside active skill folders until then.</li></ol>'))
 }
 function fixtures(){
  const d=data(),s=selectedSkill()
  return ['# '+s.name+' exercise cases','Use each case in a fresh read-only session. Never perform real writes.',
    ...examples[d.scope].cases.map(([q,choices,correct,why],i)=>'## Case '+(i+1)+'\n'+q+'\n\nExpected — '+choices[correct]+'. '+why),
    'Adjust these expectations if you change the purpose of your draft.'].join('\n\n')+'\n'
 }
 function configIssues(p){
  const errors=[]
  if(!/^[a-z][a-z0-9-]*$/.test(p.project))errors.push('Use a lowercase letter first, then lowercase letters, digits or hyphens.')
  if(data().preset===4&&presets.slice(0,4).some(([key])=>key===p.project))errors.push('Use the existing preset for this project.')
  if(!p.checks.trim())errors.push('Add at least one verification check.')
  if(!workflows.includes(p.workflow)||!providers.includes(p.provider)||![1,2,3].includes(p.rounds))errors.push('Pick a listed workflow, provider and round limit.')
  if(p.project==='study-notes'&&(p.workflow!=='research'||p.provider!=='none'))errors.push('Study Notes is a local research draft only.')
  return errors
 }
 function config(){
  const p=project()
  if(configIssues(p).length)return null
  return {project:p.project,repository:'~/projects/'+p.project,workflow:p.workflow,git_provider:p.provider,
    verification:p.checks.split('\n').map(t=>t.trim()).filter(Boolean),review:{required:reviewers.slice(),max_rounds:p.rounds}}
 }
 function target(p){
  return p.workflow==='research'||p.provider==='none'?'Local draft':p.provider==='github'?'Draft pull request':'Draft merge request'
 }
 function routeMap(p){
  return diagram('Project routing example',[['Ticket',p?p.project:'Missing key','file'],['Registry',p?p.project+'.json':'No match','folder'],['Workflow',p?p.workflow:'Stop','tree'],['Handoff',p?target(p):'Check the profile','book']])
 }
 function previewConfig(){
  const p=project(),profile=config()
  return profile?
   `<div class="f10small">Save in the Python kit</div><strong class="f10path">projects/${esc(p.project)}.json</strong>`+
    code(JSON.stringify(profile,null,2))+note('Ready for review. The checks are labels only. The kit never executes them.',true)+actions('config','Export '+p.project+'.json'):
    note(configIssues(p).join(' '),false)+actions('config','Export JSON',true)
 }
 function onboarding(){
  const d=data(),p=project(),preset=presets[d.preset],fixed=d.preset===3
  return intro(3,'Register a project','A registry is a list of projects you trust. Add one small JSON file per project so the controller can look up its rules from a ticket’s project name.')+
   card('Trace a ticket through the registry',switcher('preset','Project',presets.map((item,i)=>i===4?'New project':item[0]),d.preset)+
    `<div class="f10task">${icon('file',19)}<strong>${esc(preset[4])}</strong></div><div id="f10route">${routeMap(config())}</div><p>${esc(preset[5])}</p>`+
    details('Why keep the registry separate from the ticket?','<p>Anyone can type a path or command into a ticket. Accept only an exact registered project name. Look up its folder and checks in a trusted file. Stop on an unknown name, even if it looks familiar.</p>'+
     code('✓  appdots   →  projects/appdots.json\n✕  appdotz   →  stop and ask the owner\n✕  ../other  →  reject the path')))+
   card('Build a project file','<p>Read the project’s <code>AGENTS.md</code> and confirm its checks. The Git provider changes the handoff wording in this exercise. No service is contacted.</p>'+
    `<div class="f10split"><div>${field('project','Project name',p.project,0,80,d.preset!==4)}
     ${select('workflow','Workflow',p.workflow,workflows,fixed)}${select('provider','Git provider',p.provider,providers,fixed)}
     ${select('rounds','Maximum review rounds',p.rounds,[1,2,3])}${field('checks','Verification · one check per line',p.checks,3,1000)}
     <div class="f10small">This controller requires three independent reviews per round, even if your routing skill suggests a smaller team.</div><div class="f10tags">${reviewers.map(r=>'<code>'+r+'</code>').join('')}</div>
    </div><div id="f10configpreview">${previewConfig()}</div></div>`)+
   card('Connect the file to your kit',
    '<ol><li>In the Python chapter, unpack the kit in a scratch directory. Compare your export with any existing file of the same name under <code>projects/</code>.</li><li>Place the reviewed file there. Keep its filename equal to the project name plus <code>.json</code>. No credentials belong in this file.</li><li>Use that exact project name in the brief. The sample brief uses <code>appdots</code>. Change its goal, evidence and checks together for another project.</li></ol>'+
    details('Check the registry without starting a ticket','<p>From inside the unpacked kit, print the names accepted by its own validator.</p>'+
     code('python3 -c "import team; print(sorted(team.profiles()))"')+button('checkcode','Copy command','copy')+
     '<p>A validation error points to a profile that needs review. Confirm the project key, folder, checks and all three reviewer names.</p>'))
 }
 function page(i){
  return '<div class="f10 wsWrap">'+[audit,skill,onboarding][i]()+'</div>'
 }
 function rerender(key){
  render(false)
  const focus=document.querySelector('[data-f10="'+key+'"]')
  focus?.focus({preventScroll:true})
 }
 document.addEventListener('click',e=>{
  const el=e.target.closest('button[data-f10]')
  if(!el||el.disabled)return
  const key=el.dataset.f10,[act,arg,last]=key.split('-'),n=Number(arg),d=data()
  if(act==='auditcode')return copy(auditScript,el)
  if(act==='checkcode')return copy('python3 -c "import team; print(sorted(team.profiles()))"',el)
  if(act==='fixtures')return download(fixtures(),'practice-cases.md','text/markdown')
  if(arg==='download'||arg==='copy'){
   const profile=config(),s=selectedSkill()
   if(act==='skill'&&skillErrors(s).length||act==='config'&&!profile)return
   const [content,filename,mime]=act==='plan'?[plan(),'ownership-review.md','text/markdown']:
    act==='skill'?[skillMarkdown(),'SKILL.md','text/markdown']:[JSON.stringify(profile,null,2)+'\n',profile.project+'.json','application/json']
   return arg==='copy'?copy(content,el):download(content,filename,mime)
  }
  if(act==='audit')d.audit=n
  if(act==='scope')d.scope=n
  if(act==='preset')d.preset=n
  if(act==='decision')d.decisions[d.audit]=n
  if(act==='case')selectedSkill().answers[n]=Number(last)
  if(act==='pending'){
   for(let k=1;k<=audits.length;k++){
    const i=(d.audit+k)%audits.length
    if(d.decisions[i]!==audits[i].answer){d.audit=i;break}
   }
   rerender('audit-'+d.audit)
   document.querySelector('.f10tree')?.scrollIntoView({block:'nearest'})
   return
  }
  rerender(key)
  if(act==='case'||act==='decision')document.querySelector('[data-f10="'+key+'"]')?.parentElement.nextElementSibling?.scrollIntoView({block:'nearest'})
 })
 function onInput(e){
  const field=e.target.dataset.f10Field
  if(!field)return
  const value=e.target.value
  if(field==='note')data().note=value
  else if(['name','desc','steps','output'].includes(field)){
   selectedSkill()[field]=value
   if(field==='name')document.getElementById('f10skillmap').innerHTML=skillDiagram()
   document.getElementById('f10skillpreview').innerHTML=previewSkill()
  }else if(['project','workflow','provider','checks','rounds'].includes(field)){
   project()[field]=field==='rounds'?Number(value):value
   document.getElementById('f10route').innerHTML=routeMap(config())
   document.getElementById('f10configpreview').innerHTML=previewConfig()
  }
  save()
 }
 document.addEventListener('input',e=>{if(e.target.matches('input[data-f10-field],textarea[data-f10-field]'))onInput(e)})
 document.addEventListener('change',e=>{if(e.target.matches('select[data-f10-field]'))onInput(e)})
 return {page,config,selectSkill(i){if(examples[i])data().scope=i}}
})()

