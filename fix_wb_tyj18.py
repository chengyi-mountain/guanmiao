import sys, shutil, time, io
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js'
t = io.open(p, encoding='utf-8').read()

old = '（按王冰注「明」一作「名」，谓君火有名而不主令，本书从底本作「明」而出校）'
new = ('（按底本王冰注申之曰「火令爾，以名奉天，故曰君火以名；守位稟命，故云相火以位」——'
       '正文大字作「明」、注中作「名」，是王氏以「名」释「明」（明者，名也），非版本异文；'
       '旧稿作「注『明』一作『名』」，措语失当，已据顾从德本 p600 改正）')

c = t.count(old)
print('hits=%d' % c)
if c != 1:
    sys.exit(1)
shutil.copy2(p, p + '.bak_' + time.strftime('%H%M'))
t = t.replace(old, new)
io.open(p, 'w', encoding='utf-8').write(t)
print('written')
