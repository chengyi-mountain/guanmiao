const fs=require('fs'),path=require('path');
const W={};
for(const f of ['daodejing.js','daodejing-2.js']){new Function('window',fs.readFileSync(path.join(__dirname,'data',f),'utf8'))(W)}
const bk=W.__BOOKS['daodejing'];
const all=bk.chapters.map(c=>[c.id,c.title,(c.paras||[]).map(p=>p.t).join('')]);
for(const m of ['国','常','满','开','修','脩','士','民','大器','绝仁','上善','不争','無為','无为']){
 const n=all.filter(([i,t,s])=>s.includes(m)).map(([i,t])=>i+'('+ (s0=>s0)(t.replace(/^第\d+章 /,'')) +')');
 console.log(m, n.length, n.slice(0,8).join(' '));
}
