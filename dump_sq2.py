import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
keys = ["阳气闭塞", "交通不表", "菀藁不荣", "身无奇病"]
for m in re.finditer(r'"([^"]{0,3000})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in keys):
        print(repr(t)); print("=====")
