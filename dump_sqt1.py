import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
keys = ["生气通天", "气之削也", "欲如运枢"]
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in keys):
        if "生气通天" in t and "此篇题" not in t: continue
        print(t); print("=====")
