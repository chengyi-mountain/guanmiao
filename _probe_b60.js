const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
function book(t){for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];if((b.title||id)===t||id===t)return b;}return null;}
function chap(b,re){if(!(re instanceof RegExp))re=new RegExp(re);for(const c of b.chapters||[])if(re.test(c.title))return c;return null;}
function body(c){let s='';for(const p of c.paras||[])if(p.t)s+=p.t+'\n';for(const q of c.couples||[])if(q.t)s+=q.t+'\n';return s;}
const T=[['抱朴子·讥惑第二十六',['振槁','危']],
['抱朴子·博喻第三十八',['尸彳乔','扌卢','望舒','鼻']],
['抱朴子·广譬第三十九',['亿仞','百寻','万仞','千寻']],
['黄帝内经·本病论',['不会符','不合德']],
['抱朴子·金丹第四',['何独得尔','何独得耳']],
['黄帝内经·灵枢·五音五味第六十五',['唇口不荣','唇口内荣']],
['黄帝内经·灵枢·百病始生第六十六',['其病时息','大经乃代']],
['黄帝内经·灵枢·论疾诊尺第七十四',['当夺血','当本血']],
['太乙金华宗旨·附录一 · 谭长真宗旨垂示',['收拾文人','收抬文人']],
['天隐子·斋戒第四',['蔬茹','蔬茄']]];
for(const [bt,keys] of T){
  const b=book(bt.split('·')[0]); if(!b){console.log('无书 '+bt);continue;}
  const rest=bt.split('·').slice(1).join('·');
  const c=chap(b,new RegExp(rest.replace(/[*+?^${}()|[\]\\]/g,'\\$&')));
  if(!c){console.log('无篇 '+bt);continue;}
  const B=body(c);
  console.log('\n=== '+bt);
  for(const k of keys){const i=B.indexOf(k);console.log('  ['+k+'] '+(i<0?'缺':('在 → '+B.slice(Math.max(0,i-26),i+30).replace(/\n/g,' / '))));}
}
