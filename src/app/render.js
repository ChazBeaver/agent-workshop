function chapterView(){
 if(state.view==='path')return routeHome()
 if(state.view==='library')return labHome11()
 if(state.view==='kit')return kit11()
 const content=({core:corePage11,build:buildPage10,local:localPage,eng:engPage,ws:wsPage,course:coursePage,teams:teamsPage,files:filesPage,cap:capPage,setup:setupPage,workday:dayPage,lab:labPage})[state.view]||coursePage
 const body=content()
 const hint=flowHint(routeId())
 return routeBanner()+(hint?'<details class="flowContext"><summary>How this fits</summary>'+hint+'</details>':'')+body+routeFooter()
}


function coursePage(){let i=state.lesson;return hero()+lessonBody(i)+(i===7?card('Optional preview · Chain your agent team','<p>Combine all eight lessons in one incident. Run parallel investigations, compare competing drafts and verify independent reviews.</p><div class="controls">'+textbtn('Preview the guided investigation','cap','tree')+'</div>'):'')+(i===2?instancePanel():i===3?skillInside():'')+guideLink(i)+quizBlock(i)+sources(i)}

function labPage(){
 const s=state.lab,go=(t,n,ic='')=>btn(t,'stage:'+n,'primary',ic)
 let area=''
 if(s===0)area=card('Confirm the request','<p>'+question+'</p><blockquote>“You want to understand why checkout is stuck in demo/shop and whether customers are affected. I’ll use only fictional observations and prepare a draft for human review. I’ll stop after two review rounds.”</blockquote><p>In your own workflow, this is where you would correct a misunderstanding before allowing any investigation.</p><div class="controls">'+go('Approve investigation',1,'check')+btn('Stop here','decline')+'</div>')
 if(s===1)area=card('Inspect the observations',observations([0,1,2])+'<h3>Which finding can the investigator support?</h3>'+pick(['The provisioner needs a restart.','Both new pods failed scheduling because of insufficient CPU.','All checkout requests failed.'],1,'E2 identifies the scheduler’s reason. E3 leaves both the autoscaler and user impact unverified.'))
 if(s===2)area=card('Challenge the first draft','<p>The writer has made a common mistake in this deliberately flawed draft.</p><blockquote>'+seedTicket+'</blockquote><p>The three reviewers receive the same original request, evidence and draft. They work separately and send their results to you.</p><div class="controls">'+go('Collect independent reviews',3,'play')+'</div>')
 if(s===3)area=card('Review round 1 of 2',reviews(true)+'<h3>What should you do with the findings?</h3>'+pick(['Accept the draft and restart the provisioner.','Ask the writer to invent the missing details.','Request the approved CPU comparison and revise the draft.'],2,'The approved comparison can check a likely alternative. A restart exceeds the approved scope, and guesses cannot fill an evidence gap.'))
 if(s===4)area=card('Check the revised draft',observations([3])+'<h3>Draft v2</h3><blockquote>'+newTicket+'</blockquote><p>Review the changed version with the same three roles. Try a missing reviewer to see what happens when a required check fails.</p><div class="controls">'+btn('Run final reviews','pass','primary','play')+btn('Simulate reviewer timeout','block')+'</div>')
 if(s===5)area=card('Review round 2 of 2',reviews(true,true)+'<h3>What is the correct stopping point?</h3>'+pick(['Present the reviewed draft to a human.','Publish the ticket and change the cluster.','Stop and report the missing review.'],state.block?2:0,state.block?'The second round is the limit. A timeout is not a pass.':'A reviewed draft is the approved outcome. Publishing or changing infrastructure requires separate authorization.'))
 if(s===6)area=card(state.block?'Stopped with a missing review':'Ready for human review','<div class="feedback '+(state.block?'caution':'success')+'">'+(state.block?'The gap reviewer timed out. The controller stopped at its limit and kept the draft for follow-up.':'All three reviewers accepted the revised ticket. No ticket was published.')+'</div><h3>Final draft</h3><blockquote>'+newTicket+'</blockquote><p>The revision removed an unsupported claim about the provisioner, added the request change and defined how to check recovery. Customer impact still needs telemetry.</p><div class="controls">'+btn('Preview team strategies','guide:0','','tree')+textbtn('Preview EKS rehearsal','cap','tree')+btn('Review the starter labs','course','','book')+btn('Try the other outcome','stage:4')+textbtn('Start over','stage:0')+'</div>')
 return '<div class="pageintro"><h1 class="plain">Practice lab</h1><p>Coordinate a fictional EKS incident from request to reviewed draft. This offline simulation uses scripted responses. It never contacts a model or a cluster.</p></div><div class="labhead"><span class="meta">STEP 0'+(s+1)+' / 07</span>'+textbtn('Restart simulation','stage:0','reset')+'</div><div class="steps">'+Array.from({length:7},(_,i)=>'<div class="'+(i<=s?'filled':'')+'"></div>').join('')+'</div>'+area+(s>1?'<details><summary>Review the evidence</summary>'+observations(s>=4?[0,1,2,3]:[0,1,2])+'</details>':'')+tip('<strong>Your role is the orchestrator.</strong> You decide whether the evidence supports the next step. In a real run, the skill or Python program would handle routine handoffs.')
}
function pick(labels,right,why){return '<div class="choices">'+labels.map((t,i)=>'<button class="choice" data-action="'+(i===right?'stage:'+(state.lab+1):'retry')+'"><span>'+('ABC'[i])+'</span><span>'+t+'</span></button>').join('')+'</div><div id="retry" hidden class="feedback caution" role="status">'+why+'</div>'}
function draw(){
 const canvas=document.querySelector('.hero canvas')
 if(canvas){landscape(canvas,state.lesson,state.dark);if(canvasObserver)canvasObserver.disconnect();canvasObserver=new ResizeObserver(()=>landscape(canvas,state.lesson,state.dark));canvasObserver.observe(canvas)}
}
function render(top=true){
 stopCap();routePrep()
 document.documentElement.classList.toggle('dark',state.dark);header();$('aside').innerHTML=rail();copies=[]
 if(canvasObserver)canvasObserver.disconnect()
 $('toast').className='';$('main').innerHTML=chapterView()
 if(top){window.scrollTo({top:0,behavior:'instant'});$('main').focus({preventScroll:true})}
 const selected=document.querySelector('#aside .rrItem.active'),aside=$('aside')
 if(['library','path','kit'].includes(state.view))aside.scrollTop=0
 if(selected&&aside.clientHeight){const row=selected.getBoundingClientRect(),wrap=aside.getBoundingClientRect()
  if(row.bottom>wrap.bottom-15||row.top<wrap.top)aside.scrollTop+=row.top-wrap.top-aside.clientHeight/2}
 draw();refreshBuilder();wsDraw();dayDraw();save()
}
function popup(title,content,drawer=false){
 const el=$('modal');el.className=drawer?'drawer':'';el.setAttribute('aria-label',title)
 el.innerHTML='<div class="between"><h2>'+title+'</h2>'+ib('Close','close','close')+'</div>'+content
 if(!el.open)el.showModal()
}
function dictionary(term=''){const q=term.toLowerCase();$('terms').innerHTML=Object.entries({...glossary,Backlog:'Requested work that has not been selected yet.',Kanboard:'The self-hosted board used for the personal project. A card holds the request.',SQLite:'A local database file the Python controller uses to remember approvals and finished runs.',Checkpoint:'A saved state the controller can look up when it resumes.', 'Request revision':'A change to the approved scope starts a new request revision. Several draft versions can belong to one request.', 'JSON-RPC':'An API message with a method, parameters and an ID that links the request to its response.'}).filter(([a,b])=>(inLabs11()||!['CPU request','AWS and EKS','Pod'].includes(a))&&(a+' '+b).toLowerCase().includes(q)).sort(([a],[b])=>a.localeCompare(b)).map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')||'No matching term.'}
function copy(t,el){
 function done(){notify('Copied to clipboard')}
 function manual(){let area=document.createElement('textarea');area.value=t;area.style.position='fixed';area.style.top='-1000px';document.body.appendChild(area);area.select();let ok=false;try{ok=document.execCommand('copy')}catch{}area.remove()
 if(ok){done();el.focus({preventScroll:true})}else{popup('Copy text','<textarea readonly id="manual"></textarea>');$('manual').value=t;$('manual').select()}}
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(done,manual);else manual()
}
