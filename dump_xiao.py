import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
for m in re.finditer(r'"([^"]{0,1500})"', s):
    t = m.group(1)
    if t.startswith("［") and ("气之削也" in t or "因于气" in t or "辟积" in t):
        print(repr(t)); print("=====")
