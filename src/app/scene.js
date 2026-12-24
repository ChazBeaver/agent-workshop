// Original pixel landscape. All artwork is drawn locally.
function landscape(canvas,lesson=0,night=false) {
 const w=canvas.width=Math.max(1,Math.round(102*canvas.clientWidth/canvas.clientHeight)),h=canvas.height=102;
 const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
 let seed=411;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function r(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 const sky=night?['#262542','#3c4073','#595580']:['#cddfff','#e1edff','#eff4ff'];
 let grad=c.createLinearGradient(0,0,0,h);sky.forEach((v,i)=>grad.addColorStop(i/2,v));r(0,0,w,h,grad)
 const mobile=matchMedia('(max-width:620px)').matches;const cx=mobile?w*.54:Math.max(w*.78,w-111), off=Math.round(cx)
 function cloud(x,y,t){
  let a=night?'#555781':'#f9fcff',b=night?'#464c75':'#e9f4ff'
  function p(i,j,v,l,col=a){r(x+i*t,y+j*t,v*t,l*t,col)}
  p(1,8,31,2,b);p(0,7,33,2);p(3,5,23,3);p(6,3,14,4);p(9,1,8,3);p(11,0,5,1);p(21,4,4,4);p(25,6,4,2);p(27,9,11,1,b);p(-4,10,11,1,b)
 }
 cloud(off-109,22,1.22);cloud(off+27,5,1.54);cloud(off-51,5,.6);cloud(off-158,54,.82);cloud(off+67,43,.82);
 function star(x,y,n,colour){r(x-n,y,n*2+1,1,colour);r(x,y-n,1,n*2+1,colour);if(n>2)r(x-1,y-1,3,3,colour)}
 for(let i=0;i<24;i++)r(off+rand()*222-140,5+rand()*51,1,1,night?'#c5c6fc':'#fff')
 const tones=night?['#4d5086','#6367a4','#43487c','#4f568e','#323b69','#343d76','#252858','#141d46']:['#a8bbee','#c5d5ff','#869fe4','#a5b6f2','#7489d3','#566ac0','#454f9a','#313b72']
 function mountain(x,y,sz,color,shade,snow){
  for(let i=0;i<sz;i++){
    let left=~~(i*1.04+Math.sin(i*.56)*1.45+i*.018*Math.sin(i));
    let side=~~(i*1.24+Math.cos(i*.45)*2);
    let center=~~(.29*i+Math.sin(i*.27)*2);
    r(x-left,y+i,left+side+2,1,color);r(x+center,y+i,side-center+2,1,shade)
    if(i<9) {r(x-left,y+i,Math.max(1,left+side+2-(i>5?i-4:0)),1,snow);
     if(i>4) r(x-4,y+i,i-3,1,color)}
    if(i>10 && i%4!==0)r(x+center+4,y+i,~~(rand()*5),1,color)
  }
 }
 mountain(off-131,60,50,tones[0],tones[1],sky[2]);mountain(off-71,43,67,tones[0],tones[1],sky[2])
 mountain(off+58,33,72,tones[0],tones[1],sky[2]);mountain(off-108,67,40,tones[2],tones[3],tones[1]);mountain(off+82,54,50,tones[2],tones[3],tones[1])
 function pine(x,y,size,d,l) {
  r(x-1,y-size+3,2,size-3,d)
  for(let j=0;j<3;j++){
   const top=y-size+Math.floor(j*size*.19),len=Math.floor(size*(.36+.06*j));
   for(let k=0;k<len;k++){
    let a=Math.floor(k*.42),v=(k%4===1 && k>4)?-1:0;
    r(x-a-v,top+k,2*(a+v)+1,1,d)
    r(x-a-v,top+k,Math.max(1,Math.floor(a*.84)+v),1,l)
   }
  }
 }
 for(let j=0;j<3;j++){
  for(let x=0;x<w;x++){
   let t=x-off;let y=Math.round(78+j*8+5*Math.sin(t/21+j)+3*Math.sin(t/9)+2*Math.cos(t/37+j))
   r(x,y,1,102-y,tones[4+j])
   if(rand()>.75)pine(x,y+4,Math.round(4+rand()*(8+j*3)),tones[4+j],tones[3+j])
  }
 }
 ;[[-74,91,22],[-60,91,35],[-87,92,16],[55,90,30],[67,94,47],[87,93,36],[96,97,64],[-128,107,28],[-142,110,37]].forEach(([x,y,s])=>pine(off+x,y,s,tones[7],tones[5]))
 // Cliff with a grassy edge and fine exposed stone.
 for(let x=off-112;x<w;x++){
  let dist=x-off, y=85+(dist< -46?Math.floor((-46-dist)*.27):0)+Math.round(1.5*Math.sin(dist*.08)+Math.sin(dist*.26))
  r(x,y,1,105-y,'#29376b');r(x,y+6,1,Math.ceil(rand()*8),'#586495')
  r(x,y-1,1,6+Math.floor(rand()*2),'#266b70');r(x,y-1,1,3+Math.floor(rand()*3),'#56ad75');r(x,y-1,1,2,'#a5e578')
  if(rand()>.74)r(x,y-2-rand()*2,1,3,'#5fb877')
  if(rand()>.85)r(x,y+7,1,Math.ceil(rand()*6),'#8091bd')
 }
 function flower(x,y,white){r(x,y,1,5,'#449765');r(x-1,y+3,3,1,'#7fcd5f');r(x-1,y,3,1,white?'#fff':'#ffcf3d');r(x,y-1,1,3,white?'#fff':'#ffcf3d');r(x,y,1,1,'#f19c36')}
 for (const [x,y] of [[-72,86],[-65,83],[-46,77],[-42,80],[42,78],[49,76],[54,78],[76,80]])flower(off+x,y,x%2)
 // Fade the distant valley into a quiet surface for the lesson text.
 if(!mobile){const fade=c.createLinearGradient(0,0,w,0),base=night?'34,35,61':'237,242,255';[[0,1],[.34,.99],[.45,.93],[.53,.74],[.64,0]].forEach(([x,v])=>fade.addColorStop(x,'rgba('+base+','+v+')'));r(0,0,w,102,fade)}
 let ink='#1d204a',white='#fffefa',ice='#d2dbfa',slate='#8495ce',violet='#7460f1',pale='#ad9aff',deep='#493eaa',edge='#363863'
 function block(x,y,a,b,color){r(off+x,y,a,b,color)}
 function box(x,y,a,b,k,color) {
  for(let j=0;j<b;j++){let p=Math.max(k-j,k-(b-j-1),0);if(k>=4&&p>=3)p+=1;block(x+p,y+j,a-2*p,1,color)}
 }
 box(-26,83,55,4,3,'#346a69')
 // Boots and chest
 for (let x of [-12,4]){
 box(x,69,11,16,2,ink);box(x+2,71,7,9,1,slate);box(x-2,77,14,8,2,ink);box(x,78,10,5,1,ice);block(x+1,78,6,2,white);block(x,82,10,1,slate)}
 box(-16,51,35,23,4,ink);box(-14,53,31,19,3,slate);box(-14,54,28,16,3,white);block(-10,58,22,2,ice);box(-2,62,12,6,1,ink);block(0,64,5,2,'#59f0d1')
 box(13,55,12,16,3,ink);box(15,57,8,12,2,ice);block(16,57,4,5,white);box(14,66,11,8,2,ink);box(16,68,7,4,1,violet)
 // Antenna
 block(3,13,3,11,ink);block(4,14,1,8,slate);box(0,8,9,9,2,ink);box(2,10,5,5,1,'#ffb445');block(3,10,3,2,'#fff4a2')
 box(-2,19,13,6,1,ink);block(0,20,9,3,violet)
 // Ear pieces
 box(-27,33,57,17,3,ink);box(-25,35,53,13,2,violet);block(-24,36,3,5,pale);block(25,36,2,8,pale)
 // Helmet
 box(-23,22,49,35,6,ink);box(-21,24,45,31,5,slate);box(-21,24,43,29,5,ice);box(-20,24,40,26,5,white);block(-15,25,28,2,'#fff');block(21,31,2,14,slate)
 box(-19,29,39,23,5,edge);box(-18,30,37,21,4,ink);box(-16,32,33,17,3,'#172047');block(-13,31,20,1,'#4c5180')
 box(-12,35,5,9,1,'#5cebd7');box(7,35,5,9,1,'#5cebd7');block(-11,35,3,2,'#c4ffff');block(8,35,3,2,'#c4ffff')
 block(-3,43,2,2,'#89fff1');block(2,43,2,2,'#89fff1');block(-2,45,5,1,'#89fff1')
 block(-15,44,4,1,'#de8caa');block(12,44,4,1,'#de8caa')
 // Tool held by the robot
 if(lesson===0||lesson===8){
  box(-36,55,17,9,2,ink);box(-36,58,34,23,2,ink);block(-34,57,13,7,'#ffca50');block(-34,60,30,19,'#e48830')
  box(-31,61,26,12,1,ink);block(-30,62,24,8,'#fff9d8')
  for(let i=0;i<16;i++){let x=-33+Math.floor((15-i)/4);block(x,65+i,33,1,ink);if(i>1&&i<14)block(x+2,65+i,29,1,i==2?'#ffed8e':i>11?'#f29e30':'#ffcc47')}
  block(-25,68,7,1,'#fff394')
 } else {
  box(-32,54,25,28,2,ink);box(-30,56,21,24,1,white);block(-29,77,19,3,ice);block(-27,60,12,2,violet)
  if(lesson===6||lesson===7){for(let i=0;i<4;i++)block(-25+i,68+i,3,3,'#2fb489');for(let i=0;i<8;i++)block(-22+i,71-i,3,3,'#2fb489')}
  else{block(-27,65,15,2,slate);block(-27,69,11,2,slate);block(-27,73,14,2,slate)}
 }
 box(-38,65,10,11,2,ink);box(-36,67,6,7,1,ice);block(-36,68,5,3,white)
 star(off-38,32,3,'#fff');star(off+39,24,4,'#fff');star(off-47,49,2,'#fff4aa');star(off+33,55,2,'#fff5a4')
}
function iconBot(){
return '<svg width="38" height="38" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><path fill="#282454" d="M14 1h5v5h-1v3h7v2h3v4h3v8h-3v3h-3v2H7v-2H4v-3H1v-8h3v-4h3V9h8V6h-1z"/><path fill="#8c75ff" d="M7 12h18v2h1v10h-3v2H9v-2H6V14h1zM3 17h2v4H3zm24 0h2v4h-2z"/><path fill="#c4bbff" d="M8 11h16v2H8zm-2 2h3v3H6z"/><path fill="#1c203f" d="M9 15h14v1h1v6h-2v2H10v-2H8v-6h1z"/><path fill="#8af7ea" d="M11 17h3v4h-3zm7 0h3v4h-3z"/><path fill="#ffcc43" d="M15 2h3v3h-3z"/></svg>'}
