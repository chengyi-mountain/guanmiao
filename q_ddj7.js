const fs=require('fs'),path=require('path');
const W={};
for(const f of ['daodejing.js','daodejing-2.js']){new Function('window',fs.readFileSync(path.join(__dirname,'data',f),'utf8'))(W)}
const bk=W.__BOOKS['daodejing'];
for(const id of ['ddj01','ddj04','ddj09','ddj18','ddj27','ddj28','ddj39','ddj45','ddj59','ddj61','ddj73','ddj81']){
 const c=bk.chapters.find(x=>x.id===id);
 console.log(id,c.title+' :: '+c.paras.map(p=>p.t).join('').slice(0,120));
}
