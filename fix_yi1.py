# -*- coding: utf-8 -*-
# R96：灵枢·胀论第三十五 段7 校记与正文不符——正文已作「必审其胀」，校记却称「本书存底本」
import io, shutil, sys, time

P = 'data/lingshu.js'
OLD = '［校·丙］底本「必审其弥」，通行作「必审其胀」；「弥」于义无取，然亦不作「胀」，本书存底本而出校存疑。'
NEW = '［校·丙］底本「必审其弥」，通行本作「必审其胀」；「弥」于义无取，本书从通行本改「胀」，出校存疑。'
s = io.open(P, encoding='utf-8').read()
c = s.count(OLD)
print('命中', c)
if c != 1:
    sys.exit(1)
bak = P + '.bak_yi' + time.strftime('%H%M')
shutil.copyfile(P, bak)
io.open(P, 'w', encoding='utf-8', newline='\n').write(s.replace(OLD, NEW))
print('OK 备份', bak)
