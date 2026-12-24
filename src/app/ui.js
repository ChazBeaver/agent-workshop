const $=id=>document.getElementById(id)
const icons={
 book:'<path d="M12 6Q8 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q16 3 12 6V21"/>',
 folder:'<path d="M3 19V5q0-1 1-1h6l2 3h8q1 0 1 1v11q0 1-1 1H4q-1 0-1-1Z"/>',
 lab:'<path d="M9 3h6M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8"/><path d="M11 17h.1"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"/>',
 moon:'<path d="M20.5 14.2A8 8 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',reset:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 glossary:'<path d="M5 5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1-2-2V5Zm0 14q0-2 2-2h12M9 8h6m-6 4h4"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H5a2 2 0 0 0-2 2v10h2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 up:'<path d="m7 14 5-5 5 5"/>',down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 collapse:'<path d="m7 3 5 5 5-5M7 21l5-5 5 5"/>',expand:'<path d="m7 8 5-5 5 5M7 16l5 5 5-5"/>',
 file:'<path d="M5 3h9l5 5v13H5Z M14 3v6h5M9 13h6m-6 4h5"/>',
 shell:'<path d="m5 6 6 6-6 6m8-1h6"/>',code:'<path d="M8 4H6v6l-3 2 3 2v6h2M16 4h2v6l3 2-3 2v6h-2"/>',
 bulb:'<path d="M9 18h6m-5 3h4M9 15q0-1-2-3a6.5 6.5 0 1 1 10 0q-2 2-2 3Z"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 play:'<path d="m6 4 14 8L6 20Z"/>',pencil:'<path d="M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4"/>',
 tree:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5m-7 5v-5h14v5"/>'}
function icon(i,n=19){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[i]+'</svg>'}
function folder(n=19){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke-linejoin="round" stroke-width="1.35"><path fill="#f7aa30" stroke="#da9227" d="M2 18V6q0-2 2-2h6l2 2h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><path fill="#ffcf60" stroke="#da9227" d="M2 9h20v9q0 2-2 2H4q-2 0-2-2Z"/><path stroke="#ffe99f" d="M3 10h18"/></svg>'}
function fileicon(path,n=18){
 if(!(path in originals))return folder(n)
 let sh=path.endsWith('.sh'),py=path.endsWith('.py'),toml=path.endsWith('.toml')
 return '<span style="color:'+(sh?'#1eaa82':toml?'#9467e8':py?'#2382be':'#5388e4')+';display:inline-flex">'+icon(sh?'shell':toml||py?'code':'file',n)+'</span>'
}
function esc(value){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
