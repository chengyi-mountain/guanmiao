import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

old = '此说为运气学中最具天文色彩之一节，王冰注辨之甚详，本书仅录其目。'
new = ('此说为运气学中最具天文色彩之一节。顾从德本王冰注（p605）于「戊己分」下只作'
       '「戊土屬乾，己土屬巽，《遁甲經》曰：六戊為天門，六己為地戶，晨暮占雨以西北東南，'
       '義取此。兩為土用，濕氣生之，故曰占焉」数语，并未详辨星度，旧按称「辨之甚详」失实；'
       '又本书所录乃此段全文（不止其目），旧语亦误。两处并改。')

c = t.count(old)
print('hits=%d' % c)
if c != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
t = t.replace(old, new)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
