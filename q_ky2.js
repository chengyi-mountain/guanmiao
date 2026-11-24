// 空校第二遍：条内称「X本作『A』」而全条不交代底本读法者（机器判不了，须人工过）
const fs = require('fs');
const path = require('path');
const dataDir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$/;
let files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chs = files.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chs);
const W = {};
for (const f of files) { try { new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(W); } catch (e) {} }
const B = W.__BOOKS || {};

const WIT = '一本|或本|别本|他本|诸本|各本|四库本|四庫本|通行本|丛刊本|叢刊本|宋本|明本|元本|藏本|敦煌本|帛书[甲乙]?本|郭店本|鲁藩本|寶顏堂本|宝颜堂本|崇文本|慎校本|石刻本|碑本';
const re = new RegExp('(' + WIT + ')(?:亦)?(?:作|本作)[「『]([^」』]{1,16})[」』]', 'g');

let n = 0;
const rows = [];
for (const id of Object.keys(B).sort()) {
  const b = B[id];
  for (const c of (b.chapters || [])) {
    const segs = (c.paras || []).concat(c.couples || []);
    segs.forEach((p, si) => {
      for (const note of (p.v || [])) {
        if (/底本|原作/.test(note)) continue; // 已交代底本，归第一遍
        re.lastIndex = 0;
        const m = re.exec(note);
        if (!m) continue;
        n++;
        rows.push({ no: n, id, ch: c.title || c.id, si, wit: m[1], alt: m[2], note });
      }
    });
  }
}
console.log('候选 ' + n);
for (const r of rows) {
  console.log(`#${r.no} [${r.id}] ${r.ch} 段${r.si}｜${r.wit}作「${r.alt}」`);
  console.log('  ' + r.note.replace(/\s+/g, ' ').slice(0, 180));
}
