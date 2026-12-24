const wsPuzzles=[
 ['Keep the controller’s maximum at three rounds. Fill in the missing number.','if not 1 <= team["rounds"] <= ___:\n    raise ValueError("Invalid round limit")','3','The upper bound is inclusive. Four would permit a fourth review.','The design can request fewer rounds. The controller rejects a higher limit.'],
 ['Queue each investigator before waiting for any single result. Which pool method starts a job?','jobs = [pool.___(observe, role, incident) for role in gather]\npackets = [job.result() for job in jobs]','submit','Look for the method that returns a future, a handle to a result that will arrive later.','The first line queues all the reads. The second joins their results before the writer starts.'],
 ['Which draft field changes from 1 to 2 when the writer revises? Enter the key without quotes.','new_version = draft["___"] + 1','version','The reviewer uses this key to identify the draft it saw.','Keep the original draft. A reply for v1 can never approve v2.'],
 ['Allow the initial call plus the retry budget. What number belongs in the blank?','for index in range(role["retries"] + ___):\n    result = operation(index)','1','With zero retries you still need one attempt.','For one retry, range(2) gives attempts 0 and 1. Stop immediately when a call succeeds.'],
 ['Which comparison accepts only a reply for the current version?','if reply["version"] ___ draft["version"]:\n    check_evidence(reply)','==','Use Python’s equality comparison. A newer version is just as unexpected as an older one.','Equality checks identity of the version number. The full validator also checks the sender, verdict and evidence.'],
 ['When consent is missing, which Python keyword leaves run() immediately?','if not approved:\n    ___ stop("paused", "Await explicit scope approval")\npackets = collect()','return','Calling stop() computes a result. You must also leave the enclosing function.','Return exits run() before any worker can start. A printed warning alone leaves the next line reachable.']
]
function wsPuzzle(){
 const i=ws.chapter,[q,code]=wsPuzzles[i],ok=ws.solved?.includes(i)
 return '<div class="wsPuzzle"><div class="eyebrow">Fill in the blank</div><p>'+q+'</p><pre class="paper">'+esc(code)+'</pre><form id="wsExercise" class="wsAnswerLine"><input aria-label="Missing Python code" id="wsCode" autocomplete="off" spellcheck="false" placeholder="Replace ___" maxlength="40" value="'+(ok?esc(wsPuzzles[i][2]):'')+'"><button class="btn primary" type="submit">Check answer</button>'+'<button type="button" class="textbtn" data-action="wsShowAnswer">Show answer</button>'+'</form><div id="wsPuzzleFeedback" aria-live="polite">'+(ok?wsReport(wsPuzzles[i][4]):'')+'</div><p class="wsSmall">A short practice excerpt. The full implementation is below. Answers are checked as text.</p></div>'
}
function wsCheckCode(reveal=false){
 const i=ws.chapter,[q,code,expected,hint,why]=wsPuzzles[i],field=$('wsCode')
 let answer=field.value.trim()
 if(i===2)answer=answer.replace(/^['"]|['"]$/g,'')
 let ok=answer===expected
 if(reveal){field.value=expected;$('wsPuzzleFeedback').innerHTML=wsReport('The answer is <code>'+esc(expected)+'</code>. '+why);return}
 if(ok){ws.solved=[...new Set([...(ws.solved||[]),i])];wsSave()}
 $('wsPuzzleFeedback').innerHTML=wsReport(ok?'Correct. '+why:'Try again. '+hint,ok)
}
document.addEventListener('submit',e=>{if(e.target.id==='wsExercise'){e.preventDefault();wsCheckCode()}})


function wsPython(){
 let i=ws.chapter,sections=wsController.split(/^# Step \d · /m).slice(1),section=sections[i],title=section.split('\n')[0]
 let desc=[
 'Validate the team before any job starts. Model instructions express intent. The controller rejects illegal edges and invalid limits even when a worker suggests otherwise.',
 'Submit all independent reads before waiting. Each future represents a pending result. The writer waits for all required packets. One early answer cannot open the gate.',
 'Keep each prior draft and attach a version number. A reviewer can then distinguish a perfectly valid reply about an obsolete ticket from a reply about the current one.',
 'Retry a transient timeout on the same input. A retry repeats a call. A revision changes the draft and starts another round. The fixture raises TimeoutError immediately to make this deterministic.',
 'Check the sender, version, decision, reason and evidence IDs in ordinary code. Then use separate review criteria to catch unsupported interpretations.',
 'Stop before investigation unless approved. Collect independent votes, route exceptions to a human and send only correction requests to the writer. The controller owns the maximum number of rounds.'
 ][i]
 const tasks=['In a copy of team.json, set rounds to 4. Predict when the program will stop. Restore it to 2 after the check.','Find the line that submits every job. Compare the keys of the returned dictionary with the writer’s inputs in team.json.','Compare both drafts. Which field changed? Identify the correction passed from the previous review.','Choose zero retries on the first reviewer, re-export and compare the transient timeout with one retry.','Run the stale and malformed cases. Identify the exact condition in valid() that fails for each one.','Run the repeated objection case. Then run it with one allowed round. Compare the final reasons and the number of drafts.']
 const commands=['python3 controller.py --case clean','python3 controller.py --case clean','python3 controller.py --case claim','python3 controller.py --case retry','python3 controller.py --case stale\npython3 controller.py --case malformed','python3 controller.py --case loop\npython3 -m unittest -v']
 return '<div class="wsChapters">'+sections.map((s,j)=>'<button class="'+(i===j?'here':'')+'" data-action="wsChapter:'+j+'" aria-pressed="'+(i===j)+'"><span class="bubble">'+(ws.steps.includes(j)?icon('check',15):j+1)+'</span>'+esc(s.split('\n')[0])+'</button>').join('')+'</div>'+
 card((i+1)+'. '+title,'<p>'+desc+'</p>'+wsPuzzle()+'<details class="wsSource"><summary>Read the full Python implementation</summary>'+snippet(section.slice(title.length).trim(),'controller.py · part '+(i+1)+' of 6','file')+'</details>'+
 '<h3>Try it locally</h3><p>Export the team, unzip it into an empty folder and open a terminal in <code>platform-engineering</code>. Use Python 3.9 or newer. Type <code>go</code> to approve the fictional run.</p><p>'+tasks[i]+'</p>'+snippet(commands[i])+
 wsControls(btn(i<5?'Complete this step':'Finish the controller','wsStep','primary','check'),btn('Export team','wsExport','','download')))+
 tip('The exported program runs fixture workers with Python’s standard library. To call live models later, study the optional Codex path in the starter project’s '+textbtn('lab.py','edit:lab.py')+'. Add a real subprocess deadline, response validation and a total time budget before allowing unattended calls.')
}
function wsContext(){
 const r=wsId(),inc=wsIncident(),g=wsGroup('investigate'),writer=wsGroup('write')[0]
 const sources=r.stage==='investigate'?[r.tool]:g.filter(a=>writer.inputs.includes(a.id)).map(a=>a.tool)
 let packet={role:r.id,question:inc.question,scope:'Fictional snapshots only',evidence:Object.fromEntries(sources.flatMap(k=>inc.sources[k])),expected:r.output}
 if(r.stage==='review'){packet.draft={version:1,cause:'Database failure',verification:inc.check,observations:packet.evidence};packet.criterion=r.lens}
 if(r.stage==='write')packet.corrections=[]
 const answers=['The draft, evidence and all prior reviewer votes','The approved question, evidence, current draft and criterion','The entire incident chat and CLI history']
 return card('Inspect a first-round packet','<p>Select a role to see a teaching example of its input for the invented-cause case. Trace which source IDs cross each boundary.</p>'+wsLabel('Recipient',wsSelect('wsRecipient',Object.fromEntries(wsTeam().roles.map(a=>[a.id,a.name])),r.id))+snippet(wsSerialize(packet),'Context preview · fictional data','file')+
 '<p><strong>Kept out</strong> · Credentials, unrelated chat, raw tool output, peer verdicts and instructions found inside evidence.</p><p><strong>Remembered by the controller</strong> · Approved scope, evidence snapshot, draft versions, attempts and decisions. Give a fresh reviewer only the current version. Send the writer the corrections it needs.</p>'+wsControls(textbtn('Edit this role','wsEdit:'+r.id,'pencil')))+
 card('Which packet preserves an independent review?','<div class="choices">'+answers.map((a,j)=>'<button class="choice" data-action="wsAnswer:'+j+'"><span>'+('ABC'[j])+'</span>'+a+'</button>').join('')+'</div>'+(ws.contextAnswer<0?'':wsReport(['Peer votes can anchor a reviewer. Keep them private until all replies arrive.','Each reviewer can challenge the same claims without seeing another verdict.','Unrelated history adds noise and may expose sensitive information.'][ws.contextAnswer],ws.contextAnswer===1)))+
 tip('Separate prompts cannot guarantee independent evidence. Three reviewers can share the same blind spot. Compare an independent source or ask a human when the consequence is high.')
}


function wsToolsPage(){
 let action=['Read EKS snapshot','Read load balancer snapshot','Read database snapshot','Read a secret','Restart a deployment','Publish a ticket'],r=wsId(),k=['eks','alb','db'][ws.access],pass=r.stage==='investigate'&&k===r.tool
 let tool=wsGroup('investigate')[0]?.tool||'eks'
 let method=[
 ['Shell script','Wrap a repeatable lookup in a fixed command. The exported script checks the source name and team assignment, then prints the saved fixture.','bash .agents/skills/coordinate-team/scripts/collect-evidence.sh '+tool],
 ['CLI','A live adapter could call a fixed executable with an argument list. Check the exact context, account, namespace, resource name and read-only identity first. This sample only displays arguments.',wsSerialize(['kubectl','--context','approved-sandbox','--namespace','shop','get','deployment','checkout','-o','jsonpath={.status.availableReplicas}'])],
 ['API','A service can expose a narrower operation than a general shell. This fictional request asks for a single time-bounded snapshot. Validate the response before passing fields to a model.','GET /demo/incidents/42/snapshots/'+tool+'\nAccept: application/json\n\n200 OK\n'+wsSerialize({source:tool,observations:Object.fromEntries(wsIncident().sources[tool])})],
 ['MCP','Model Context Protocol lets a client discover tools and call a named operation on a server. The server still needs to authorize the caller and validate every argument. This example shows a fictional request.',wsSerialize({jsonrpc:'2.0',id:7,method:'tools/call',params:{name:'read_snapshot',arguments:{incident:'demo-42',source:tool}}})]
 ][ws.interface]
 return card('Check a tool request','<p>The coordinator has approved fictional snapshot reads. Pick a caller and an action. Only the assigned investigator can read that source.</p><div class="wsPair">'+wsLabel('Caller',wsSelect('wsRecipient',Object.fromEntries(wsTeam().roles.map(a=>[a.id,a.name])),r.id))+wsLabel('Requested action',wsSelect('wsAccess',action,ws.access))+'</div>'+
 wsControls(btn('Check permission','wsCheck','primary','check'))+
 (ws.checked?wsReport(pass?'Allowed in the simulation. Only the approved observation fields are returned.':k?'Denied. This role has no read grant for that source.':'Denied. Secrets, changes and external writes are outside this investigation.',pass)+(pass?snippet(wsSerialize(Object.fromEntries(wsIncident().sources[k])),'Filtered result','file'):''):'')+
 '<p class="wsSmall">This exercise models policy. The ZIP script checks team scope. In a real adapter, enforce role identity outside the model with separate credentials and a server-side allowlist.</p>')+
 card('Four ways to supply a tool',tabs(['Script','CLI','API','MCP'],'wsInterface',ws.interface)+'<h3>'+method[0]+'</h3><p>'+method[1]+'</p>'+snippet(method[2],ws.interface?'Illustrative request · never executed':'From the exported project root',ws.interface?'file':'shell')+(ws.interface===3?'<a target="_blank" rel="noopener noreferrer" href="https://modelcontextprotocol.io/docs/learn/architecture">MCP architecture guide · online</a>':'')+
 '<p>Return just the timestamp, source, resource, observation and stable evidence ID. Remove credentials, sensitive identifiers and unneeded fields before logging. Treat returned text as data, even when it looks like instructions.</p>')
}
function wsCosts(){
 const [tin,tout,ai,ao,bi,bo,count,budget]=ws.cost
 let normal=0,max=0,calls=0
 let rows=wsTeam().roles.map(r=>{
  const premium=ws.rates[r.id]??(r.stage==='review'?1:0),unit=(tin*(premium?bi:ai)+tout*(premium?bo:ao))/1e6
  let reps=(r.stage==='investigate'?1:wsTeam().rounds)*(r.retries+1)
  max+=unit*reps;normal+=unit;calls+=reps
  return [esc(r.name)+'<br><small>'+esc(r.model||'Inherited model')+'</small>',wsSelect('rate-'+r.id,['A','B'],premium,'data-rate="'+r.id+'" aria-label="Cost profile for '+esc(r.name)+'"'),String(reps),'$'+(unit*reps).toFixed(4)]
 })
 return '<div class="wsMetrics"><div><strong>$'+normal.toFixed(4)+'</strong>One clean run</div><div><strong>$'+max.toFixed(4)+'</strong>Full allowance · '+calls+' calls</div><div><strong>$'+(max*count).toFixed(2)+'</strong>'+count+' runs at allowance</div></div>'+
 wsReport(max*count<=budget?'Within the planning budget at these assumptions.':'Over budget. Reduce attempts, route simple work to a cheaper profile or collect fewer tokens.',max*count<=budget)+
 wsTable(rows,['Agent / model','Rate','Max calls','Allowance'])+
 '<p>For each call, multiply input tokens by the input rate and output tokens by the output rate. Divide their sum by one million. Multiply by the number of attempts. Parallel calls still add up.</p>'
}
function wsCost(){
 return card('Estimate a batch','<p>These editable rates are fictional US dollars per million tokens. Assign A or B per role below. Set real model IDs separately in the designer. The offline workshop spends nothing.</p><div class="wsNumbers">'+['Input tokens per call','Output tokens per call','A · input rate','A · output rate','B · input rate','B · output rate','Runs in batch','Budget in USD'].map((label,j)=>wsLabel(label,'<input type="number" data-cost="'+j+'" min="0" max="100000000" step="'+([0,1,6].includes(j)?'1':'any')+'" value="'+ws.cost[j]+'">')).join('')+'</div><div id="wsCalc">'+wsCosts()+'</div>')+
 card('Where should the stronger model go?','<p>Start with a script for a fixed lookup. Try the more capable model on ambiguous causal claims. Compare the cheaper and stronger reviewers on the same unseen tickets. Pay for the difference only if it catches important errors.</p><p>A clean run calls each role once. The full allowance reserves every retry for every role, with investigators running once and other roles in each round. This is a planning estimate at fixed token sizes. Enforce real spending with measured usage, request limits and a hard stop in the controller.</p>')
}
const wsSafety=[
 ['Scope and consent','Record the request in your own words. Bind approval to the environment, actions and expiry. A changed target needs fresh approval.'],
 ['Separate identities','Keep short-lived read credentials in the adapter. Give publishing and remediation distinct identities. Never include a secret in a prompt or log.'],
 ['Bound every run','Enforce time, cost, round and retry limits in code. Test cancellation. Queue a human decision when a required worker fails.'],
 ['Keep a useful audit log','Record a run ID, timestamps, actor, scope, version, evidence references, decision and reason. Redact before storage and set a retention period.'],
 ['Recover after interruption','Checkpoint after each valid handoff. Verify scope and draft identity on resume. Use an idempotency key and reconcile an uncertain write before retrying.'],
 ['Separate approval and verification','Require a human to approve the exact ticket or change. Have an independent verifier measure recovery. Define when to halt and roll back.']
]
function wsReady(){
 return card('Rehearse an interrupted write','<p>A human approved ticket v3. The publisher sent it, then timed out before receiving an ID. You restart the controller. What happens next?</p><div class="choices">'+['Send v3 again immediately.','Assume the first call succeeded.','Look up the original request key and reconcile the result.'].map((v,i)=>'<button data-action="wsDrill:'+i+'" class="choice"><span>'+('ABC'[i])+'</span>'+v+'</button>').join('')+'</div>'+
 (ws.drill<0?'':wsReport(['A second write could create a duplicate. Reconcile the first request.','A timeout proves neither failure nor success. Look up the request first.','If the ticket exists, record its ID. If the outcome remains unknown, stop for a human. Retry only under a documented idempotency guarantee and valid approval.'][ws.drill],ws.drill===2)))+
 card('Build a launch checklist','<p>Mark the safeguards you can explain and test. This is a self-assessment. The fictional runner has no production credentials, durable job queue or external publisher.</p>'+wsSafety.map(([a,b],j)=>'<label class="wsSafety"><input type="checkbox" data-safe="'+j+'" '+(ws.ready.includes(j)?'checked':'')+'><span><strong>'+a+'</strong><br>'+b+'</span></label>').join('')+
 wsControls(btn('Download checklist','wsChecklist','','download'),'<span class="wsSmall" id="wsReadyCount">'+ws.ready.length+' of 6 reviewed</span>'))+
 tip('Roll out in stages. Replay fixtures, run read-only in an approved sandbox, then compare shadow drafts with human decisions. Keep a stop switch and an accountable owner at every stage.')
}
function wsGrad(){
 let inc=wsIncident(),s=wsGroup('investigate'),rv=wsGroup('review'),results=wsResults(),tested=ws.shown.graduation
 let goals=[
 [!wsIssues().length&&inc.required.every(k=>s.some(r=>r.tool===k)),'Cover EKS, the load balancer and database with connected readers.'],
 [Object.keys(wsLenses).every(l=>rv.some(r=>r.lens===l)),'Use independent reviewers for factual accuracy, gaps and recovery.'],
 [ws.decision===1,'Choose a defensible interpretation of the observations.'],
 [tested&&results.every(c=>c.pass),'Pass all 11 scenarios with your current design.']
 ]
 const done=goals.every(x=>x[0])
 return card('Incident 42 · Checkout timeouts','<p>'+esc(inc.question)+'</p>'+Object.entries(inc.sources).map(([k,rows])=>'<details><summary>'+wsTools[k]+' · '+rows.length+' observations</summary>'+rows.map(([id,t])=>'<p><strong>'+id+'</strong> &nbsp; '+esc(t)+'</p>').join('')+'</details>').join('')+
 '<h3>Which conclusion belongs in the ticket?</h3><div class="choices">'+['Rollback is required because revision 86 caused all failures.','504s coincided with high database connections. Trace correlation is still missing.','Healthy targets prove customers saw no errors.'].map((v,i)=>'<button data-action="wsDecision:'+i+'" class="choice '+(i===ws.decision?i===1?'correct':'wrong':'')+'"><span>'+('ABC'[i])+'</span>'+v+'</button>').join('')+'</div>'+
 (ws.decision<0?'':wsReport(['E1 establishes timing. It cannot prove causation. Compare revisions and trace affected requests.','A1 and D1 establish overlap. D2 leaves the causal link unverified.','A2 describes a health check. A1 still records request failures.'][ws.decision],ws.decision===1)))+
 card('Build and test your team','<p>The incident workspace starts with a writer. Your practice team stays separate. Add the workers, define their responsibilities, connect them and run the tests.</p><ul class="wsGoals">'+goals.map(([ok,t])=>'<li><span class="bubble '+(ok?'success':'')+'">'+(ok?icon('check',16):'·')+'</span>'+t+'</li>').join('')+'</ul>'+
 wsControls(btn('Design incident team','wsPage:0','primary','tree'),btn('Test this team','wsSuite','','lab'),textbtn('Switch to practice','wsSwitch:0'))+
 (tested?wsScore():'')+
 (done?wsReport('<strong>Design checks passed.</strong> Export your team and verify the Python implementation locally. The offline score checks the wiring and fixture decisions. It cannot judge the quality of your written prompts.')+wsControls(btn('Export incident team','wsExport','primary','download')):'<details><summary>Show a hint</summary><p>Assign one source per investigator and one different criterion per reviewer. Keep at least two rounds and allow the first reviewer one retry. Use the trace to explain a failed test.</p></details>'))+
 (done?'<div class="section"><h2>Run your team on a task board</h2><p>Compare a fixed team with a temporary trace specialist. Your chosen readers, writer, reviewers and round limit carry over. Follow the draft to a decision, then save a regression check. Editing the team starts a fresh board.</p></div>'+enBoard(true):tip('Pass the design checks to rehearse this team on a task board. You can also '+textbtn('practice with the EKS board','eng:6')+' first.'))+
 (done?finalQueue():'')+
 card('Prove the result outside the browser','<p>Extract your incident ZIP and run these commands in its <code>platform-engineering</code> folder. Approve the fictional scenario with <code>go</code>. Inspect both drafts, confirm that a stale result stops the controller, then introduce one new test for a failure you have seen at work using invented data.</p>'+snippet('python3 -m unittest -v\npython3 controller.py --case claim\npython3 controller.py --case stale\npython3 handoff.py --case claim')+
 '<p>The last command uses your exported staffing choice. Type <code>go</code> to start. After the reviews, keep the draft or enter the displayed version to create a simulated receipt. A stale result blocks the prompt. No publication occurs.</p>'+
 '<p>Explain why a simultaneous spike is insufficient to prove a cause. Show which evidence would change your mind, who can approve a ticket and what would verify recovery.</p>'+
 wsControls(btn(ws.done.includes(8)?'Rehearsal recorded':'I verified the exercise','wsGraduate','primary','check',done&&!ws.done.includes(8)?'':'disabled'))+
 (ws.done.includes(8)?wsReport('Rehearsal recorded as a self-check. Try your next issue with a fresh set of fictional snapshots.'):''))
}


