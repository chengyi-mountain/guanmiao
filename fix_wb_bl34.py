import shutil, sys, time, io
p = 'data/neijing.js'
old = "［校·甲］底本「逢寒则虫」，旧注「虫谓皮中如虫行」（王冰注），而《甲乙经》《太素》并作「急」（谓筋脉拘急）；本书从底本作「虫」而存两说，出校。"
new = ("［校·甲］底本（顾本 p410）正文作「逢寒則蟲」，句下王冰注「蟲謂皮中如蟲行，縱謂縱緩不相就」；"
       "其下新校正云「按甲乙經蟲作急」。是「蟲」确为王冰所训之字，而林亿已著《甲乙经》「蟲作急」之异文，"
       "「急」谓筋脉拘急也。本书从底本作「虫」而存「急」一说；旧录并称《太素》作「急」，底本新校正未及，"
       "附此存疑。出校。")
s = io.open(p, encoding='utf-8').read()
n = s.count(old)
print('hits', n)
if n != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
s = s.replace(old, new)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok')
