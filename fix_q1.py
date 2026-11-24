# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-2.js'
O1='［校·丙］「以此之●然函胸臆闲乎」，底本作「●」，王明校释：「●」音别，「●然」为盘旋貌；存原貌。'
N1=('［校·丙］「以此之●然函胸臆闲乎」，底本作「●」（字形不可用），'
    '王明《抱朴子内篇校释》注〔四二〕作「亻敝」（左人旁、右敝）：亻敝，音別；亻敝然，盤旋貌。'
    '本站字符集不备，以「●」代形，存原貌。')
O2='［校·丙］「以此之●然函胸臆闲乎」，丛刊本作「徶」，于文未安，存疑仍作替代符。'
N2=('［校·丙］「以此之●然函胸臆闲乎」，丛刊本作「徶」（彳旁、右敝），与王明本「亻敝」同音（音別）而异体，'
    '并为「盘旋貌」，义得两通，非误字；底本此字仍以「●」存形。')
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(N1)==1 and s.count(N2)==1: print('已落，跳过'); return 0
    for o in (O1,O2):
        if s.count(o)!=1: print('未命中',s.count(o),o[:18]); return 1
    bak='%s.bak_q%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    s=s.replace(O1,N1).replace(O2,N2)
    io.open(P,'w',encoding='utf-8',newline='').write(s)
    print('已改，备份',bak); return 0
if __name__=='__main__': sys.exit(run())
