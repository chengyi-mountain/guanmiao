# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-4.js'
PAIRS=[
 ('「大夏」一说当作「大厦」，二字形近，前人或以为讹；然通行本亦多作「大夏凌霄」，文义两通，本书存底本字，未改。',
  '「大夏」一说当作「大厦」，二字形近，疑有讹混；然通行本亦多作「大夏凌霄」，中华典藏七十卷本卷三十亦作「大夏凌霄」，文义两通，本书存底本字，未改。'),
]
s=io.open(P,encoding='utf-8').read(); todo=[]
for old,new in PAIRS:
    if s.count(new)==1 and s.count(old)==0: continue
    if s.count(old)!=1: print('!!',s.count(old)); sys.exit(1)
    todo.append((old,new))
if not todo: print('已落'); sys.exit(0)
bak=P+'.bak_pz'+time.strftime('%H%M'); shutil.copy2(P,bak)
for old,new in todo: s=s.replace(old,new)
io.open(P,'w',encoding='utf-8',newline='').write(s); print('已改',len(todo),bak)
# 确认该条确在 baopuzi-4.js
print('文件内务正残留检查：', s.count('务正'))
