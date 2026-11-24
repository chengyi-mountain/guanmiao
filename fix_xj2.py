# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-3.js'
OLD1='［校·丙］「郑君聪□」，底本阙一字，义当为「敏」「慧」，存□。'
OLD2='［校·丙］「郑君聪□」，丛刊本作「愍」，于文未安，存疑仍缺。'
NEW=('［校·丙］「郑君聪□」，底本阙一字。王明《抱朴子内篇校释》本作「聪慜」，中华典藏本作「聪敏」；'
     '「慜」「愍」并与「敏」通，义为聪慧，于文为安（旧校谓「于文未安」，非是）。今译姑作「聪敏」，正文仍存□，未据补。')
OLDARR='[\'［校·丙］「郑君聪□」，底本阙一字，义当为「敏」「慧」，存□。\', \'［校·丙］「郑君聪□」，丛刊本作「愍」，于文未安，存疑仍缺。\']'
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(NEW)==1 and s.count(OLD1)==0:
        print('已落，跳过'); return 0
    if s.count(OLDARR)!=1:
        print('数组未命中 %d 处，abort'%s.count(OLDARR)); return 1
    bak='%s.bak_xj2%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(OLDARR,"['%s']"%NEW)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改，备份',bak)
    return 0
if __name__=='__main__':
    sys.exit(run())
