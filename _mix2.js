const fs = require('fs'), path = require('path');
const dir = 'data';
const skip = /\.bak_|\.bak$|\.tmp$/;

const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
// 分卷文件形如 daodejing-2.js，须在 base 之后装载（它们依赖 window.__BOOKS 已存在）
const base = all.filter(f => !/-\d+\.[^.]*js$/.test(f));
const split = all.filter(f => /-\d+\.[^.]*js$/.test(f));

const window = {};   // 同一个对象贯穿全部文件
const failed = [];
for (const f of base.concat(split)) {
  try {
    new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(window);
  } catch (e) {
    failed.push(f + ' :: ' + e.message);
  }
}
console.log('装载 base ' + base.length + ' / split ' + split.length + ' / 失败 ' + failed.length);
failed.forEach(x => console.log('  FAIL ' + x));

const B = window.__BOOKS;
console.log('书 ' + Object.keys(B).length);
let nchap = 0, npara = 0;
for (const id of Object.keys(B)) {
  nchap += (B[id].chapters || []).length;
  for (const c of (B[id].chapters || [])) npara += (c.paras || []).length;
}
console.log('篇 ' + nchap + ' / 段 ' + npara);

const ED = /(四部丛刊|铁琴铜剑楼|涵芬楼|影宋|宋本|元本|明本|嘉靖本|顾从德|道藏本|正统道藏|四库本|文渊阁|中华书局本|王弼本|河上公本|傅奕本|范应元本|帛书|郭店|楚简|北大汉简|通行本|今本|旧本|古本|别本|一本|他本|诸本|俗本|馆本|遂州本|景龙|龙兴碑|敦煌本)/;

const rows = [];
for (const id of Object.keys(B).sort()) {
  const b = B[id];
  for (const c of (b.chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp of (c.couples || [])) if (cp.v) arrs.push(cp.v);
    for (const arr of arrs) for (const n of arr) {
      const hits = n.match(new RegExp(ED.source, 'g')) || [];
      const uniq = [...new Set(hits)];
      if (uniq.length >= 2 && /、/.test(n) && /作|读|为/.test(n)) {
        rows.push({ id, book: b.title, chap: c.title, n, uniq });
      }
    }
  }
}

const lines = [];
lines.push('候选总数 ' + rows.length);
const byBook = {};
rows.forEach(r => byBook[r.book] = (byBook[r.book] || 0) + 1);
lines.push('分书 ' + JSON.stringify(byBook));
rows.forEach((r, i) => {
  lines.push('');
  lines.push('【' + (i + 1) + '】' + r.book + '·' + r.chap + '  并引:' + r.uniq.join('|'));
  lines.push(r.n);
});
fs.writeFileSync('_mix2_out.txt', lines.join('\n'), 'utf8');
console.log('候选 ' + rows.length + ' → _mix2_out.txt');

// —— 阴阳别论「肝至悬绝急」逐字码点比对 ——
const CHK = /肝至悬绝/;
const cp = [];
for (const id of Object.keys(B)) {
  for (const c of (B[id].chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp2 of (c.couples || [])) if (cp2.v) arrs.push(cp2.v);
    for (const arr of arrs) for (const n of arr) {
      if (CHK.test(n)) cp.push({ book: B[id].title, chap: c.title, n });
    }
  }
}
console.log('\n=== 阴阳别论条 '+cp.length+' 处 ===');
cp.forEach(x => {
  console.log('--- ' + x.book + '·' + x.chap);
  console.log(x.n);
  // 抽「底本『…』」「通行本作『…』」引号内字串，逐字 dump 码点
  const q = [...x.n.matchAll(/[『「]([^』」]*)[』」]/g)].map(m => m[1]).filter(s => /肝至悬绝|悬绝/.test(s));
  q.forEach((s, k) => {
    console.log('  引' + (k + 1) + ' [' + s + '] len=' + s.length + ' / 码点=' + [...s].length);
    console.log('  码点: ' + [...s].map(ch => ch + '(U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') + ')').join(' '));
  });
});
