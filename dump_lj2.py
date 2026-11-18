import io, re
s = io.open(r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js", encoding="utf-8").read()
kw = ["三而成天", "平气", "大神灵", "主蛰", "罢极", "仓廪之本", "关格之脉赢"]
for m in re.finditer(r'"([^"]{0,1000})"', s):
    t = m.group(1)
    if t.startswith("［") and any(k in t for k in kw):
        print(t[:1000]); print("-----")
