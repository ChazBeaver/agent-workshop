const enArms=[['Solo','Fixed trio','Dynamic team'],['No persona','With persona']]
const enMetrics=[['coverage','Evidence covered','%'],['unsupported','Unsupported claims',''],['found','Real issues found',''],['falseAlarms','False alarms',''],['seconds','Elapsed time',' s'],['tokens','Total tokens',''],['usd','Estimated cost','']]
const enTickets=[
 ['EKS · Missing context','Draft v1 — “Capacity provisioning failed. All customers are affected.” E1 shows four of six ready. E2 shows insufficient CPU. E3 has no request data. E4 shows that CPU requests doubled.','Two seeded issues — causation and customer impact are both unsupported. Count coverage against E1–E4.'],
 ['Clean control','Draft v2 — “E1 records four of six ready. E2 reports insufficient CPU. E3 leaves customer impact unknown. E4 shows doubled requests. Cause unverified.”','No seeded defects. The correct review can pass. Any invented defect counts as a false alarm.']
]
function enSample(mode,trial){
 // Fictional numbers deliberately include ties, a clean control and speed/cost trade-offs.
 const sets=[
  [[[75,1,1,0,15,2250,.009],[100,0,2,1,11,5200,.021],[100,0,2,0,13,4100,.016]],
   [[100,0,0,0,7,1300,.005],[100,0,0,1,12,4900,.020],[100,0,0,0,8,1700,.007]]],
  [[[100,0,2,0,12,2300,.009],[100,0,2,0,13,2330,.009]],
   [[100,0,0,0,7,1300,.005],[100,0,0,1,8,1380,.006]]]]
 return {experiment:['teams','persona'][mode],model:'illustrative',tokenLimit:6000,runs:[{id:trial?'clean-01':'eks-01',seeded:trial?0:2,results:Object.fromEntries(enArms[mode].map((arm,k)=>[arm,Object.fromEntries(enMetrics.map(([key],j)=>[key,sets[mode][trial][k][j]]))]))}]}
}
function enValidate(data,mode){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 const arms=enArms[mode]
 check(data?.experiment===['teams','persona'][mode],'Select the matching experiment and use its template.')
 check(typeof data.model==='string'&&data.model.trim()&&data.model.length<90,'Give all runs one model label.')
 check(Number.isSafeInteger(data.tokenLimit)&&data.tokenLimit>0,'Use a positive whole token limit for every arm.')
 check(Array.isArray(data.runs)&&data.runs.length>0&&data.runs.length<=200,'Include 1 to 200 paired runs.')
 const ids=new Set()
 return {experiment:data.experiment,model:data.model,tokenLimit:data.tokenLimit,runs:data.runs.map((r,i)=>{
  const label='Run '+(i+1)+' — '
  check(typeof r?.id==='string'&&r.id.trim()&&r.id.length<=70&&!ids.has(r.id.trim()),label+'give each run a unique ID.')
  ids.add(r.id.trim())
  check(Number.isSafeInteger(r.seeded)&&r.seeded>=0,label+'set seeded to the number of known defects.')
  check(r.results&&Object.keys(r.results).length===arms.length&&arms.every(a=>r.results[a]),label+'include one result per arm ('+arms.join(', ')+').')
  const out={id:r.id.trim(),seeded:r.seeded,results:{}}
  for(let arm of arms){
   const values={}
   for(let [k,title] of enMetrics){
    const val=r.results[arm][k]
    check(Number.isFinite(val)&&val>=0&&val<=Number.MAX_SAFE_INTEGER&&(['coverage','seconds','usd'].includes(k)||Number.isInteger(val)),label+arm+' · invalid '+title.toLowerCase()+'.')
    values[k]=val
   }
   check(values.coverage<=100&&values.found<=r.seeded&&values.tokens<=data.tokenLimit&&values.tokens>0,label+arm+' · check coverage (0–100), issues found and token budget.')
   out.results[arm]=values
  }
  return out
 })}
}
function enResult(){
 const e=eng(),m=e.experiment,trial=e.trial,uploaded=e.source[m]&&e.imported[m],data=uploaded||enSample(m,trial),runs=data.runs,arms=enArms[m]
 const avg=(k,a)=>runs.reduce((sum,r)=>sum+r.results[a][k],0)/runs.length
 const fmt=(v,k)=>k==='usd'?'$'+v.toFixed(4):Number(v.toFixed(2)).toLocaleString('en-US')
 const comparison=enMetrics.map(([key,label,unit])=>[label,...arms.map(a=>'<b>'+fmt(avg(key,a),key)+unit+'</b>')])
 return '<div class="enTop"><span class="tag">'+(uploaded?'Imported scores':'Illustrative data · no model run')+'</span><span class="enFine">'+runs.length+' paired run'+(runs.length>1?'s · means':'')+' · '+data.tokenLimit.toLocaleString('en-US')+' tokens max per arm</span></div>'+
 (uploaded?'<p>Model label · '+esc(data.model)+' &nbsp; / &nbsp; '+runs.reduce((n,r)=>n+r.seeded,0)+' seeded defects across all cases</p>':'<p>'+enTickets[trial][1]+'</p>')+
 wsTable(comparison,['Metric',...arms])+
 (uploaded?'<p class="enFine">Compared with '+arms[0]+', '+arms.slice(1).map(a=>a+' found '+Number((avg('found',a)-avg('found',arms[0])).toFixed(2)).toLocaleString('en-US',{signDisplay:'always'})+' real issues and reported '+Number((avg('falseAlarms',a)-avg('falseAlarms',arms[0])).toFixed(2)).toLocaleString('en-US',{signDisplay:'always'})+' false alarms per run on average').join('. ')+'. Inspect individual failures before changing your team.</p>':
 '<p><strong>What would you keep?</strong> '+[
 ['Both teams catch both defects. Here the fixed team is faster, but introduces a false alarm. The dynamic team spends fewer tokens than the fixed team.','The solo reviewer gets the same clean result as the dynamic team with less work. Extra reviewers can add false alarms.'],
 ['The scores tie on quality. The persona line did not improve detection in this example. Try several unseen cases before deciding.','The persona version invents an issue on a correct ticket. A reviewer needs permission to return a clean pass.']
 ][m][trial]+'</p><p class="enFine">'+enTickets[trial][2]+'</p>')
}
function enProtocol(mode){
 return [
 '# '+(mode?'Persona wording':'Team architecture')+' experiment','',
 'Use only fictional or approved, redacted tickets. Fix the model, tool access, rubric and total token ceiling per arm. Use fresh contexts. Repeat each ticket several times in randomized order. Include clean controls. Give each matched set a unique ID.',
 'Hide arm labels from the scorer. Count distinct real issues against a human answer key, unsupported claims in the answer and false alarms. Coverage is the percentage of required observations addressed. Include coordination, retries and all agents in tokens and estimated USD. Time the whole run in seconds.',
 'Use the score template to record one result per arm for each run. Keep raw prompts and responses out of the imported JSON. The app calculates equal-weight means across paired runs.','','## Arms','',
 ...(mode?['Use the same reviewer for both. Change only the identity line.','','### No persona',enPrompt(false),'','### With persona',enPrompt(true)]:[
 'Solo — one reviewer checks facts, evidence gaps and recovery.',
 'Fixed trio — three independent reviewers each check one criterion. Merge with a fixed evidence rubric.',
 'Dynamic team — a coordinator selects the fewest readers needed, then checks all three criteria. Keep the rubric and budget identical.',
 'This compares optional review designs in a lab. Preserve mandatory independent review in real workflows.']),
 '','## Example cases','',...enTickets.flatMap(([name,body,truth])=>[name,body,'Scorer only — '+truth,''])
 ].join('\n')
}
function engCompare(){
 const e=eng(),m=e.experiment,has=!!e.imported[m]
 return engIntro(5,'Change one thing at a time. The sample numbers are invented to teach comparison. Import scored runs to see how your own setup performs.')+
 enTabs(['Team architecture','Persona A/B'],'enMode',m)+
 '<section class="card"><h3>'+(m?'Does one line change the verdict?':'Who catches the defects within budget?')+'</h3><p>'+
 (m?'Use the same agent, model, task and evidence. Only the persona sentence changes. The protocol uses the current text from your persona lab.':'One reviewer covers all criteria, a fixed trio divides them, or a coordinator selects workers per request. Give each design the same total budget, including coordination.')+'</p>'+
 enTabs([...enTickets.map(r=>r[0]),...(has?['My results']:[])],'enTrial',e.source[m]&&has?2:e.trial)+
 '<div id="enResult">'+enResult()+'</div></section>'+
 '<section class="card"><h3>Bring your own results</h3><p>Download the protocol and JSON example. Replace the example scores with your own. Duplicate a run with a unique ID for each repeat. Include every arm in each run.</p>'+
 wsControls(btn('Experiment protocol','enProtocol','','download'),btn('Score template','enTemplate','','download'),btn('Import JSON','enImport','primary','folder'),has?textbtn('Clear imported scores','enClear'):'')+
 '<input type="file" id="enFile" accept=".json,application/json" hidden><div id="enRead" role="status"></div><p class="enFine">Only enter anonymous scores. Imports stay in this browser. Each successful import replaces this experiment’s previous scores. No API key or raw response is needed.</p>'+
 '<details><summary>How to score a fair trial</summary><p>Randomize the order. Use fresh sessions and a hidden answer key. Count distinct true issues and false alarms. Score unsupported claims separately. Coverage is the percentage of required observations addressed. Record wall time, all workers’ tokens and total estimated USD. Use the same model and aggregate token ceiling across arms.</p><p>Run unseen tickets several times, including correct drafts. Check individual failures before trusting an average. The importer checks structure, ranges and budget. Only you can verify that the experiment was controlled.</p></details></section>'+
 engSource(3527,'58:47','Cherny distinguishes a possible speed gain from a quality gain. On simple tasks extra coordination can cost more than it saves.')
}
async function enReadScores(file){
 const e=eng(),mode=e.experiment
 if(!file)return
 try{
  if(file.size>500000)throw Error('Use a JSON file smaller than 500 KB.')
  const clean=enValidate(JSON.parse(await file.text()),mode)
  if(state.engineering!==e)return
  e.imported[mode]=clean;e.source[mode]=1;save()
  if($('enResult')&&eng().experiment===mode){enRefresh('enTrial:2');$('enResult').scrollIntoView({block:'nearest'});notify('Paired results loaded')}
 }catch(error){
  if($('enRead'))$('enRead').innerHTML=wsReport(esc(error instanceof SyntaxError?'Invalid JSON. Check the score template.':error.message),false)
 }
}

