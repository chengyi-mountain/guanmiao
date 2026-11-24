# -*- coding: utf-8 -*-
# R85 补：论仙两条（baopuzi.js）＋仙药一条（baopuzi-2.js）
import io,sys,shutil,time
def apply(path,pairs):
    s=io.open(path,encoding='utf-8').read(); todo=[]
    for old,new in pairs:
        if s.count(new)==1 and s.count(old)==0: continue
        if s.count(old)!=1:
            print('!! 未命中或重复',path,s.count(old),old[:40]); return 1
        todo.append((old,new))
    if not todo: print('已落，跳过',path); return 0
    bak='%s.bak_pz%s'%(path,time.strftime('%H%M'))
    shutil.copy2(path,bak)
    for old,new in todo: s=s.replace(old,new)
    io.open(path,'w',encoding='utf-8',newline='').write(s)
    print('已改',path,'处数',len(todo),'备份',bak); return 0

P1='data/baopuzi.js'
L0O='［校·丙］「世人犹□能甄别」，底本阙一字，鲁藩本同阙。'
L0N='［校·丙］「世人犹□能甄别」，底本阙一字，鲁藩本同阙；已据丛刊本及七十卷本补「鲜」，见本条第四条。'
L3O='［校·丙］「世人犹□能甄别」，丛刊本作「鲜」，据补；丛刊本此下无「志行」二字，存疑。'
L3N='［校·丙］「世人犹鲜能甄别」，丛刊本作「鲜」，据补；丛刊本该句下无「志行」二字，旧疑为衍。中华典藏七十卷本正作「世人犹鲜能甄别，或莫造志行于无名之表」，有「志行」二字，可证非衍，疑消。'

P2='data/baopuzi-2.js'
S1O='丁肚倍𫘝于术及黄精'
S1N='丁肚倍□于术及黄精'
SV0O='［校·乙］「倍□于术」，丛刊本作「𫘝」（马行疾貌，此谓见效之速），与「倍」连读可通，姑据补；丛刊非影印，仍记待核。'
SV0N='［校·乙］「倍□于术」，底本此字作「𫘝」（即「駃」）。王明《抱朴子内篇校释》注〔一三〕作「倍〈馬吏〉」，孙校：「〈馬吏〉旧误作『駃』，今校正」；明按〈馬吏〉音试，马疾行，此喻成效快速。中华典藏七十卷本作「皆丁肚倍吏于术及黄精也」，道藏一系脱马旁而字存，与王明本合。是「駃」为旧误字，本站字符集不备〈馬吏〉，改以「□」存形，记此待补。'

rc=0
rc |= apply(P1,[(L0O,L0N),(L3O,L3N)])
rc |= apply(P2,[(S1O,S1N),(SV0O,SV0N)])
sys.exit(rc)
