const fs=require('fs'),path=require('path');
const DATA=path.join(__dirname,'data');
const skip=/\.bak_|\.tmp$|\.orig$/;
const files=fs.readdirSync(DATA).filter(f=>f.endsWith('.js')&&!skip.test(f)&&f!=='hujian.js');
const base=files.filter(f=>!/-\d+\.js$/.test(f));
const chunks=files.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>+a.match(/-(\d+)\.js$/)[1]-+b.match(/-(\d+)\.js$/)[1]);
const W={};
for(const f of base.concat(chunks)){try{new Function('window',fs.readFileSync(path.join(DATA,f),'utf8'))(W)}catch(e){}}
const B=W.__BOOKS||{};
const GROUPS=[["叩齿",["叩齿","啄齿","击齿"]],["咽津",["咽津","吞津","咽唾","漱津","咽液"]],["握固",["握固","握拳"]],
["存思",["存思","存想","存神","观想"]],["胎息",["胎息","闭气","龟息"]],["行气",["行气","服气","炼气","运气"]],
["导引",["导引","道引","按摩","按跷"]],["辟谷",["辟谷","却谷","断谷","休粮"]],["守一",["守一","抱一","守中"]],
["内视",["内视","内观","返观"]],["调息",["调息","数息","随息"]],["房中",["房中","御女","还精"]],["服食",["服食","服饵","饵药"]],
["沐浴",["沐浴","浴身","澡浴"]],["食气",["食气","采气","餐霞"]],["周天",["周天","河车","运转"]],["三尸",["三尸","三彭","庚申"]],
["五牙",["五牙","五牙气","五方气"]],["六字气",["六字","嘘呬","呵呼"]],["守庚申",["守庚申","庚申日"]]];
const out=[];
for(const [name,alts] of GROUPS){
  let total=0; const books=new Set(); const chaps=new Set(); const hits=[];
  for(const bid of Object.keys(B)){
    const bk=B[bid];
    for(const ch of (bk.chapters||[])){
      let t=''; for(const p of (ch.paras||[])) t+=(typeof p==='string'?p:(p.t||''));
      for(const c of (ch.couples||[])) t+=(c.w||'');
      for(const a of alts){
        const n=t.split(a).length-1;
        if(n>0){total+=n;books.add(bid);chaps.add(bid+'|'+ch.id);
          if(hits.length<3){const i=t.indexOf(a);hits.push(a+'@'+(bk.title||bid)+'/'+(ch.title||ch.id)+':'+t.substr(Math.max(0,i-6),22).replace(/\n/g,' '));}}
      }
    }
  }
  out.push({name,alts,total,books:books.size,chaps:chaps.size,hit:hits});
}
fs.writeFileSync('_grp.json',JSON.stringify(out,null,0));
for(const r of out) console.log(r.name+' | 次'+r.total+' | 书'+r.books+' | 篇'+r.chaps+' | '+r.hit.slice(0,2).join(' // '));
