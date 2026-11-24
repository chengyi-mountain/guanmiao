# -*- coding: utf-8 -*-
import io,sys,shutil,time,os
P='data/xieji.js'
OLD='按《步天歌》文例，「内□」当为「内厨」、「左天□阶」当为「天阶」、「八谷□下」当为衍字或「八谷」下接「五个天棓宿」，姑并存待考。'
NEW=('今校《步天歌》（唐王希明撰，中华典藏电子本 tianwendili/17927）紫微垣作「垣外左右各六珠，右是内阶左天厨，阶前八星名八谷，厨下五个天棓宿。天床六星左枢右，内厨两星右枢对」，'
     '据此三处阙字并当为「厨」：首处「左天□」即「左天厨」，「□下五个天棓宿」即「厨下」，「内□两星」即「内厨」（《星经》亦称「内厨二星」，与「两星」合）；段一「内□二星」亦即「内厨二星」。'
     '唯本站「左天□阶」多一「阶」字，而《步天歌》之「阶」属下句「阶前八星」，疑此处「阶」系「阶前」之「阶」误置于前，删改牵动句读，仍存原文不改，记此待考。')
def run():
    s=io.open(P,encoding='utf-8').read()
    c=s.count(OLD)
    if c==0:
        print('OLD 未命中，检查是否已落（NEW 命中 %d）'%s.count(NEW))
        return 0 if s.count(NEW)==1 else 2
    if c!=1:
        print('命中 %d 处，abort'%c); return 1
    bak='%s.bak_xj1%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(OLD,NEW)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改 1 处，备份 %s'%os.path.basename(bak))
    return 0
if __name__=='__main__':
    sys.exit(run())
