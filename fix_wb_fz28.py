import io, shutil, sys, time

p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
old = '［校·甲］底本「阴气重上」，旧注一读作「阳气重上」（王冰注「上本为阳，阳气又逆于上，重阳在上」），下文「灸之则阳气入阴」正承此义；本书从底本作「阴气重上」而两存其读，出校。'
new = ('［校·甲］顾从德本 p371 正文实作「**陽氣重上，有餘於上**」，此二句下王冰无字训（所见小注惟「氣逆所生，故名厥逆」「石謂以石鍼開破之」二条，皆释「厥逆」与「石」）；'
       '旧录所引「上本为阳，阳气又逆于上，重阳在上」查无，已删，出校存疑。本站从底本作「阴气重上」，与顾本异，两存其读；'
       '下文「灸之则阳气入阴」，两读皆可承——作「阳」则谓阳已重上而灸复助阳，作「阴」则谓阴气重上而灸引阳入阴，义各成理。')

src = io.open(p, encoding='utf-8').read()
if src.count(old) != 1:
    print('ABORT count=%d' % src.count(old)); sys.exit(1)
bak = p + '.bak_' + time.strftime('%H%M')
shutil.copy2(p, bak)
io.open(p, 'w', encoding='utf-8', newline='').write(src.replace(old, new))
print('ok', bak)
