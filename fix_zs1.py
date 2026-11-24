# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/zunsheng-2.js'
PAIRS=[
 ('一本作「少餐申后饭」，**四库本同**；',
  '中华典藏《遵生八牋》卷三作「少飡申后饭」，「飡」即「餐」之异体，与底本同，无异文；谚语上句「加减逐时衣」与此句「少餐申后饭」衣／食对文，谓申时后少进饭食；'),
 ('「定息火炽」四字，四库本作「定息火炽」，文义为「平定气息、收摄炽盛之火」，可通',
  '「定息火炽」四字，中华典藏《遵生八牋》卷三亦作「定息火炽」，与底本同，无异文；「定息」谓平定气息，「火炽」谓心火炽盛，与下文「澄和心神」对看，可通'),
]
s=io.open(P,encoding='utf-8').read(); todo=[]
for old,new in PAIRS:
    if s.count(new)==1 and s.count(old)==0: continue
    if s.count(old)!=1: print('!!',s.count(old),old[:30]); sys.exit(1)
    todo.append((old,new))
if not todo: print('已落'); sys.exit(0)
bak=P+'.bak_zs'+time.strftime('%H%M'); shutil.copy2(P,bak)
for old,new in todo: s=s.replace(old,new)
io.open(P,'w',encoding='utf-8',newline='').write(s); print('已改',len(todo),bak)
