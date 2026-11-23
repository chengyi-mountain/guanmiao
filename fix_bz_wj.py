# -*- coding: utf-8 -*-
# 五禁一条补注落笔（甲案）
# 用法： python -X utf8 fix_bz_wj.py [--apply]
import io, sys, time, shutil

APPLY = '--apply' in sys.argv
F = 'data/lingshu.js'
A = '其详在《刺节真邪》。'
ADD = ('旧注：马莳云『天干应于人身，头为甲乙，肩喉为丙丁，戊己为手足四肢，合辰戌丑未之四季，庚辛应股膝，壬癸应足胫。故凡天干自乘之日皆无刺之』；'
       '张介宾云『甲乙应头，丙丁应肩喉，戊己及四季应腹与四支，庚辛应关节股膝，壬癸应足胫。日自乘者，言其日之所直也』。'
       '按语以戊己应腹，依原文「无刺腹」为说；马莳作「手足四肢」、张介宾作「腹与四支」，并记存异。')

t = io.open(F, encoding='utf-8').read()
c = t.count(A)
print('锚点命中 %d' % c)
if c != 1:
    print('ABORT：锚点非唯一')
    sys.exit(1)

if APPLY:
    b = F + '.bak_bz_wj_' + time.strftime('%H%M')
    shutil.copy(F, b)
    print('backup ->', b)
    io.open(F, 'w', encoding='utf-8', newline='').write(t.replace(A, A + ADD, 1))
    print('APPLIED')
else:
    print('DRY-RUN OK')
