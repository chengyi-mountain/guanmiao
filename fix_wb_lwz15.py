import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

old = '王冰注谓「承，犹随也，下有承者，即随之而制之」，又谓「六气各有所制，故亢则害，承乃制」。'
new = ('顾从德本王冰注并不出「承，犹随也」之训，只逐位释其承气之象：'
       '「水位之下，土气承之」下注「冰雹白埃，则土气承之之义也」；'
       '「土位之下，风气承之」下注「疾风之后，时雨乃零，是则湿为风吹，化而为雨」；'
       '「君火之下，阴精承之」下注「君火之位，大热不行，盖为阴精制承其下也。诸以所胜之气乘于下者，'
       '皆折其标盛，此天地造化之大体尔」；「亢则害，承乃制」下只注「亢过极也」「物恶其极」。'
       '旧按所引「承犹随也」「六气各有所制」二语于底本无征，已删（p628–p629）。')

c = t.count(old)
print('hits=%d' % c)
if c != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
t = t.replace(old, new)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
