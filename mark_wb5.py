import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「德全不危」四字", "已核·误引已改（顾从德本 p29：不涉于危，故德全也）"),
 ("「虚邪贼风」四字", "已核（顾从德本 p28：邪乘虚入，是谓虚）"),
 ("「天癸」二字", "已核（顾从德本 p29：癸谓壬癸，北方水，干之名也…天真之气降，故云天癸）"),
]
cnt = 0
out = []
for ln in s:
    if ln.startswith("| 上古天真论") and ln.rstrip().endswith("| 待核 |"):
        for k, v in keys:
            if k in ln:
                ln = ln.rstrip()[: -len("| 待核 |")] + "| " + v + " |"
                cnt += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("marked", cnt)
