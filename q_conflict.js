// R75：检索「同一段内两条校记互相矛盾」——一条称阙文/无善本可补/以□存之，另一条称据某本补某字
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
// A：阙疑不改类；B：据补类
const A=/阙(文|字)?[^。；]{0,12}(不可考|无从考|无善本)|无善本可据补|以□存之|暂以□存之|阙疑不改/;
const B=/据(丛刊本|某本|别本|通行本|释文|御览)?补|据补|补作|径补「|据(文义)?补「/;
let n=0;
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  (c.paras||[]).forEach((p,i)=>{
   const v=(p.v||[]).map(String);
   if(v.length<2)return;
   const a=v.filter(s=>A.test(s)&&!/已补|已落正文|见本条|详见本条/.test(s)), bb=v.filter(s=>B.test(s));
   if(a.length&&bb.length){
     n++;
     console.log('\n===== '+n+'  '+id+' · '+c.title+' 段'+i);
     console.log('  正文：'+String(p.t||'').slice(0,150));
     a.forEach(s=>console.log('  [阙] '+s));
     bb.forEach(s=>console.log('  [补] '+s));
   }
  });
 }}
console.log('\n合计同段矛盾：'+n);
