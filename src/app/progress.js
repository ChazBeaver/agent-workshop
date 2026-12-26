function routeId(){
 if(state.view==='core')return 'core:'+state.coreIndex
 if(state.view==='build')return 'build:'+state.buildIndex
 if(state.view==='local')return 'local:'+loc().page
 if(state.view==='eng')return 'eng:'+eng().i
 return ({course:'lesson:'+state.lesson,workday:'dyTab:'+(state.workday?.tab||0),ws:'wsPage:'+ws.page,teams:'guide:'+state.studio})[state.view]||state.view
}
function stepPending(id){
 return id==='core:17'?taskRouting.pending():factoryPending(id)
}
function isDone(id){
 if(stepPending(id)||id==='build:10'&&factoryMissing())return false
 const [kind,x]=id.split(':')
 if(kind==='lesson')return state.completed.includes(Number(x))
 if(kind==='wsPage')return ws.done.includes(Number(x))
 if((id==='cap'&&cap.finished)||(id==='lab'&&state.lab===6))return true
 return state.route.done.includes(id)
}
function routeMark(id){
 if(id.startsWith('wsPage:')){
  let i=Number(id.split(':')[1]);if(i<8&&!ws.done.includes(i))ws.done.push(i);wsSave()
 }else if(!id.startsWith('lesson:')&&!state.route.done.includes(id))state.route.done.push(id)
 save()
}
function routeSetup(){
 if(!state.route){
  const old=lookupStep(routeId())
  state.route={done:[],last:saved.view&&old?old.action:null}
  state.view='path'
 }
 if(!state.route.personal11){
  const last=lookupStep(state.route.last),open=lookupStep(routeId())
  if(last?.optional){state.route.lastLab=last.action;state.route.last=null}
  if(open?.optional){state.route.lastLab=open.action;state.view='path'}
  state.route.personal11=true
 }
 if(cap.finished&&!state.route.done.includes('cap'))state.route.done.push('cap')
 if(state.lab===6&&!state.route.done.includes('lab'))state.route.done.push('lab')
}
function routeCount(ch){return routeSteps.filter(step=>(ch===undefined||ch===step.ch)&&isDone(step.action)).length}
function routeNext(){return routeSteps.find(step=>!isDone(step.action))}
function routePrep(){
 let id=routeId()
 const step=lookupStep(id)
 if(step)state.route[step.optional?'lastLab':'last']=id
 if(id==='lab'&&state.lab===6&&!state.route.done.includes(id))state.route.done.push(id)
 if(state.view==='path')return
 if(id!=='files')fileOrigin=null
}
let fileOrigin=null
function pathButton(i,step){
 const done=isDone(step.action)
 return '<button data-action="'+step.action+'" class="pathLink"><span class="bubble '+(done?'pathDone':'')+'">'+(done?icon('check',16):step.j+1)+'</span><span><strong>'+step.label+'</strong><small>'+step.goal+'</small></span></button>'
}

