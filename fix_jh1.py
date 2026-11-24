# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi.js'
O1='［校·丙］「金天据九□以正时」，底本阙一字，据文义当为「九扈」，初无善本可据补；丛刊本作「雁」，未敢径补，详见本条第四条。'
N1=('［校·丙］「金天据九□以正时」，底本阙一字，据文义当为「九扈」（少昊以鸟名官，九扈为九农正）。'
    '王明《抱朴子内篇校释》记敦煌唐写本正作「鳸」，「鳸」即「扈」（《左传》昭公十七年郯子语，孔疏「扈通作鳸」）；'
    '孙诒让校「鴈」当作「鳸」，王明据改；丛刊本作「雁」，与敦煌本异。本站无影印可覆，仍存□待补，详见本条第四条。')
O3='［校·丙］「狙□鼍□」，丛刊本作「狙狷鼍蠡」，据补；「金天据九□」，丛刊本作「雁」，疑当作「九扈」（少昊以鸟名官），未敢径补，存疑。'
N3=('［校·丙］「狙□鼍□」，丛刊本作「狙狷鼍蠡」，据补；「金天据九□」，丛刊本作「雁」，敦煌唐写本作「鳸」（即「扈」），'
    '疑当作「九扈」（少昊以鸟名官），未敢径补，存疑。见本条第二条。')
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(N1)==1 and s.count(N3)==1: print('已落，跳过'); return 0
    if s.count(O1)!=1 or s.count(O3)!=1:
        print('未命中',s.count(O1),s.count(O3)); return 1
    bak='%s.bak_jh%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(O1,N1).replace(O3,N3)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改，备份',bak); return 0
if __name__=='__main__': sys.exit(run())
