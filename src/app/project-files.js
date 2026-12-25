const paths=['', 'AGENTS.md','.codex',ag,...agents,'.agents','.agents/skills',skill,sk,tpl,rubric,skill+'/scripts',sh,'lab.py','README.md']
function nameOf(p){return p?p.split('/').pop():root}
function tree(edit=false){
 const expanded=edit?fileOpen:opened,sel=edit?state.selected:state.file
 function node(p,l){
 const dir=!(p in originals),show=expanded.has(p),name=nameOf(p)
 const kids=dir&&show?paths.filter(q=>q&&q.substring(0,Math.max(0,q.lastIndexOf('/')))===p):[]
 return '<div style="--level:'+l+'" class="node '+(p===sel?'chosen':'')+'">'+(dir?'<button class="toggle" data-action="toggle:'+p+'" aria-label="'+(show?'Collapse ':'Expand ')+name+'" aria-expanded="'+show+'">'+icon(show?'down':'right',15)+'</button>':'<span class="pad"></span>')+'<button class="filelabel" data-action="select:'+p+'" '+(sel===p?'aria-current="true"':'')+'>'+fileicon(p)+'<span>'+name+(dir?'/':'')+'</span>'+(p in state.edits?'<span class="edited" aria-label="Edited"></span>':'')+'</button></div>'+(kids.length?'<div style="--level:'+l+'" class="children">'+kids.map(q=>node(q,l+1)).join('')+'</div>':'')
 }
 return '<div class="tree"><div class="treehead"><div class="eyebrow">Project explorer</div><button data-action="collapse" title="'+(expanded.size>1?'Collapse all':'Expand all')+'" aria-label="'+(expanded.size>1?'Collapse all':'Expand all')+'">'+icon(expanded.size>1?'collapse':'expand',17)+'</button></div>'+node('',0)+'</div>'
}
const info={
 '':['Project root','This is the top-level folder you open in Codex. You can name it anything. Keep this optional starter lab here, separate from your personal Python kit.',0],
 'AGENTS.md':['Project rules','Codex reads this Markdown file when a session starts. Put project-wide expectations here, such as asking for approval before investigating.',1],
 '.codex':['Codex settings','The leading dot is part of the name. Codex looks inside this hidden folder for project settings and custom agent definitions.',2],
 [ag]:['Agent roles','Each TOML file defines one reusable specialist. Codex starts workers when you delegate a task to them.',2],
 '.agents':['Skill library','This hidden directory holds the skills folder. It is a sibling of .codex, even though their names sound similar.',3],
 '.agents/skills':['Skill library','Each subfolder packages a reusable procedure with its optional templates and tools.',3],
 [skill]:['One skill','The investigate-eks folder keeps one procedure together with all the resources it uses.',3],
 [sk]:['Procedure','Codex reads this file when the skill is selected. It names the skill, explains when to use it and lays out the steps.',3],
 [tpl]:['Template','The ticket writer fills in this Markdown outline using the evidence it receives.',4],
 [rubric]:['Checklist','Reviewers compare the ticket with these shared requirements before they return a verdict.',4],
 [skill+'/scripts']:['Tools','Keep the small programs called by this skill in this directory. They run only when invoked.',5],
 [sh]:['Shell script','This Bash script prints fictional observations. It has no connection to AWS or a cluster.',5],
 'lab.py':['Python lab','A separate example of a program controlling a review loop. It uses two reviewers and a deliberately flawed ticket. The default replay runs offline.',7],
 'README.md':['Getting started','Instructions for the human opening this project, including how to run the offline exercises.',0]
}
function describe(p){
 const [kind,description,lesson]=info[p]||['Agent role',originals[p].split('"')[3]+' This file defines the role. Saving it does not start a worker.',2]
 return '<div class="filetitle">'+fileicon(p,29)+'<h3>'+nameOf(p)+(p in originals?'':'/')+'</h3><span class="tag">'+kind+'</span></div><p>'+description+'</p>'+(p?'<h4>Path from the project root</h4><div class="path">'+p+'</div><div class="controls">'+(p in originals?btn('View file','edit:'+p,'','file'):'')+textbtn('Go to lesson '+(lesson+1),'lesson:'+lesson)+'</div>':'<h4>Create your workspace</h4>'+snippet('mkdir platform-engineering\ncd platform-engineering')+'<p class="small">Run these commands in a terminal from the folder where you keep projects. If you unzipped the starter, just open its folder.</p>')
}
function explorer(){return '<div class="explorer" id="explorer">'+tree()+'<div class="detail" aria-live="polite">'+describe(state.file)+'</div></div>'}
function roleTabs(){return '<div class="tabs">'+agents.map((p,i)=>'<button class="'+(state.role===i?'selected':'')+'" aria-pressed="'+(state.role===i)+'" data-action="role:'+i+'">'+['Investigator','Writer','Technical','Gaps','Operations'][i]+'</button>').join('')+'</div>'+filePreview(agents[state.role])}
function editor(){
 let p=state.selected
 return '<div class="editor" id="editor">'+tree(true)+'<div class="detail">'+(p in originals?'<div class="path">'+p+'</div><div class="between"><h3>'+nameOf(p)+'</h3><div class="tools">'+ib('Copy file','copyfile','copy',18)+ib('Download this file','single','download',18)+ib('Restore original file','restore','reset',18)+'</div></div><textarea id="filetext" aria-label="Edit '+p+'" autocapitalize="off" spellcheck="false">'+esc(file(p))+'</textarea><div class="controls between"><span class="small" id="savestatus">'+(p in state.edits?'Edited locally':'Starter file')+'</span>'+textbtn('Back to lesson '+(state.lesson+1),'course')+'</div>':describe(p))+'</div></div>'
}
function filesPage(){return '<div class="pageintro"><h1 class="plain">Project files</h1><p>Check that SKILL.md points to the right ticket template, review criteria and evidence script.</p><p>Edit the starter files here. Download project includes your changes. The lesson previews use your text, while the practice simulation stays scripted.</p></div>'+editor()+tip('<strong>Keep it fictional.</strong> Edits stay in this browser when storage is available. Never paste credentials or work data. Inspect scripts before running them. The editor does not validate or execute your changes.')}

