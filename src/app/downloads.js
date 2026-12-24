function download(data,name,type){const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
// ZIP store method, CRC-32, one local and one central header per file.
function bundle(custom=null,topFolder=root){
 const enc=new TextEncoder(),headers=[],directory=[];let start=0,dirlen=0
 function number(n,len=4){return Array.from({length:len},(_,i)=>(n>>>(i*8))&255)}
 const u16=n=>number(n,2)
 const entries=custom||Object.fromEntries(Object.keys(originals).map(p=>[p,file(p)]))
 for(const [p,content] of Object.entries({...entries,LICENSE:workshopLicense})){
 const path=enc.encode(topFolder+'/'+p),body=enc.encode(content);let crc=-1
 for(let byte of body){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 const shared=[...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x5c21),...number(~crc),...number(body.length),...number(body.length),...u16(path.length),0,0]
 const h=new Uint8Array([80,75,3,4,...shared,...path])
 const d=new Uint8Array([80,75,1,2,20,3,...shared,0,0,0,0,0,0,...number((p.endsWith('.sh')?0o100755:0o100644)<<16),...number(start),...path])
 headers.push(h,body);directory.push(d);start+=h.length+body.length;dirlen+=d.length
 }
 return new Blob([...headers,...directory,new Uint8Array([80,75,5,6,0,0,0,0,...u16(directory.length),...u16(directory.length),...number(dirlen),...number(start),0,0])],{type:'application/zip'})
}