function routeBanner(){
 const item=lookupStep(routeId())
 if(!item)return ''
 if(item.optional){
  const title=labChapters[item.ch][0]
  return '<div class="routeBanner lab11Banner"><button data-action="library">'+icon('lab',16)+'<span>Optional labs <span class="rbName">· '+title+'</span></span></button><span class="labExit11">'+textbtn('Back to learning path','path','book')+'</span></div>'
 }
 const [title,,,list]=chapters[item.ch]
 const exit=state.view==='files'&&fileOrigin?lookupStep(fileOrigin):null
 return '<div class="routeBanner"><button data-action="path" aria-label="Learning path · Chapter '+(item.ch+1)+'">'+icon('book',16)+'<span>Chapter '+(item.ch+1)+' <span class="rbName">· '+title+'</span></span></button><span>'+(exit?textbtn('Return to '+exit.label,exit.action):'Step '+(item.j+1)+' of '+list.length)+'</span></div>'
}
function routeFooter(){
 const id=routeId(),s=lookupStep(id)
 if(!s)return ''
 const sequence=currentSteps11(),i=sequence.indexOf(s),before=sequence[i-1],after=sequence[i+1],done=isDone(id)
 if(id==='wsPage:8')return labEnd11()
 if(id==='files'&&fileOrigin&&lookupStep(fileOrigin)){
  return '<div class="routeFinish"><div class="rfGoal"><div class="eyebrow">Back to your activity</div><h3>'+lookupStep(fileOrigin).label+'</h3><p>The starter file previews use your saved edits.</p></div>'+btn('Return to activity',fileOrigin,'primary','book')+'</div>'
 }
 if(id==='build:10')return last10()
 if(id.startsWith('wsPage:')&&ws.grad&&id!=='wsPage:8'){
  return '<div class="routeFinish"><div class="rfGoal"><div class="eyebrow">EKS rehearsal · Part 2</div><h3>Check your incident team</h3><p>Return to the incident brief to run the scenarios and check your design.</p></div><div class="routeControls">'+btn('Return to part 2','wsPage:8','primary','tree')+textbtn('Switch to practice','wsSwitch:0')+'</div></div>'
 }
 const need=stepPending(id)
 if(need)return '<div class="routeFinish" id="routeEnd"><div class="rfGoal"><div class="eyebrow">Before you continue</div><h3>'+need+'</h3></div><div class="routeControls">'+textbtn('Preview next step',after.action)+textbtn('Previous step',before.action)+'</div></div>'
 const pendingLocal=localPending(id)
 const pendingProject=id==='wsPage:8'||['build:8','build:9'].includes(id)
 const blocked=(id==='lab'||id==='cap'||pendingLocal||pendingProject)&&!done
 const primary=id.startsWith('lesson:')?'next':done?after.action:'pathNext'
 const word=done?'Continue':id.startsWith('lesson:')?'Complete & continue':'Mark complete'
 const transition=!s.optional&&s.ch!==after.ch&&bridges[s.ch]?'<div class="flowBridge">'+icon('check',17)+'<span>'+bridges[s.ch]+'</span></div>':''
 return transition+'<div class="routeFinish" id="routeEnd"><div class="rfGoal"><div class="eyebrow">'+(s.optional?'Next optional lab':s.ch===after.ch?'Next step':'Next chapter · '+chapters[after.ch][0])+'</div><h3>'+after.label+'</h3><p>'+after.goal+'</p></div><div class="routeControls">'+(blocked?pendingProject?btn('Finish self-check','pFocus','primary','check'):btn(pendingLocal?'Continue card 17':'Continue this exercise',pendingLocal?'loContinue':id==='cap'?'showmap':'pathLab','primary','play'):btn(word,primary,'primary',done?'':'check'))+
 (blocked||!done&&!id.startsWith('lesson:')?textbtn('Preview next step',after.action):'')+(before?textbtn(s.optional?'Previous lab':'Previous step',before.action):s.optional?textbtn('Optional labs','library'):textbtn('Learning path','path'))+'</div></div>'
}
function routeProceed(){
 const id=routeId(),now=lookupStep(id),seq=currentSteps11(),then=seq[seq.indexOf(now)+1]
 if(!then||!now||stepPending(id))return
 if(id.startsWith('wsPage:')&&ws.grad&&ws.page!==8){wsGo(8);return}
 if((['cap','lab','wsPage:8','build:8','build:9'].includes(id)||localPending(id))&&!isDone(id))return
 routeMark(id)
 task(then.action)
}
function sortedTabs(labels,act,current,sequence){
 return '<div class="tabs">'+sequence.map(i=>'<button data-action="'+act+':'+i+'" aria-pressed="'+(i===current)+'" class="'+(i===current?'selected':'')+'">'+labels[i]+'</button>').join('')+'</div>'
}
function orderedBuilderNav(i){
 return '<span class="wsSelect"><select id="wsNav" aria-label="Builder section">'+orderFor('wsPage').map((j,p)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+(p+1)+'. '+wsNames[j]+'</option>').join('')+'</select>'+icon('down',16)+'</span>'
}
