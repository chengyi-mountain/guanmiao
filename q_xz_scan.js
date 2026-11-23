// 全库「改字校记 ↔ 本段正文」一致性机核
// 做法：把 8,833 条校记逐条取引号内字串（首引＝旧形候选，末引＝新形候选），
// 回检该段正文（paras[].t / couples[].t），按校记动词强弱判四类：
//   OK      强主张，旧形不在正文、新形在正文（改字已落实）
//   A       强主张，旧形仍在正文、新形不在（按语说改了，正文没改）
//   B       强主张，旧新皆在（可能另有所指，须人文核）
//   C       强/弱主张，旧新皆不在本段正文（引文与正文不符，须人文核）
const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}

const STRONG=/径改|径作|已改|据正|订正|正之|改作|改为|据改|据订|从义改|已正|已删|径删/;
const SOFT=/当作|当为|当是|宜作|应作|疑作|补作|补为|宜补|当补/;
const NOTDONE=/未改|不改|仍作|仍其旧|存底本|从底本|不敢|未敢|未从|姑存|不出校|阙疑|未补|存疑|仍存/;
const Q=/「([^「」]{1,10})」/g;

const out=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const groups=[['p',c.paras||[],'t'],['c',c.couples||[],'c']];
  for(const [,arr,tk] of groups) for(const p of arr){
   const t=String(p[tk]||'');
   const notes=(p.v&&p.v.length)?p.v:(p.c&&typeof p.c==='string'?[p.c]:[]);
   for(const n of notes){
    const s=String(n);
    const qs=[]; let m; Q.lastIndex=0;
    while((m=Q.exec(s))) qs.push(m[1]);
    if(qs.length<1) continue;
    const lvl=(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—';
    const strong=STRONG.test(s), soft=SOFT.test(s);
    if(!strong&&!soft) continue;
    if(NOTDONE.test(s)) continue;
    const oldq=qs[0], newq=qs[qs.length-1];
    if(qs.length===1&&!strong) continue;
    const oIn=t.includes(oldq), nIn=newq&&newq!==oldq&&t.includes(newq);
    let cls;
    if(strong){
      if(!oIn&&nIn) cls='OK';
      else if(oIn&&!nIn) cls='A';
      else if(oIn&&nIn) cls='B';
      else cls='C';
    }else{
      if(nIn&&!oIn) cls='OK';
      else if(!oIn&&!nIn) cls='C';
      else cls=null; // 软主张且新旧对照正常，不计
    }
    if(!cls) continue;
    out.push({book:b.title||id,chap:c.title,lvl,cls,strong:strong?1:0,oldq,newq,note:s.slice(0,150),t:t.slice(0,60)});
   }}
  }
}
const cnt={};for(const r of out) cnt[r.cls]=(cnt[r.cls]||0)+1;
console.log('候选校记',out.length,JSON.stringify(cnt));
fs.writeFileSync('_xz_scan.json',JSON.stringify(out,null,0));
for(const cls of ['A','C','B']){
 const rows=out.filter(r=>r.cls===cls);
 console.log('\n==== '+cls+' '+rows.length+' ====');
 for(const r of rows.slice(0,cls==='B'?12:200)) console.log(cls,'|',r.book,'·',r.chap,'|',r.lvl,'| 旧:',r.oldq,'新:',r.newq,'|',r.note);
}
