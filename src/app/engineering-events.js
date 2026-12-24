function enAct(act,x,el){
 const e=eng(),n=Number(x),j=e.scenario
 if(act.startsWith('enB'))return enBoardAction(act,x,el)
 switch(act){
 case 'engGuide':download(enGuide(),'agent-team-engineering.md','text/markdown');return
 case 'eng':e.i=n;state.view='eng';render();return
 case 'enPart':e.part=n;break
 case 'enSaveRole':case 'enCopyRole':
  if(enError())return notify(enError())
  if(act==='enSaveRole')download(enToml(),e.fields.name.trim()+'.toml','text/plain;charset=utf-8')
  else copy(enToml(),el)
  return
 case 'enScenario':e.scenario=n;break
 case 'enStyle':e.styles[j]=n;e.compared[j]=false;break
 case 'enMatch':e.compared[j]=true;break
 case 'enPattern':e.pattern=n;e.stage=0;break
 case 'enStage':e.stage=n;break
 case 'enGate':e.gate=n;break
 case 'enGateReset':e.gate=0;e.answers={};break
 case 'enAnswer':e.answers[e.gate]=n;break
 case 'enIncident':e.incident=n;break
 case 'enRule':e.memory[e.incident]=n;e.tested[e.incident]=false;break
 case 'enTest':e.tested[e.incident]=true;break
 case 'enFixture':enJson(enFixture(e.incident),'regression-'+enLessons[e.incident][0].toLowerCase());return
 case 'enMode':e.experiment=n;break
 case 'enTrial':e.source[e.experiment]=n===2?1:0;if(n<2)e.trial=n;break
 case 'enProtocol':if(e.experiment&&(enError()||!e.fields.identity.trim()))return notify('Complete the fields and identity in the persona lab first.')
  download(enProtocol(e.experiment),'experiment.md','text/markdown');return
 case 'enTemplate':enJson(enSample(e.experiment,e.trial),'score-template');return
 case 'enImport':$('enFile').value='';$('enFile').click();return
 case 'enClear':delete e.imported[e.experiment];e.source[e.experiment]=0;break
 }
 enRefresh(el?.dataset.action||act)
 if(act==='enMatch')$('enMatchResult').scrollIntoView({block:'nearest'})
 if(act==='enPattern'&&innerWidth<800)document.querySelector('.enMapBody').scrollIntoView({block:'start'})
 if(act==='enTest'&&innerWidth<800)document.querySelector('.enSlate').scrollIntoView({block:'nearest'})
}
document.addEventListener('input',ev=>{
 const f=ev.target
 if(!f.id.startsWith('enF-'))return
 eng().fields[f.id.slice(4)]=f.value
 $('enPreview').innerHTML=enPreview();save()
})
document.addEventListener('change',ev=>{
 const f=ev.target
 if(f.id==='enIdentity'){eng().usePersona=f.checked;$('enPreview').innerHTML=enPreview();save()}
 if(f.dataset.enRole!==undefined){
  const e=eng(),j=e.scenario,a=Number(f.dataset.enRole)
  e.teams[j]=f.checked?[...e.teams[j],a]:e.teams[j].filter(i=>i!==a)
  e.compared[j]=false;enRefresh()
  document.querySelector('[data-en-role="'+a+'"]')?.focus({preventScroll:true})
 }
 if(f.id==='enFile')enReadScores(f.files[0])
})

function enGuide(){
 return ['# Agent Team Engineering','',...orderFor('eng').map(j=>engLessons[j]).map(([,t,goal],i)=>(i+1)+'. '+t+' — '+goal),
 '','## Design the role','A persona gives perspective. Its responsibilities, evidence requirements and escalation rules make a role testable. Permissions belong in the parent session and external access controls.','','Role checklist',...engFields.map(([,k])=>'- '+k),
 '','## Staffing','Keep repeatable jobs as reusable definitions. Delegate unusual questions with temporary briefs. Retain the same approvals, evidence rules and limits.','',
 ...enRoster.flatMap(([name,question,roles,why])=>['### '+name,question,roles.filter(r=>r[2]).map(r=>r[0]).join(' + '),why,'']),
 '## Communication patterns','',...enGraphs.flatMap(([name,,why,steps])=>['### '+name,why,...steps.map(([who,action],i)=>(i+1)+'. '+who.replaceAll('|',' + ')+' — '+action),'']),
 '## Interruption policy','',...enDecisions.map(([name,,answer,why])=>'- '+name+' · '+['Continue','Ask','Escalate'][answer]+' — '+why),
 '','## Regression examples','',...enLessons.map((_,i)=>enFixture(i).failure+' → '+enFixture(i).proposed_check),
 '','## Compare results','Use matched cases and a fixed aggregate budget. Change only one variable. Include correct controls. Record coverage, false alarms, supported defects, unsupported claims, elapsed time, tokens and spend.',
 '','## Task board','One owner per job. Require input versions, dependencies, a completion check, allowed tools, evidence IDs, an attempt budget and an escalation owner. Hide verdicts until the gate checks all required results.',
 '','Approved scope → evidence jobs → writer → independent votes → check version and evidence → revise within limits or hand off to a human → regression case.',
 '','## Further reading','https://lexfridman.com/boris-cherny-katelyn-lesse-transcript/','https://learn.chatgpt.com/docs/agent-configuration/subagents','https://aclanthology.org/2025.emnlp-main.1364/',''].join('\n')
}


