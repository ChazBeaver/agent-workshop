function wsInvalidate(){
 ws.shown[wsWhich()]=false;ws.checked=false
 if(ws.grad){ws.done=ws.done.filter(x=>x!==8);if(state.engineering){delete state.engineering.graduationBoard;save()}}
 wsSave()
}
function wsUpdateRole(e){
 const f=e.target,r=wsId(),k=f.id.slice(3)
 if(f.dataset.link){
  const a=f.dataset.link;r.inputs=f.checked?[...r.inputs,a]:r.inputs.filter(x=>x!==a)
 }else if(f.id.startsWith('wr-')&&['name','prompt','model','tool','lens','input','output','retries','escalate'].includes(k)){
  if(['tool','lens'].includes(k)&&r[k]!==f.value){
   let old=wsRole('','',r.stage,r[k]).prompt
   if(r.prompt===old){r.prompt=wsRole('','',r.stage,f.value).prompt;$('wr-prompt').value=r.prompt}
  }
  r[k]=k==='retries'?Number(f.value):f.value
 }else return
 wsInvalidate()
 const canvas=document.querySelector('.wsCanvas')
 canvas.innerHTML=wsGraph();wsDraw()
 $('wsIssues').innerHTML=wsIssues().length?wsReport(esc(wsIssues().join(' ')),false):''
}
function wsGo(i){
 if(i===8)ws.grad=true
 ws.page=i;ws.checked=false;state.view='ws';wsSave();render()
}
function wsAct(act,x,el){
 const n=Number(x),t=wsTeam(),r=wsId()
 const redraw=()=>{wsSave();render(false)}
 const check=()=>{if(wsIssues().length){popup('Check the team','<p>'+esc(wsIssues().join(' '))+'</p>'+wsControls(btn('Open designer','wsPage:0','primary')));return false}return true}
 switch(act){
 case 'ws':wsGo(ws.page);return
 case 'wsPage':
  if(n<8&&ws.grad&&(!el||el.closest('.pathLinks,.pathHero,.pathHelp,.routeFinish,.lib11Grid')||(state.view!=='ws'||!ws.grad)&&el.closest('.rrItems'))){
   ws.grad=false;ws.selected=wsTeam().roles[0].id
  }
  wsGo(n);return
 case 'wsNext':wsSave();routeProceed();return
 case 'wsSwitch':ws.grad=!!n;ws.selected=wsTeam().roles[0].id;wsGo(0);return
 case 'wsNode':case 'wsEdit':ws.selected=x;ws.more=false;if(act==='wsEdit'){wsGo(0)}else{redraw()}
 if(matchMedia('(max-width:790px)').matches)$('wsEditor').scrollIntoView({block:'start'})
 else document.querySelector('#wn-'+x)?.focus({preventScroll:true})
 return
 case 'wsAdd':if(!x){popup('Add a role','<p>Investigators gather separate snapshots. Reviewers challenge the same draft independently. The writer joins the two stages.</p>'+wsControls(...['investigate','review'].map(k=>btn(wsStages[k],'wsAdd:'+k,'','plus',wsGroup(k).length>=5?'disabled':''))));return}
 if(wsGroup(x).length>=5)return
 {let j=1;while(wsBy(x+'_'+j))j++
 const id=x+'_'+j,inv=x==='investigate',writer=wsGroup('write')[0],choices=inv?wsTools:wsLenses
 let choice=Object.keys(choices).find(k=>!wsGroup(x).some(r=>(inv?r.tool:r.lens)===k))||Object.keys(choices)[0]
 let name=choices[choice]+(inv?' reader':' reviewer')
 if(t.roles.some(r=>r.name===name))name=wsStages[x]+' '+j
 let added=wsRole(id,name,x,choice,[inv?'scope':writer.id])
 t.roles.push(added);if(inv)writer.inputs.push(id)
 ws.selected=id;ws.more=false;wsInvalidate();redraw();$('wr-name').focus();$('wr-name').select();return}
 case 'wsRemove':popup('Remove '+esc(r.name)+'?','<p>Its links and instructions will be removed from this team.</p>'+wsControls(btn('Cancel','close'),btn('Remove role','wsRemoveYes','primary')));return
 case 'wsRemoveYes':if(r.stage==='write')return
 t.roles=t.roles.filter(v=>v.id!==r.id);for(const a of t.roles)a.inputs=a.inputs.filter(k=>k!==r.id)
 ws.selected=wsGroup('write')[0].id;wsInvalidate();redraw();return
 case 'wsRestore':popup('Restore this team?','<p>Replace this team’s custom roles and settings with the original design. Your other team and course files stay intact.</p>'+wsControls(btn('Cancel','close'),btn('Restore team','wsReset','primary')));return
 case 'wsReset':ws[wsWhich()]=wsNew(ws.grad);ws.selected=wsTeam().roles[0].id;wsInvalidate();wsGo(0);return
 case 'wsPreview':popup('Codex role preview','<p class="path">.codex/agents/'+r.id+'.toml</p><pre class="paper">'+esc(wsToml(r))+'</pre>');return
 case 'wsExport':if(!check())return
 download(bundle(wsFiles()),'agent-workshop-'+wsWhich()+'.zip','application/zip');notify('Team exported. Open README.md in the extracted folder.');return
 case 'wsRehearse':if(!check())return
 popup('Approve this rehearsal?','<blockquote>'+esc(wsIncident().question)+'</blockquote><p>I’ll collect the assigned fictional observations, draft a ticket and ask '+wsGroup('review').length+' reviewers for independent checks. I’ll allow up to '+t.rounds+' review round(s) and stop before publication.</p><p>This scripted case adds an unsupported claim to the first draft. No real agents or services run.</p>'+wsControls(btn('Withhold approval','wsCase:denied'),btn('Approve rehearsal','wsCase:claim','primary','play')));return
 case 'wsShowAnswer':wsCheckCode(true);return
 case 'wsChapter':ws.chapter=n;redraw();return
 case 'wsStep':if(!ws.steps.includes(ws.chapter))ws.steps.push(ws.chapter);if(ws.chapter===5){wsAct('wsNext');return}ws.chapter++;wsGo(1);return
 case 'wsAnswer':ws.contextAnswer=n;break
 case 'wsCheck':ws.checked=true;break
 case 'wsInterface':ws.interface=n;break
 case 'wsSuite':ws.shown[wsWhich()]=true;redraw();document.querySelector('.wsMetrics').scrollIntoView({block:'nearest'});return
 case 'wsCase':ws.choice=x;ws.position=100;wsGo(5);return
 case 'wsSeek':ws.position=n;break
 case 'wsLog':download(wsSerialize({scenario:ws.choice,events:wsRun(ws.choice).log.slice(0,n)}),'workshop-trace.json','application/json');return
 case 'wsDrill':ws.drill=n;break
 case 'wsDecision':ws.decision=n;if(n!==1)ws.done=ws.done.filter(v=>v!==8);break
 case 'wsChecklist':download('# Readiness self-assessment\n\n'+wsSafety.map(([a,b],i)=>'- ['+(ws.ready.includes(i)?'x':' ')+'] '+a+' — '+b).join('\n'),'readiness.md','text/markdown');return
 case 'wsGraduate':if(!ws.done.includes(8))ws.done.push(8);break
 }
 redraw()
}
document.addEventListener('input',e=>{
 let f=e.target;if(state.view!=='ws')return
 if(f.id.startsWith('wr-')||f.dataset.link)wsUpdateRole(e)
 if(f.dataset.cost!==undefined){
  if(!f.validity.valid||f.value===''){$('wsCalc').innerHTML=wsReport('Enter nonnegative values and whole token and run counts.',false);return}
  ws.cost[Number(f.dataset.cost)]=Number(f.value);wsSave()
  if([...document.querySelectorAll('[data-cost]')].every(x=>x.validity.valid&&x.value!==''))$('wsCalc').innerHTML=wsCosts()
 }
 if(f.id==='wsSeek'){$('wsTrace').innerHTML=wsTrace(wsRun(ws.choice),Number(f.value)+1);f.previousElementSibling.textContent='Event '+(Number(f.value)+1)+' of '+(Number(f.max)+1)}
})
document.addEventListener('toggle',e=>{if(e.target.id==='wr-more'&&e.target.isConnected){ws.more=e.target.open;wsSave()}},true)
document.addEventListener('change',e=>{
 if(state.view!=='ws')return
 let f=e.target,v=f.value
 if(f.dataset.safe!==undefined){let j=Number(f.dataset.safe);ws.ready=f.checked?[...ws.ready,j]:ws.ready.filter(i=>i!==j);$('wsReadyCount').textContent=ws.ready.length+' of 6 reviewed';wsSave();return}
 if(f.dataset.rate){ws.rates[f.dataset.rate]=Number(v);wsSave();$('wsCalc').innerHTML=wsCosts();$(f.id)?.focus({preventScroll:true});return}
 switch(f.id){
 case 'wsNav':wsGo(Number(v));return
 case 'wsRounds':wsTeam().rounds=Number(v);wsInvalidate();break
 case 'wsCase':ws.choice=v;ws.position=0;break
 case 'wsSeek':ws.position=Number(v);break
 case 'wsRecipient':ws.selected=v;ws.checked=false;break
 case 'wsAccess':ws.access=Number(v);ws.checked=false;break
 default:return
 }
 wsSave();render(false);$(f.id)?.focus({preventScroll:true})
})



