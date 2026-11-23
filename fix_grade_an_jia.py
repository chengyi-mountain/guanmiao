# -*- coding: utf-8 -*-
"""［按·甲］降级预备脚本（默认 dry-run，不写盘）

用法：
  python fix_grade_an_jia.py            # 只报告，不改文件
  python fix_grade_an_jia.py --apply    # 真改：改前留 .bak_grade_<时分>

判据（JS 端 audit_an_jia_keys.js 实现，与《校记分级说明》第五节一致）：
条内不含任何旧本／旧注／字书之名者，其「按·甲」属标错，应降「按·乙」。
键＝「［按·甲］」之后 12 字；每个键全库须恰好命中 1 次，共 33 条，否则 abort。
"""
import io, os, subprocess, sys, time, shutil

APPLY = '--apply' in sys.argv
skip = ('bak_', '.bak', '.orig')

out = subprocess.run(['node', 'audit_an_jia_keys.js'], capture_output=True, text=True, encoding='utf-8').stdout
keys = [l[2:].split('|', 2)[2][:12] for l in out.splitlines() if l.startswith('@@')]
print('JS 端键数 %d（预期 33）' % len(keys))
if len(keys) != 33:
    sys.exit(1)

d = 'data'
files = [f for f in sorted(os.listdir(d)) if f.endswith('.js') and not any(s in f for s in skip)]
texts = {f: io.open(os.path.join(d, f), encoding='utf-8').read() for f in files}

hits = []
for k in keys:
    probe = '［按·甲］' + k
    found = [(f, texts[f].find(probe)) for f in files if probe in texts[f]]
    total = sum(texts[f].count(probe) for f, _ in found)
    if total == 1:
        hits.append((found[0][0], found[0][1], k))
    else:
        print('⚠ 键「%s」全库命中 %d 次（文件 %s）' % (k, total, [f for f, _ in found]))

print('唯一命中 %d 处（预期 33）' % len(hits))
if len(hits) != 33:
    print('abort（未写盘）')
    sys.exit(1)

for f, pos, k in hits:
    print('   ' + f + '  ' + texts[f][pos:pos + 60].replace('\n', ' '))

if not APPLY:
    print('\n[dry-run] 未修改任何文件。加 --apply 才写盘。')
    sys.exit(0)

stamp = time.strftime('%H%M')
total = 0
for f in sorted({h[0] for h in hits}):
    p = os.path.join(d, f)
    s = io.open(p, encoding='utf-8').read()
    for pos in sorted([h[1] for h in hits if h[0] == f], reverse=True):
        assert s[pos:pos + 5] == '［按·甲］'
        s = s[:pos] + '［按·乙］' + s[pos + 5:]
        total += 1
    shutil.copyfile(p, p + '.bak_grade_' + stamp)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('\n已改 %d 条，备份 .bak_grade_%s' % (total, stamp))
print('后续必跑：node chk_book.js（应 甲 601／乙 7717）→ node check_ui.js → node audit_grades.js')
