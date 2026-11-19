import io, shutil, sys, time, os

p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
bak = p + '.bak_' + time.strftime('%H%M')
src = io.open(p, encoding='utf-8').read()

pairs = []

pairs.append((
'［校·甲］底本「辟积于夏」，「辟」读为襞（音壁），谓衣裙之褶，「辟积」即积累（王冰注「辟积，谓积聚也」），非逃避之辟。',
'［校·甲］底本「辟积于夏」，「辟」读为襞（音壁），谓衣裙之褶，「辟积」即积累，非逃避之辟。顾从德本 p45 此句下王冰注实作「然煩擾陽和，勞疲筋骨，動傷神氣，耗竭天眞，則筋脉脹，故當於夏時使人煎厥。以煎迫而氣逆，因熱當如下說」，只就病机立说，**未出「辟積」之训**；旧录所引「辟积，谓积聚也」查无，已删，出校存疑。「辟」读为襞、辟积为积累，皆本书之说。',
))

pairs.append((
'［按·甲］「纵，其若不容」，「纵」谓筋弛纵，「不容」谓不能容受（王冰注「纵，缓也；不容，谓不得用也」），谓筋缓而不为我用。',
'［按·甲］「纵，其若不容」，「纵」谓筋弛纵，「不容」谓不能容受、不能为我所用。顾从德本 p46 此句下王冰注只作「怒而過用，氣或迫筋，筋絡內傷」，亦是就病机立说，**未出「纵，缓也」「不容，谓不得用也」之训**；旧录所引查无，已删，出校存疑。「不容」作「不得用」解，为本书之说。',
))

for old, new in pairs:
    n = src.count(old)
    if n != 1:
        print('ABORT count=%d for %s' % (n, old[:20]))
        sys.exit(1)

shutil.copy2(p, bak)
for old, new in pairs:
    src = src.replace(old, new)
io.open(p, 'w', encoding='utf-8', newline='').write(src)
print('ok', os.path.basename(bak))
