import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and ("起亟" in t or "陈阴阳" in t or "风客淫气" in t):
        print(repr(t)); print("=====")
