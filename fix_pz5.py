# -*- coding: utf-8 -*-
# R85 修正：仙药正文不改字（正字〈馬吏〉字符集不备），只重写校记
import io,sys,shutil,time
P='data/baopuzi-2.js'
PAIRS=[
 ('丁肚倍□于术及黄精','丁肚倍𫘝于术及黄精'),
 ('是「駃」为旧误字，本站字符集不备〈馬吏〉，改以「□」存形，记此待补。',
  '是「駃」为旧误字，正字〈馬吏〉本站字符集不备，正文仍存底本旧形，记此待补。'),
]
s=io.open(P,encoding='utf-8').read(); todo=[]
for old,new in PAIRS:
    if s.count(new)==1 and s.count(old)==0: continue
    if s.count(old)!=1: print('!!',P,s.count(old),old[:30]); sys.exit(1)
    todo.append((old,new))
if not todo: print('已落'); sys.exit(0)
bak='%s.bak_pz%s'%(P,time.strftime('%H%M'))
shutil.copy2(P,bak)
for old,new in todo: s=s.replace(old,new)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('已改',P,len(todo),bak)
