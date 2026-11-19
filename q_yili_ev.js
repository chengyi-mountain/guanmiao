// 为《义理改字清单》A 类 19 条找「所据何句为例」：打印命中段及前后各两段
const fs = require('fs');
const files = fs.readdirSync('data').filter(f => f.endsWith('.js') && !/^hujian/.test(f));
const main = files.filter(f => !/-\d+\.js$/.test(f));
const parts = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)/)[1]) - (+b.match(/-(\d+)/)[1]));
const W = {};
for (const f of main.concat(parts)) { try { new Function('window', fs.readFileSync('data/' + f, 'utf8'))(W); } catch (e) {} }
const Q = [
  ['baopuzi', '虱'],
  ['baopuzi', '齏粉'],
  ['baopuzi', '郑侨'],
  ['baopuzi', '赅宇宙'],
  ['baopuzi', '庶绩咸'],
  ['baopuzi', '大厦凌霄'],
  ['baopuzi', '委以案劾'],
  ['neijing', '冬阴夏阳'],
  ['neijing', '既明其升'],
  ['lingshu', '微急'],
  ['lingshu', '眴眴'],
  ['lingshu', '不能俯'],
  ['lingshu', '以遏之'],
  ['lingshu', '善哕'],
  ['lingshu', '大骨及肥者'],
  ['laolao', '冷食伤肺'],
  ['xieji', '艮为犬'],
  ['xieji', '巳辛丁乙'],
  ['xieji', '隂'],
];
for (const [bid, kw] of Q) {
  const b = (W.__BOOKS || {})[bid];
  console.log('\n########## ' + bid + ' :: ' + kw + '  (书=' + (b ? b.title : '缺') + ')');
  if (!b) continue;
  for (const c of (b.chapters || [])) {
    const ps = c.paras || [];
    for (let i = 0; i < ps.length; i++) {
      if (!(ps[i].t || '').includes(kw)) continue;
      console.log('--- 篇 ' + c.id + ' ' + c.title + ' 段' + (i + 1));
      for (let k = Math.max(0, i - 2); k <= Math.min(ps.length - 1, i + 2); k++) {
        const t = String(ps[k].t).replace(/\n/g, ' ');
        console.log((k === i ? '>> ' : '   ') + '[' + (k + 1) + '] ' + t.slice(0, 320));
        if (ps[k].v) ps[k].v.forEach(n => console.log('     v: ' + String(n).slice(0, 260)));
      }
      break;
    }
  }
}
