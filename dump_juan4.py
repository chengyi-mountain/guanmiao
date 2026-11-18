import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["祝由", "毒药", "汤液", "醪醴", "玉版", "揆度", "奇恒", "诊要", "经终", "刺禁", "五色"]
for m in re.finditer(r'"([^"]{0,1400})"', s):
    t = m.group(1)
    if t.startswith("［"):
        for k in ("移精变气", "汤液醪醴", "玉版论要", "诊要经终"):
            if k in t:
                print(t[:1000]); print("=====")
                break
