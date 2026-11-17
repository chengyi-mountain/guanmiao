import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「故病在舌本」", "已核（顾从德本 p59：脾脉上连于舌本，故病气居之）"),
 ("「开窍于二阴」", "已核·误引已改（顾从德本 p60：水精之气，其神志，肾藏精，阴泄注，故开窍于二阴也）"),
 ("此篇为素问卷一之末", "已核（顾从德本 p60：篇末「谨察五藏六府，一逆一从，阴阳表里，雌雄之纪…非其真勿授」）"),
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
