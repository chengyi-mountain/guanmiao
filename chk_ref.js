// 校记引内经篇名核对：node chk_ref.js
// 校记里常见「见《素问·阴阳应象大论》」「《灵枢·终始》」这类指篇的引称。
// 此前从未校过：篇名写错一个字，读者按名索篇根本找不到，而全库校验不报。
// 本器只核「素问／灵枢 + ·篇名」这一种可机核的形制；外部书名（《淮南子》《甲乙经》等）
// 与本站篇名之外的古籍一律不管。异体归一：藏↔脏、藏府↔脏腑、府↔腑，篇名末「篇/论」可省。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.orig$/;
const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = all.filter(f => !/-\d+\.js$/.test(f));
const chunks = all.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
const W = {};
for (const f of base.concat(chunks)) new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W);
const B = W.__BOOKS;

const norm = s => s.replace(/[·・]/g, '').replace(/藏/g, '脏').replace(/府/g, '腑').replace(/篇$/, '').replace(/论$/, '');
const titles = { 素问: new Set(), 灵枢: new Set() };
B.neijing.chapters.forEach(c => { titles.素问.add(norm(c.title)); titles.素问.add(norm(c.title) + '论'); });
B.lingshu.chapters.forEach(c => { const t = c.title.replace(/第[一二三四五六七八九十百]+$/g, ''); titles.灵枢.add(norm(t)); titles.灵枢.add(norm(t) + '论'); });

let n = 0; const bad = []; const seen = {}; const names = new Set();
for (const id in B) for (const c of B[id].chapters) for (const p of (c.paras || []).concat(c.couples || [])) for (const x of (p.v || [])) {
  for (const m of x.matchAll(/《(素问|灵枢)[·・]([^》]{2,16})》/g)) {
    n++;
    const book = m[1], name = m[2]; names.add(book + '·' + name);
    if (!titles[book].has(norm(name))) {
      const key = book + '·' + name;
      if (!seen[key]) { seen[key] = 0; bad.push(key + '（' + id + '/' + c.id + '）'); }
      seen[key]++;
    }
  }
}
console.log('校记引内经篇名 ' + n + ' 处（去重 ' + names.size + ' 种篇名被引）');
if (bad.length) { bad.forEach(x => console.log('篇名未见于本站：' + x)); }
console.log(bad.length ? '内经篇名引称不符 ' + bad.length + ' 种' : '内经篇名引称全部可对上本站篇名');
process.exit(bad.length ? 1 : 0);
