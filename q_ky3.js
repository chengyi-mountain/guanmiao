// 空校第三遍：条内称「X本作『A』」，而 A 已见于本条正文（即正文已作 A），且条内不称阙／不改补
// 此类＝他本与本站正文同字，校记失去校的对象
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

const WIT = '一本|或本|别本|他本|诸本|各本|四库本|四庫本|通行本|丛刊本|叢刊本|宋本|明本|元本|藏本|敦煌本|帛书[甲乙]?本|郭店本|鲁藩本|寶顏堂本|宝颜堂本|崇文本|慎校本|碑本';
const re = new RegExp('(' + WIT + ')(?:亦)?(?:作|本作)[「『]([^」』]{1,16})[」』]', 'g');
const BAD = /底本|原作|阙|闕|缺|脱|□|●|据补|据改|据正|补作|径改|当据/;

let n = 0;
const rows = [];
for (const id of Object.keys(B).sort()) {
  const b = B[id];
  for (const c of (b.chapters || [])) {
    const segs = (c.paras || []).concat(c.couples || []);
    segs.forEach((p, si) => {
      const body = p.t || p.w || '';
      for (const note of (p.v || [])) {
        if (BAD.test(note)) continue;
        let m;
        re.lastIndex = 0;
        while ((m = re.exec(note))) {
          const alt = m[2];
          if (!alt) continue;
          if (body.includes(alt)) {
            n++;
            rows.push({ no: n, id, ch: c.title || c.id, si, wit: m[1], alt, note });
            break;
          }
        }
      }
    });
  }
}
console.log('候选 ' + n);
for (const r of rows) {
  console.log(`#${r.no} [${r.id}] ${r.ch} 段${r.si}｜${r.wit}作「${r.alt}」（正文已同）`);
  console.log('  ' + r.note.replace(/\s+/g, ' ').slice(0, 180));
}
