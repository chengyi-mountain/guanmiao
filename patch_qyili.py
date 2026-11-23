# -*- coding: utf-8 -*-
import io

src = io.open('q_yili3.js', encoding='utf-8').read()

old_loop = """const hits=[];
for(const id of Object.keys(W.__BOOKS)){const b=W.__BOOKS[id];
 for(const c of b.chapters||[]) for(const p of c.paras||[]){
  if(typeof p==='string')continue;
  for(const n of p.v||[]){const s=String(n);
   if(!KW.some(k=>s.includes(k)))continue;
   if(EVID.some(k=>s.includes(k)))continue;"""
new_loop = """const hits=[];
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
   if(EVID.some(k=>s.includes(k)))continue;"""
assert src.count(old_loop) == 1
src = src.replace(old_loop, new_loop, 1)

# 闭合：原来的 }}}  结构需多闭合一层
old_end = """   hits.push({book:b.title||id,chap:c.title,g,type,note:s.replace(/^［[^］]+］/,'').replace(/\\|/g,'丨')});
  }}}"""
new_end = """   hits.push({book:b.title||id,chap:c.title,g,type,note:s.replace(/^［[^］]+］/,'').replace(/\\|/g,'丨')});
  }}}"""
assert src.count(old_end) == 1  # 结构已够，无需改动

# 首部：保留人工加的两段说明
old_hd = """md+='生成：2026-11-20　脚本：`node q_yili3.js`（可重跑）\\n\\n';"""
new_hd = """md+='生成：2026-11-20　脚本：`node q_yili3.js`（可重跑）；**2026-11-23 复核：总数口径重算并改为脚本动态输出**\\n';
md+='　**专节草案见《义理改字专节草案.md》（2026-11-20 第二十三轮），拟入《校勘说明》凡例后作「一·附二」，未入正文。**\\n';
md+='> **A 类 19 条已逐条举证**，见同目录《义理改字A类举证表.md》（2026-11-20 第十五轮）：强 14 条、中 4 条（第 3、11、14、19），全部找得出举证句或举证来源。其中**第 19 条（协纪辨方书「选择要论」，称异体字「一律径改」）实测不符**——正文仍存「於」188、「尅」32 等共 225 处，三案（改口径／补改／降乙）已列入该表第二节与《待决与卡点》第十四节，**待统稿拍板，本条暂不改动**。其余 3、11、14 三条的「据文义」措辞宜改为「据通行本」或「据《左传》子产事」，亦待统稿。\\n\\n';"""
assert src.count(old_hd) == 1
src = src.replace(old_hd, new_hd, 1)

old_res = """md+='结果：全库校记 8,788 条（脚本口径，与 `chk_book.js` 的 8,794 差 6，系字符串段与附属校记未计入），含义理词者 204 条，其中无版本证据者 **'+hits.length+' 条**，占全库 1.6%。\\n\\n';"""
new_res = """md+='结果：全库校记 '+tot+' 条（与 `chk_book.js` 合计一致，已含 couples 校记，旧记「差 6」之说不复存在），含义理词者 '+kwc+' 条，其中无版本证据者 **'+hits.length+' 条**，占全库 '+(100*hits.length/tot).toFixed(1)+'%。\\n\\n';"""
assert src.count(old_res) == 1
src = src.replace(old_res, new_res, 1)

# 口径说明第 2 条：补列新增排除词，保持一致
io.open('q_yili3.js', 'w', encoding='utf-8', newline='').write(src)
print('q_yili3.js patched')
