# -*- coding: utf-8 -*-
import shutil, time, sys
p='data/wuxingdayi.js'
s=open(p,encoding='utf-8').read()
shutil.copy(p,p+'.bak_dw'+time.strftime('%H%M'))
old='「鎭」为「镇」之异体，存底本字形。'
new='「鎭」为「镇」之异体；正文从字例作「镇」，出校存其底本字形。'
n=s.count(old); print('hits',n)
if n!=1: sys.exit('ABORT')
open(p,'w',encoding='utf-8').write(s.replace(old,new))
print('OK')
