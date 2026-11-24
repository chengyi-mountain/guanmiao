# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi.js'
OLD='［校·乙］「子贡不能悦录马之野人」，底本「录」作「禄」，孙校据《吕氏春秋》《淮南子》及论仙篇「钩录」之文改，据正。'
NEW=('［校·乙］「子贡不能悦录马之野人」，底本作「禄」。孙诒让校：「禄」当作「录」，事见《吕氏春秋·必己》《淮南子·人间训》，'
     '论仙篇「术家有拘录之法」义正同。王明《抱朴子内篇校释》案「录，取也」，引吕览「野人取其马」之事，断「孙校是，今据改」，今从之。'
     '（按：王明塞难注称论仙篇作「鉤录」，而其论仙正文实作「拘录」，敦煌本作「录具」，本书论仙篇亦作「拘录」，当以「拘录」为是。）')
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(NEW)==1 and s.count(OLD)==0: print('已落，跳过'); return 0
    if s.count(OLD)!=1:
        print('未命中 %d，试他文件'%s.count(OLD)); return 1
    bak='%s.bak_xj4%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    io.open(P,'w',encoding='utf-8',newline='').write(s.replace(OLD,NEW))
    print('已改，备份',bak); return 0
if __name__=='__main__': sys.exit(run())
