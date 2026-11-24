// 空校专项扫描：找「称他本作某／某本同」而他本之字与底本一字不差的校记
// 用法：node q_kongxiao.js [--all]
// 只列候选，不改数据。判据：
//   ① 「底本作「B」」与他本「X本作「A」」并存且 A === B → 同字校（他本未提供异文）
//   ② 只称「X本同」而无引字 → 无字可核
//   ③ 底本作「□／●」或记「底本阙」者不算空校（他本提供了实字，属补字）
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const skip = /\.bak_|\.tmp$|\.bak$|\.backup$|\.orig$/;
let files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js') && !skip.test(f));
const base = files.filter(f => !/-\d+\.js$/.test(f));
const chunks = files.filter(f => /-\d+\.js$/.test(f))
  .sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
files = base.concat(chunks);

const W = {};
for (const f of files) {
  try { new Function('window', fs.readFileSync(path.join(dataDir, f), 'utf8'))(W); } catch (e) {}
}
const books = W.__BOOKS || {};

// 外部见证本（排除底本本身与「本站」「此」）
const WIT = '一本|或本|别本|他本|诸本|各本|四库本|四庫本|通行本|丛刊本|叢刊本|宋本|明本|元本|活字本|道藏本|影印本|鲁藩本|寶顏堂本|宝颜堂本|崇文本|慎校本|藏本|敦煌本|帛书[甲乙]?本|郭店本';
// 底本自述：底本作「B」
const reBase = new RegExp('底本[，,]?\\s*(?:原作|作|本作)?[「『]([^」』]{1,16})[」』]', 'g');
// 他本作「A」
const reWit = new RegExp('(' + WIT + ')\\s*(?:亦)?(?:作|本作)[「『]([^」』]{1,16})[」』]', 'g');
// 只称「X本同」（后面不紧跟引字）
const reTong = new RegExp('(' + WIT + ')\\s*(?:亦)?同(?!字|文|例|说)', 'g');

const QUOTE = /[「『]([^」』]{1,16})[」』]/g;
const PLACEHOLDER = /^[□●○◇?？\s\-—＊*（(]|阙|缺|脱/;

const rows = [];
let k = 0;
for (const id of Object.keys(books).sort()) {
  const b = books[id];
  for (const c of (b.chapters || [])) {
    const segs = (c.paras || []).concat(c.couples || []);
    segs.forEach((p, si) => {
      for (const n of (p.v || [])) {
        const hits = [];
        const bases = [];
        let m;
        reBase.lastIndex = 0;
        while ((m = reBase.exec(n))) bases.push(m[1]);
        reWit.lastIndex = 0;
        while ((m = reWit.exec(n))) {
          const wit = m[1], alt = m[2];
          if (!alt || PLACEHOLDER.test(alt)) continue;
          const eq = bases.find(x => x === alt);
          if (eq) hits.push({ kind: '同字校', wit, alt });
        }
        reTong.lastIndex = 0;
        while ((m = reTong.exec(n))) {
          const after = n.slice(m.index + m[0].length, m.index + m[0].length + 3);
          if (/[「『，,。；;]/.test(after)) continue; // 「同，文义…」属训释，跳过
          hits.push({ kind: '无字可核', wit: m[1], alt: '' });
        }
        if (!hits.length) return;
        k++;
        rows.push({ no: k, id, ch: c.title || c.id, si, n, hits });
      }
    });
  }
}

const byKind = {};
for (const r of rows) for (const h of r.hits) byKind[h.kind] = (byKind[h.kind] || 0) + 1;
console.log('候选条数 ' + rows.length + ' ／ 命中项 ' + JSON.stringify(byKind));
console.log('---');
for (const r of rows) {
  console.log(`#${r.no} [${r.id}] ${r.ch} 段${r.si}`);
  for (const h of r.hits) console.log(`   · ${h.kind}｜${h.wit}${h.alt ? '作「' + h.alt + '」＝底本同字' : '（无引字）'}`);
  console.log('   ' + r.n.replace(/\s+/g, ' ').slice(0, 170));
}

// —— 第二判据：以「首引字」为底本读法（条内不称阙／□者）——
const reLead = /^(?:［[^］]*］|〔[^〕]*〕)*[「『]([^」』]{1,30})[」』]/;
const VOID2 = [];
for (const id of Object.keys(books).sort()) {
  const b = books[id];
  for (const c of (b.chapters || [])) {
    const segs = (c.paras || []).concat(c.couples || []);
    segs.forEach((p, si) => {
      for (const n of (p.v || [])) {
        const lm = reLead.exec(n);
        if (!lm) return;
        if (/阙|闕|缺|脱|□|●/.test(n)) return;
        const lead = lm[1];
        let m;
        reWit.lastIndex = 0;
        while ((m = reWit.exec(n))) {
          const alt = m[2];
          if (!alt) continue;
          if (lead.length >= alt.length && lead.includes(alt)) {
            VOID2.push({ id, ch: c.title || c.id, si, wit: m[1], alt, n });
          }
        }
      }
    });
  }
}
console.log('第二判据（首引字）候选 ' + VOID2.length);
for (const r of VOID2) {
  console.log(`  [${r.id}] ${r.ch} 段${r.si}｜${r.wit}作「${r.alt}」`);
  console.log('    ' + r.n.replace(/\s+/g, ' ').slice(0, 150));
}
