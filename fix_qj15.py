import sys, shutil, io

p = 'data/qingjing.js'
old = '白玉蟾、王元晖注本正文作「真静」，'
new = ('白玉蟾分章正误、王元晖注本正文作「真静」'
       '（二名实为一书，《道藏》洞神部玉诀类题「白玉蟾分章正误、王元晖注」），'
       '南朝梁抄本、《道藏》白文本亦作「真静应物」，')

s = io.open(p, encoding='utf-8').read()
c = s.count(old)
print('命中', c)
if c != 1:
    sys.exit(1)
if s.count('分章正误、王元晖注') != 0:
    print('目标已存在，abort'); sys.exit(1)

shutil.copy2(p, p + '.bak_1225')
io.open(p, 'w', encoding='utf-8', newline='').write(s.replace(old, new, 1))
print('已写回')
