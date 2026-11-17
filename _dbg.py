import re
p = "data/xieji.js"
src = open(p, encoding="utf-8").read()
STR = re.compile(r"'((?:[^'\\]|\\.)*)'", re.S)
KEY = re.compile(r"(\w+)\s*$")
MARK = re.compile(r"［(按|校)·[甲乙丙]］")
last = 0
fields = {}
for m in STR.finditer(src):
    tail = src[last:m.start()]
    km = KEY.search(tail)
    key = km.group(1) if km else "(none)"
    if MARK.search(m.group(0)):
        fields[key] = fields.get(key, 0) + 1
    last = m.end()
print(fields)
print("字符串数", len(STR.findall(src)))
print("前 3 个含标记字符串样例：")
n = 0
for m in STR.finditer(src):
    if MARK.search(m.group(0)):
        print(repr(m.group(0)[:70]))
        n += 1
        if n >= 3:
            break
