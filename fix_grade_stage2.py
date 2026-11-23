# -*- coding: utf-8 -*-
"""按「外证核验表」处置：25 条降乙，8 条暂留甲（待补注）。

留甲（强证，待补注后仍甲）：33 条编号 4、5、6、7、8、9、10、12
降乙：其余 25 条。

用法：python fix_grade_stage2.py        # dry-run
     python fix_grade_stage2.py --apply  # 写盘，留 .bak_g2_<时分>
"""
import io, os, subprocess, sys, time, shutil

APPLY = '--apply' in sys.argv
KEEP = {4, 5, 6, 7, 8, 9, 10, 12}

out = subprocess.run(['node', 'q_an_jia_list.js'], capture_output=True, text=True, encoding='utf-8').stdout
items = []
for line in out.splitlines():
    if line.startswith('@@'):
        p = line[2:].split('|', 3)
        n, bid, title, text = int(p[0]), p[1], p[2], p[3]
        text = text.replace('⏎', '')
        items.append((n, bid, title, text))
print('解析 %d 条（应 33）' % len(items))
if len(items) != 33:
    sys.exit(1)

keys = [(n, t.split('［按·甲］', 1)[1][:12]) for n, bid, ti, t in items if n not in KEEP]
print('降乙 %d 条（应 25），留甲 %d 条' % (len(keys), 33 - len(keys)))
if len(keys) != 25:
    sys.exit(1)

d = 'data'
skip = ('bak_', '.bak', '.orig')
files = [f for f in sorted(os.listdir(d)) if f.endswith('.js') and not any(s in f for s in skip)]
texts = {f: io.open(os.path.join(d, f), encoding='utf-8').read() for f in files}

hits = []
for n, k in keys:
    probe = '［按·甲］' + k
    found = [(f, texts[f].find(probe)) for f in files if probe in texts[f]]
    total = sum(texts[f].count(probe) for f, _ in found)
    if total != 1:
        print('⚠ #%d 键「%s」命中 %d 次，abort' % (n, k, total))
        sys.exit(1)
    hits.append((n, found[0][0], found[0][1], k))

print('唯一命中 %d 处' % len(hits))
for n, f, pos, k in hits:
    print('   #%d %s  %s' % (n, f, texts[f][pos:pos + 40].replace('\n', ' ')))

if not APPLY:
    print('\n[dry-run] 未写盘。加 --apply 执行。')
    sys.exit(0)

stamp = time.strftime('%H%M')
for f in sorted({h[1] for h in hits}):
    p = os.path.join(d, f)
    s = io.open(p, encoding='utf-8').read()
    for pos in sorted([h[2] for h in hits if h[1] == f], reverse=True):
        assert s[pos:pos + 5] == '［按·甲］'
        s = s[:pos] + '［按·乙］' + s[pos + 5:]
    shutil.copyfile(p, p + '.bak_g2_' + stamp)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('已改 %d 条，备份 .bak_g2_%s' % (len(hits), stamp))
print('必跑：node chk_book.js（应 甲 609／乙 7,709）→ node check_ui.js（应 609／7,722／502）→ node audit_grades.js')
