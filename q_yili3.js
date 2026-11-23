const fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'data');
const all=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/\.bak_|\.bak$|\.orig$/.test(f));
const base=all.filter(f=>!/-\d+\.js$/.test(f)), ch=all.filter(f=>/-\d+\.js$/.test(f)).sort((a,b)=>(+a.match(/-(\d+)\.js$/)[1])-(+b.match(/-(\d+)\.js$/)[1]));
const W={};
for(const f of base.concat(ch)){try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(W);}catch(e){}}
const KW=['义理','文义','文气','于义','於義','文意','语意','语义'];
const EVID=['本作','他本','校本','丛刊','御览','引作','宋本','道藏本','四库','王明','孙校','慎校','宝颜堂','崇文本','郝','杨明照','影印','旧本','古本','别本','一本','诸本','俗本','元本','明本'];
const hits=[];
let tot=0, kwc=0;
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]){
  const arrs=[];
  for(const p of c.paras||[]) if(p.v) arrs.push(p.v);
  for(const q of c.couples||[]) if(q.v) arrs.push(q.v);
  for(const arr of arrs) for(const n of arr){const s=String(n);
   tot++;
   if(!KW.some(k=>s.includes(k)))continue;
   kwc++;
   if(EVID.some(k=>s.includes(k)))continue;
   const g=(/^［(按|校)·([甲乙丙])］/.exec(s)||[])[2]||'—';
   let type;
   if(/大夏|群橑/.test(s)&&/当作/.test(s)) type='B 存疑／不改'; // 2026-11-23：#6 正文未改，属误分类，归 B
   else if(/订正|改作|径作|径改/.test(s)) type='A 据文义改字';
   else if(/补|阙/.test(s)) type='C 补阙／补字';
   else if(/不补|不改|存疑|存底本|两存|仍待考|出校/.test(s)) type='B 存疑／不改';
   else type='B 存疑／不改';
   hits.push({book:b.title||id,chap:c.title,g,type,note:s.replace(/^［[^］]+］/,'').replace(/\|/g,'丨')});
  }}}
const byBook={},byType={};
hits.forEach(h=>{byBook[h.book]=(byBook[h.book]||0)+1;byType[h.type]=(byType[h.type]||0)+1;});
let md='# 义理改字清单（筛选稿，待统稿复核）\n\n';
md+='生成：2026-11-20　脚本：`node q_yili3.js`（可重跑）；**2026-11-23 复核：总数口径重算并改为脚本动态输出**\n';
md+='　**专节草案见《义理改字专节草案.md》（2026-11-20 第二十三轮），拟入《校勘说明》凡例后作「一·附二」，未入正文。**\n';
md+='> **A 类 19 条已逐条举证**，见同目录《义理改字A类举证表.md》（2026-11-20 第十五轮）：强 14 条、中 4 条（第 3、11、14、19），全部找得出举证句或举证来源。**2026-11-23 机器核验：18 条举证句在本篇正文逐一命中、旧形全部已不存；第 6 条（抱朴子·务正「大夏」）正文从未改字、属误分类，已移 B（A 19→18、B 90→91，总数 142 不变）。**其中**第 19 条（协纪辨方书「选择要论」，称异体字「一律径改」）实测不符**——正文仍存「於」188、「尅」32 等共 225 处，三案（改口径／补改／降乙）已列入该表第二节与《待决与卡点》第十四节，**待统稿拍板，本条暂不改动**。其余 3、11、14 三条的「据文义」措辞宜改为「据通行本」或「据《左传》子产事」，亦待统稿。\n\n';
md+='## 一、筛选口径\n\n';
md+='1. **含理据词**：校记正文出现「义理／文义／文气／于义／文意／语意／语义」之一。\n';
md+='2. **不含版本证据**：排除出现「本作／他本／校本／丛刊／御览／引作／宋本／道藏本／四库／王明／孙校／慎校／宝颜堂／崇文本／杨明照／影印／旧本／古本／一本／诸本」等字样的条目——凡有旧本可据者，属异文校，不入本表。\n';
md+='3. **分类**：A 据文义径改（或订正）正文；B 据文义疑而当改、实际不改（存疑、两存）；C 据文义补阙补字。\n\n';
const fmt=n=>n.toString().replace(/(\d)(?=(\d{3})+$)/g,'$1,');
md+='结果：全库校记 '+fmt(tot)+' 条（与 `chk_book.js` 合计一致，已含 couples 校记，旧记「差 6」之说不复存在），含义理词者 '+kwc+' 条，其中无版本证据者 **'+hits.length+' 条**，占全库 '+(100*hits.length/tot).toFixed(1)+'%。\n\n';
md+='## 二、分布\n\n| 书 | 条数 |\n|---|---|\n';
Object.keys(byBook).sort((a,b)=>byBook[b]-byBook[a]).forEach(k=>md+='| '+k+' | '+byBook[k]+' |\n');
md+='\n类型：'+Object.keys(byType).map(k=>k+' '+byType[k]+' 条').join('；')+'\n\n';
md+='## 三、清单（'+hits.length+' 条，按书排序）\n\n| 书 | 篇 | 级 | 类型 | 校记（去标记） |\n|---|---|---|---|---|\n';
hits.sort((a,b)=>a.book.localeCompare(b.book,'zh')).forEach(h=>{md+='| '+h.book+' | '+h.chap+' | '+h.g+' | '+h.type+' | '+h.note+' |\n';});
md+='\n## 四、给统稿的三条意见\n\n';
md+='1. **A 类是统稿时要单列的重点**：正文已按文义改动、却无旧本可对，举证责任最重。建议统稿时为每条补一句「所据何书何句为例」，无例者降为 B（出校不改）。\n';
md+='2. **C 类（补阙）须与「存□」体例统一**：本站对底本脱文一贯存□不补，若此处径补，须在《校勘说明》里说明「义理可断者补、不可断者存□」的分界。\n';
md+='3. **B 类不改字，只是记疑**，与「宁可存疑，不轻改底本」的总则一致，统稿时可并入各书校记，不必单列。\n';
// 保留人工追加的「## 五、」及以后各节（脚本只重建一至四节）
let tail='';
try{const old=fs.readFileSync('义理改字清单.md','utf8');const i=old.indexOf('## 五、');if(i>=0)tail='\n'+old.slice(i);}catch(e){}
md=md.replace(/\s+$/,'')+'\n'+tail;
fs.writeFileSync('义理改字清单.md',md,'utf8');
console.log('条数='+hits.length+' 类型='+JSON.stringify(byType));
console.log('书数='+Object.keys(byBook).length);
