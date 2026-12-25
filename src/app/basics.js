// Four offline lessons. Only the learner's selections go into workshop state.
function basics11(i){return basicsPages11[Number(i)]()}

const basicsPages11=(()=>{
 const data=()=>state.basics11??={
  pkg:0,predictions:[],tool:0,file:0,stage:0,job:0,places:[],part:0,trial:0,claims:[]
 }
 const intro=heading10
 const page=(header,...items)=>'<div class="b11 wsWrap">'+header+items.join('')+'</div>'
 const choice=(key,body,current,css='')=>`<button type="button" class="${css}" data-b11="${key}" aria-pressed="${current}">${body}</button>`
 const action=(key,label,ic,css='btn')=>`<button type="button" class="${css}" data-b11="${key}">${icon(ic,17)}${esc(label)}</button>`
 const choices=(key,title,labels,selected)=>`<div class="b11Choices" role="group" aria-label="${esc(title)}">${labels.map((label,i)=>choice(key+'-'+i,esc(label),selected===i)).join('')}</div>`
 const arrows=items=>items.join('<span class="b11Arrow" aria-hidden="true">→</span>')
 const status=(ok,msg)=>`<div class="b11Result ${ok?'success':'caution'}" role="status">${icon(ok?'check':'bulb',18)}<span>${msg}</span></div>`
 const line=(name,detail)=>`<div><strong>${esc(name)}</strong><small>${esc(detail)}</small></div>`
 const note=t=>'<p class="b11Note">'+t+'</p>'
 const packages=[
  ['fzf','core','E2','A fuzzy finder for lists of files or commands.'],
  ['kubectl','devops','E3','A command-line tool in the optional devops group.']
 ]
 const examples=packages.map(row=>row[0])
 const prompt='Use only the supplied excerpts. Explain whether lite includes fzf and kubectl by default. Cite both files. Stop before any edits or installs.'
 const facts='packages/groups.txt — [core] contains fzf. [devops] contains kubectl.\npackages/profiles.txt — lite = core. full = core editor workstation.'
 function setup(){
  const d=data(),[pkg,group,id,hint]=packages[d.pkg],pick=d.predictions[d.pkg]
  const tools=[
   ['Browser','Rehearse a decision','You choose an answer using sample data. The browser checks it against a fixed answer key. It has no connection to your projects, terminal or agent sessions.'],
   ['Python kit','Run a controller locally','Python reads a brief, checks review results and records the next step in SQLite, a local database. You supply the reviews. The kit makes no model calls.'],
   ['Codex','Give a worker the evidence','Codex is an agent harness. The workshop uses a TOML file to describe a Codex role. For optional live practice, paste this self-contained question into a fresh read-only session.'],
   ['OpenCode','Try the same task in a second harness','The sample agentdots layout shares rules and skills with OpenCode too. Start with the same question and evidence. Recreate the role using the harness’s own format before comparing custom agents.']
  ]
  const [,title,details]=tools[d.tool]
  const checked=packages.filter((_,i)=>d.predictions[i]===i).length
  return page(intro('Getting started · appdots','Setup &amp; tools','Start with appdots, a sample project. Use the two excerpts below to explain which tools it includes by default. No checkout or installation needed.'),
   card('Does the lite profile include this tool?',`<p>A <strong>group</strong> lists applications. A <strong>profile</strong> lists groups. Compare the two files. E1, E2 and E3 label the evidence you’ll use later.</p>
    ${choices('pkg','Choose an application',examples,d.pkg)}
    <div aria-live="polite">${note('<strong>'+pkg+'</strong> · '+hint)}
     <div class="b11Rail b11Facts">${arrows([line(pkg,'Application'),line('['+group+']','groups.txt · '+id),line('lite = core','profiles.txt · E1')])}</div>
    </div>
    ${choices('predict','How does lite include '+pkg+'?',['Included by default','Needs an add-on'],pick)}
    ${pick==null?'':status(pick===d.pkg,(pick===d.pkg?'Correct. ':'Check the group again. ')+(d.pkg===0?'fzf → core → lite. The profile includes core by default.':'kubectl → devops. Neither lite nor full lists devops, so it’s an add-on.'))}
    <div class="b11Foot"><small>${checked} / 2 correct</small>${pick===d.pkg&&checked<2?action('next-pkg-'+(1-d.pkg),'Try '+examples[1-d.pkg],'right','textbtn'):''}</div>
    ${checked===2?note('Both answers describe the default profiles. To check an actual machine you would also need its selection and installed tools.'):''}`),
   card('Which tool does what?',`<p>An <strong>agent harness</strong> connects an AI model to instructions and allowed tools. A <strong>controller</strong> decides what happens next. In this workshop you’ll write that logic in Python.</p>
    ${choices('tool','Compare ways to practice',tools.map(t=>t[0]),d.tool)}
    <div class="b11Inset" aria-live="polite"><strong>${title}</strong><p>${details}</p>
    ${d.tool>1?snippet(prompt+'\n\n'+facts,'Optional live prompt','prompt')+note('Use a configured account for live practice. The provider may charge for usage. Compare whether the worker cites both sources and avoids claiming anything is installed.') : ''}
    ${d.tool===1?snippet('python3 --version\npython3 -c "import sqlite3; print(sqlite3.sqlite_version)"','Check Python 3.9+ and SQLite')+note('A version number on each line means both checks ran. If a command fails, continue in the browser.'):''}</div>
    ${wsControls(textbtn('Explore the team map','build:6','tree'))}`),
   '<details class="pathHelp b11Kit"><summary>Optional setup · Try the Python starter kit</summary><p>Download the ZIP and extract it into a fresh private folder. Open a terminal in <code>agent-orchestrator/</code>. Use Python 3.9 or newer with SQLite. The kit uses only the standard library.</p>'+
    wsControls(btn('Download Python kit','pKit','primary','download'))+
    snippet('python3 -m unittest -v\npython3 practice.py','Run each line separately')+
    '<p>Expect the supplied tests to pass and three unfinished exercises in <code>starter.py</code>. Keep this folder for the coding lesson.</p>'+wsControls(textbtn('Preview the coding lesson','build:7','code'))+'</details>')
 }

 // The downloadable practice folder uses two short manifests, isolated from the user's files.
 const skillPath='drafts/explain-profile/'
 const evidence=`from pathlib import Path
import sys

# Read only the two sample files bundled with this script.
root = Path(__file__).resolve().parents[1] / "samples" / "packages"
if len(sys.argv) != 2:
    raise SystemExit("Choose one application")
app = sys.argv[1]
if not app.strip():
    raise SystemExit("Choose one application")
groups = []
current = None
for line in (root / "groups.txt").read_text().splitlines():
    if line.startswith("[") and line.endswith("]"):
        current = line[1:-1]
    elif line == app and current:
        groups.append(current)

profiles = (root / "profiles.txt").read_text().splitlines()
lite = [row for row in profiles if row.startswith("lite = ")]
if len(groups) != 1 or len(lite) != 1 or not lite[0][7:].strip():
    raise SystemExit("Missing or ambiguous evidence")
print(f"groups.txt — {app} in [{groups[0]}]")
print(f"profiles.txt — {lite[0]}")`
 const skillParts=[
  ['Procedure','SKILL.md','book','The name matches the folder. The description tells the agent when to use the steps.',`---
name: explain-profile
description: Explain whether an app belongs to the default lite profile in the practice files.
---

1. Confirm the app name and read-only scope.
2. Run [the evidence script](scripts/evidence.py) with the app name using Python 3.
3. Stop on missing evidence. Otherwise compare the group with lite.
4. Fill in [the template](template.md) and check [the criteria](criteria.md).
5. Return the explanation without installing or changing anything.`],
  ['Template','template.md','pencil','A template gives each answer the same shape. The worker fills these three fields.',`## Application
<name>

## Evidence
<group and source>
<lite profile and source>

## Conclusion
<included by default or requires an extra group>`],
  ['Criteria','criteria.md','check','Criteria give a reviewer specific reasons to accept an answer or send it back.',`- Name the application and its group from groups.txt.
- Compare that group with the lite line in profiles.txt.
- Make a claim about defaults only.
- If either link is missing, stop and name the gap.`],
  ['Evidence script','scripts/evidence.py','code','A deterministic script gives the same output for the same inputs. This one reads the sample files and leaves the conclusion to the worker.',evidence]
 ]
 const roleFile=`name = "profile_reader"
description = "Explain a profile from supplied evidence."
developer_instructions = """
Use only the two excerpts in the request.
Cite the group and profile. Stop if either is missing.
Do not edit files or install anything.
"""`
 const fileInfo=[
  ['Rules','AGENTS.md','book','What always applies?','The project’s standing instructions set boundaries for every task. The real appdots rules cover profile changes and verification.','Read package declarations in packages/.\nAsk before changing a profile.\nNever run an install to test a change.'],
  ['Role','.codex/agents/profile_reader.toml','code','Who does the work?','This TOML file is an agent definition. It describes a job. A worker is one active session that takes the job.',roleFile],
  ['Skill','.agents/skills/explain-profile/SKILL.md','file','How should the task be done?','A skill is a reusable procedure. This one explains a default profile and tells the worker when to stop.',skillParts[0][4]],
  ['Script','.agents/skills/explain-profile/scripts/evidence.py','shell','Which step can code repeat?','A script is executable code. A person or an authorized tool can run it. This sample reads two short files and prints facts.',evidence]
 ]
 function blocks(){
  const d=data(),[name,path,,q,explanation,content]=fileInfo[d.file]
  const stages=[
   ['Ready','The definition is on disk. No worker is running.','Launch simulated worker'],
   ['Running','Worker 01 has one question about fzf and two supplied excerpts. It can read the excerpts only.','Read the excerpts'],
   ['Evidence collected','Worker 01 found fzf under [core] in groups.txt and lite = core in profiles.txt.','Return the answer'],
   ['Finished','Worker 01 returned “fzf → core → lite [E2, E1]” and stopped. Its definition is still available for another task.','Reset simulation']
  ]
  const [title,body,next]=stages[d.stage]
  return page(intro('Anatomy of a project','Four building blocks','Follow one question through an example appdots folder. Select a file to see what it contributes.'),
   `<div class="b11Explorer">
    <div class="b11Files" role="group" aria-label="Example project directory"><strong>${folder(20)} appdots/</strong>
    ${fileInfo.map(([label,file,ic],i)=>choice('file-'+i,icon(ic,18)+'<span><strong>'+label+'</strong><code>'+file.replace('.agents/skills/explain-profile/scripts/', '…/scripts/')+'</code></span>',d.file===i)).join('')}
    <small>Teaching example. The role and skill are proposed files.</small></div>
    <div class="b11Preview" aria-live="polite"><h3>${q}</h3><p>${explanation}</p><code class="b11Path">${path}</code>
    ${snippet(content,name+' example','file')}</div>
   </div>`,
   card('When does an agent start?',`<p>Saving a definition starts nothing. Launch one simulated reader to answer “Does lite include fzf?”</p>
    <div class="b11Rail b11Steps">${arrows(['Definition','Worker 01','Evidence','Answer'].map((s,i)=>'<div '+(d.stage===i?'aria-current="step"':'')+'>'+icon(['file','play','book','check'][i],18)+'<strong>'+s+'</strong></div>'))}</div>
    <div class="b11Inset" role="status"><strong>${title}</strong><p>${body}</p></div>
    ${wsControls(action('stage',next,d.stage===3?'reset':d.stage===0?'play':'right','btn primary'))}
    ${note('Browser simulation only. No model is called and no local files are opened.')}`))
 }
 const destinations=[
  ['agentdots','Shared rules & skills','skills/review-changes/','A portable review procedure can serve several repositories. The shared policy lives in instructions/global.md.'],
  ['appdots','Apps & profiles','packages/groups.txt','Read this alongside packages/profiles.txt. A procedure tied to these files belongs under appdots/.agents/skills/.'],
  ['catalog','Product catalog','AGENTS.md → python3 -m unittest','This project owns a list and a detail view. Test whether going back restores the filter and selected item.'],
  ['study-notes','Public-safe notes','docs/ or examples/','A reusable Markdown note can go here after review. Assume any file you publish can be read by others. Keep identifying details out.'],
  ['Private work','Outside Git','agent-orchestrator/.local/','The Python kit keeps its SQLite history here. Keep the extracted kit, private evidence and scratch outputs outside your repositories.']
 ]
 const jobs=[
  ['Profile','Which project explains why kubectl needs an add-on?',1],
  ['Shared review','Where would you improve a review procedure used across projects?',0],
  ['App test','Where would you test returning to a filtered product list?',2],
  ['Study note','Where would a public-safe Markdown guide to review loops belong?',3],
  ['Run log','Where should the Python kit keep its private review history?',4]
 ]
 function workspace(){
  const d=data(),[,question,correct]=jobs[d.job],picked=d.places[d.job]
  const match=picked===correct,total=jobs.filter((job,i)=>job[2]===d.places[i]).length
  const destination=i=>choice('place-'+i,(i===4?icon('folder',22):folder(23))+'<span><strong>'+destinations[i][0]+'</strong><small>'+destinations[i][1]+'</small></span>',picked===i)
  const next=jobs.findIndex((job,i)=>job[2]!==d.places[i])
  return page(intro('Scope & ownership','Your personal workspace','Imagine four sample repositories side by side under <code>~/projects/</code>. Choose the project that owns each job. You don’t need these folders on your computer.'),
   card('Where should this go?',`
    ${choices('job','Choose a task',jobs.map((job,i)=>(job[2]===d.places[i]?'✓ ':'')+job[0]),d.job)}
    <div class="b11Question" aria-live="polite">${question}</div>
    <div class="b11Desk" role="group" aria-label="Choose the owner">
     <div class="b11Shared">${icon('book',18)}<span><strong>Shared rules</strong> · agentdots/<wbr>instructions/<wbr>global.md</span></div>
     <div class="b11Projects">${[0,1,2,3].map(destination).join('')}</div>
     <div class="b11Outside">${destination(4)}</div>
    </div>
    ${picked==null?note('Choose one of the five destinations above.'):status(match,'<strong>'+(match?'Correct. ':'Try another destination. ')+destinations[picked][2]+'</strong><br>'+destinations[picked][3])}
    <div class="b11Foot"><small>${total} / ${jobs.length} routed</small>${match&&next>=0?action('next-job-'+next,'Next task','right','textbtn'):''}</div>`),
   card('Which instructions apply?',`
    <div class="b11Scope">
     <div><strong>Across projects</strong><code>agentdots/instructions/global.md</code><p>Shared rules include getting approval before committing.</p></div>
     <div><strong>Inside appdots</strong><code>appdots/AGENTS.md</code><p>Follow the repository’s specific guidance when it differs. For example, ask before changing lite.</p></div>
     <div><strong>For this request</strong><code>Explain a default profile</code><p>Read both manifests and return an explanation. Leave the files and the machine unchanged.</p></div>
    </div>
    ${note('A repository’s own AGENTS.md describes work in that repository. The global rules come from a separate file, even inside agentdots.')}`))
 }

 const sampleFiles={
  'samples/packages/groups.txt':'[core]\nfzf\n\n[devops]\nkubectl\n',
  'samples/packages/profiles.txt':'lite = core\nfull = core editor workstation\n'
 }
 const sampleCommand='python3 '+skillPath+'scripts/evidence.py '
 function practiceZip(){
  const files={'README.md':`# Profile practice

Use Python 3.9 or newer from this folder. Run one line at a time.

    ${sampleCommand}fzf
    ${sampleCommand}kubectl
    ${sampleCommand}missing

The script reads only short sample manifests in ${skillPath}samples/packages/.
Expect core for fzf and devops for kubectl. Both runs print lite = core.
Only core belongs to lite by default. The last command must stop with a nonzero exit.

Open ${skillPath}SKILL.md. Fill out template.md in a separate draft and check criteria.md.
Keep the practice folder outside your repositories. No installation is needed.
`}
  for(const [,name,,,content] of skillParts)files[skillPath+name]=content+'\n'
  for(const [name,content] of Object.entries(sampleFiles))files[skillPath+name]=content
  download(bundle(files,'profile-practice'),'profile-practice.zip','application/zip')
 }
 const trials=[
  ['fzf','groups.txt — fzf in [core]\nprofiles.txt — lite = core','Included by default. The two lines support fzf → core → lite.'],
  ['kubectl','groups.txt — kubectl in [devops]\nprofiles.txt — lite = core','Needs an extra group. kubectl belongs to devops and lite lists only core.'],
  ['missing','Missing or ambiguous evidence','Stop. The sample has no entry for this name. A missing entry gives you no group to compare.']
 ]
 function inside(){
  const d=data(),[,name,,why,content]=skillParts[d.part], [app,observations,reason]=trials[d.trial],pick=d.claims[d.trial]
  const total=trials.filter((_,i)=>d.claims[i]===i).length
  return page(intro('Skill anatomy · explain-profile','Inside a skill','A skill gives an agent a repeatable procedure. Start with SKILL.md and add supporting files when a step needs them.'),
   card('Open each part of the skill',`
    <code class="b11Path">${folder(19)} .agents/skills/explain-profile/</code>
    <div class="b11Rail b11Parts" role="group" aria-label="Files in the skill">${arrows(skillParts.map(([label,,ic],i)=>choice('part-'+i,icon(ic,18)+'<strong>'+label+'</strong>',d.part===i)))}</div>
    <div aria-live="polite"><p>${why}</p>${snippet(content,name,'file')}</div>
    ${note('These files make up a practice draft. The script reads only its bundled examples in <code>samples/packages/</code>.')}`),
   card('What can the worker conclude?',`
    <p>Choose an input. Read the expected script output, then apply the criteria.</p>
    ${choices('trial','Script input',trials.map(t=>t[0]),d.trial)}
    <pre class="b11Output" aria-live="polite"><code>${esc(observations)}</code></pre>
    ${choices('claim','Conclusion for '+app,['Included by default','Needs an extra group','Stop for missing evidence'],pick)}
    ${pick==null?'':status(pick===d.trial,(pick===d.trial?'Correct. ':'Check the output again. ')+reason)}
    <div class="b11Foot"><small>${total} / 3 correct</small>${pick===d.trial&&total<3?action('next-trial-'+trials.findIndex((_,i)=>d.claims[i]!==i),'Next input','right','textbtn'):''}</div>`),
   `<details class="pathHelp"><summary>Run the evidence script yourself · optional ZIP</summary>
    <p>Extract this small example outside Git. From <code>profile-practice/</code>, run each command separately with Python 3.9+. The draft lives under <code>drafts/</code> so you can practice without installing a skill.</p>
    ${wsControls(action('practice','Download practice files','download'))}
    ${snippet(trials.map(t=>sampleCommand+t[0]).join('\n'),'Try two matches and a missing name')}
    <p>The last command should stop with a nonzero exit. If it instead guesses a group, the script needs a stronger check.</p></details>`,
   `<div class="b11Next">${icon('pencil',20)}<p>If the same check is missed twice, save a redacted example. In the skill builder, choose <strong>Appdots only</strong> and write your own stopping rule.</p>${textbtn('Open skill builder','pSkill:1','right')}</div>`)
 }
 document.addEventListener('click',event=>{
  const el=event.target.closest('.b11 button[data-b11]')
  if(!el||el.disabled)return
  const shortcut=el.dataset.b11.startsWith('next-')
  const key=el.dataset.b11.replace(/^next-/,''),[act,num]=key.split('-'),i=Number(num),d=data()
  if(act==='practice')return practiceZip()
  if(act==='stage')d.stage=(d.stage+1)%4
  else if(act==='predict')d.predictions[d.pkg]=i
  else if(act==='place')d.places[d.job]=i
  else if(act==='claim')d.claims[d.trial]=i
  else if(['pkg','tool','file','job','part','trial'].includes(act))d[act]=i
  else return
  render(false)
  const focus=document.querySelector('.b11 [data-b11="'+key+'"]')
  focus?.focus({preventScroll:true})
  if(shortcut)focus?.scrollIntoView({block:'nearest'})
 })
 return [setup,blocks,workspace,inside]
})()

