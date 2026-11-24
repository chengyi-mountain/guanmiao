# -*- coding: utf-8 -*-
# R87：玄都「乡党□齿耆年」据《嵇中散集》卷四补「齯」
import io,sys,shutil,time
P='data/xuandu.js'
PAIRS=[
 ('甫与乡党□齿耆年同耳','甫与乡党齯齿耆年同耳'),
 ('不过与乡党中□齿耆年的人相等','不过与乡党中齯齿耆年的人相等'),
 ('义当为「序齿」之「序」，谓与乡里按年齿排列，','旧疑当作「序齿」之「序」，无确证。'),
 ('不敢补，存□。','中华典藏《嵇中散集》卷四作「甫与乡党齯齿耆年同耳」，「齯齿」为老人齿落更生，指高寿，据此补「齯」；旧疑「序」可废。'),
]
s=io.open(P,encoding='utf-8').read(); todo=[]
for old,new in PAIRS:
    if s.count(new)==1 and s.count(old)==0: continue
    if s.count(old)!=1: print('!!',P,s.count(old),old[:40]); sys.exit(1)
    todo.append((old,new))
if not todo: print('已落'); sys.exit(0)
bak='%s.bak_xd%s'%(P,time.strftime('%H%M'))
shutil.copy2(P,bak)
for old,new in todo: s=s.replace(old,new)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('已改',P,len(todo),bak)
