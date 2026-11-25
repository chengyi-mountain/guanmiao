# -*- coding: utf-8 -*-
"""R103：四气调神段17 校记引王冰注订正（据顾从德本 p42 影印逐字核）"""
import io, os, shutil, time

p = os.path.join('data', 'neijing.js')
shutil.copyfile(p, p + time.strftime('.bak_r103_%H%M'))
s = io.open(p, encoding='utf-8').read()
old = "老子曰：道者同于道，德者同于德，失者同于失；失者同于失，德则可谓失道者也"
new = ("老子曰：道者同于道，得者同于德，失者同于失；同于道者，道亦得之，同于德者，德亦得之，"
       "同于失者，失亦得之。愚者未同于道德，则可谓失道者也")
assert s.count(old) == 1, s.count(old)
s = s.replace(old, new)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('OK neijing.js')
