# -*- coding: utf-8 -*-
# R86：老老恒言 卷三·带 段4 两处缺字，据中华典藏《老老恒言译注》补「觿」「絺」
import io,sys,shutil,time
P='data/laolao.js'
PAIRS=[
 ('带可结佩。古人佩□佩砺','带可结佩。古人佩觿佩砺'),
 ('更擦手有巾，用□及用绸用皮','更擦手有巾，用絺及用绸用皮'),
 ('古人佩□佩砺，都是备用的','古人佩觿佩砺，都是备用的'),
 ('［按·丙］底本「佩□佩砺」与「用□及用绸用皮」两处缺字，**以「□」代，不臆补**。',
  '［按·丙］底本「佩□佩砺」与「用□及用绸用皮」两处缺字。中华典藏《老老恒言译注》卷三「带」作「古人佩觿佩砺」「用絺及用绸、用皮」，注：「觿，古代解结的锥子，用骨、玉等制成；絺，细葛布。」据此补「觿」「絺」二字。'),
 ('「佩□佩砺」疑当作「佩玦佩砺」（《礼记》有佩玉之制），**但无确证，只存疑于校记**。',
  '旧疑「佩玦佩砺」（《礼记》佩玉之制），今得译本证为「觿」，旧疑可废；唯该本系今人译注排印，非影印，仍记待核。'),
]
s=io.open(P,encoding='utf-8').read(); todo=[]
for old,new in PAIRS:
    if s.count(new)==1 and s.count(old)==0: continue
    if s.count(old)!=1: print('!!',P,s.count(old),old[:40]); sys.exit(1)
    todo.append((old,new))
if not todo: print('已落'); sys.exit(0)
bak='%s.bak_ll%s'%(P,time.strftime('%H%M'))
shutil.copy2(P,bak)
for old,new in todo: s=s.replace(old,new)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('已改',P,len(todo),bak)
