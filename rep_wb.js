// 文白一致性「只读报告」（R188 立，报告级，不进 chk_all、不判 PASS／FAIL）
// 用法：node rep_wb.js  → 输出《文白比对_只读报告.md》与终端摘要
// 规则 A：译文 g 中「」引文（去标点空白后 ≥4 字）不见于本段正文 t —— 疑引文脱字／漏改
// 规则 B：正文 t 中连续 ≥2 字的「卦名／支名」串，译文 g 中不见同串 —— 疑术语未落译文（协纪类表尤易漏）
// 规则 B'：译文 g 中连续 ≥2 字的卦支名串，正文 t 中不见同串 —— 疑译文增字／异名
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
const W = {};
for (const f of base.concat(chunks)) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) { console.log('装载失败 ' + f); } }

const strip = s => s.replace(/[，。、；：？！「」『』（）《》〔〕［］…—－\s,.()"'"]/g, '');
const GUA = '乾兌離震巽坎艮坤';
const ZHI = '子丑寅卯辰巳午未申酉戌亥';
const isGuaZhi = c => GUA.includes(c) || ZHI.includes(c);

function runs(str, ok) {
  const out = []; let cur = '';
  for (const c of str) {
    if (ok(c)) { cur += c; }
    else { if (cur.length >= 2) out.push(cur); cur = ''; }
  }
  if (cur.length >= 2) out.push(cur);
  return out;
}

const hits = { A: [], B: [], B2: [] };
let paras = 0, withG = 0;
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  const bn = b.title || b.name || id;
  for (const c of (b.chapters || [])) {
    for (const p of (c.paras || [])) {
      paras++;
      if (!p.g || !p.t) continue;
      withG++;
      const tN = strip(p.t), gN = strip(p.g);
      // A：引文片段
      const quo = [...p.g.matchAll(/「([^」]{1,60})」/g)].map(m => strip(m[1])).filter(x => x.length >= 4);
      for (const q of quo) if (!tN.includes(q)) hits.A.push([bn, c.title, q.slice(0, 24)]);
      // B：正文有、译文无
      for (const r of runs(p.t, isGuaZhi)) if (!gN.includes(r)) hits.B.push([bn, c.title, r]);
      // B'：译文有、正文无
      for (const r of runs(p.g, isGuaZhi)) if (!tN.includes(r)) hits.B2.push([bn, c.title, r]);
    }
  }
}
const uniq = a => { const s = new Set(); return a.filter(x => { const k = x.join('|'); if (s.has(k)) return false; s.add(k); return true; }); };
const A = uniq(hits.A), B = uniq(hits.B), B2 = uniq(hits.B2);
const cap = 60;
const lines = [];
lines.push('# 文白比对·只读报告（报告级，不判 PASS／FAIL）\n');
lines.push('本报告由 `rep_wb.js` 生成，**不进 `chk_all` 十三道、不改 D7 触发句、不动任何数据**。用途：先量误报率，D7 后再议是否升格为第 14 道。\n');
lines.push('## 口径\n');
lines.push('- **规则 A**：译文 `g` 中 `「…」` 引文（去标点空白后 ≥4 字）不见于本段正文 `t`。白话译可引成语／书名／他书文句，**天然有误报**，故此条只作线索。');
lines.push('- **规则 B**：正文 `t` 中连续 ≥2 字的卦名／支名串，译文 `g` 中无同串 —— 疑术语未落译文（协纪表体类最易漏）。');
lines.push('- **规则 B′**：译文 `g` 中有、正文 `t` 中无的同类串 —— 疑译文增字或异名。\n');
lines.push('## 总量\n');
lines.push(`- 扫描段落 ${paras} 段，其中**有译文**者 ${withG} 段（无译文的段不参与）。`);
lines.push(`- 规则 A 可疑 **${A.length}** 条（去重后）；规则 B **${B.length}** 条；规则 B′ **${B2.length}** 条。`);
lines.push(`- 按书分布：` + ['A', 'B', 'B2'].map(k => k + ' ' + ({ A, B, B2 }[k].length ? [...new Set({ A, B, B2 }[k].map(x => x[0]))].map(n => n + ' ' + { A, B, B2 }[k].filter(y => y[0] === n).length).join('、') : '—')).join('；'));
lines.push('\n## 抽样（每种各前 ' + cap + ' 条，供人工判误报）\n');
for (const [k, arr] of [['A', A], ['B', B], ['B′', B2]]) {
  lines.push(`### 规则 ${k}（${arr.length} 条，示前 ${Math.min(cap, arr.length)} 条）\n`);
  lines.push('| 书 | 篇 | 串／引文 |\n|---|---|---|');
  for (const x of arr.slice(0, cap)) lines.push(`| ${x[0]} | ${x[1]} | ${x[2]} |`);
  lines.push('');
}
lines.push('## 判读说明\n');
lines.push('- 本报告**不宣称**「文白不一已查清」；它只把可疑点列出来，真命中与误报须人工判。');
lines.push('- 若日后升格为第 14 道，建议**只收窄到规则 B**（术语串），且先定误报率阈值；规则 A 宜留人工。');
fs.writeFileSync(path.join(__dirname, '文白比对_只读报告.md'), lines.join('\n') + '\n');
console.log(`段落 ${paras}／有译文 ${withG}；A ${A.length}；B ${B.length}；B′ ${B2.length}；已写 文白比对_只读报告.md`);
