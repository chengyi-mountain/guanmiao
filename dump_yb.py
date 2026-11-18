import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["玉版", "揆度", "奇恒", "神转不回", "容色", "汤液醪醴论"]
seen = set()
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw) and t not in seen:
        seen.add(t)
        print(t[:1200]); print("=====")
