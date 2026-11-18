import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["宝命全形", "八正神明", "离合真邪", "通评虚实"]
for m in re.finditer(r'"([^"]{0,2000})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw):
        print(repr(t)); print("=====")
