import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
n = 0
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and "脉要精微" in t:
        n += 1
        print(n, t); print("=====")
