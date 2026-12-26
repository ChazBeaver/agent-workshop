const carry={
 'core:17':'You chose a workflow in the last step. Now combine the skill format from Chapter 3 with the team strategies from Chapter 4.',
 'build:2':'Your routing skill recommends a team. A project profile sets the required checks. The controller in this workshop always requires three independent reviews, even for a small task.',
 'core:12':'Start with the appdots profile you registered. The owner agrees to the outcome before a planner proposes any cards.',
 'core:13':'One regression test catches a known mistake. A matrix tells you which remaining risks should stop a release.',
 'core:14':'Return to story #42. The result of task #43 still needs a human check.',
 'core:15':'Your reader observation can become several linked records. Decide which one owns each fact.',
 'core:16':'Propose one change and keep a counterexample. The final mission will collect your decision with the earlier evidence.',
 'setup':'These optional labs use a fictional checkout issue. Work in a separate folder from your personal project.',
 'lesson:3':'The skill names files you will build next. You can inspect the completed examples now.',
 'files':'Look for the files your procedure names. Changes here belong to the starter project only.',
 'guide:3':'Use the project you just inspected to decide where each requirement belongs.',
 'guide:0':'The first review used three roles. Compare the alternatives and decide how many are useful.',
 'eng:2':'Team strategies show who participates. The arrows here show exactly what each participant receives.',
 'eng:1':'Now use those handoffs to choose a standing team, temporary workers or both.',
 'eng:0':'Pick one job from the team and make its responsibilities explicit. The editor below saves a standalone example.',
 'wsPage:0':'This builder uses a new practice packet. Bring your role design into the Instructions field. The starter files and practice team save separately.',
 'wsPage:1':'Translate the interruption decisions into checks the controller can enforce, including the round limit.',
 'eng:4':'The Failure clinic identified a weakness. Test the proposed improvement against a counterexample before keeping it.',
 'wsPage:4':'Use the same idea on the whole team. These fixtures check the workflow. Later you will compare model answers.',
 'eng:6':'Start with the team’s internal tasks. Next you’ll connect them to one request on a personal backlog.',
 'local:0':'The task board showed what happens inside a run. Now choose where the request and its history live between runs.',
 'eng:5':'Use the cost limit you just estimated to compare team designs under an equal budget.',
 'guide:2':'These five projects are optional ways to apply your skills at work. The personal capstone needs no AWS access.',
 'cap':'Return to the first checkout rollout. Evidence IDs are local to each incident. The guided case uses the original two-round limit.',
 'wsPage:8':'Start a new incident with its own evidence. Test your design and export the same team with a local queue.'
}
function flowHint(id){
 if(!carry[id]||fileOrigin&&id==='files'||ws.grad&&state.view==='ws'&&ws.page!==8)return ''
 return '<div class="flowHint">'+icon('right',15)+'<span>'+carry[id]+'</span></div>'
}
function flowReference(){
 return '<details class="pathHelp"><summary>Which files belong to which exercise?</summary><p>Each ZIP is complete. Extract it into its own directory to keep different versions of the same filename separate.</p>'+
 wsTable([['Starter project','The original rollout. Use the editable files, the five-role skill or a smaller two-reviewer Python demo.'],['Practice team','The Builder uses a separate checkout snapshot with EKS and AWS impact packets. Its controller supports 11 tests.'],['Local project kit','A fresh default practice team with a SQLite queue. The optional Kanboard adapter runs separately.'],['Personal Python kit','Use starter.py for Python orchestration, evaluation, continuous learning and the personal capstone. The queue kit also uses agent-orchestrator/. Extract each into a separate parent folder.'],['Guided EKS rehearsal','The original rollout with a judge and multiple writers. Its decision log stays separate.'],['Incident team and queue','Incident 42 has its own evidence. Both incident downloads use the team you designed.']],['Download','What it contains'])+
 '<p>Evidence IDs such as E1 belong to their own packet. The original rollout changes CPU requests from 250m to 1000m. The Builder and local practice use another rollout, from 400m to 800m. Start each exercise with its supplied data. Browser progress stays attached to its original activity.</p></details>'
}
function finalQueue(){
 return card('Restart your incident team','<p>The same team and incident from your design are now available with the local queue. Extract this ZIP separately. The standard incident ZIP above contains the role files and skill. The queue ZIP adds SQLite to the scripted Python run.</p>'+
 wsControls(btn('Download incident queue','loGradZip','primary','download'),textbtn('Review the SQLite lesson','local:4','book'))+
 '<details><summary>Run the recovery test</summary><p>In the new <code>agent-orchestrator/</code> directory, run the tests. Enter <code>go</code> only for the fictional scope. Close your shell after staging, then return to the same directory.</p>'+
 snippet('python3 -m unittest -v\npython3 queue_lab.py stage --card 42','Before the restart')+snippet('python3 queue_lab.py resume --card 42\npython3 queue_lab.py resume --card 42\npython3 queue_lab.py stage --card 42 --revision 2 --case stale\npython3 queue_lab.py resume --card 42 --revision 2','After the restart')+
 '<p>Look for <code>human_review</code>, a reused result, then <code>blocked</code> after separately approving the stale fixture. Explain why the second request cannot reuse the earlier approval. No external system is needed.</p></details>')
}


