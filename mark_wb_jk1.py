import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("此篇为素问卷一之末篇", "已核·误引已改（顾从德本 p53：篇题下王冰无释，旧引「金匮，谓藏之金匮」非王冰语）"),
 ("「天有八风，经有五风」", "已核·误引已改（顾从德本 p53：經謂經脈，所以流通榮衛血氣者也）"),
 ("此段为「冬不按蹻」之说", "已核（顾从德本 p54：按謂按摩，蹻謂如蹻捷者之舉動手足，是所謂導引也）"),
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
