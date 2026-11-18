import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["六元正纪"]
for m in re.finditer(r'"([^"]{0,4000})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw):
        print(t); print("=====")
