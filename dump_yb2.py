import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["迫近以微", "各在其要", "重阳死", "阴阳反他", "玉版，谓"]
seen = set()
for m in re.finditer(r'"([^"]{0,1200})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw) and t not in seen:
        seen.add(t)
        print(t); print("=====")
