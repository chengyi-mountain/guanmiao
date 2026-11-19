const fs=require('fs'),path=require('path');
const DATA=path.join(__dirname,'data');
const W={};
for(const f of ['daodejing.js','daodejing-2.js']){new Function('window',fs.readFileSync(path.join(DATA,f),'utf8'))(W)}
const bk=W.__BOOKS['daodejing'];
console.log('篇',bk.chapters.length);
let duan=0,zi=0,jiao=0;
for(const ch of bk.chapters){duan+=(ch.paras||[]).length;for(const p of ch.paras||[]){zi+=(p.t||'').length;jiao+=(p.v||[]).length}}
console.log('段',duan,'字',zi,'校',jiao);
const all=bk.chapters.map(c=>[c.id,c.title,(c.paras||[]).map(p=>p.t).join('')]);
const marks=['邦','恆','恒','盈','啟','启','淵','玄','貞','真','器','无','無'];
for(const m of marks){const n=all.filter(([i,t,s])=>s.includes(m)).map(([i,t])=>i);console.log(m, n.length, n.slice(0,12).join(','))}
fs.writeFileSync('_ddj_index.txt',all.map(([i,t,s])=>i+' '+t+' | '+s.length+'字').join('\n'),'utf8');
