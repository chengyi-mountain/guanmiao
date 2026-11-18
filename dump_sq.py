import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,500}死期[^"]{0,500})"', s):
    print(m.group(1)[:900]); print("-----")
