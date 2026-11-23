# -*- coding: utf-8 -*-
# 抱朴子·务正「大夏凌霄」校记改写：去「订正」而存疑
import io, sys, time, shutil

APPLY = '--apply' in sys.argv
F = 'data/baopuzi-4.js'
OLD = '［校·乙］「大夏凌霄」，「大夏」当作「大厦」，形近而讹，据文义订正。'
NEW = ('［校·乙］「大夏凌霄」，「大夏」一说当作「大厦」，二字形近，前人或以为讹；'
       '然通行本亦多作「大夏凌霄」，文义两通，本书存底本字，未改。')

t = io.open(F, encoding='utf-8').read()
c = t.count(OLD)
print('锚点命中 %d' % c)
if c != 1:
    print('ABORT：锚点非唯一')
    sys.exit(1)

if APPLY:
    b = F + '.bak_wz_' + time.strftime('%H%M')
    shutil.copy(F, b)
    print('backup ->', b)
    io.open(F, 'w', encoding='utf-8', newline='').write(t.replace(OLD, NEW, 1))
    print('APPLIED')
else:
    print('DRY-RUN OK')
