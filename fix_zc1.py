# -*- coding: utf-8 -*-
import shutil, time, sys
p = 'data/baopuzi-2.js'
s = open(p, encoding='utf-8').read()
shutil.copy(p, p + '.bak_zc' + time.strftime('%H%M'))

pairs = [
 ('「𫊱」同「茧」，据补。此段丛刊本别作',
  '「𫊱」同「茧」；道藏七十卷本亦作「茧」，二本同，据补。此段丛刊本别作'),
 ('，皆以形近致讹，从底本存疑。',
  '；七十卷本此七处并与底本同（「汎土船」，「汎」即「泛」之异体；「杜宇」；「贰负抱桎」；「交让递生」；「鲜卑以乘鳖强」；「盐神婴来」；「肉甚振翅」），是丛刊本单本形近之讹，从底本。'),
]
for old, new in pairs:
    n = s.count(old)
    print(old[:20], 'hits', n)
    if n != 1:
        sys.exit('ABORT')
    s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)
print('OK')
