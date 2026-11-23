// 输出 33 条「按·甲」降级目标的判别键：node audit_an_jia.js 的机器版
// 键＝「［按·甲］」之后 30 字，唯一标识该条
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
let files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }
const CITE = /本|校|注|疏|碑|抄|史|说文|释|笺|正义|集解/;
const out = [];
for (const id of Object.keys(W.__BOOKS).sort()) {
  const b = W.__BOOKS[id];
  for (const c of (b.chapters || [])) {
    for (const p of (c.paras || [])) for (const n of (p.v || [])) {
      if (!/［按·甲］/.test(n) || CITE.test(n)) continue;
      out.push(id + '|' + c.title + '|' + n.replace('［按·甲］', '').slice(0, 12));
    }
    for (const cp of (c.couples || [])) for (const n of (cp.v || [])) {
      if (!/［按·甲］/.test(n) || CITE.test(n)) continue;
      out.push(id + '|' + c.title + '|' + n.replace('［按·甲］', '').slice(0, 12));
    }
  }
}
for (const k of out) console.log('@@' + k);
console.log('共 ' + out.length + ' 条');

