import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and "运枢" in t and "营卫" in t:
        print(repr(t))
    if t.startswith("［") and "通天者" in t:
        print(repr(t))
