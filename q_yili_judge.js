// R96：义理 142 条的「判据实测」——对每条自动抽取 底本「旧形」→「新形」，并在本段正文里数旧形／新形
// 只读数据，不写房。输出 out/_yili_judge.txt 供人工判读。
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'data');
const all = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !/\.bak_|\.bak$|\.orig$/.test(f));
const base = all.filter(f => !/-\d+\.js$/.test(f));
const ch = all.filter(f => /-\d+\.js$/.test(f)).sort((a, b) => (+a.match(/-(\d+)\.js$/)[1]) - (+b.match(/-(\d+)\.js$/)[1]));
const W = {};
for (const f of base.concat(ch)) { try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(W); } catch (e) {} }

const KW = ['义理', '文义', '文气', '于义', '於義', '文意', '语意', '语义'];
const EVID = ['本作', '他本', '校本', '丛刊', '御览', '引作', '宋本', '道藏本', '四库', '王明', '孙校', '慎校', '宝颜堂', '崇文本', '郝', '杨明照', '影印', '旧本', '古本', '别本', '一本', '诸本', '俗本', '元本', '明本'];

function typeOf(s) {
  if (/大夏|群橑/.test(s) && /当作/.test(s)) return 'B';
  if (/订正|改作|径作|径改/.test(s)) return 'A';
  if (/补|阙/.test(s)) return 'C';
  return 'B';
}
const rows = [];
for (const id of Object.keys(W.__BOOKS)) {
  const b = W.__BOOKS[id];
  for (const c of b.chapters || []) {
    const segs = [];
    for (const p of c.paras || []) if (p.v) segs.push(p);
    for (const q of c.couples || []) if (q.v) segs.push(q);
    for (const p of segs) for (const n of p.v) {
      const s = String(n);
      if (!KW.some(k => s.includes(k))) continue;
      if (EVID.some(k => s.includes(k))) continue;
      const grade = (/^［(按|校)·([甲乙丙])］/.exec(s) || [])[2] || (/^〔([甲乙丙])〕/.exec(s) || [])[1] || '—';
      const body = String(typeof p === 'string' ? p : (p.t != null ? p.t : p.w) || '');
      const bodyAll = (c.paras || []).map(x => (x.t || '') + (x.w || '') + (x.g || '')).join('');
      // 抽取 底本「旧」→「新」
      let pairs = [], m;
      const re = /底本(?:原作|此字作|作|此处作|原文作)?「([^」]{1,8})」[^。]{0,80}?(?:当作|订正为|径改|改作|正作|补作|作)「([^」]{1,8})」/g;
      while ((m = re.exec(s))) pairs.push([m[1], m[2]]);
      let verdict = '无抽取';
      if (pairs.length) {
        const [o, nw] = pairs[0];
        const oc = body.split(o).length - 1, nc = body.split(nw).length - 1;
        const ocA = bodyAll.split(o).length - 1, ncA = bodyAll.split(nw).length - 1;
        verdict = '段内 旧' + oc + ' 新' + nc + '｜篇内 旧' + ocA + ' 新' + ncA;
        if (oc === 0 && nc > 0) verdict += ' ★已改（旧形段内绝迹、新形在）';
        else if (oc > 0 && nc === 0) verdict += ' ○未改（旧形仍在）';
        else if (oc > 0 && nc > 0) verdict += ' △两形并存';
        else verdict += ' ？两形皆无（残形，无法实测）';
      }
      rows.push({ id, book: b.title || id, chap: c.title, grade, type: typeOf(s), pairs, verdict, note: s.replace(/\n/g, ' ') });
    }
  }
}
let out = '';
rows.forEach((r, i) => {
  out += '#' + (i + 1) + ' ' + r.book + '｜' + r.chap + '｜级' + r.grade + '｜实测型' + r.type + '\n';
  out += '   抽取：' + (r.pairs.length ? r.pairs.map(p => p[0] + '→' + p[1]).join(' / ') : '（无）') + '｜' + r.verdict + '\n';
  out += '   校记：' + r.note.slice(0, 220) + '\n';
});
const agg = { A: 0, B: 0, C: 0 };
rows.forEach(r => agg[r.type]++);
out = '总 ' + rows.length + ' 条；实测型 ' + JSON.stringify(agg) + '\n\n' + out;
fs.writeFileSync('_yili_judge.txt', out, 'utf8');
console.log('条数=' + rows.length, JSON.stringify(agg));
