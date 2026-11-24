# -*- coding: utf-8 -*-
import io,sys,shutil,time
def apply(path,pairs):
    s=io.open(path,encoding='utf-8').read(); todo=[]
    for old,new in pairs:
        if s.count(new)==1 and s.count(old)==0: continue
        if s.count(old)!=1: print('!!',path,s.count(old),old[:50]); return 1
        todo.append((old,new))
    if not todo: print('已落',path); return 0
    bak='%s.bak_pz%s'%(path,time.strftime('%H%M')); shutil.copy2(path,bak)
    for old,new in todo: s=s.replace(old,new)
    io.open(path,'w',encoding='utf-8',newline='').write(s); print('已改',path,len(todo),bak); return 0

rc=0
rc |= apply('data/baopuzi-2.js',[
 ('苦酒亦尔，□一斤金，寿弊天地','苦酒亦尔，飡一斤金，寿弊天地'),
 ('［校·乙］「□一斤金」，底本阙一字，义当为次数或「服」字，存□。',
  '［校·乙］「飡一斤金」，底本阙一字。王明《抱朴子内篇校释》本、中华典藏七十卷本并作「飡」，「飡」即「餐」之异体，谓食之；两证相同，据补。旧疑为「次数」或「服」字者，非是。'),
])
rc |= apply('data/baopuzi-3.js',[
 ('［校·乙］「于□中」，王明注「□」同「鬴」，鼎属。',
  '［校·乙］「于□中」，底本阙一字，为器名。王明注「□」同「鬴」，鼎属；中华典藏七十卷本作「于钅历中」（「钅历」为排印所存之形，亦釜属炊器）。两本皆指炊器而其字各异，不能定，存□。'),
])
sys.exit(rc)
