import sys, shutil, io

p = 'data/neijing.js'
old = ('［校·甲］底本「肝至悬绝急」，通行本作「肝至悬绝急」；「悬绝」谓脉如一线孤悬而将绝（顾从德本 p89'
       ' 王冰于「悬绝」无专释')
new = ('［按·甲］此条无校可出：底本「肝至悬绝急」与通行本文字全同，五字逐字比对码点无一处差异（U+809D U+81F3 '
       'U+60AC U+7EDD U+6025），旧记「通行本作」云云实为底本复写之误，已删。「悬绝」谓脉如一线孤悬而将绝（顾从德本 p89'
       ' 王冰于「悬绝」无专释')

s = io.open(p, encoding='utf-8').read()
c = s.count(old)
print('命中', c)
if c != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_1240')
io.open(p, 'w', encoding='utf-8', newline='').write(s.replace(old, new, 1))
print('已写回')
