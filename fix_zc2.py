# -*- coding: utf-8 -*-
import shutil, time, sys
p = 'data/baopuzi-2.js'
s = open(p, encoding='utf-8').read()
shutil.copy(p, p + '.bak_zc2' + time.strftime('%H%M'))
pairs = [
 ('；道藏七十卷本亦作「茧」，二本同，据补。',
  '；道藏七十卷本作「茧」，王明校释本作「蠒」，注〔七四〕云「食桑吐絲作蠒」，三本同，据补。'),
 ('；七十卷本此七处并与底本同',
  '；七十卷本与王明本此七处并与底本同'),
]
for old, new in pairs:
    n = s.count(old)
    print(old[:18], 'hits', n)
    if n != 1:
        sys.exit('ABORT')
    s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)
print('OK')
