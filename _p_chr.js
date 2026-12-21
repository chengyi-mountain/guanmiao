// 探针：在指定书内统计若干字在正文（paras.t）与校记中的出现
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const want=process.argv.slice(2); // 书书名关键字 章关键字 字
const bk=want[0],cp=want[1],chr=want[2];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];if(!String(b.title||id).includes(bk))continue;
 for(const c of b.chapters||[]){if(cp&&!String(c.title).includes(cp))continue;
  (c.paras||[]).forEach((p,i)=>{const t=String(p.t||'');
   if(t.includes(chr)){const k=t.indexOf(chr);console.log(`${c.title}#${i} 正文…${t.slice(Math.max(0,k-25),k+25)}…`);}
   for(const n of (p.v||[]))if(String(n).includes(chr))console.log(`${c.title}#${i} 校记…${String(n).slice(0,90)}`);});
 }}
