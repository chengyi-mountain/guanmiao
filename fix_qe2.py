# -*- coding: utf-8 -*-
import io,sys,shutil,time
def apply(path,pairs):
    s=io.open(path,encoding='utf-8').read(); todo=[]
    for old,new in pairs:
        if s.count(new)==1 and s.count(old)==0: continue
        if s.count(old)!=1: print('!!',path,s.count(old),old[:40]); return 1
        todo.append((old,new))
    if not todo: print('已落',path); return 0
    bak='%s.bak_pz%s'%(path,time.strftime('%H%M')); shutil.copy2(path,bak)
    for old,new in todo: s=s.replace(old,new)
    io.open(path,'w',encoding='utf-8',newline='').write(s); print('已改',path,len(todo),bak); return 0

rc=0
rc |= apply('data/baopuzi.js',[
 ('川蛙翻飞，水□为蛉，荇苓为蛆','川蛙翻飞，水蛎为蛉，荇苓为蛆'),
 ('［校·甲］「水□为蛉」，丛刊本作「𧓽」，字僻未详何物；四库本此句作「水蛎为蛤」，与下文「荇苓为蛆」相对，疑底本原亦作「水蛎为蛤」而有讹夺。两本既异，仍存□，记以备考。',
  '［校·甲］「水蛎为蛉」，底本阙一字。丛刊本作「𧓽」，字僻未详何物；四库本作「水蛎为蛤」；中华典藏七十卷本作「水蛎为蛉」，与底本句合，两证同有「蛎」字，据补。「蛤」「蛉」两本各异，仍存疑备考。'),
])
rc |= apply('data/baopuzi-4.js',[
 ('［校·乙］「嗅禄利□」，底本此句有脱文（原刻注「有脱文」），存□。',
  '［校·乙］「嗅禄利□」，底本此句有脱文（原刻注「有脱文」），存□。中华典藏七十卷本亦作「嗅禄利（有脱文）」，径注脱文而不补，可证此系版本缺，非转录缺。'),
])
sys.exit(rc)
