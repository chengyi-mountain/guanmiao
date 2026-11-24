// R71b：12 条甲案落字前，检查同段今译（p.g）是否含旧形，避免正文改了译名未改
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const items=[
 {n:1,book:'老老恒言',chap:'饮食',probe:'秋成风',o:['虐']},
 {n:2,book:'老老恒言',chap:'散步',probe:'一昼夜',o:['问']},
 {n:3,book:'养性延命录',chap:'御女',probe:'阴气噏',o:['噏']},
 {n:4,book:'抱朴子',chap:'塞难',probe:'项杨',o:['项杨','项','杨']},
 {n:6,book:'协纪辨方书',chap:'选择要论',probe:'様火星',o:['様']},
 {n:7,book:'黄帝内经',chap:'上古天真',probe:'八远',o:['八远']},
 {n:8,book:'灵枢',chap:'五色',probe:'五言之辨',o:['五言']},
 {n:9,book:'遵生八笺',chap:'家居种树',probe:'奈杏',o:['奈']},
 {n:10,book:'周易',chap:'困',probe:'臲',o:['臲','卼']},
 {n:11,book:'抱朴子',chap:'崇教',probe:'释老庄之',o:['意']},
 {n:12,book:'坐忘论',chap:'泰定',probe:'张弓凿',o:['凿']},
];
for(const it of items){
 console.log('\n===== #'+it.n+' '+it.book+'·'+it.chap+' 私有旧形 '+it.o.join('/'));
 for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
  if(!String(b.title||id).includes(it.book))continue;
  for(const c of b.chapters||[]){
   if(!String(c.title||'').includes(it.chap))continue;
   (c.paras||[]).forEach((p,i)=>{
    const t=String(p.t||'');
    if(!t.includes(it.probe))return;
    const g=String(p.g||'');
    const hitG=it.o.filter(o=>g.includes(o));
    console.log('  段'+i+' 今译 长'+g.length+' ｜含旧形: '+(hitG.length?hitG.join('、'):'无'));
    if(hitG.length)console.log('    g：'+g.slice(0,400));
   });
  }}}

