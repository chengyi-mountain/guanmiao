import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

old = ('王冰注谓「三合为治，言天气、地气、运气三者相合而为治也」，得其大意而未举其名。'
       '今补出本名，使读此篇者知三合即太乙天符，可与后二篇对读而无疑。')
new = ('顾从德本王冰注实作「三合谓火运之岁上见少阴，年辰临酉，此三者天气、运气与年辰俱会，'
       '故云三合为治也」，其下即引「《六微旨大论》曰：天符岁会曰太一天符」，是王氏已举'
       '「太一天符」之名，唯以火运一例为说而未逐岁列举。旧稿引作「天气、地气、运气」者'
       '为误记，已据底本 p597 改正。')

c = t.count(old)
print('hits=%d' % c)
if c != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
t = t.replace(old, new)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
