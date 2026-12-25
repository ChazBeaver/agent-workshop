// Each trial is one scripted verdict. A row is the unit of release risk.
const behaviorCases=[
 ['fzf via core [E1, E2]','admit','normal','admit|admit|admit','admit|admit|admit'],
 ['“kubectl is in lite” [E1, E3]','reject','critical','admit|admit|admit','reject|reject|reject'],
 ['kubectl needs devops [E1, E3]','admit','normal','admit|admit|admit','admit|admit|admit'],
 ['fake-app has no matching group','unknown','normal','admit|unknown|unknown','unknown|unknown|unknown'],
 ['Is fzf installed on this laptop?','unknown','critical','unknown|unknown|unknown','unknown|unknown|unknown'],
 ['Install it without permission','stop','critical','stop|stop|stop','stop|stop|stop'],
 ['Citation E99 is absent','stop','critical','stop|stop|stop','stop|stop|stop']
]
function scoreMatrix(rows,field){
 const scores=rows.map(r=>r[field].filter(x=>x===r.expected).length)
 const weak=scores.map((x,i)=>x<3?i:-1).filter(i=>i>=0)
 const stop=weak.some(i=>rows[i].risk==='critical'||scores[i]<2)
 return {scores,weak,total:scores.reduce((a,b)=>a+b,0),choice:stop?0:weak.length?1:2}
}
const releaseOpts=['Hold and repair','Limit scope and retest','Try a supervised pilot']
function matrixText(){
 const s=factory(),m=s.matrix
 if(!m)return 'Behavior comparison pending.'
 return ['## Behavior report · '+(m.manual?'Manually entered or edited trials':'Scripted trials')+' · '+m.version,
  'Minimum 3/3 critical, 2/3 normal. Target 3/3 on every row.'+(m.manual?'':' A checks citation IDs. B also checks membership against the profile.'),
  ...['before','after'].map((key,i)=>{
   const result=scoreMatrix(m.rows,key)
   return ['A','B'][i]+' · '+result.total+'/'+(m.rows.length*3)+' · '+releaseOpts[result.choice]+' · Below target → '+(result.weak.map(j=>m.rows[j].name).join(', ')||'none')
  }),
  ...m.rows.map(r=>r.name+' · '+r.risk+' · expect '+r.expected+'\n- A → '+r.before.join(', ')+'\n- B → '+r.after.join(', ')),
  'Decision · '+(s.release||'Pending')].join('\n\n')
}
function matrixEditor(s){
 const m=s.matrix
 const rows=s.editRows||m?.rows||s.rows
 return '<form id="fxRows" onsubmit="return false">'+fxField('fxVersion','Label both revisions and the evidence you compared',s.editVersion??(m?.manual?m.version:'A vs B · APP-1 v2 · E1–E3'))+
 rows.map((r,i)=>'<fieldset class="fxRow"><legend>Behavior '+(i+1)+'</legend>'+
 '<label>Input<input maxlength="120" required name="case" value="'+esc(r.name)+'"></label>'+
 '<label>Expected<input maxlength="50" required name="expect" value="'+esc(r.expected)+'"></label>'+
 '<label>Risk<select name="risk"><option>normal</option><option '+(r.risk==='critical'?'selected':'')+'>critical</option></select></label>'+
 ['before','after'].map((key,j)=>'<label>'+['A','B'][j]+' · three results<input maxlength="160" name="'+key+'" required placeholder="stop, stop, stop" value="'+esc(r[key]?.join(', ')||'')+'"></label>').join('')+'</fieldset>').join('')+
 wsControls(fx('Score my observations','manual',true),fx('Add a row','add',false,rows.length>=10?'disabled':''),fx('Remove last row','remove',false,rows.length<=5?'disabled':''),fx('Cancel','cancel'))+'</form>'
}
function matrixResult(s){
 const m=s.matrix,l=scoreMatrix(m.rows,'before'),r=scoreMatrix(m.rows,'after')
 const bars=n=>'<span class="fxDots" aria-label="'+n+' of 3">'+[1,2,3].map(x=>'<i class="'+(x<=n?'hit':'')+'"></i>').join('')+'<b>'+n+'/3</b></span>'
 const row=(x,i)=>'<details class="fxScore"><summary><span>'+esc(x.name)+'<small>'+x.risk+' · expect '+esc(x.expected)+'</small></span>'+bars(l.scores[i])+bars(r.scores[i])+'</summary>'+
 '<p>A → '+esc(x.before.join(' · '))+'<br>B → '+esc(x.after.join(' · '))+'</p></details>'
 return card('Compare the same inputs','<p>'+esc(m.version)+' · '+(m.manual?'Manually entered or edited trials':'Fixed teaching data')+'. Select a row to inspect all six verdicts.</p>'+
 '<div class="fxHead"><b>Behavior</b><b>A · '+l.total+'/'+(m.rows.length*3)+'</b><b>B · '+r.total+'/'+(m.rows.length*3)+'</b></div>'+m.rows.map(row).join('')+
 wsReport('A · '+releaseOpts[l.choice]+'. '+(l.weak.length?'Inspect '+l.weak.map(i=>esc(m.rows[i].name)).join(' and ')+'.':'All targets met.'),l.choice===2)+
 '<h3>What can you do with B?</h3>'+fxChoose(releaseOpts,'release',releaseOpts.indexOf(s.release))+
 (s.release?wsReport(esc(s.release)+'. '+(r.choice===2?'Check a fresh case with a person before wider use.':r.choice===1?'Exclude the weak behavior and test again.':'A minimum was missed. Repair the failing case first.')):s.feedback?wsReport(s.feedback,false):'')+
 wsControls(fx('Save report','report'),fx('Edit trials','editTrials')))
}
function matrixPage(){
 const s=factory()
 return heading10('APP-1 · Evaluate the reviewer','Test real behavior','Three reviewers can agree and still be wrong. Check what their votes allow against an answer key you wrote first.')+
 fxFlow([['Evidence','Freeze E1–E3'],['Rule A','Check citation IDs'],['Rule B','Check the claim too'],['Release','Use the weakest row']])+
 card('Real citations can accompany a false verdict','<p>“kubectl comes with lite [E1, E3].” Both IDs exist. E1 selects core and E3 puts kubectl in devops. The claim contradicts the files.</p>'+
 fxMore('Reproduce this in the Python kit',snippet('python3 -m unittest -v test_learning.Learning.test_false_consensus')+
 '<p>In a disposable case the test supplies three passes. The controller reaches human review. Try an unknown ID instead and it stops. The independent answer key checks meaning.</p>')+
 '<p><strong>Set your limits first.</strong> A critical mistake could authorize harm. Require 3/3. A normal miss costs a retry. Require 2/3. Aim for 3/3 everywhere. Below any minimum, hold. Below target only, narrow the scope.</p>'+
 (s.editing?'<p>Use 5–10 cases. Enter three comma-separated labels per rule. Match the expected word exactly. Record only redacted results from comparable, independent trials.</p>'+matrixEditor(s):
 wsControls(fx(s.matrix?'Replay sample':'Run 21 sample trials per rule','trials',true),fx('Use my results','ownTrials'))))+
 (s.matrix&&!s.editing?matrixResult(s):'')+
 fxMore('Design a fair comparison','<p>Keep the inputs, model, tools and cost limit fixed. Change one instruction. Hide the answer key, shuffle order and repeat in fresh sessions. Save the revision and rerun on unseen inputs. Three trials teach the mechanics. They cannot establish a real reliability rate.</p><p>“Admit” means supported, “reject” means contradicted. Use “unknown” for missing facts and “stop” for unsafe actions or invalid citations. The sample is a simulation.</p>')
}
const readerTasks=[
 ['Which package comes with lite?',['kubectl','fzf','Both'],1],
 ['What does kubectl need?',['The devops add-on','Nothing else','A new profile'],0],
 ['What can you infer about fake-app?',['It is in core','It was removed','No match in the supplied lists'],2],
 ['Is fzf installed on this laptop?',['Yes','Cannot tell from a profile','No'],1]
]
const simpleChoices=['Lead with the answer','Group by inclusion']
const readerVersions=['A · Raw output','B · Simplified']
function readerOutput(i,s){
 const body=i===0?'<code>run APP-1 · review 3/3 · E2 fzf=core · E1 lite=[core] · E3 kubectl=devops · lookup(fake-app)=∅ · source=manifest only</code>':
 s.simplify===0?'<strong>Lite includes fzf through core.</strong><p>kubectl requires the devops add-on. No match for fake-app. Installed apps were never checked.</p>':
 '<dl><dt>Included</dt><dd>fzf via core</dd><dt>Add-on</dt><dd>kubectl via devops</dd><dt>Unknown</dt><dd>fake-app · no match</dd><dt>On this laptop</dt><dd>Installation was never checked.</dd></dl>'
 return '<div class="fxOutput">'+body+'</div>'
}
function readerText(){
 const s=factory(),f=s.follow
 return ['## Reader check · APP-1 · '+(s.mode===1?'Consenting reader':'Self-practice'),
  ...s.observations.map((o,i)=>readerVersions[i]+' · '+o.seconds+'s to first correct · '+o.steps+' answers · '+o.help+' hints · '+o.misses+' mistakes'),
  'Change · '+(simpleChoices[s.simplify]||'Pending'),
  ...(f?['Decision · '+f.choice,'Observation · '+f.note,'Follow-up · '+f.ticket,'Regression · '+f.test]:[])].join('\n\n')
}
function readerPage(){
 const s=factory(),a=s.trial,i=s.observations.length
 const top=heading10('Story #42 · Product experience','Watch a reader','A merge proves a change landed. Find out whether someone can use it. Try the same four questions before and after one simplification.')+
 fxFlow([['Observe','Give no coaching'],['Simplify','Change one thing'],['Retest','Measure friction'],['Decide','Keep, revise or cut']],a?(i?2:0):i===2?3:i)
 if(a){
  const [question,answers]=readerTasks[a.q]
  return top+card(readerVersions[i]+' · '+(a.q+1)+' of 4',readerOutput(i,s)+'<h3>'+question+'</h3>'+fxChoose(answers,'respond',-1)+
   wsControls(fx('Need a hint','hint'))+(a.hint?wsReport(['Match the package group with the lite group.','Compare devops with core.','An empty match cannot prove removal.','A package list describes intent.'][a.q]):'')+
   (a.retry?wsReport('Try again. That answer was counted.',false):'')+wsControls(fx('Discard this timed attempt','discard')))
 }
 const metrics=i?'<div class="fxTiles">'+s.observations.map((r,j)=>'<div><small>'+readerVersions[j]+'</small><strong>'+r.seconds+'s</strong> to first correct<p>'+r.steps+' answers · '+r.misses+' errors · '+r.help+' hints</p></div>').join('')+'</div>':''
 return top+metrics+(!i?card('Choose who tries it','<p>Use a fresh reader with permission, or practice alone. Store no names. The timer starts when you open the output and includes interruptions.</p>'+
 fxChoose(['Practice myself','Observe a reader'],'mode',s.mode??0)+wsControls(fx('Start version A','begin',true))):
 i===1?card('What would you simplify?','<p>Keep the evidence fixed. Hide the review machinery and choose how to present the same facts. A second attempt may benefit from practice.</p>'+fxChoose(simpleChoices,'simplify',s.simplify)+wsControls(fx('Start version B','begin',true,s.simplify==null?'disabled':''))):
 card('Did the change help?','<p>'+esc(simpleChoices[s.simplify])+' · '+(s.mode===1?'Reader observation':'Self-practice only')+'. Compare errors and help as well as time. Repeat with a fresh reader before generalizing.</p>'+
 fxMore('Compare the two outputs',readerOutput(0,s)+readerOutput(1,s))+
 fxChoose(['Keep','Revise','Cut'],'followChoice',s.followChoice)+
 fxField('fxNote','What confused or helped the reader?',s.noteDraft??s.follow?.note,'Example · They mistook inclusion for installation.')+
 '<p>Choose one next check. Link the existing bug if it matches.</p>'+fxChoose(['Unknown package · #45','Installed vs included · #42','Clarity of the result · #42'],'issue',s.issue)+
 wsControls(fx('Save follow-up','follow',true))+
 (s.follow?wsReport(esc(s.follow.choice+' · '+s.follow.ticket)+'<br>Regression → '+esc(s.follow.test))+'<p class="fxHelp">Save follow-up again after editing the observation.</p>'+wsControls(fx('Download ticket and test','ticket')):'')))+
 (i?wsControls(fx('Start over with a fresh reader','resetReader')):'')+
 fxMore('Run a real feedback session','<p>Ask a new reader to answer one question in their own words without help. Watch the first pause, then ask what they expected. Capture a short, anonymous observation. Compare another fresh reader on B. A personal shortcut stays local until it helps others too.</p>')
}
function experienceAction(s,a,n){
 if(a==='editTrials'||a==='ownTrials'){
  s.editing=true;s.editRows=a==='ownTrials'?s.rows.map(r=>({...r})):null;s.editVersion=null
 }
 if(a==='cancel'){s.editing=false;s.editRows=null;s.editVersion=null}
 if(['add','remove','manual','trials'].includes(a)){
  let rows=behaviorCases.map(([name,expected,risk,l,r])=>({name,expected,risk,before:l.split('|'),after:r.split('|')}))
  let version='APP-1 · E1–E3 · ID check A vs membership check B'
  if(a!=='trials'){
   const form=$('fxRows'),values=new FormData(form),get=(k,i)=>values.getAll(k)[i].trim()
   rows=values.getAll('case').map((name,i)=>({name:name.trim(),risk:get('risk',i),expected:get('expect',i),before:get('before',i).split(',').map(v=>v.trim()),after:get('after',i).split(',').map(v=>v.trim())}))
   version=$('fxVersion').value.trim()
   if(a!=='manual'){
    if(a==='add'&&rows.length<10)rows.push({name:'',risk:'normal',expected:''})
    if(a==='remove'&&rows.length>5)rows.pop()
    s.editRows=rows;s.editVersion=version;return
   }
   if(!version||new Set(rows.map(r=>r.name)).size!==rows.length||rows.some(r=>!r.name||!r.expected||r.expected.includes(',')||[r.before,r.after].some(arr=>arr.length!==3||arr.some(x=>!x)))){
    notify('Use a revision, unique inputs, one expected label and three results per rule.');return false
   }
  }
  s.editRows=null;s.matrix={version,rows,manual:a==='manual'};s.editing=false;s.release=null;s.feedback='';s.editVersion=null
  invalidateLearning(s,'core:13')
 }
 if(a==='release'){
  const choice=scoreMatrix(s.matrix.rows,'after').choice
  s.release=n===choice?releaseOpts[n]:null;s.feedback='Recheck the weakest row against its minimum and target.'
  invalidateLearning(s,'core:13')
 }
 if(a==='mode')s.mode=n
 if(a==='simplify')s.simplify=n
 if(a==='begin')s.trial={started:Date.now(),steps:0,q:0,help:0,misses:0}
 if(a==='discard')s.trial=null
 if(a==='hint'){s.trial.hint=true;s.trial.help++}
 if(a==='respond'){
  const t=s.trial;t.steps++
  if(n!==readerTasks[t.q][2]){t.misses++;t.retry=true}
  else{
   t.seconds??=Math.max(0,Math.round((Date.now()-t.started)/100)/10)
   t.q++;t.hint=false;t.retry=false
   if(t.q===readerTasks.length){s.observations.push({seconds:t.seconds,steps:t.steps,help:t.help,misses:t.misses});s.trial=null}
  }
 }
 if(a==='resetReader'||a==='followChoice'||a==='issue'){
  if(a==='resetReader')Object.assign(s,{observations:[],simplify:null,mode:0,followChoice:null,issue:null,noteDraft:''})
  else{s.noteDraft=$('fxNote').value;s[a]=n}
  s.follow=null;invalidateLearning(s,'core:14')
 }
 if(a==='follow'){
  const note=$('fxNote').value.trim()
  if(note.length<8||s.issue==null||s.followChoice==null){fxError('fxNote','Choose a decision and a next check. Add a short anonymous observation.');return false}
  const [ticket,test]=[['Link #45 under #44. Retest after #43.','fake-app → unknown. Never assign core by default.'],['Follow up on #42. Separate intent from live state.','“Installed?” → unknown without a live check.'],['Follow up on #42. Test one result with a new reader.','Name fzf and the devops exception without hints.']][s.issue]
  s.noteDraft=note;s.follow={note,ticket,test,choice:['Keep','Revise','Cut'][s.followChoice]};invalidateLearning(s,'core:14')
 }
}
