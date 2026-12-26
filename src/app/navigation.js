function flat11(items,optional=false){
 return items.flatMap(([title,ic,outcome,list],ch)=>list.map(([action,label,goal],j)=>({action,label,goal,ch,j,optional})))
}
const routeSteps=flat11(chapters)
const labSteps=flat11(labChapters,true)
const lookupStep=code=>routeSteps.find(s=>s.action===code)||labSteps.find(s=>s.action===code)
const orderFor=kind=>labSteps.filter(s=>s.action.startsWith(kind+':')).map(s=>Number(s.action.split(':')[1]))
const inLabs11=()=>state.view==='library'||!!lookupStep(routeId())?.optional
const currentSteps11=()=>inLabs11()?labSteps:routeSteps
const resume11=()=>routeNext()?.action||'build:10'
function corePage11(){
 const i=state.coreIndex
 if(i===17)return taskRouting.page()
 return i>=12?factoryPage(i):i<4?basics11(i):i<8?team11(i-4):flow11(i-8)
}
function header(){
 const lab=inLabs11(),id=routeId(),tabs=[
  ['path','book','Learning path','Path'],['build:6','tree','Team map','Map'],
  ['kit','folder','Project files','Files'],['library','lab','Optional labs','Extra labs']
 ]
 const chosen=lab?'library':state.view==='kit'?'kit':id==='build:6'?'build:6':'path'
 const exportBtn=lab?({
  'local':['Queue kit','loZip'],'eng':['Lab guide','engGuide'],'workday':['Work guide','dyGet'],
  'ws':['Export team','wsExport'],'cap':['Case files','capkit']
 }[state.view]||['Lab files','zip']):['Python kit','pKit']
 $('header').innerHTML='<button id="menu" class="iconbtn" aria-label="Open navigation" data-action="menu">'+icon('menu',23)+'</button><button class="brand" data-action="path" title="Learning path">'+iconBot()+'Agent Workshop</button>'+
 '<nav aria-label="Workshop">'+tabs.map(([a,i,t,short])=>'<button data-action="'+a+'" '+(chosen===a?'class="on" aria-current="page"':'')+'>'+icon(i,18)+'<span class="long">'+t+'</span><span class="short">'+short+'</span></button>').join('')+'</nav>'+
 '<div class="tools">'+ib(state.dark?'Light mode':'Dark mode','theme',state.dark?'sun':'moon',21)+btn(exportBtn[0],exportBtn[1],'primary','download','aria-label="Download '+exportBtn[0]+'" title="Download '+exportBtn[0]+'"')+'</div>'
}
function flowAtlas(){
 const rows=[['1–3','Set the rules','Your repos & first skill','core:0'],['4–5','Design the team','Roles & routing','core:4'],['6–9','Build the loop','Memo → board → Python → review','core:12'],['10–14','Improve the team','Test → observe → learn → reuse','core:7']]
 return '<div class="flowAtlas">'+rows.map(([n,a,b,action])=>'<button data-action="'+action+'"><small>CH '+n+'</small><b>'+a+'</b><span>'+b+'</span></button>').join('')+'</div>'
}
function chapterList11(optional=false){
 const list=optional?labChapters:chapters,steps=optional?labSteps:routeSteps
 return '<div class="pathList">'+list.map(([title,ic,outcome,items],c)=>{
   const these=steps.filter(s=>s.ch===c),n=these.filter(s=>isDone(s.action)).length,on=!optional&&routeNext()?.ch===c
   return '<details class="pathChapter '+(on?'pathNext':'')+'"><summary><span class="chapterBadge '+(n===items.length?'pathDone':'')+'">'+(n===items.length?icon('check',22):icon(ic,22))+'</span><span class="pathText"><strong>'+(optional?'':c+1+'. ')+title+'</strong><span>'+outcome+'</span></span><span class="pathFraction">'+(optional?items.length+' labs':n+' / '+items.length)+'</span>'+icon('down',18)+'</summary><div class="pathLinks">'+these.map((step,i)=>pathButton(i,step)).join('')+'</div></details>'
 }).join('')+'</div>'
}
function routeHome(){
 const next=routeNext(),last=lookupStep(state.route.last),count=routeCount()
 const label=next?(count?'Continue · '+next.label:'Start with setup'):'Review the capstone'
 return '<div class="journey"><section class="hero pathHero"><canvas aria-hidden="true"></canvas><div class="intro"><div class="meta"><b>PERSONAL LEARNING PATH</b><i></i>'+chapters.length+' chapters</div><h1>Build your agent team</h1><p>Take a request from a short memo to a reviewed change. Test it with a reader and teach your team what to improve.</p><div class="controls">'+btn(label,resume11(),'primary',next?'play':'check')+'</div></div></section>'+
 (last&&!last.optional&&last.action!==next?.action?'<div class="pathResume"><span>Last opened</span>'+textbtn(last.label,last.action,'book')+'</div>':'')+
 '<div class="pathTitle"><h2>Your learning path</h2><span class="tag">'+count+' of '+routeSteps.length+' steps complete</span></div>'+
 '<p class="pathDesc">Open a chapter or '+textbtn('explore the team map','build:6','tree')+' first. Only the steps here count toward completion.</p>'+flowAtlas()+
 chapterList11()+
 '<div class="pathSmall">'+(persist?'Progress saves in this browser.':'Storage is unavailable. Progress lasts for this session.')+' Mark a step complete after practicing it. The capstone asks you to record what you tested.</div>'+
 '<details class="pathHelp"><summary>What will I have at the end?</summary><p>Your local project can store requests, prepare separate review packets, record corrections and pause for a human decision. You’ll test the result with a reader and turn feedback into one reviewed improvement. You write three Python functions and test the result. The offline workshop simulates external actions. You choose when to connect real services.</p>'+wsControls(textbtn('Inspect the project files','kit','folder'),textbtn('See the capstone','build:8','check'))+'</details>'+
 '<details class="pathHelp"><summary>What stays on this device?</summary><p>Your answers, project edits and journal stay in this browser when storage is available. Use fictional data. Downloads can include your own text, so inspect them before sharing. A new copy on another device starts fresh.</p></details>'+
 '<details class="pathHelp"><summary>What’s in the optional labs?</summary><p>Use the practice library for extra examples, custom teams and simulations. Their checkmarks are separate. Completed personal steps and your project notes stay with the main path.</p>'+wsControls(textbtn('Browse optional labs','library','lab'))+'</details></div>'
}
function labHome11(){
 const last=lookupStep(state.route.lastLab)
 return '<div class="journey labs11">'+heading10('Optional · Outside your learning path','Practice library','Try a workplace example or a simulated infrastructure incident. You can skip every lab here and still finish your personal project.')+
 '<div class="lib11Top">'+btn('Return to your path','path','primary','book')+(last?.optional?textbtn('Resume · '+last.label,last.action,'play'):'')+'</div>'+
 '<div class="lib11Grid">'+[['folder','Workplace guide','Repositories, daily tasks and meeting notes.','dyTab:0'],['tree','Team designer','Build a practice team for sample evidence.','wsPage:0'],['lab','EKS rehearsal','Try two fictional checkout incidents.','cap']].map(([ic,h,t,a])=>'<button data-action="'+a+'">'+icon(ic,22)+'<b>'+h+'</b><span>'+t+'</span></button>').join('')+'</div>'+
 '<div class="pathTitle"><h2>All optional labs</h2></div><p>Checkmarks here only track your practice.</p>'+
 chapterList11(true)+flowReference()+'</div>'
}
function routeRail(){
 const id=routeId(),optional=inLabs11(),current=lookupStep(id),list=optional?labChapters:chapters
 const c=current?.ch??(optional?lookupStep(state.route.lastLab)?.ch??-1:routeNext()?.ch??chapters.length-1),count=routeCount()
 const top='<div class="rrTop"><button class="rrHome '+(state.view==='path'?'active':'')+'" data-action="path">'+icon('book',18)+'Learning path<span>'+count+' / '+routeSteps.length+'</span></button><div class="progress" role="progressbar" aria-label="Learning path progress" aria-valuemin="0" aria-valuemax="'+routeSteps.length+'" aria-valuenow="'+count+'"><div style="width:'+count*100/routeSteps.length+'%"></div></div></div>'
 return top+(optional?'<button class="rrLab11" data-action="library">'+icon('lab',17)+'Optional labs</button>':'')+
 '<div class="rrSections">'+list.map(([title,ic,outcome,items],i)=>{
  const done=items.every(([act])=>isDone(act))
  return '<details class="rrGroup" '+(i===c?'open':'')+'><summary><span class="bubble '+(done?'pathDone':'')+'">'+(done?icon('check',15):optional?icon(ic,15):i+1)+'</span><span>'+title+'</span>'+icon('down',15)+'</summary><div class="rrItems">'+items.map(([act,name])=>{
   const selected=current?.action===act,ok=isDone(act)
   return '<button class="rrItem '+(selected?'active ':'')+(ok?'rrDone':'')+'" data-action="'+act+'" '+(selected?'aria-current="step"':'')+'><span>'+(ok?icon('check',14):'')+'</span>'+name+'</button>'
  }).join('')+'</div></details>'
 }).join('')+'</div><div class="railfoot"><div class="rule"></div><button class="quiet" data-action="glossary">'+icon('glossary')+'Glossary</button><button class="quiet" data-action="reset">'+icon('reset',18)+(optional?'Reset lab progress':'Reset path progress')+'</button></div>'
}
function labEnd11(){
 const done=isDone('wsPage:8')
 return '<div id="routeEnd" class="routeFinish"><div class="rfGoal"><div class="eyebrow">Optional lab</div><h3>'+(done?'Rehearsal recorded':'End of the rehearsal')+'</h3><p>You can return to your own project at any time. Lab results stay separate.</p></div><div class="routeControls">'+btn('Return to your path','path','primary','book')+textbtn('All optional labs','library')+textbtn('Previous lab','cap')+'</div></div>'
}
function resetChoice11(){
 const labs=inLabs11()
 popup(labs?'Reset optional lab progress?':'Reset personal progress?',(labs?
 '<p>Clear lab checkmarks, exercises, quiz answers, case logs and practice boards. Keep your file edits, team designs, persona draft, imported scores, personal path and journal.</p>':
 '<p>Clear your learning path checkmarks, practice decisions, drafts, profiles, reader observations, learning proposals and capstone notes. Your optional labs and downloaded files stay unchanged. Export your notes and drafts first. SQLite records remain in your extracted folder.</p>')+
 wsControls(btn('Cancel','close'),...(labs?[]:[textbtn('Download journal','pJournal','download')]),btn('Reset progress',labs?'clearLabs11':'clearPath11','primary')))
}
function clear11(labs){
 if(labs){
  state.route.lastLab=null
  state.route.done=state.route.done.filter(k=>!lookupStep(k)?.optional)
  delete state.workday;delete state.localQueue
  if(state.engineering){const {fields,usePersona,imported}=state.engineering;state.engineering={...engNew(),fields,usePersona,imported}}
  cap=freshCap();saveCap()
  Object.assign(ws,{done:[],steps:[],grad:false,page:0,decision:-1,shown:{},ready:[],selected:ws.practice.roles[0].id})
  wsSave()
  Object.assign(state,{studio:0,strategy:2,drill:0,pick:null,node:0,part:0,runs:0,failure:0,milestone:0,achieved:[],revealed:false,completed:[],answers:{},reviewed:[],readings:[],file:'',lab:0,block:false,recovery:'',role:0,template:0,lesson:0,view:'library'})
  opened=new Set(['','.codex','.agents','.agents/skills'])
 }else{
  state.route.last=null
  state.route.done=state.route.done.filter(k=>lookupStep(k)?.optional)
  for(const k of ['basics11','team11','flow11','taskRouting','factory','coreIndex','foundation10','delivery10','workshop10','buildIndex','kitFile'])delete state[k]
  state.view='path'
 }
 render();notify(labs?'Lab progress reset':'Personal path reset')
}
