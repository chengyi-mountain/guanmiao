// 全量总测入口：node chk_all.js
// 一次跑齐十三道校验，任一失败或账目不一致即以非零退出码退出。
const { execFileSync } = require('child_process');
const path = require('path');
const cwd = __dirname;
const steps = [
  ['chk_book.js', '结构无问题'],
  ['audit_now.js', '待办0'],
  ['check_ui.js', '前端判级分布'],
  ['word_audit.js', '不符 0 章'],
  ['q_grade.js', ''],
  ['audit_grades.js', '全部标记都在校记开头'],
  ['chk_doc.js', '文档账目核对全部通过'],
  ['chk_front.js', '前端静态复核全部通过'],
  ['chk_zongmu.js', '总目核对全部通过'],
  ['chk_hujian.js', '互见核对全部通过'],
  ['chk_ph.js', '占位符核对与基线一致'],
  ['chk_ref.js', '内经篇名引称全部可对上本站篇名'],
  ['chk_xj_biao.js', '表体自洽全部通过'],
];
let fail = 0;
const outs = {};
for (const [script, need] of steps) {
  try {
    const out = execFileSync(process.execPath, [path.join(cwd, script)], { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    outs[script] = out;
    const lines = out.trim().split('\n'); let last = lines.slice(-1)[0]; if (script === 'chk_doc.js') last = lines.filter(x => x.startsWith('文档账目核对'))[0] || last; if (script === 'q_grade.js') { const t = lines.filter(x => x.startsWith('合计')); if (t.length) last = t[t.length-1]; } if (script === 'audit_grades.js') { const t = lines.filter(x => x.includes('字段落点')); if (t.length) last = t[0]; }
    const ok = !need || out.includes(need);
    console.log((ok ? 'PASS ' : 'FAIL ') + script.padEnd(16) + (ok ? last : '未见「' + need + '」'));
    if (!ok) fail++;
  } catch (e) { console.log('FAIL ' + script + ' 运行出错：' + (e.message || '').split('\n')[0]); fail++; }
}
// 交叉核对：chk_book 的校记总数须等于 check_ui 的前端合计与 audit_now 合计
const pick = (s, re) => { const m = s.match(re); return m ? m[1] : null; };
const allBook = [...(outs['chk_book.js'] || '').matchAll(/校 (\d+)/g)]; const bookTotal = allBook.length ? allBook[allBook.length-1][1] : null;
const uiTotal = pick(outs['check_ui.js'] || '', /合计 (\d+)/);
const allAudit = [...(outs['audit_now.js'] || '').matchAll(/校(\d+)/g)]; const auditTotal = allAudit.length ? allAudit[allAudit.length-1][1] : null;
const gradeTotal = pick((outs['q_grade.js'] || '').split('\n').filter(x => x.startsWith('合计')).join('\n'), /总(\d+)/);
const vals = [bookTotal, uiTotal, auditTotal, gradeTotal];
if (vals.every(Boolean) && new Set(vals).size === 1) console.log('PASS 账目交叉核对：校记 ' + bookTotal + ' 条四表一致');
else { console.log('FAIL 账目交叉核对：chk_book=' + bookTotal + ' check_ui=' + uiTotal + ' audit_now=' + auditTotal + ' q_grade=' + gradeTotal); fail++; }
console.log(fail ? '总测未通过（' + fail + ' 项）' : '总测全部通过');
process.exit(fail ? 1 : 0);
