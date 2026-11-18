import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and ("汗出偏沮" in t or "其若不容" in t):
        print(repr(t)); print("=====")
