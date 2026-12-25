function home10(){
 return state.workshop10??={project:0,node:0,exercise:0,answers:[],pages:[{},{},{}]}
}
const profiles10=[
 ['appdots','Why does lite include fzf?','Read the two manifests','Prepare a change','Draft pull request','fzf → core → lite','development'],
 ['agentdots','Can a green test hide a broken feature?','Compare a brief with a fixture','Propose one new check','Draft pull request','One missed criterion','maintenance'],
 ['catalog','Does the list keep my filter and selection?','Reproduce in an isolated test','Prepare a test case','Draft pull request','List → details → list','development'],
 ['study-notes','What did I learn about review loops?','Check public sources','Draft a short note','Local draft only','Public citations','research']
]
function heading10(a,b,c){
 return '<div class="pageintro"><div class="eyebrow">'+a+'</div><h1 class="plain">'+b+'</h1><p>'+c+'</p></div>'
}
function tabs10(labels,a,current){
 return '<div class="p10Tabs">'+labels.map((s,i)=>'<button data-action="'+a+':'+i+'" aria-pressed="'+(current===i)+'">'+s+'</button>').join('')+'</div>'
}
function rail10(steps){
 return '<div class="p10Rail">'+steps.map(([t,s],i)=>'<div><b>'+String(i+1).padStart(2,'0')+'</b><strong>'+t+'</strong><span>'+s+'</span></div>').join('')+'</div>'
}
function map10(){
 const m=home10(), [repo,ask,read,work,output,proof,route]=profiles10[m.project]
 const nodes=[
 ['You','Scope & approval','book','“I understand your question as ‘'+ask+'’ I’ll '+read.toLowerCase()+' and return a proposal. May I start?” Check the repository and scope before authorizing work.','core:0'],
 ['Kanboard','Visible backlog','tree','A card records the outcome, owner and acceptance checks. Only take approved work that is ready. Its ID connects the board to a run.','build:3'],
 ['Python','Route & limits','code','Find '+repo+'.json. Choose the '+route+' workflow. The controller owns the next step, deadlines and retry limit. Unknown project? Stop.','build:2'],
 ['SQLite','Run history','folder','Remember the project, card, draft version and decisions on disk. A restart can resume the same job. Keep this private data outside Git.','core:10'],
 ['Worker',work,'pencil',read+'. Attach evidence for “'+proof+'”. Use one writer per change. Give it only the tools and folder it needs.','core:5'],
 ['Technical','Is it true?','lab','Check the draft against the evidence. Return the claim and its reference. Keep the other verdicts hidden.','core:6'],
 ['Requirements','Is it complete?','check','Map each requested behavior to a check. Flag anything missing even when the available tests pass.','core:7'],
 ['Quality','Is it usable?','bulb','Try a counterexample. Check that another person can repeat the result safely and see where the evidence ends.','core:4'],
 ['You',output,'check',route==='research'?'Even after three passes, this research note stays local. Compare NOTE-1 and CAT-1 in the final capstone mission to see how the workflow controls the destination.':'Three passes open a human decision. A request for changes goes back to the writer, then all three review the new version. A blocker or repeated failure stops the run.',route==='research'?'build:10':'build:4']
 ]
 const box=i=>'<button aria-controls="p10Detail" data-action="pNode:'+i+'" aria-pressed="'+(m.node===i)+'">'+icon(nodes[i][2],18)+'<strong>'+nodes[i][0]+'</strong><small>'+nodes[i][1]+'</small></button>'
 const k=nodes[m.node]
 return heading10('Architecture · Interactive map','One team, four projects','Choose a project. Select any box to see who acts, what they receive and where the work stops.')+
 tabs10(profiles10.map(a=>a[0]),'pProject',m.project)+
 '<div class="p10Map"><div class="p10Question"><span>'+route+'</span>'+ask+'</div><div class="p10Top">'+box(0)+'<i>→</i>'+box(1)+'<i>→</i>'+box(2)+'<i>↔</i>'+box(3)+'</div>'+
 '<div class="p10Pipe">↓ &nbsp; Dispatch one approved job</div><div class="p10Solo">'+box(4)+'</div>'+
 '<div class="p10Branch"><span>One frozen draft · Three private reviews</span></div><div class="p10Triple">'+box(5)+box(6)+box(7)+'</div><div class="p10Branch reverse"><span>Collect all verdicts</span></div>'+
 '<div class="p10End"><span>↶ &nbsp; Revise and repeat</span>'+box(8)+'<span>Blocked → stop</span></div></div>'+
 '<div class="p10Call" id="p10Detail" tabindex="-1" role="region" aria-labelledby="p10DetailName" aria-live="polite"><h3 id="p10DetailName">'+k[0]+' · '+k[1]+'</h3><p>'+k[3]+'</p>'+wsControls(textbtn('Back to selected box','pBack','up'),textbtn('Explore this step',k[4],'right'))+'</div>'+
 '<div class="factory">'+fxMore('After review · How the team learns',fxFlow([['Owner','Approve a memo'],['Team','Test one change'],['Reader','Report friction'],['Curator','Propose a better rule']])+
 '<p>The controller stores run history. The curator proposes one change. A person checks the evidence before anything becomes a shared rule.</p>'+wsControls(textbtn('Scope','core:12'),textbtn('Test','core:13'),textbtn('Observe','core:14'),textbtn('Learn','core:16')))+'</div>'+
 card('Build one layer at a time',rail10([['Rehearse','Offline examples'],['Implement','Kanboard + Python + SQLite'],['Connect later','Agent and Git APIs']])+
 '<p>Use Kanboard to organize requests and the Python kit to track runs locally. You transfer a card by hand and supply separate reviews. The diagram shows where automated connections and hosted pull requests can fit later.</p>')+
 '<details class="pathHelp"><summary>How would a larger engineering team divide this work?</summary>'+
 wsTable([['Leadership','You set scope. The planner decomposes work. An architect compares designs when trade-offs matter.'],['Engineering','A reader gathers facts. A developer owns one edit. Add a specialist only for a missing skill.'],['Quality','Three isolated readers check the same version. One coordinator reconciles their evidence.'],['Operations','A board worker tracks the card. A release owner verifies the approved result. A monitor can stop the queue.'],['Improvement','A maintainer converts repeat mistakes into fixtures, then measures whether the new procedure helps.']],['Responsibility','People and agents'])+
 '<p>These are jobs. A checklist can cover several of them. Keep the writer separate from the people or agents judging its work.</p></details>'+
 '<details class="pathHelp"><summary>Ideas behind this design · optional links</summary><p>'+engLink('https://www.anthropic.com/research/building-effective-agents','Anthropic’s workflow patterns')+' · Start small. Compare a single worker with a team on the same task.</p><p>'+engLink('https://github.com/cursor/plugins/tree/main/pstack','Lauren Tan’s pstack')+' · Split research, compare candidate designs and challenge assumptions. '+textbtn('Compare team strategies','core:5')+'</p><p>'+engLink('https://www.youtube.com/watch?v=Ghu6Od2nCuA&t=3359s','Lex Fridman interview · 55:59')+' · Separate doing and judging. '+engLink('https://www.youtube.com/watch?v=Ghu6Od2nCuA&t=4020s','1:07:00')+' · Bring in a specialist for a particular problem. '+engLink('https://lexfridman.com/boris-cherny-katelyn-lesse-transcript/','Transcript')+'</p></details>'
}
const exercises10=[
 ['route','An unregistered “app” arrives. Only appdots is configured.','How should the controller respond?',['Use the closest name','Raise ValueError','Use the first project'],1,'A guess could send work to the wrong repository. Check dictionary membership before returning the exact profile.','The two known names resolve. “app”, a path and an unknown name stop.'],
 ['next_state','Round 2 of 3. A reviewer repeats the same unresolved finding.','Two pass, one requests the same change. What comes next?',['revise','human_review','stopped'],2,'A retry without new information consumes the budget. Check blocked first, then repeats and the round limit when a change is needed.','A new correction can loop. A repeat stops. All three can still pass in the final round.'],
 ['target','A research card uses a GitHub-backed repository.','Where should the result go?',['local draft','draft pull request','automatic push'],0,'Workflow restrictions take priority over a provider. A research card always stays local. Provider “none” also stays local.','Research stays local. Authorized development can prepare a draft PR or MR label.']
]
function starter10(){
 const m=home10(),i=m.exercise,e=exercises10[i],pick=m.answers[i],ok=e[4]===pick
 const extract=key=>studentFiles[key].trim().split(/\n\n\ndef /).slice(1).map(v=>'def '+v)[i]
 return heading10('Build along · Python 3.9+ with SQLite','Code your first controller','Give the controller three decisions. You write those functions. The kit supplies the command line, local storage and tests.')+
 rail10([['Route','Which project?'],['Decide','Retry or stop?'],['Hand off','What may leave?']])+
 card('1 · Start with a failing check','<p>Extract the new ZIP in a fresh folder. Open a terminal in <code>agent-orchestrator/</code>. Keep this folder for the capstone.</p>'+
 wsControls(btn('Download Python kit','pKit','primary','download'),textbtn('Inspect the project profile','build:2','file'))+
 snippet('python3 -m unittest -v\npython3 practice.py','Check the kit, then your code')+'<p>The first command checks the supplied implementation. The second reports three unfinished exercises on purpose. Edit <code>starter.py</code>, leaving <code>reference.py</code> as your answer key.</p>')+
 card('2 · Predict, edit, test',tabs10(exercises10.map((x,j)=>(m.answers[j]===x[4]?'✓ ':'')+x[0]),'pExercise',i)+
 '<p>'+e[1]+'</p><h3>'+e[2]+'</h3>'+tabs10(e[3],'pAnswer',pick)+(pick!=null?wsReport((ok?'Correct. ':'Try again. ')+e[5],ok):'')+
 snippet(extract('starter.py'),'starter.py · replace the placeholder','code')+
 '<p>Run <code>python3 practice.py</code> again. '+e[6]+'</p><details><summary>Compare with a working answer</summary>'+snippet(extract('reference.py'),'reference.py','code')+'</details>'+
 (i<2?wsControls(btn('Try '+exercises10[i+1][0],'pExercise:'+(i+1),'','right')):''))+
 card('3 · Use your code for a real local run','<p>Once all three checks pass, add <code>--student</code> to use your functions. Read the restatement, then enter <code>go</code> for the exercise. Keep the same folder and ID for each step.</p>'+
 snippet('python3 team.py --student start examples/brief.json\npython3 team.py --student board\npython3 team.py --student packet APP-1 technical','Start once · APP-1')+
 '<p>Look for <code>review</code> and a packet with the draft, evidence and one role. Leave APP-1 here or '+textbtn('finish the review now','build:9')+'. Your files stay on your machine.</p>')+
 catchup10()
}
function catchup10(){
 return '<details class="pathHelp"><summary>If something goes wrong</summary><p><strong>Already exists?</strong> Run <code>python3 team.py --student board</code> for your own work. <code>python3 team.py board</code> shows only the reference board. Resume the recorded state in the same mode. Use a fresh extraction for a separate practice run. Keep your old folder.</p><p><strong>Can’t open team.py?</strong> Change into the extracted directory where <code>team.py</code> and <code>starter.py</code> sit together.</p><p><strong>Still learning Python?</strong> Omit <code>--student</code> to try the reference version on a separate board. The practice tests always check your code.</p></details>'
}
const missions10=[
 {repo:'agentdots',name:'Improve your own foundation',goal:'Catch a real kind of review failure in a safe fixture. Leave your installed skills alone.',chain:[['Observe','Passing test'],['Challenge','Missing behavior'],['Improve','Regression check']],
 q:'In the original script, the C1 test is green and check always returns 0. How should the reviewer score C2?',choices:['PASS','FAIL','NOT VERIFIED'],right:1,why:'The implementation always returns 0. The code directly contradicts C2. Missing runtime access alone would call for NOT VERIFIED.',
 checks:['I wrote a rule that ties each verdict to a criterion and evidence.','I tested both the broken and correct examples. Only the broken one failed.'],note:'What did your new check catch? Name the criterion and the evidence.',hint:'Example · C2 failed on empty input. The old test covered only C1.'},
 {repo:'appdots',name:'Deliver a reviewed proposal',goal:'Finish APP-1. Turn a missing explanation into a review finding, then prove you checked the revision.',chain:[['v1 · Review','One gap'],['v2 · Revise','Three fresh reviews'],['Handoff','Human decision']],
 q:'A writer adds “core” and cites E2. Which reviews can carry over from v1?',choices:['Two passing reviews','Only technical','None'],right:2,why:'A review belongs to one version. Give all three reviewers the same v2 without their peers’ verdicts.',
 checks:['I ran the Python exercises with my changes and tested APP-1 through the second review.','I inspected the correction, all three verdicts and the human decision in local history.'],note:'What changed between v1 and v2? Cite the source and the handoff state.',hint:'Example · E2 supplies the missing group. The simulated receipt was for v2.'},
 {repo:'catalog',name:'Reuse your team',goal:'Add Catalog to a scratch registry. Try a research card next. Keep the same Python controller.',chain:[['Register','catalog.json'],['Route','Development'],['Compare','Research stays local']],
 q:'Study Notes is for public research drafts. Which part should limit delivery?',choices:['Project profile + controller','The reviewer’s name','A new Python fork'],right:0,why:'The profile selects research and provider none. The controller enforces a local draft even if a review suggests publishing.',
 checks:['I routed a new project through the unchanged controller and inspected a real packet.','I confirmed that research stays local and named a safe next integration.'],note:'Which setting changed the route? What would you connect next, and where should it stop?',hint:'Example · research + none produced a local draft. Next I would try a read-only card import.'}
]
const extraBriefs10=[
 {id:'TEAM-1',project:'agentdots',outcome:'Challenge a passing test against both criteria',acceptance:['C1 accepts valid input','C2 rejects empty input with a nonzero exit'],draft:'Both requirements pass because the supplied test passed.',evidence:{E1:'Fixture implementation returns 0 for all inputs.',E2:'The test exercises only valid input.'}},
 {id:'CAT-1',project:'catalog',outcome:'Propose a test for returning to a filtered product list',acceptance:['Check the filter and selected item after returning','Separate the proposed check from an observed test result'],draft:'Plan only. Filter the product list, open an item, go back and check the filter and selected item. Run python3 -m unittest in an authorized checkout. No execution claimed.',evidence:{E1:'The example requires both the active filter and selected item to survive the return trip.',E2:'The catalog profile lists python3 -m unittest as its verification step.'}},
 {id:'NOTE-1',project:'study-notes',outcome:'Draft a public learning note about review independence',acceptance:['Cite public material','Omit private details and keep local'],draft:'A separate evaluator can critique a draft before the next iteration [E1]. Public-source draft for local review only.',evidence:{E1:'Anthropic, Building effective agents, evaluator-optimizer section. https://www.anthropic.com/research/building-effective-agents'}}
]
function caseFiles10(){
 const files={...studentFiles}
 for(const b of extraBriefs10)files['examples/'+b.id+'.json']=JSON.stringify(b,null,2)+'\n'
 files['WORKSHOP.md']=['# Personal capstone','Start with README.md and the three exercises. Keep this extraction for APP-1. The reference and --student boards are separate.',
 '## Additional examples', ...extraBriefs10.map(x=>'- examples/'+x.id+'.json — '+x.outcome+'. Run python3 team.py start examples/'+x.id+'.json once, then follow README.md using '+x.id+' as the ID.'),
 '## Change ownership','Use a private scratch directory. Do not change a real project or publish any result during this exercise. SQLite history belongs outside Git. After the v2 reviews, follow README section 4 to record a lesson and inspect its decision.'].join('\n\n')+'\n'
 return files
}
function kitFiles10(personal){
 const data=caseFiles10(),profile=personal?foundation10Config():null
 if(personal){
  if(!profile){notify('Correct your project profile before exporting.');return}
  data['inbox/projects/'+profile.project+'.json']=JSON.stringify(profile,null,2)+'\n'
  data['inbox/journal.md']=report10()
  if(factory().decision)data['inbox/lesson.json']=lessonJSON()
  data['inbox/README.md']='Compare inbox/projects/'+profile.project+'.json with projects/ before copying the reviewed profile there in a scratch extraction. If present, inbox/lesson.json is a separate learning proposal. Review it with learning.py in the folder containing your existing APP-1 board. Inbox files are inactive. Keep your existing board and learner edits in their original directory. This is a fresh kit and contains no local database or Python edits.\n'
 }
 return data
}
function kitExport10(personal){
 const data=kitFiles10(personal)
 if(!data)return
 download(bundle(data,'agent-orchestrator'),personal?'my-agent-workshop.zip':'agent-orchestrator.zip','application/zip')
}
function missionBody10(i){
 if(i===0)return card('1 · Make one small backlog card','<p><strong>TEAM-1</strong> &nbsp; A reviewer trusted the test summary. Propose one check for <code>review-changes</code>. Start with the sample procedure in the skill lab.</p>'+
 wsControls(textbtn('Revisit the ownership audit','build:0','folder'),textbtn('Open the Review experiment tab in the skill lab','pSkill:2','pencil'),textbtn('See the appdots board example','build:3','tree'))+
 '<p>Work on a private copy. Keep the current version. Turn the repeated mistake into a fixture before proposing a change.</p>')+
 card('2 · Run a tiny experiment','<p><strong>C1</strong> Valid input exits 0. &nbsp; <strong>C2</strong> Empty input must exit nonzero.</p>'+
 snippet('def check(value):\n    return 0\n\nassert check("ok") == 0  # C1','Save as check.py · scratch folder','code')+
 '<p>Run <code>python3 check.py</code>. Add an assertion for C2 and run it again. Fix the function, then rerun both checks.</p>'+
 '<details><summary>Show the missing check and a fix</summary>'+snippet('def check(value):\n    return 0 if value else 1\n\nassert check("ok") == 0\nassert check("") != 0','A passing control','code')+'<p>Write your rule in a scratch copy of the review procedure. Ask an independent reader to score the original and corrected scripts without the answer key. Compare both results with C1 and C2.</p></details>'+
 '<details><summary>Turn the example into a repeatable test</summary><p>Save the broken and fixed versions of <code>check.py</code> separately. A careful reviewer should flag the first and accept the second. Keep the expected results separate from the reviewer’s input.</p><p>Try <code>examples/TEAM-1.json</code> in the kit. Give each reviewer a private packet. Keep trial reports outside Git. Propose a shared edit only if the evidence shows a gap.</p></details>')
 if(i===1)return card('1 · Resume your local desk','<p>Work inside the same kit you extracted in Python orchestration. These commands use your finished <code>starter.py</code>. Omitting <code>--student</code> selects a separate reference board.</p>'+
 wsControls(textbtn('Return to the coding lab','build:7','code'),btn('Get a fresh kit','pKit','','download'))+
 snippet('python3 team.py --student board','Find APP-1')+
 '<details><summary>APP-1 is missing</summary><p>Run once. Type <code>go</code> only if the summary matches the supplied practice request.</p>'+snippet('python3 team.py --student start examples/brief.json')+'</details>')+
 card('2 · Match the next command to your state','<p>Read each output before continuing. These files contain scripted reviewers. Expand a row for the commands.</p>'+
 [['review · v1','Compare the three packets. Send either the supplied reviews or your own for this version, once.','packet APP-1 technical\npacket APP-1 requirements\npacket APP-1 quality\nreview APP-1 examples/reviews-v1.json'],
 ['revise · v1','Inspect examples/revision.json. Find the missing link in fzf → core → lite. Check the note and the new citation.','revise APP-1 examples/revision.json'],
 ['review · v2','Submit three new verdicts. Every ID and version must match.','review APP-1 examples/reviews-v2.json'],
 ['human_review · v2','Inspect history. Enter mock v2 only for this local exercise. Nothing goes to GitHub.','history APP-1\nhandoff APP-1'],
 ['receipt · v2','Save a small status file for the optional check below. Keep history private.','status APP-1 > result.json']].map(([name,help,cmd])=>'<details><summary>'+name+'</summary><p>'+help+'</p>'+snippet(cmd.split('\n').map(z=>'python3 team.py --student '+z).join('\n'))+'</details>').join('')+
 '<details><summary>Try independent reviewers on a new task</summary><p>Follow the reference example in README.md with a fresh ID. Omit <code>--student</code> for every step of this separate run. Give each role only its packet in a fresh context. Ask for the completed result object. Keep outputs separate until all finish. Submit the three JSON files together. Check their evidence yourself.</p>'+snippet('python3 team.py start my-brief.json\npython3 team.py packet DOC-7 technical\npython3 team.py packet DOC-7 requirements\npython3 team.py packet DOC-7 quality','Use DOC-7 as the ID in my-brief.json')+snippet('python3 team.py review DOC-7 technical.json requirements.json quality.json','After collecting the independent results')+'</details>'+
 '<p>Stopped? Check the reason in history. Keep the record, resolve the cause and use a new ID with fresh approval. '+textbtn('Rehearse the pull request','build:4')+'</p>')+receipt10()+catchup10()
 return card('1 · Onboard without editing Python','<p>Use a fresh kit for this experiment. In the extracted folder, move <code>projects/catalog.json</code> to a temporary folder outside <code>projects/</code>. Keep it for comparison.</p>'+
 wsControls(btn('Get a fresh kit','pKit','','download'),textbtn('Open project registration','build:2','folder'))+
 snippet('python3 team.py start examples/CAT-1.json','Before registration · expect unknown project')+
 '<p>In the registration lesson choose <strong>catalog</strong>. Check <code>development</code>, <code>github</code> and <code>python3 -m unittest</code>. Export the JSON and put it in <code>projects/</code>. Try the same request again.</p>'+
 snippet('python3 team.py start examples/CAT-1.json\npython3 team.py packet CAT-1 technical\npython3 team.py status CAT-1','After registration · approve only the example with go')+
 '<p>Look for a plan that checks both the filter and selected item. The target is a draft pull request. The kit never runs Catalog or Git.</p>')+
 card('2 · Change the kind of work','<p>Use the supplied research brief. Check the restatement and enter <code>go</code> for this local draft. Compare both targets.</p>'+
 snippet('python3 team.py start examples/NOTE-1.json\npython3 team.py status NOTE-1\npython3 team.py board','Same controller · different policy')+
 wsTable([['CAT-1','development','draft pull request'],['NOTE-1','research','local draft']],['ID','Workflow','Expected target'])+
 '<p>Both should wait in <code>review</code>. Packaging a draft does not grant publication rights. Follow the README to finish your own task with three separate reviews.</p>')
}
function receipt10(){
 const p=home10().pages[1]
 return card('Optional · Check a local result','<p>Select <code>result.json</code> from the receipt step. Only the expected fields are checked. This verifies the shape of a practice result. It cannot authenticate a run or judge the reviews.</p>'+
 '<label class="p10Upload">APP-1 status file<input type="file" accept=".json,application/json" id="p10Receipt"></label><div id="p10ReceiptMsg" aria-live="polite">'+(p.receipt?wsReport('APP-1 · v2 · Three passes and a simulated receipt. Only this match is remembered.'):'')+'</div>')
}
function checkReceipt10(d){
 const expected={id:'APP-1',project:'appdots',workflow:'development',git_provider:'github',state:'receipt',version:2,approved:true,target:'draft pull request',receipt:true}
 return d&&Object.keys(d).length===10&&Object.entries(expected).every(([k,v])=>d[k]===v)&&d.reviews&&Object.keys(d.reviews).length===3&&['technical','requirements','quality'].every(k=>d.reviews[k]==='pass')
}
document.addEventListener('change',async ev=>{
 if(ev.target.id!=='p10Receipt')return
 const f=ev.target.files[0],msg=$('p10ReceiptMsg'),p=home10().pages[1]
 if(!f)return
 let valid=false
 try{valid=f.size<=8192&&!!checkReceipt10(JSON.parse(await f.text()))}catch{}
 if(!msg.isConnected||ev.target.files[0]!==f)return
 p.receipt=valid;save()
 msg.innerHTML=valid?wsReport('APP-1 · v2 · Three passes and a simulated receipt. Only this match is remembered.'):wsReport('Expected the short APP-1 status for v2 after three passes and mock handoff. Check your board, then export status again. No file content was saved.',false)
})
function report10(){
 const m=home10()
 return ['# My engineering workshop','Personal exercise log · self-reported. No live work was authorized or verified by the workshop.',
 ...missions10.flatMap((s,i)=>{
 const p=m.pages[i]
 return ['## '+(i+1)+' · '+s.repo+' · '+(isDone('build:'+(8+i))?'recorded':'in progress'),s.goal,
 'Question · '+s.q,'Decision · '+(p.answer==null?'Pending':s.choices[p.answer]+(p.answer===s.right?' (correct)':' (try again)')),...s.checks.map((t,j)=>'- ['+(p['check'+j]?'x':' ')+'] '+t),
 s.note,(p.note||'No notes yet.').split('\n').map(x=>'    '+x).join('\n'),...(i===1?['APP-1 status fields · '+(p.receipt?'matched':'no match recorded')]:[])]
 }), factoryJournal(), '## Next connection','Read a single approved card, check its identity and version, then run the local loop. Keep external writes disabled until their own approval and reconciliation checks are in place.'].join('\n\n')+'\n'
}
function missionValid10(i){
 const p=home10().pages[i]
 return (i!==2||!factoryMissing())&&p.answer===missions10[i].right&&p.check0&&p.check1&&p.note?.trim().length>=12
}
function mission10(i){
 const m=missions10[i],p=home10().pages[i],b=8+i,done=isDone('build:'+b)
 const ok=p.answer===m.right
 return heading10('Personal capstone · '+(i+1)+' of 3 · '+m.repo,m.name,m.goal)+
 '<div class="p10Trail">'+missions10.map((x,j)=>'<button data-action="build:'+(j+8)+'" aria-pressed="'+(i===j)+'">'+(isDone('build:'+(j+8))?icon('check',16):j+1+' · ')+x.repo+'</button>').join('')+'</div>'+
 rail10(m.chain)+missionBody10(i)+(i===2?factorySummary():'')+
 card('3 · Check your judgment','<p>'+m.q+'</p>'+tabs10(m.choices,'pJudge',p.answer)+(p.answer==null?'':wsReport((ok?'Correct. ':'Check again. ')+m.why,ok)))+
 '<section class="card p10Evidence" id="p10Evidence"><h3>4 · Record your evidence</h3><p>Self-check after doing the work. Save a short, non-sensitive observation. Your browser keeps these notes locally.</p>'+
 m.checks.map((t,j)=>'<label><input type="checkbox" data-p10="check'+j+'" '+(p['check'+j]?'checked':'')+'>'+t+'</label>').join('')+
 '<label class="p10Note">'+m.note+'<textarea data-p10="note" rows="3" maxlength="800" placeholder="'+esc(m.hint)+'">'+esc(p.note||'')+'</textarea></label>'+
 '<div id="p10Status" aria-live="polite">'+evidenceStatus10(i)+'</div>'+
 wsControls(btn(done?'Update self-check':'Record self-check','pRecord','primary','check',missionValid10(i)?'':'disabled'),textbtn('Download journal','pJournal','download'))+'</section>'+
 (i===2?finish10():'')
}
function evidenceStatus10(i){
 const p=home10().pages[i]
 return '<small>'+(i===2&&factoryMissing()?'Complete the missing workshop evidence above first.':p.answer!==missions10[i].right?'Answer the judgment question correctly first.':!p.check0||!p.check1?'Confirm both checks when you have done them.':!(p.note?.trim().length>=12)?'Enter at least 12 characters of evidence.':isDone('build:'+(8+i))?'Self-check recorded.':'Ready to record your self-check.')+'</small>'
}
function finish10(){
 const profile=foundation10Config(),complete=missions10.every((_,j)=>isDone('build:'+(8+j)))
 return '<section class="p10WrapUp"><div class="eyebrow">Your local product</div><h2>'+(complete?'Capstone complete · self-reported':'Your reusable review desk')+'</h2>'+
 '<p>One Python controller, a private SQLite board, three reviewer packets and one project profile per repository.</p>'+
 '<div class="p10Results">'+missions10.map((s,j)=>'<button data-action="build:'+(8+j)+'">'+icon(isDone('build:'+(8+j))?'check':'pencil',17)+s.repo+' · '+(isDone('build:'+(8+j))?'Recorded':'Open')+'</button>').join('')+'</div>'+
 '<p>'+(profile?'Your selected profile is <strong>'+esc(profile.project)+'</strong>. The ZIP adds it, your journal and any completed learning proposal under <code>inbox/</code>. Keep this personal export private.':'Fix the selected project profile to enable the personalized kit.')+' Your own Python edits and database stay in your extracted working folder. Keep that folder.</p>'+
 wsControls(btn('Export kit + journal','pMine','primary','download',profile?'':'disabled'),textbtn('Select a profile','build:2','folder'))+
 '<details><summary>How to go from local practice to real work</summary>'+wsTable([['1 · First real task','Copy the sample brief to a private folder. Use a new ID and redacted evidence. Give the three packets to independent readers. Verify citations before handoff.'],['2 · Kanboard','Start with a read-only adapter. Map each project and card revision to one local run. Compare remote state before writing or retrying.'],['3 · Agents','Replace one manual packet at a time with a restricted worker. Validate its JSON. Set time and cost limits. Stop on missing evidence.'],['4 · Git','Use an isolated workspace. Bind approvals and CI to the reviewed revision. Ask before branch creation, commits, pushes, publication and merge. Verify the result before closing.'],['5 · Grow when needed','Restore to a private test folder first. Move the single writer and its data together to a small home server only when useful. Keep work credentials and data separate.']],['Add next','Safe first experiment'])+
 wsControls(textbtn('Card intake','core:10'),textbtn('Delivery rehearsal','build:4'),textbtn('Restore drill','build:5'))+'</details></section>'
}
function buildPage10(){
 const i=state.buildIndex||0
 if(i<3)return foundation10(i)
 if(i<6)return delivery10(i)
 return '<div class="p10">'+(i===6?map10():i===7?starter10():mission10(i-8))+'</div>'
}
function p10Task(act,n,el){
 const m=home10(),i=state.buildIndex-8
 switch(act){
 case 'build':state.buildIndex=n;state.view='build';render();return
 case 'pSkill':f10Workshop.selectSkill(n);task('build:1');return
 case 'pKit':kitExport10(false);return
 case 'pMine':kitExport10(true);return
 case 'pJournal':download(report10(),'workshop-journal.md','text/markdown;charset=utf-8');return
 case 'pProject':m.project=n;m.node=4;break
 case 'pNode':{
  m.node=n;render(false)
  const detail=$('p10Detail')
  detail.focus({preventScroll:true})
  detail.scrollIntoView({block:'nearest'})
  return
 }
 case 'pBack':{
  const node=document.querySelector('.p10Map [aria-pressed=true]')
  node?.focus({preventScroll:true});node?.scrollIntoView({block:'center'});return
 }
 case 'pExercise':m.exercise=n;break
 case 'pAnswer':m.answers[m.exercise]=n;break
 case 'pJudge':if(m.pages[i].answer!==n){m.pages[i].answer=n;invalidate10()}break
 case 'pRecord':
  if(!missionValid10(i))return
  routeMark(routeId());render(false);$('p10Evidence').scrollIntoView({block:'nearest'});notify('Self-check recorded');return
 case 'pFocus':{
  if(i===2&&factoryMissing()){task('core:'+factoryMissing());return}
  const target=state.view==='ws'?(document.querySelector('[data-action="wsGraduate"]:enabled')||document.querySelector('main [data-action="wsPage:0"]')):
   m.pages[i]?.answer!==missions10[i]?.right?document.querySelector('[data-action="pJudge:0"]'):
   document.querySelector('#p10Evidence input:not(:checked)')||(!missionValid10(i)?document.querySelector('[data-p10="note"]'):document.querySelector('[data-action="pRecord"]'))
  target?.focus({preventScroll:true});target?.scrollIntoView({block:'center'});return
 }
 }
 render(false)
 if(el?.dataset.action)document.querySelector('main [data-action="'+el.dataset.action+'"]')?.focus({preventScroll:true})
}
function invalidate10(){
 state.route.done=state.route.done.filter(k=>k!==routeId())
}
document.addEventListener('input',ev=>{
 const field=ev.target.dataset.p10
 if(!field||state.view!=='build')return
 const i=state.buildIndex-8,p=home10().pages[i],done=isDone(routeId())
 p[field]=field==='note'?ev.target.value:ev.target.checked
 if(done){
  invalidate10()
  $('aside').innerHTML=rail()
  if(i===2)document.querySelector('.p10WrapUp').outerHTML=finish10()
  $('routeEnd').outerHTML=routeFooter()
  document.querySelector('.p10Trail').innerHTML=missions10.map((x,j)=>'<button data-action="build:'+(j+8)+'" aria-pressed="'+(i===j)+'">'+(isDone('build:'+(j+8))?icon('check',16):j+1+' · ')+x.repo+'</button>').join('')
 }
 save()
 $('p10Status').innerHTML=evidenceStatus10(i)
 const button=document.querySelector('[data-action="pRecord"]')
 button.disabled=!missionValid10(i)
 if(done)button.innerHTML=icon('check',17)+'Record self-check'
})
function last10(){
 const left=routeNext()
 if(left?.action==='build:10'){
  return '<div id="routeEnd" class="routeFinish"><div class="rfGoal"><h3>One self-check left</h3><p>Record what you observed when routing the two projects.</p></div><div class="routeControls">'+btn('Finish self-check','pFocus','primary','check')+textbtn('Previous step','build:9')+'</div></div>'
 }
 return '<div id="routeEnd" class="routeFinish"><div class="rfGoal"><h3>'+(left?'Next unfinished step':'All '+routeSteps.length+' steps complete')+'</h3><p>'+(left?left.label:'Revisit a project or export your journal above.')+'</p></div><div class="routeControls">'+btn(left?'Continue learning':'Learning path',left?.action||'path','primary','book')+textbtn('Previous step','build:9')+'</div></div>'
}


