const fs=require('fs'),path=require('path');
const W={};
for(const f of ['daodejing.js','daodejing-2.js']){new Function('window',fs.readFileSync(path.join(__dirname,'data',f),'utf8'))(W)}
const bk=W.__BOOKS['daodejing'];
for(const id of ['ddj10','ddj21','ddj31','ddj32','ddj37','ddj41','ddj52','ddj54','ddj57','ddj64','ddj80','ddj25','ddj19','ddj20','ddj48','ddj67']){
 const c=bk.chapters.find(x=>x.id===id);
 console.log(id,c.title+' :: '+c.paras.map(p=>p.t).join('').slice(0,150));
}
