let saved={},persist=true
try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{persist=false}
let state=Object.assign({studio:0,strategy:2,drill:0,pick:null,node:0,part:0,runs:0,failure:0,milestone:0,achieved:[],revealed:false,lesson:0,view:'course',completed:[],answers:{},dark:false,edits:{},lab:0,block:false,selected:'AGENTS.md',role:0,template:0,reviewed:[],readings:[],file:'',seen:[]},saved)
state.runs=0
let opened=new Set(['','.codex','.agents','.agents/skills']),fileOpen=new Set(['','.codex',ag,'.agents','.agents/skills',skill,skill+'/scripts'])
let copies=[],toastTimer,canvasObserver
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{persist=false}}
function notify(t){$('toast').textContent=t;$('toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').className='',3000)}
function file(p){return state.edits[p]??originals[p]}
function btn(text,act,kind='',ic='',opt=''){return '<button class="btn '+kind+'" data-action="'+act+'" '+opt+'>'+(ic?icon(ic,17):'')+text+'</button>'}
function ib(name,act,id,size=20){return '<button class="iconbtn" data-action="'+act+'" aria-label="'+name+'" title="'+name+'">'+icon(id,size)+'</button>'}
function textbtn(text,act,ic=''){return '<button class="textbtn" data-action="'+act+'">'+(ic?icon(ic,17):'')+text+'</button>'}
