# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-3.js'
OLDARR="          v: ['［校·丙］「郑君聪□」，底本阙一字。王明《抱朴子内篇校释》本作「聪慜」，中华典藏本作「聪敏」；「慜」「愍」并与「敏」通，义为聪慧，于文为安（旧校谓「于文未安」，非是）。今译姑作「聪敏」，正文仍存□，未据补。']"
NEWARR=("          v: ['［校·丙］「郑君聪□」，底本阙一字。王明《抱朴子内篇校释》本、中华典藏本并作「聪慜」（一本作「聪敏」），"
        "「慜」即敏慧之义，于文为安；今译姑作「聪敏」，正文仍存□，未据补。',"
        " '［校·丙］「郑君聪□」，丛刊本作「愍」。「愍」与「慜」同字省变，非误字（旧校谓「于文未安」，非是）；仍存□不改。']")
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(NEWARR)==1: print('已落，跳过'); return 0
    if s.count(OLDARR)!=1:
        print('未命中，count=%d，abort'%s.count(OLDARR)); return 1
    bak='%s.bak_xj3%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(OLDARR,NEWARR)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改，备份',bak); return 0
if __name__=='__main__':
    sys.exit(run())
