// 列出 neijing 中「自称王冰无释／查到无」的校记
const fs = require('fs');
const W = {};
for (const f of ['data/neijing.js','data/neijing-1.js','data/neijing-2.js','data/neijing-3.js','data/neijing-4.js']) {
  if (!fs.existsSync(f)) continue;
  new Function('window', fs.readFileSync(f,'utf8'))(W);
}
const books = Object.values(W.__BOOKS || {});
const re = /(王冰无释|王冰无注|王冰不释|王冰未释|冰无释|查到无|查无|未见王冰|旧注中无|王注无)/;
let out = [];
for (const b of books) {
  if (b.id && !/neijing/.test(b.id)) continue;
  for (const ch of (b.chapters||[])) {
    (ch.paras||[]).forEach((p, i) => {
      (p.v||[]).forEach((v, j) => {
        if (re.test(v)) out.push(`${ch.title}\t段${i}\tv${j}\t${v.replace(/\s+/g,' ')}`);
      });
    });
  }
}
console.log('TOTAL', out.length);
out.forEach((l,k)=>console.log(k+1+'\t'+l));
