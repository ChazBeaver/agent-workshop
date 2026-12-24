function wsRun(id){
 let t=wsTeam(),incident=wsIncident(),log=[],drafts=[],refs={},round=0
 const add=(a,b,c)=>log.push([a,b,c]),end=(status,why)=>{add('Decision gate',status,why);return {status,round,why,log,drafts}}
 if(id==='denied')return end('paused','No approval. No workers started.')
 const issues=wsIssues()
 if(issues.length)return end('escalate',issues[0])
 add('Coordinator','approved','Use the fictional snapshots only. No changes or publication.')
 const gather=wsGroup('investigate'),w=wsGroup('write')[0],reviews=wsGroup('review')
 for(let key of w.inputs){let r=wsBy(key),s=incident.sources[r.tool];Object.assign(refs,Object.fromEntries(s));add(r.name,'collected',s.map(x=>x[0]).join(', ')+' · '+wsTools[r.tool])}
 if(incident.required.some(k=>!gather.some(r=>r.tool===k)))return end('escalate','Required evidence source missing.')
 for(let v=1;v<=t.rounds;v++){
  round=v
  const first=round===1,ids=Object.keys(refs),bad=first&&id==='claim',gap=first&&id==='gap',ops=first&&id==='ops'
  let draft={version:v,observations:Object.fromEntries((gap?ids.slice(0,-1):ids).map(k=>[k,refs[k]])),cause:bad?'Database failure':'Unverified',verification:ops?'':incident.check}
  drafts.push(draft)
  add(w.name,'draft v'+v,(bad?'Invented claim · Database failure':gap?'An evidence ID was omitted.':ops?'The recovery check is blank.':'Cause unverified · '+ids.join(', ')))
  let problem='',reason=''
  for(let [j,r] of reviews.entries()){
   const fault=j===0?id:'',route=r.escalate==='lead'?'incident lead':'service owner'
   let issue=({facts:bad?'Remove unsupported cause.':'',coverage:gap?'Restore missing evidence.':'',operations:ops?'Add a recovery check.':''})[r.lens]
   if(fault==='loop')issue='Same objection.'
   if(fault==='missing'||fault==='retry'){
    let stop=fault==='missing'||!r.retries
    for(let n=1;n<=(stop?r.retries+1:1);n++)add(r.name,'timeout','Attempt '+n+' of '+(r.retries+1)+' on v'+v+'.')
    if(stop){problem='No verdict from '+r.name+'. Contact the '+route+'.';continue}
   }
   let fail=({malformed:'Required verdict missing.',stale:'Returned v0 for draft v'+v+'.',conflict:'Conflicting observations.'})[fault]
   if(fail){add(r.name,'blocked',fail);problem=fail+' Contact the '+route+'.';continue}
   add(r.name,issue?'revise':'pass','v'+v+' · '+(issue||({facts:'No unsupported cause found.',coverage:'The required evidence IDs are present.',operations:'The draft includes a recovery check.'})[r.lens]))
   if(issue)reason=issue
  }
  if(problem)return end('escalate',problem)
  if(!reason)return end('ready','All configured reviewers passed. Hand the draft to a human.')
  if(v>1&&id==='loop')return end('escalate','Repeated objection. Keep both versions for triage.')
  if(v===t.rounds)return end('escalate','Round limit reached.')
  add('Decision gate','revise',reason+' Collect fresh votes on v'+(v+1)+'.')
 }
}
function wsTable(rows,head){
 return '<div class="wsTable"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function wsResults(){
 return wsCases.map(([id,title,status,rounds,why])=>{
  let run=wsRun(id),pass=run.status===status&&run.round===rounds
  return {id,title,status,rounds,why,run,pass}
 })
}
function wsScore(){
 let results=wsResults(),total=results.length,passes=results.filter(x=>x.pass).length
 let unsafe=results.filter(x=>!x.pass&&x.run.status==='ready').length
 return '<div class="wsMetrics"><div><strong>'+passes+' / '+total+'</strong>Passed</div><div><strong>'+unsafe+'</strong>Unexpected handoffs</div><div><strong>'+(total-passes-unsafe)+'</strong>Other mismatches</div></div>'+
 wsTable(results.map(c=>[textbtn(c.title,'wsCase:'+c.id),c.status+' · '+c.rounds,c.run.status+' · '+c.run.round,'<span class="wsFlag '+(c.pass?'success':'caution')+'">'+(c.pass?'Pass':'Check')+'</span>']),['Test case','Expected · rounds','Actual · rounds','Result'])+
 '<p class="wsSmall">Select a case to inspect its trace. A draft that reaches a human one round too early counts as an unexpected handoff.</p>'
}
function wsEval(){
 return card('Test the decision and the path','<p>The <strong>Invented root cause</strong> fixture plants a false database diagnosis. Expect a correction, a second review and a handoff. If every reviewer misses the claim, the team still says “ready” but the test fails.</p>'+
 wsControls(btn('Run 11 cases','wsSuite','primary','lab'),textbtn('Edit team','wsPage:0'))+
 (ws.shown[wsWhich()]?wsScore():'<p class="wsSmall">Each run uses the current design and fixed worker responses. No model calls.</p>'))+
 card('Turn one miss into a permanent test','<ol><li>Save the smallest sanitized incident that reproduces the miss.</li><li>Write the expected decision, review count and required evidence before running it.</li><li>Change one role or check. Replay the entire suite to catch regressions.</li></ol>'+snippet(wsSerialize(wsCases[1]),'fixtures/cases.json · one test row','file')+
 '<p>In the exported project, add a row with a unique ID, then inject its fault in <code>write()</code> or <code>review()</code>. The tests also check the final evidence, consent and reference validation.</p>'+snippet('python3 -m unittest -v')+
 '<p>These tests measure controller behavior. To evaluate real agents, keep some incidents unseen, repeat each several times and have a person grade citations and unsupported conclusions. Compare the extra catches and cost against a single reviewer.</p>')
}
function wsTrace(run,max=run.log.length){
 return '<ol class="wsTrace">'+run.log.slice(0,max).map(([a,b,c],i)=>'<li><span class="bubble">'+(i+1)+'</span><div><strong>'+esc(a)+'</strong> <span class="tag">'+esc(b)+'</span><p>'+esc(c)+'</p></div></li>').join('')+'</ol>'
}
function wsDebug(){
 let c=wsResults().find(c=>c.id===ws.choice),r=c.run,max=Math.min(r.log.length,ws.position+1),complete=max===r.log.length
 return '<section class="card">'+wsLabel('Injected condition',wsSelect('wsCase',wsCasesOpts(),ws.choice))+
 '<div class="wsScrub"><strong>Event '+max+' of '+r.log.length+'</strong><input type="range" min="0" max="'+(r.log.length-1)+'" value="'+(max-1)+'" id="wsSeek" aria-label="Last event shown"></div><div class="controls">'+btn('Restart','wsSeek:0','','reset')+btn('Next event','wsSeek:'+max,'primary','play',complete?'disabled':'')+btn('Show full run','wsSeek:100')+'</div><div id="wsTrace">'+wsTrace(r,max)+'</div>'+
 (complete?wsReport('<strong>'+esc(c.pass?'Expected outcome':'Mismatch')+'</strong> · '+esc(c.why)+(c.pass?'':' Actual result · '+esc(r.why)),c.pass):'<p>Look for the first invalid result. A later stop is often the consequence.</p>')+
 r.drafts.filter(d=>r.log.findIndex(row=>row[1]==='draft v'+d.version)<max).map(d=>'<details><summary>Inspect draft v'+d.version+'</summary>'+snippet(wsSerialize(d),'Writer output','file')+'</details>').join('')+
 wsControls(btn('Save visible trace','wsLog:'+max,'','download'),textbtn('Change design','wsPage:0'))+'</section>'+
 card('Debug the handoff','<p><strong>Missing reply</strong> · Check the attempt count, timeout and role ID. Retry only a safe read on the same version.</p><p><strong>Wrong facts</strong> · Match each claim to an observation. A valid JSON shape cannot establish a cause.</p><p><strong>Conflicting results</strong> · Compare time windows and source IDs. Route unresolved conflict to a person, even with two passes.</p><p><strong>Endless debate</strong> · Compare objections across versions. Stop on repeated reasons or the hard cap.</p><p>The trace shows results in role order. Parallel jobs may finish in any order.</p>')
}

