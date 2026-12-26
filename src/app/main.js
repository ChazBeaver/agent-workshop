function updateTree(){
 let edit=state.view==='files',name=edit?'editor':'explorer',old=$(name),offset=old.querySelector('.tree').scrollTop
 old.outerHTML=edit?editor():explorer();$(name).querySelector('.tree').scrollTop=offset
}
function chooseLesson(n){
 state.lesson=n;state.view='course';render()
 if(matchMedia('(min-width:1021px)').matches)document.querySelector('aside .rrItem.active')?.scrollIntoView({block:'nearest'})
}
function task(a,el){
 const [act,x]=a.split(':'),n=Number(x)
 if($('modal').open&&!['glossary','reset'].includes(act))$('modal').close()
 if(act==='factory'){factoryAction(x);return}
 if(act==='routing')return taskRouting.act(x)
 if(act==='core'){state.coreIndex=n;state.view='core';render();return}
 if(act==='library'){state.view='library';render();return}
 if(['kit','kitPick','kitGroup','kitSave'].includes(act)){kitTask11(act,n);return}
 if(act==='build'||/^p[A-Z]/.test(act)){p10Task(act,n,el);return}
 if(act==='local'||act.startsWith('lo')){localAction(act,x,el);return}
 if(act==='eng'||act.startsWith('en')&&act!=='empty'){enAct(act,x,el);return}
 if(act.startsWith('dy')){dayAct(act,x,el);return}
 if(act.startsWith('ws')){wsAct(act,x,el);return}
 if(capAuto&&['menu','glossary','reset'].includes(act)){stopCap();refreshCap()}
 if(['cap','decide','showmap','owner','autocap','modecap','alternate','restartcap','newcap','caplog','capkit','showcapskill'].includes(act)){capAct(act,n,el);return}
 switch(act){
 case 'fill':case 'empty':state[x+'Draft']=act==='fill'?draftData(x).sample:['','',''];$('fields').innerHTML=builderFields(x);refreshBuilder();break
 case 'draftcopy':copy(draftData(x).preview,el);break
 case 'draftsave':{let d=draftData(x);if(!d.msg)download(d.preview,nameOf(d.path),'text/plain;charset=utf-8');break}
 case 'menu':popup(inLabs11()?'Optional labs':'Learning path',rail(),true);$('modal').querySelector('[aria-current="step"]')?.scrollIntoView({block:'nearest'});break
 case 'path':state.view='path';$('aside').scrollTop=0;render();return
 case 'pathNext':routeProceed();return
 case 'pathLab':document.querySelector('.labhead')?.scrollIntoView({block:'start'});return
 case 'setupmode':state.setupMode=n;copies=[];$('setupModes').innerHTML=setupMode();$('setupModes').querySelector('[aria-pressed=true]').focus({preventScroll:true});break
 case 'setup':case 'teams':case 'course':case 'files':case 'lab':state.view=act;render();break
 case 'guide':state.studio=n;state.view='teams';render();break
 case 'strategylink':state.studio=0;state.view='teams';state.strategy=n;state.node=0;render();break
 case 'strategy':state.strategy=n;state.node=0;render(false);document.querySelector('.teamcase').scrollIntoView({block:'nearest'});break
 case 'drillpick':state.pick=n;$('drill').outerHTML=drill();$('drill').querySelector('[aria-pressed=true]').focus({preventScroll:true});$('drill').querySelector('.feedback').scrollIntoView({block:'nearest'});break
 case 'nextdrill':state.drill=(state.drill+1)%drills.length;state.pick=null;$('drill').outerHTML=drill();$('drill').scrollIntoView({block:'center'});$('drill').querySelector('button').focus({preventScroll:true});break
 case 'member':state.node=n;document.querySelectorAll('.member').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('contract').outerHTML=roleCard(designs[state.strategy].nodes.flat()[n]);if(innerWidth<=1130)$('contract').scrollIntoView({block:'nearest'});break
 case 'milestone':state.milestone=n;render(false);$('milestone').scrollIntoView({block:'nearest'});break
 case 'achieve':if(state.achieved.includes(state.milestone))state.achieved=state.achieved.filter(x=>x!==state.milestone);else state.achieved.push(state.milestone);render(false);notify(state.achieved.length+' of 5 projects practiced');break
 case 'failure':state.failure=n;state.revealed=false;render(false);$('failureDetail').scrollIntoView({block:'nearest'});break
 case 'revealcase':state.revealed=!state.revealed;$('caseAnswer').innerHTML=state.revealed?caseAnswer(failures[state.failure]):'';el.textContent=state.revealed?'Hide expected result':'Reveal expected result';if(state.revealed)$('caseAnswer').scrollIntoView({block:'nearest'});break
 case 'cases':download(JSON.stringify(failures.map(([failure,improvement,input,change,expected,counterexample,component])=>({failure,improvement,input,change,expected,counterexample,component})),null,2),'agent-workshop-cases.json','application/json');break
 case 'showall':case 'hideall':document.querySelectorAll('#map details').forEach(d=>d.open=act==='showall');break
 case 'part':state.part=n;$('inside').parentElement.outerHTML=skillInside();$('inside').querySelector('[aria-pressed=true]').focus({preventScroll:true});if(innerWidth<=720)document.querySelector('.partinfo').scrollIntoView({block:'nearest'});break
 case 'addworker':case 'stopworkers':state.runs=act==='addworker'?Math.min(state.runs+1,3):0;$('instances').outerHTML=instancePanel();$('instances').querySelector('button.btn:not(:disabled)').focus({preventScroll:true});break
 case 'theme':state.dark=!state.dark;document.documentElement.classList.toggle('dark',state.dark);header();draw();break
 case 'lesson':chooseLesson(n);break
 case 'glossary':popup('Glossary','<input id="findterm" type="search" placeholder="Find a term…" aria-label="Find a term"><dl id="terms"></dl>');dictionary();$('findterm').focus();break
 case 'reset':resetChoice11();return
 case 'clearPath11':case 'clearLabs11':clear11(act==='clearLabs11');return
 case 'zip':download(bundle(),'platform-engineering.zip','application/zip');notify('Project ZIP prepared with '+Object.keys(originals).length+' files and a license');break
 case 'copy':copy(copies[n],el);break
 case 'copyfile':copy(file(state.selected),el);break
 case 'single':download(file(state.selected),nameOf(state.selected),'text/plain;charset=utf-8');break
 case 'restore':if(state.selected in state.edits)popup('Restore starter file?','<p>Replace your edits to <strong>'+nameOf(state.selected)+'</strong> with the original example?</p><div class="controls">'+btn('Cancel','close')+btn('Restore file','confirmrestore','primary')+'</div>');else notify('Already using the starter file');break
 case 'confirmrestore':delete state.edits[state.selected];updateTree();notify('Original file restored');break
 case 'edit':if(state.view!=='files')fileOrigin=routeId();state.selected=x;for(let q of paths)if(x.startsWith(q+'/')||q==='')fileOpen.add(q);state.view='files';render();if(innerWidth<=720)$('filetext')?.scrollIntoView({block:'center'});break
 case 'select':case 'toggle':case 'collapse':{
 const editing=state.view==='files',op=editing?fileOpen:opened
 if(act==='collapse'){if(op.size>1){op.clear();op.add('')}else paths.filter(p=>!(p in originals)).forEach(p=>op.add(p))}
 else if(act==='toggle'){if(op.has(x))op.delete(x);else op.add(x)}
 else {if(editing)state.selected=x;else state.file=x;if(!(x in originals))op.add(x)}
 updateTree()
 const wrap=$(editing?'editor':'explorer')
 const target=Array.from(wrap.querySelectorAll('button')).find(b=>b.dataset.action===a)
 target?.focus({preventScroll:true})
 if(innerWidth<=720&&act==='select'&&(x in originals||!editing))wrap.querySelector('.detail').scrollIntoView({block:'start'})
 break}
 case 'role':state.role=n;$('roleTabs').innerHTML=roleTabs();break
 case 'template':state.template=n;$('templates').innerHTML=templates();break
 case 'answer':{
 let i=state.lesson;state.answers[i]=n
 $('quiz').outerHTML=quizBlock(i);document.querySelector('#quiz [aria-pressed=true]').focus({preventScroll:true})
 $('quiz').querySelector('.feedback').scrollIntoView({block:'nearest'});break}
 case 'next':{
 const i=state.lesson
 if(state.answers[i]!==quiz[i][2]){notify('Answer the quick check correctly to continue');$('quiz').scrollIntoView({block:'center'});break}
 if(!state.completed.includes(i))state.completed.push(i)
 routeProceed();return}
 case 'example':state.recovery='All six replicas on the new revision are available and no checkout pods remain Pending.';$('recovery').value=state.recovery;$('recoveryResult').innerHTML='';break
 case 'recovery':{let v=$('recovery').value,ok=/\b(6|six)\b/i.test(v)&&/\b(ready|available|healthy|serving)\b/i.test(v)&&/\b(pods?|replicas?)\b/i.test(v);$('recoveryResult').innerHTML='<div class="feedback '+(ok?'success':'caution')+'">'+(ok?'You included the target of six and a health state. Also check the revision and any remaining Pending pods.':'Try a target of six pods or replicas and a state such as “available.” “It works” is hard to test.')+'</div>';break}
 case 'read':state.readings=Array.from(new Set([...state.readings,...(x==='snapshot'?[0,1,2]:[3])])).sort();$('evidenceTool').outerHTML=evidenceTool();break
 case 'clearfacts':state.readings=[];$('evidenceTool').outerHTML=evidenceTool();break
 case 'reveal':state.reviewed.push(n);$('reviews').innerHTML=reviews();break
 case 'decline':popup('Investigation paused','<p>You withheld approval. The investigator has no permission to start. In a live session, clarify the target or scope with the coordinator first.</p><div class="controls">'+btn('Review the scope','close','primary')+btn('Return to lessons','course')+'</div>');break
 case 'retry':$('retry').hidden=false;el.classList.add('wrong');break
 case 'stage':state.lab=n;if(n===0)state.block=false;render();break
 case 'block':case 'pass':state.block=act==='block';state.lab=5;render();break
 }
 save()
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b)task(b.dataset.action,b)})
document.addEventListener('input',e=>{
 const t=e.target
 if(t.dataset.kind){state[t.dataset.kind+'Draft']=[0,1,2].map(i=>$('builder'+i).value);save();refreshBuilder()}
 if(t.id==='findterm')dictionary(t.value)
 if(t.id==='filetext'){
 let p=state.selected;if(t.value!==originals[p])state.edits[p]=t.value;else delete state.edits[p];save()
 $('savestatus').textContent=p in state.edits?persist?'Saved in this browser':'Edited for this session':'Starter file'
 const button=document.querySelector('.editor .chosen .filelabel')
 if(button){button.querySelector('.edited')?.remove();if(p in state.edits)button.insertAdjacentHTML('beforeend','<span class="edited" aria-label="Edited"></span>')}
 }
 if(t.id==='recovery'){state.recovery=t.value;save();$('recoveryResult').innerHTML=''}
})
$('modal').addEventListener('click',e=>{if(e.target===$('modal')){let b=$('modal').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('modal').close()}})
routeSetup()
render(false)
