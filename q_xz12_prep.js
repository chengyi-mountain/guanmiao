// R71：12 条「校记与正文不符」锚点核对——逐条打印章、段号、正文、校记全文，并统计旧形／新形出现数
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const items=[
 {n:1,book:'老老恒言',chap:'饮食',probe:'秋成风',o:'虐',new:'疟'},
 {n:2,book:'老老恒言',chap:'散步',probe:'一昼夜',o:'问',new:'间'},
 {n:3,book:'养性延命录',chap:'御女',probe:'阴气噏',o:'噏',new:'吸'},
 {n:4,book:'抱朴子',chap:'塞难',probe:'项杨',o:'项杨',new:'项讬'},
 {n:5,book:'抱朴子',chap:'塞难',probe:'录马',o:'录马',new:'钩录'},
 {n:6,book:'协纪辨方书',chap:'选择要论',probe:'様火星',o:'様',new:'样'},
 {n:7,book:'素问',chap:'上古天真',probe:'八远',o:'八远',new:'八达'},
 {n:8,book:'灵枢',chap:'五色',probe:'五言之辨',o:'五言',new:'五官'},
 {n:9,book:'遵生八笺',chap:'家居种树',probe:'奈杏',o:'奈',new:'柰'},
 {n:10,book:'周易',chap:'困',probe:'臲',o:'臲；',new:'臲卼'},
 {n:11,book:'抱朴子',chap:'崇教',probe:'释老庄之',o:'释老庄之不急',new:'释老庄之意不急'},
 {n:12,book:'坐忘论',chap:'泰定',probe:'张弓凿',o:'凿户',new:'凿矢'},
];
for(const it of items){
 console.log('\n===== #'+it.n+' '+it.book+'·'+it.chap+'（探针「'+it.probe+'」，旧「'+it.o+'」→新「'+it.new+'」）');
 let hit=0;
 for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
  if(!String(b.title||id).includes(it.book))continue;
  for(const c of b.chapters||[]){
   if(!String(c.title||'').includes(it.chap))continue;
   (c.paras||[]).forEach((p,i)=>{
    const t=String(p.t||''), v=(p.v||[]).map(String);
    if(!t.includes(it.probe)&&!v.join('').includes(it.probe))return;
    hit++;
    const co=t.split(it.o).length-1, cn=t.split(it.new).length-1;
    console.log('-- 书id',id,'｜章「'+c.title+'」｜段'+i+'（第'+(i+1)+'段）｜正文旧形×'+co+' 新形×'+cn);
    if(t.includes(it.probe))console.log('   正文：'+t);
    v.forEach((s,k)=>{if(s.includes(it.probe)||s.includes(it.o))console.log('   校记['+k+']：'+s);});
   });
  }}
 if(!hit)console.log('!! 未命中');
}
