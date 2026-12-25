// These activities share one fictional request. Nothing starts a worker or publishes a change.
const memoFields=[
 ['Reader','Who needs this and what are they doing?','A new laptop owner choosing the lite profile.','Name a person or role and their task.'],
 ['Problem','What is hard today?','They cannot tell which apps lite includes without reading two files.','Describe the specific difficulty.'],
 ['Smallest change','What is the smallest useful result?','Show one read-only membership answer with a source link.','Name a visible change a reader can try.'],
 ['Essentials','What must that answer include?','Show the package, its group and whether lite selects that group.','List the parts the reader needs.'],
 ['Exclusions','What will you deliberately leave out?','No installs, profile edits or claims about the live machine.','Name a concrete boundary.'],
 ['Done','What can a new reader prove without help?','Trace fzf through core to lite and identify kubectl as an add-on.','Use an observable action like trace, identify, find or verify.']
]
const factorySteps=[12,13,14,15,16]
function factory(){
 return state.factory??={memo:[],index:0,observations:[],sorted:[],rows:behaviorCases.map(([name,expected,risk])=>({name,expected,risk}))}
}
function factoryPending(id){
 if(!/^core:1[2-6]$/.test(id))return ''
 const s=factory()
 return ({
  12:!s.approved&&'Review the restatement and approve your scope.',
  13:!s.release&&'Compare both rules and make a release decision.',
  14:!s.follow&&'Try both versions and save a follow-up.',
  15:s.sorted.length<destinations12.length&&'Find a home for each observation.',
  16:!s.decision&&'Replay the proposal and record your decision.'
 })[Number(id.slice(5))]||''
}
const factoryMissing=()=>factorySteps.find(n=>factoryPending('core:'+n))
function factoryInvalidate(...steps){
 state.route.done=state.route.done.filter(id=>id!=='build:10'&&!steps.includes(id))
}
function factoryPage(i){
 const content=[memoPage,matrixPage,readerPage,sortPage,curatorPage][i-12]()
 return '<div class="factory">'+content+'</div>'
}
const fx=(label,action,primary=false,extra='')=>btn(label,'factory:'+action,primary?'primary':'','',extra)
const fxChoose=(items,action,value)=>'<div class="fxChoices">'+items.map((label,i)=>fx(esc(label),action+'-'+i,false,'aria-pressed="'+(value===i)+'"')).join('')+'</div>'
const fxMore=(label,body)=>'<details class="fxMore"><summary>'+label+'</summary>'+body+'</details>'
const fxField=(id,label,value='',hint='',limit=240)=>'<label class="fxField">'+esc(label)+'<textarea id="'+id+'" rows="2" maxlength="'+limit+'" placeholder="'+esc(hint)+'">'+esc(value)+'</textarea></label>'
function fxFlow(steps,active=-1){
 return '<ol class="fxFlow">'+steps.map(([title,detail],i)=>'<li'+(i===active?' aria-current="step"':'')+'><small>'+String(i+1).padStart(2,'0')+'</small><strong>'+esc(title)+'</strong><span>'+esc(detail)+'</span></li>').join('')+'</ol>'
}
function fxSave(data,name,type='text/markdown'){
 download(data,name,type+';charset=utf-8')
}
function fxError(id,message){
 const input=$(id)
 input.setCustomValidity(message)
 input.reportValidity()
 input.addEventListener('input',()=>input.setCustomValidity(''),{once:true})
}
function memoText(){
 const s=factory()
 return ['# Engineering memo · '+(s.approved?'scope approved in rehearsal':'draft'),
  ...memoFields.map(([name],i)=>'## '+name+'\n'+(s.memo[i]||'Open')),
  '## Open question\n'+(s.unknown||'None recorded'),'## Coordinator\n'+memoRestate()].join('\n\n')+'\n'
}
function memoRestate(){
 const a=factory().memo
 if(memoFields.every((f,i)=>f[2]===a[i]))return 'You want a new laptop owner to see why lite includes fzf and why kubectl needs an add-on. I’ll propose a read-only lookup that traces each package through its group. I’ll leave installs and profile changes alone. May I plan the work?'
 return 'I’ll help the reader get a clear answer with one small change. The request is “'+a[2]+'” I’ll use “'+a[5]+'” as the test and stay within this boundary → '+a[4]+' I’ll wait for your approval before planning work.'
}
function memoPage(){
 const s=factory(),i=s.index,field=memoFields[i],full=i>=memoFields.length
 const intro=heading10('Plan · Before the backlog','Scope the request','An engineering memo is a short agreement about the outcome. Give larger changes one. A typo can go straight to a task.')+
 fxFlow([['Request','Why now?'],['Interview','One question at a time'],['Restate','Check the boundaries'],['Approve','Then plan cards']],s.approved?3:full?2:s.short?0:1)
 const choose=fxChoose(['Explain profile membership','Fix one typo'],'size',s.short?1:0)
 if(s.short)return intro+choose+card('One task is enough','<p>Correct “profil” in the heading. Verify the rendered heading and check that no other lines changed. Ask for scope approval before editing.</p>'+wsControls(fx('Practice the larger change','size-0',true)))
 const steps='<div class="fxChoices">'+memoFields.map(([k],j)=>fx((s.memo[j]?'✓ ':'')+k,'edit-'+j,false,'aria-pressed="'+(j===i)+'" '+(j>s.memo.length?'disabled':''))).join('')+'</div>'
 const body=full?'<p class="fxQuote">'+esc(memoRestate())+'</p>'+wsTable(memoFields.map(([k],j)=>[k,esc(s.memo[j])]),['Scope','Owner’s answer'])+
 (s.approved?(s.unknown?'<p>Open question · '+esc(s.unknown)+'</p>':'')+wsReport('Approved for planning only. Every write still needs its own permission.'):
 fxField('fxUnknown','Optional · What still needs evidence?',s.unknown,'Can someone new follow the source link?'))+
 wsControls(s.approved?textbtn('Mark complete and see the board','pathNext','tree'):fx('Approve scope','approve',true),fx('Edit answers','edit-0'),fx('Save memo','memoFile')):
 '<p class="eyebrow">Question '+(i+1)+' of 6</p>'+fxField('fxAnswer',field[1],s.memo[i],field[2])+
 '<p class="fxHelp">'+field[3]+' Use fictional details. Save each answer to keep it.</p>'+
 wsControls(fx('Save answer','answer',true),fx('Use this example','example'),fx('Fill sample memo','fill'))
 return intro+choose+card(full?'Read it back before work starts':'Interview the owner',steps+body)+
 fxMore('Try this with a real coordinator',snippet('Ask one question at a time. Challenge vague answers with a concrete example. Ask who, why, smallest change, essentials, exclusions and observable success. Surface any uncertainty. Restate my request in your own words and wait. No tools or writes until I approve the scope.','Adapt this interview','file')+
 '<p>For a different project, download your memo and map its answers to your own cards. The walkthrough keeps the same fictional APP-1 data for everyone.</p><p>Online inspiration · '+engLink('https://www.youtube.com/watch?v=ZAe1nZKChfE','Software factory discussion')+' · '+engLink('https://www.buildpartner.ai/guides/memo','Memo guide')+'</p>')
}
function memoHandoff(){
 const s=factory()
 return '<div class="factory">'+fxMore('Planning input · '+(s.approved?'Your approved memo':'Optional memo preview'),
 (s.approved?wsTable([['Story · who and why',esc(s.memo[0]+' '+s.memo[1])],['Task · smallest change',esc(s.memo[2])],['Acceptance',esc(s.memo[3]+' '+s.memo[5])],['Out of scope',esc(s.memo[4])],['Open question',esc(s.unknown||'None')]],['Board field','From your memo']):'')+
 '<p>Compare your plan with the fixed APP-1 example below. In the Python brief, use the task for <code>outcome</code> and checks for <code>acceptance</code>. Supply evidence separately.</p>'+textbtn('Review the memo','core:12','book'))+'</div>'
}
// The draft download must include an open question even before scope approval.
document.addEventListener('input',event=>{
 if(event.target.id==='fxUnknown'){
  factory().unknown=event.target.value
  save()
 }
})
function factoryAction(action){
 const [a,b]=action.split('-'),n=Number(b),s=factory()
 if(a==='size')s.short=!!n
 else if(a==='edit')s.index=n
 else if(a==='example'){$('fxAnswer').value=memoFields[s.index][2];$('fxAnswer').setCustomValidity('');$('fxAnswer').focus();return}
 else if(a==='answer'||a==='fill'){
  if(a==='answer'){
   const value=$('fxAnswer').value.trim()
   if(value.length<12||value.split(/\s+/).length<4||/^(?:make it better|improve things|it works|everyone|do the thing|make it work)\b/i.test(value)||
    (s.index===5&&!/\b(see|show|trace|identify|find|answer|verify|check|read|select|compare|pass|fail|return|confirm|open|locate|count|list|explain|measure|save|export|detect|run|display|match|reject|block|tell|prove|test|choose|understand|distinguish)\w*\b|\d/.test(value.toLowerCase())))
    return fxError('fxAnswer','Be specific. '+memoFields[s.index][3]+' Try “'+memoFields[s.index][2]+'”')
   s.memo[s.index++]=value
  }else{s.memo=memoFields.map(x=>x[2]);s.index=s.memo.length;s.unknown=''}
  s.approved=false;factoryInvalidate('core:12')
 }else if(a==='approve'){s.unknown=$('fxUnknown').value.trim();s.approved=true}
 else if(a==='memoFile')return fxSave(memoText(),'engineering-memo.md')
 else if(a==='report')return fxSave(matrixText(),'behavior-report.md')
 else if(a==='ticket'){
  if($('fxNote').value.trim()!==s.follow.note)return fxError('fxNote','Save your edited follow-up before downloading it.')
  return fxSave(readerText(),'reader-follow-up.md')
 }
 else if(a==='proposal')return fxSave(proposalText(),'learning-proposal.md')
 else if(a==='lesson')return fxSave(lessonJSON(),'lesson.json','application/json')
 else if([13,14].includes(state.coreIndex)){
  if(experienceAction(s,a,n)===false)return
 }else if(learningAction(s,a,n)===false)return
 render(false)
 const firstAnswer=state.coreIndex===14&&s.trial&&['begin','respond'].includes(a)&&document.querySelector('.factory [data-action="factory:respond-0"]')
 const target=firstAnswer||document.querySelector('.factory [data-action="factory:'+action+'"]')||document.querySelector('.factory textarea, .factory .primary:not(:disabled), .factory .fxChoices button')
 target?.focus({preventScroll:true})
 if(firstAnswer)firstAnswer.closest('.card').scrollIntoView({block:'start'})
 else if(target&&(target.getBoundingClientRect().top<80||target.getBoundingClientRect().bottom>innerHeight))target.scrollIntoView({block:'center'})
}
