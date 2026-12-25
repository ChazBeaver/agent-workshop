const enGraphs=[
 ['Supervisor and workers','Divide an investigation','A coordinator assigns a question and accepts or rejects each answer.',[
 ['Lead','Restate the approved question and split it by evidence source.'],
 ['EKS reader|AWS reader','One checks pod readiness. The other checks target health. Each returns a time and observation IDs.'],
 ['Lead','Check that the two windows overlap. Ask for a missing packet before drawing conclusions.']]],
 ['Parallel fan-out and fan-in','Review a frozen draft','Send the same input to several workers. Wait for every required result.',[
 ['Writer · v1','Freeze the draft and evidence. Each reviewer receives the same version in a fresh context.'],
 ['Facts|Gaps|Recovery','Check causal support, omitted evidence and a measurable recovery target independently. Hide peer verdicts.'],
 ['Decision gate','Check roles, versions and references. Two passes cannot overrule a supported objection.'],
 ['Writer · v2','Return verified issues to one writer. Repeat the independent reviews on v2 within the round limit.']]],
 ['Producer and critic','Improve a draft','A single author owns revisions. A critic tests the result against a rubric.',[
 ['Producer · v1','Write a ticket with an explicit impact section.'],
 ['Critic','The draft says “no impact.” The only evidence is a healthy target check. Request a correction.'],
 ['Producer · v2','Change impact to unknown. Request an error-rate sample for the incident window.'],
 ['Critic · recheck','Pass when the claim matches the evidence. Escalate at the cap or if the same objection repeats.']]],
 ['Adversarial review','Challenge a hypothesis','Ask what would disprove a claim. Treat a challenge as a testable objection.',[
 ['Investigator','Hypothesis — the node provisioner failed. Attach the scheduler event.'],
 ['Challenger','Could larger requests explain Pending pods? Request the old and new CPU settings.'],
 ['Evidence judge','A change from 400m to 800m offers an alternative. Leave the root cause open until provisioning evidence arrives.']]],
 ['Expert consultation','Answer one hard question','The owner keeps the task. A specialist receives only a narrow question.',[
 ['Incident owner','A deployment includes a pod placement rule. Which nodes qualify?'],
 ['Scheduling expert','Read only the supplied labels and constraints. Return eligible nodes and missing labels.'],
 ['Incident owner','Check that result against the launch window. Keep ownership of the report.']]],
 ['Sequential pipeline','Draft a ticket','Each stage needs an artifact from the previous stage.',[
 ['Collector','Return time-aligned snapshots and evidence IDs.'],
 ['Writer','Use the snapshots to fill the ticket schema. Keep unknowns visible.'],
 ['Reviewer','Return the draft version, decision and evidence.'],
 ['Human','Review the exact draft. Publishing requires a separate explicit decision.']]],
 ['Dynamic delegation','Follow new evidence','Select workers when a finding creates a specific question.',[
 ['Coordinator','The approved scope includes a redacted plan and state summary.'],
 ['Plan reader','Twelve deletes follow a module rename. Flag possible address changes.'],
 ['Temporary state expert','Compare old and new addresses using the supplied summary. No state writes.'],
 ['Coordinator','Close the temporary task. Keep a reusable comparison check if the failure recurs.']]],
 ['Independent verification','Check a proposed fix','Give a separate verifier fresh observations and an acceptance test.',[
 ['Change owner','A separately authorized operator reports the rollout complete. Record the revision and time.'],
 ['Verifier','Read a new snapshot. Check six available replicas on the intended revision and an error sample over the agreed window.'],
 ['Decision gate','If the snapshot is stale or the sample is absent, report “unverified” and escalate.']]],
 ['Hierarchical teams','Coordinate multiple domains','Domain leads condense related evidence for a single incident lead.',[
 ['Incident lead','Assign platform and application leads distinct questions. Limit delegation to these two levels.'],
 ['Platform lead|Application lead','Each lead delegates one bounded read to its own worker.'],
 ['Pod reader|Trace reader','Return a snapshot to the platform lead and a request trace to the application lead, respectively.'],
 ['Platform lead|Application lead','Preserve original evidence IDs, timestamps and disagreements in each summary.'],
 ['Incident lead','Align the timelines. A summary with no traceable source cannot establish a cause.']]]
]
function enDiagram(rows,current,action){
 return '<div class="enGraph">'+rows.map(([nodes],i)=>{
  const ids=nodes.split('|'),prev=rows[i-1]?.[0].split('|').length
  const forks=(count,split)=>Array.from({length:count},(_,q)=>{
   const x=(q+.5)*300/count
   return '<path d="M'+(split?150:x)+' 0 Q'+(split?150:x)+' 10 '+(x+150)/2+' 12 T'+(split?x:150)+' 23"/><path d="M'+((split?x:150)-3)+' 20l3 4 3 -4"/>'
  }).join('')
  const lines=prev===ids.length?ids.map((_,q)=>'<path d="M'+(q+.5)*300/prev+' 0v23m-3 -3 3 4 3 -4"/>').join(''):forks(Math.max(prev||1,ids.length),ids.length>1)
  const label=ids.map(n=>'<span class="enNode">'+esc(n)+'</span>').join('')
  return (i?'<svg aria-hidden="true" viewBox="0 0 300 25" preserveAspectRatio="none" class="'+(i<=current?'enInk':'')+'">'+lines+'</svg>':'')+
   (action?'<button class="enRank" aria-label="Step '+(i+1)+' · '+esc(ids.join(', '))+'" aria-pressed="'+(current===i)+'" data-action="'+action+':'+i+'">'+label+'</button>':'<div class="enRank">'+label+'</div>')
 }).join('')+'</div>'
}
function engPatterns(){
 const e=eng(),[title,why,rule,rows]=enGraphs[e.pattern],at=e.stage,n=rows.length
 return engIntro(2,'Follow one message at a time. Select a pattern, then step through the arrows to see the exact information each person or agent receives.')+
 '<div class="enMap"><div class="enList">'+enGraphs.map(([t],i)=>'<button data-action="enPattern:'+i+'" aria-pressed="'+(i===e.pattern)+'"><small>0'+(i+1)+'</small>'+t+'</button>').join('')+
 '</div><section class="enMapBody"><div class="eyebrow">'+esc(why)+'</div><h2>'+title+'</h2><p>'+rule+'</p>'+
 '<div class="enTwin enDiagram">'+enDiagram(rows,at,'enStage')+'<div class="enPanel" aria-live="polite"><div class="enFine">Handoff '+(at+1)+' / '+n+'</div><h3>'+rows[at][0].split('|').join(' + ')+'</h3><p>'+rows[at][1]+'</p>'+
 wsControls(btn('Back','enStage:'+(at-1),'','',at===0?'disabled':''),btn(at+1===n?'Replay':'Next','enStage:'+((at+1)%n),'primary',at+1===n?'reset':'right'))+'</div></div></section></div>'+
 tip('<strong>Choose by dependency.</strong> Work that needs a previous output runs in sequence. Independent reads can overlap. Freeze drafts before parallel review. A fresh context helps limit influence, though similar models can still share blind spots.')+
 engSource(3705,'1:01:45','Lesse discusses specialized contexts and delegation. For each arrow, specify who may call whom, what crosses the boundary and what to do if nothing returns.')
}
const enDecisions=[
 ['New request','“Find out why checkout is slow and draft a ticket.” You have not confirmed the target yet.',1,'Restate the goal, target, allowed reads and stopping point in your own words. Wait for explicit scope approval.'],
 ['Approved read','You have approval for staging snapshots. The next step reads the deployment revision in the approved namespace.',0,'The read is already covered. Log its source and time without interrupting the user.'],
 ['Missing evidence','The current revision increased CPU requests. A read of the previous revision is already authorized.',0,'Run the approved comparison once and attach both IDs. Ask for help if it still leaves a required input missing.'],
 ['Access denied','The evidence collector cannot read a required namespace. Another account might have broader access.',2,'Stop the affected work and return the missing permission to the owner. Never switch identities to work around a denial.'],
 ['Stalemate','The same evidence objection returns on round two of three.',2,'Repeated objections trigger an early stop. Send the drafts, evidence and disagreement to the incident lead.'],
 ['Ticket ready','Every reviewer passed v2. The original request authorized a draft. Someone suggests posting it to Jira.',1,'Present the exact version and destination. Wait for separate publication approval. A changed draft needs fresh review.'],
 ['Proposed change','Publication was approved. A rollback might restore service.',1,'A rollback needs a separate change decision with scope, risk, recovery checks and an authorized operator.'],
 ['Unverified success','The operator says the fix worked. An approved, fresh health check is still available.',0,'Use the permitted read to verify the agreed success criteria independently before reporting recovery.']
]
function engGates(){
 const e=eng(),i=e.gate,[tag,q,ok,why]=enDecisions[i],a=e.answers[i],count=enDecisions.filter((v,k)=>e.answers[k]===v[2]).length
 const next=enDecisions.findIndex((r,k)=>k>i&&r[2]!==e.answers[k])
 const missed=enDecisions.findIndex((r,k)=>r[2]!==e.answers[k])
 return engIntro(3,'Approve the scope once. Let routine work continue inside it. Ask before a new action and stop when a required check cannot be completed.')+
 '<section class="card enQuiz"><div class="between"><div class="eyebrow">Decision '+(i+1)+' of '+enDecisions.length+'</div><span class="tag">'+count+' correct</span></div><div class="enDots">'+enDecisions.map(([title,,ans],k)=>'<button aria-label="'+title+'" aria-pressed="'+(i===k)+'" class="'+(e.answers[k]===ans?'good':'')+'" data-action="enGate:'+k+'">'+(e.answers[k]===ans?icon('check',17):k+1)+'</button>').join('')+'</div>'+
 '<h2>'+tag+'</h2><p>'+q+'</p>'+engChoices(['Continue within scope','Pause for approval','Stop and escalate'],'enAnswer',a,ok)+
 (a===undefined?'':wsReport('<strong>'+(a===ok?'Correct.':'Try again.')+'</strong> '+why,a===ok))+
 wsControls(a===ok&&missed!==-1?btn('Next decision','enGate:'+(next===-1?missed:next),'primary','right'):'',textbtn('Restart decisions','enGateReset','reset'))+
 (count===enDecisions.length?wsReport('All eight decisions are correct. You separated ordinary reads, new authority and blocked work.'):'')+'</section>'+
 '<details class="enSource"><summary>Put this policy in your project rules</summary>'+snippet('First restate the outcome, scope, allowed reads and stop conditions. Wait for explicit approval.\nContinue approved reads without prompting again. Pause for any new scope or external action.\nStop on access denial, invalid evidence, repeated objections or the round limit. Return the open question and last safe result.\nRequire separate approvals for publishing and changes. Verify recovery independently.','AGENTS.md · example','file')+'<p>Enforce actual permissions with restricted credentials and execution controls. Enforce the round limit in the controller.</p></details>'+
 engSource(1289,'21:29','Lesse describes persistent agents that surface decisions when blocked. Here the first scope decision, ticket publication and infrastructure changes each have their own boundary.')
}
const enLessons=[
 ['EKS','A draft blamed the provisioner after one scheduler event.','The event reads “Insufficient cpu.”',[
 ['Always blame the provisioner.',[false,false]],['Compare rollout requests and provisioning events before naming a cause.',[true,true]],['Always conclude the rollout caused it.',[false,false]]],1,
 [['Only a scheduler event is available.','Record the symptom. Keep cause unknown.'],['Requests rose, and provisioning also failed.','Keep both hypotheses open. Check timing and node capacity.']]],
 ['Terraform','A renamed module produced a plan with many deletes.','The reviewer assumed all deletes were safe renames.',[
 ['Compare old and new addresses, identities and intended changes before classifying deletes.',[true,true]],['Treat every delete as intentional.',[false,false]],['Block every plan with any delete permanently.',[true,false]]],0,
 [['No old state mapping is supplied.','Escalate the unexplained delete.'],['A single retired resource matches an approved removal.','Identify the documented removal. Keep apply approval separate.']]],
 ['Checkout','A draft treated overlapping metrics as proof of cause.','A1 records 504s. D1 shows a connection spike. D2 has no linked trace.',[
 ['Database saturation always causes 504s.',[false,false]],['Never allow a database hypothesis.',[true,false]],['Check timestamps and request-level traces before claiming a database cause.',[true,true]]],2,
 [['The spike overlaps the incident but lacks a trace.','State correlation only and request a linked trace.'],['A trace attributes the timed-out request to a database wait.','Describe that request with its trace ID. Limit the claim to the sample.']]]
]
function enFixture(k){
 const [topic,failure,observation,rules,target,tests]=enLessons[k]
 return {topic,failure,observation,proposed_check:rules[target][0],tests:tests.map(([input,expected])=>({input,expected}))}
}
function engMemory(){
 const e=eng(),i=e.incident,[topic,failure,observation,rules,target,tests]=enLessons[i],pick=e.memory[i],seen=e.tested[i]===true,pass=seen&&pick===target
 return engIntro(4,'Store the incident as an example. Turn its recurring failure into a check that can survive a different incident. Try a rule against both cases before keeping it.')+
 enTabs(enLessons.map(r=>r[0]),'enIncident',i)+
 '<div class="enTwin"><section class="enEdit"><div class="eyebrow">Incident record</div><h3>'+failure+'</h3><p>'+observation+'</p><h3>What should the next agent remember?</h3>'+
 rules.map(([rule],k)=>'<button aria-pressed="'+(pick===k)+'" data-action="enRule:'+k+'" class="enRule">'+rule+'</button>').join('')+
 wsControls(btn('Run both checks','enTest','primary','play',pick===undefined?'disabled':''))+'</section>'+
 '<section class="enSlate"><div class="eyebrow">Regression tests · Scripted</div>'+tests.map(([input,want],k)=>'<div class="enTest"><b>'+(k?'Counterexample':'Repeat incident')+'</b><p>'+input+'</p>'+(seen?wsReport('<strong>'+(rules[pick][1][k]?'Pass':'Fail')+'</strong> · Expected behavior — '+want,rules[pick][1][k]):'')+'</div>').join('')+
 (seen?(pass?'<p><strong>Keep the check.</strong> Add the steps to the skill and both examples to your test suite. Review on the next model change.</p>'+wsControls(btn('Save test fixture','enFixture','','download')):'<p>Try a rule that tells the worker what evidence to check. A permanent verdict will fail on different evidence.</p>'):'<p class="enFine">Choose a rule to reveal its expected behavior in both cases.</p>')+'</section></div>'+
 tip('<strong>Keep a short feedback loop.</strong> Record a sanitized example → reproduce the failure → change one rule or tool → replay both cases → keep, revise or remove the change. Leave raw logs and credentials out of shared memory.')+
 engSource(7745,'2:09:05','A one-time preference can become an overbroad memory. Keep incident-specific facts with that case. Promote only a tested, reusable decision rule.',' · '+engTime(4294,'Learning from incidents at 1:11:34'))
}

