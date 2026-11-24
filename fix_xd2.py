# -*- coding: utf-8 -*-
# R87 第三次：玄都「乡党□齿耆年」补「齯」
import io,re,sys,shutil,time
P='data/xuandu.js'
s=io.open(P,encoding='utf-8').read()
NEW="旧疑当作「序齿」之「序」，无确证。中华典藏《嵇中散集》卷四作「甫与乡党齯齿耆年同耳」，「齯齿」谓老人齿落更生，指高寿，据此补「齯」；旧疑「序」可废。"
if '齯齿耆年同耳' in s and NEW in s:
    print('已落'); sys.exit(0)
pat=re.compile(r"义当为「序齿」之「序」，谓与乡里按年齿排列，'\s*\+\s*'不敢补，存□。'")
n=len(pat.findall(s)); print('命中',n)
if n!=1: sys.exit(1)
bak=P+'.bak_xd'+time.strftime('%H%M'); shutil.copy2(P,bak)
s=s.replace('甫与乡党□齿耆年同耳','甫与乡党齯齿耆年同耳')
s=s.replace('不过与乡党中□齿耆年的人相等','不过与乡党中齯齿耆年的人相等')
s=pat.sub("'"+NEW+"']",s)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('已改',bak)
