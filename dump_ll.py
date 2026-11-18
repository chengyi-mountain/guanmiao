import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["相傅", "作强", "瞿瞿", "十二脏之相使", "灵兰秘典", "消者"]
for m in re.finditer(r'"([^"]{0,700})"', s):
    t = m.group(1)
    if any(k in t for k in kw):
        print(t[:700]); print("-----")
