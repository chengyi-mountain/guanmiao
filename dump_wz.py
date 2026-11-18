import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["其荣色也", "草兹", "缟裹", "先建其母", "徇蒙招尤", "过在足少阴"]
for m in re.finditer(r'"([^"]{0,1200})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw):
        print(t[:1200]); print("=====")
