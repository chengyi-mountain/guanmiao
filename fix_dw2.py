# -*- coding: utf-8 -*-
import shutil, time, sys
p='data/yinfujing.js'
s=open(p,encoding='utf-8').read()
shutil.copy(p,p+'.bak_dw'+time.strftime('%H%M'))
old='此字关乎经文旨要，特存底本用字于此。'
new='此字关乎经文旨要，特于校记存其底本用字，正文仍从字例作「气」。'
n=s.count(old); print('hits',n)
if n!=1: sys.exit('ABORT')
open(p,'w',encoding='utf-8').write(s.replace(old,new))
print('OK')
