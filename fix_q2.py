# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-4.js'
O1='［校·甲］「韛鸾□也」，底本阙一字，四部丛刊本作「□鞲鸾也」，「鞲」即臂鞲，与「韛」（风箱）两说，均难通；丛刊本此句下又衍「□则钟鼎镌其声」六字，与上文「陶冶童蒙」不属，疑彼本错简，不据补，仍存阙。'
N1=('［校·甲］「韛鸾□也」，底本阙一字；中华典藏本（道藏一系排印）于此径注「有脱文」而不补，'
    '四部丛刊本作「□鞲鸾也」，「鞲」即臂鞲，与「韛」（风箱）两说，均难通，可见「鞲」为后人臆补；'
    '丛刊本此句下又衍「□则钟鼎镌其声」六字，与上文「陶冶童蒙」不属，疑彼本错简，不据补，仍存阙。')
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(N1)==1: print('已落，跳过'); return 0
    if s.count(O1)!=1: print('未命中',s.count(O1)); return 1
    bak='%s.bak_ym%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(O1,N1)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改，备份',bak); return 0
if __name__=='__main__': sys.exit(run())
