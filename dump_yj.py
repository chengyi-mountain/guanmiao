import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["祝由", "僦贷季", "远死而近生", "粗工", "暮世", "因得之"]
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw):
        print(t[:1300]); print("=====")
