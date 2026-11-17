import io, re

s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
i = s.find('"id": "neijing-06"')
j = s.find('"id": "neijing-08"')
seg = s[i:j]
for m in re.finditer(r'［[按校]·[甲乙]］[^"]{10,700}', seg):
    t = m.group(0)
    print(t)
    print("~~~~")
