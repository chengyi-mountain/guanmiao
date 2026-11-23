const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
const keys = ['谓六个甲子得三百六十日','此皆真脏脉见之死期','此句总上五段之','所胜者克之，故曰','与十二月配足经之左右相对成两套','牡牝之分，以肝心为阳'];
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  for (const c of (b.chapters || [])) {
    const arrs = [];
    for (const p of (c.paras || [])) if (p.v) arrs.push(p.v);
    for (const cp of (c.couples || [])) if (cp.v) arrs.push(cp.v);
    for (const arr of arrs) for (const x of arr) {
      const s = String(x);
      for (const k of keys) if (s.includes(k)) {
        console.log('@@'+id+'|'+(c.title||'')+'|KEY='+k);
        console.log(s.replace(/[\r\n]+/g,'⏎'));
        console.log('');
      }
    }
  }
}
