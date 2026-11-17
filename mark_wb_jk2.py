import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「故病在五脏」句", "已核·误引已改（顾从德本 p58：以夏气在藏也）"),
]
cnt = 0
out = []
for ln in s:
    if ln.startswith("| 金匮真言论") and ln.rstrip().endswith("| 待核 |"):
        for k, v in keys:
            if k in ln:
                ln = ln.rstrip()[: -len("| 待核 |")] + "| " + v + " |"
                cnt += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("marked", cnt)
