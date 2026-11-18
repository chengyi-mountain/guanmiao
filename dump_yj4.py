import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,3000})"', s):
    t = m.group(1)
    if t.startswith("［") and ("冬脉者" in t or "眇中清" in t or "重强" in t):
        print(repr(t)); print("=====")
