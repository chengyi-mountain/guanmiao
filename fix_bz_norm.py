# -*- coding: utf-8 -*-
# 七条补注成文体例统一（四处微调）
import io, sys, time, shutil

APPLY = '--apply' in sys.argv
EDITS = [
    # (file, old, new, label)
    ('data/neijing.js', '旧注：王冰注云『十日，谓', '旧注：王冰云『十日，谓', '六节藏象 去重复「注」'),
    ('data/neijing.js', '旧注（原注逐脏分释）：王冰于', '旧注：王冰于', '平人气象 前缀统一'),
    ('data/lingshu.js', '按语「牡牝」一目自原文推得，旧注未及此目。', '按语「牡牝」一目自原文推得，旧注诸家未及此目。', '顺气 旧注→旧注诸家'),
    ('data/lingshu.js', '以其皆为阳也……所谓阳明者', '以其皆为阳也（节引）……所谓阳明者', '阴阳系日月 标节引'),
]

# 先全库唯一性检查
files = {}
for f in ('data/neijing.js', 'data/lingshu.js'):
    files[f] = io.open(f, encoding='utf-8').read()

ok = True
for f, old, new, label in EDITS:
    c = files[f].count(old)
    print('%-24s %-9s 命中 %d' % (label, f, c))
    if c != 1:
        ok = False
if not ok:
    print('ABORT：有锚点非唯一')
    sys.exit(1)

if APPLY:
    stamp = time.strftime('%H%M')
    for f in files:
        shutil.copy(f, f + '.bak_bz7_' + stamp)
        print('backup ->', f + '.bak_bz7_' + stamp)
    for f, old, new, label in EDITS:
        files[f] = files[f].replace(old, new, 1)
    for f in files:
        io.open(f, 'w', encoding='utf-8', newline='').write(files[f])
    print('APPLIED')
else:
    print('DRY-RUN ALL OK')
