// 协纪辨方书：异体字在「正文 t」与「校记 v」两列分别计数
const fs = require('fs');
const files = fs.readdirSync('data').filter(f => f.endsWith('.js') && !/^hujian/.test(f));
const main = files.filter(f => !/-\d+\.js$/.test(f));
const parts = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)/)[1]) - (+b.match(/-(\d+)/)[1]));
const W = {};
for (const f of main.concat(parts)) { try { new Function('window', fs.readFileSync('data/' + f, 'utf8'))(W); } catch (e) {} }
const CH = ['隂', '尅', '於', '鬬', '譌', '揑', '槩', '悮', '録', '様', '壊', '巳'];
const res = {};
for (const c of CH) res[c] = { t: 0, v: 0, g: 0, hits: [] };
const b = W.__BOOKS['xieji'];
for (const c of (b.chapters || [])) {
  for (const p of (c.paras || [])) {
    for (const ch of CH) {
      const n1 = ((p.t || '').split(ch).length - 1);
      if (n1) { res[ch].t += n1; if (res[ch].hits.length < 8) res[ch].hits.push(c.id + '/' + p.t.indexOf(ch) + ':' + String(p.t).slice(Math.max(0, p.t.indexOf(ch) - 14), p.t.indexOf(ch) + 14)); }
      const n2 = ((p.g || '').split(ch).length - 1);
      if (n2) res[ch].g += n2;
      for (const v of (p.v || [])) { const n3 = (String(v).split(ch).length - 1); if (n3) res[ch].v += n3; }
    }
  }
}
for (const ch of CH) {
  console.log(ch + '  正文' + res[ch].t + '  白话' + res[ch].g + '  校记' + res[ch].v);
  res[ch].hits.forEach(h => console.log('    ' + h));
}
