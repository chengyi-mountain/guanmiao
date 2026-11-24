// 扫描校记中含「评断性」措辞者：node q_pingyu.js
const fs=require('fs'),path=require('path');
const dataDir=path.join(__dirname,'data');
const skip=/\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files=fs.readdirSync(dataDir).filter(f=>f.endsWith('.js')&&!skip.test(f));
const base=files.filter(f=>!/-\d+\.js$/.test(f));
const chunks=files.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
files=base.concat(chunks);
const W={};
for(const f of files){try{new Function('window',fs.readFileSync(path.join(dataDir,f),'utf8'))(W);}catch(e){console.error('ERR',f,e.message);}}
const PAT=/于文未安|文义未安|义不可通|文义不通|于义无取|义不相属|不成词|义无所取|于义不安|语不可通|文不成义/;
const out=[];
for(const id of Object.keys(W.__BOOKS||{})){const b=W.__BOOKS[id];
  for(const c of (b.chapters||[])){(c.paras||[]).forEach((p,i)=>{(p.v||[]).forEach((v,j)=>{
    if(PAT.test(v))out.push({id,ch:c.title,i,j,v:v.replace(/\n/g,' ')});
  });});}
}
console.log('命中',out.length,'条');
out.forEach(o=>console.log(`--- ${o.id} · ${o.ch} 段${o.i} v${o.j}\n${o.v}`));
