const fs = require('fs');
const files = fs.readdirSync('data').filter(f => f.endsWith('.js') && !/^hujian/.test(f));
const main = files.filter(f => !/-\d+\.js$/.test(f));
const parts = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)/)[1]) - (+b.match(/-(\d+)/)[1]));
const W = {};
for (const f of main.concat(parts)) { try { new Function('window', fs.readFileSync('data/' + f, 'utf8'))(W); } catch (e) {} }
function find(bid, kw, ctx) {
  const b = W.__BOOKS[bid];
  console.log('\n#### ' + bid + ' ' + kw);
  let hit = 0;
  for (const c of (b.chapters || [])) {
    const ps = c.paras || [];
    for (let i = 0; i < ps.length; i++) {
      if (!(ps[i].t || '').includes(kw)) continue;
      hit++;
      console.log('篇 ' + c.id + ' ' + c.title + ' 段' + (i + 1));
      for (let k = Math.max(0, i - (ctx || 1)); k <= Math.min(ps.length - 1, i + (ctx || 1)); k++) {
        console.log((k === i ? '>> ' : '   ') + '[' + (k + 1) + '] ' + String(ps[k].t).slice(0, 400));
        if (ps[k].v) ps[k].v.forEach(n => console.log('     v: ' + String(n).slice(0, 240)));
      }
      if (hit > 2) return;
    }
  }
  if (!hit) console.log('（无命中）');
}
find('baopuzi', '凌霄', 1);
find('baopuzi', '大夏', 1);
find('xieji', '月德合', 2);
find('xieji', '巳辛', 2);
find('xieji', '己辛', 2);
find('xieji', '二六十月', 2);
const s = fs.readFileSync('data/xieji.js', 'utf8');
for (const ch of ['隂', '尅', '於', '鬬', '譌', '揑', '槩', '悮', '録', '様', '壊']) {
  const n = (s.match(new RegExp(ch, 'g')) || []).length;
  console.log('剩余异体 ' + ch + ' : ' + n);
}
