# -*- coding: utf-8 -*-
import io,sys,shutil,time
P='data/baopuzi-2.js'
OLD='［校·乙］「倍□于术」，丛刊本作「𫘝」，于文未安，姑据补。'
NEW='［校·乙］「倍□于术」，丛刊本作「𫘝」（马行疾貌，此谓见效之速），与「倍」连读可通，姑据补；丛刊非影印，仍记待核。'
def run():
    s=io.open(P,encoding='utf-8').read()
    if s.count(NEW)==1 and s.count(OLD)==0: print('已落，跳过'); return 0
    if s.count(OLD)!=1:
        print('未命中 %d，找文件'%s.count(OLD))
        return 1
    bak='%s.bak_py%s'%(P,time.strftime('%H%M'))
    shutil.copy2(P,bak)
    io.open(P,'w',encoding='utf-8',newline='').write(s.replace(OLD,NEW))
    print('已改，备份',bak); return 0
if __name__=='__main__': sys.exit(run())
