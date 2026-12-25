const kitGroups11=[
 ['Write the rules','core:1',[
  ['WORKSHOP.md','Map the capstone examples to your repositories.'],
  ['README.md','Follow the full local walkthrough.'],
  ['starter.py','Your work goes here. Implement routing, the review decision and the handoff.'],
  ['practice.py','Run this file to check the three functions you write.'],
  ['reference.py','Use the working answer to compare decisions after you try the exercises.']
 ]],
 ['Register projects','build:2',[
  ['projects/agentdots.json','A maintenance workflow for shared agent guidance.'],
  ['projects/appdots.json','A development workflow with repository checks and three required reviewers.'],
  ['projects/catalog.json','A second development project with its own test command.'],
  ['projects/study-notes.json','Research stays in a local draft.']
 ]],
 ['Follow APP-1','build:9',[
  ['examples/brief.json','The original request, criteria, draft and evidence.'],
  ['examples/reviews-v1.json','One reviewer catches the missing group in the first draft.'],
  ['examples/revision.json','Read the correction and its note before rechecking the draft.'],
  ['examples/reviews-v2.json','All three reviewers assess version 2. Approval still belongs to you.']
 ]],
 ['Run the controller','build:7',[
  ['team.py','The command line reads your briefs and saves decisions in a local SQLite database.'],
  ['test_team.py','Test the controller with temporary databases.'],
  ['.gitignore','Exclude the local database and Python cache from version control.']
 ]],
 ['Keep a lesson','core:16',[
  ['learning.py','Record redacted observations against a specific local request and decide on a proposed change.'],
  ['examples/lesson.json','Inspect the exact data that will be recorded before importing it.'],
  ['test_learning.py','Rehearse a disputed claim and test the decision safeguards.']
 ]],
 ['Try another task','build:10',[
  ['examples/TEAM-1.json','Check a claim against both requirements, even when a test passes.'],
  ['examples/CAT-1.json','Prepare a plan to test the list and detail views.'],
  ['examples/NOTE-1.json','Route a public learning note to a private draft.']
 ]]
]
function kit11(){
 const files=caseFiles10(),key=state.kitFile||'starter.py'
 const group=kitGroups11.findIndex(g=>g[2].some(([f])=>key===f))
 const [name,action,items]=kitGroups11[Math.max(0,group)], [chosen,tip]=items.find(([f])=>key===f)||items[0]
 return '<div class="kit11">'+heading10('Local project · Python + SQLite','Project files','Explore the same files you’ll download. Edit your own copy in a separate folder. Your private database stays on your machine.')+
 '<div class="lib11Top">'+btn('Download Python kit','pKit','primary','download')+textbtn('Back to '+(lookupStep(state.route.last)?.label||'learning path'),state.route.last||'path','book')+'</div>'+
 '<div class="kit11Folders" aria-label="Project folders">'+kitGroups11.map(([t,,items],i)=>'<button data-action="kitGroup:'+i+'" aria-pressed="'+(name===t)+'">'+icon('folder',16)+t+'</button>').join('')+'</div>'+
 '<div class="kit11Grid"><div class="kit11List"><div class="eyebrow">agent-orchestrator/</div>'+items.map(([file],i)=>'<button data-action="kitPick:'+i+'" aria-pressed="'+(file===chosen)+'">'+icon('file',17)+'<span>'+file+'</span></button>').join('')+'</div>'+
 '<section class="kit11Source" aria-label="File preview" aria-live="polite"><p>'+tip+'</p>'+snippet(files[chosen],chosen,'file')+
 wsControls(textbtn('Open related lesson',chosen==='starter.py'||chosen==='reference.py'||chosen==='practice.py'?'build:7':chosen==='examples/TEAM-1.json'?'build:8':action,'book'),textbtn('Save this file','kitSave','download'))+'</section></div></div>'
}
function kitTask11(a,n){
 if(a==='kit'){state.view='kit';render();return}
 const current=state.kitFile||'starter.py'
 const group=kitGroups11.find(([,,rows])=>rows.some(([k])=>k===current))||kitGroups11[0]
 if(a==='kitSave'){download(caseFiles10()[current],current.split('/').pop(),'text/plain;charset=utf-8');return}
 const opening=state.view!=='kit'
 state.view='kit'
 state.kitFile=a==='kitGroup'?kitGroups11[n][2][0][0]:group[2][n][0]
 render(opening)
 const control=document.querySelector('main [data-action="'+a+':'+n+'"]')
 control?.focus({preventScroll:true});control?.scrollIntoView({block:'nearest'})
}

