// node dump_ch.js <bookid> <章title关键字>
const fs=require('fs'),path=require('path');
const dataDir=path.join(__dirname,'data');
const skip=/\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files=fs.readdirSync(dataDir).filter(f=>f.endsWith('.js')&&!skip.test(f));
const base=files.filter(f=>!/-\d+\.js$/.test(f));
const chunks=files.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
files=base.concat(chunks);
const W={};
for(const f of files){try{new Function('window',fs.readFileSync(path.join(dataDir,f),'utf8'))(W);}catch(e){}}
const [, , bid, kw]=process.argv;
const b=W.__BOOKS[bid];
const c=b.chapters.find(x=>x.title.includes(kw));
console.log('==',bid,c.title,'段数',(c.paras||[]).length);
(c.paras||[]).forEach((p,i)=>{(p.v||[]).forEach((v,j)=>console.log(`[段${i} v${j}] ${v}`));});
