import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,2000})"', s):
    t = m.group(1)
    if t.startswith("［") and ("被发缓形" in t or "身无奇病" in t or "苛疾" in t or "愚者佩之" in t or "内格" in t or "穿井" in t or "铸锥" in t):
        print(repr(t)); print("=====")
