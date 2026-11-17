import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「夏为实寒变」", "已核（顾从德本 p35–36：逆春伤肝，故少气以奉夏长之令；刻本无「实」字）"),
 ("「发陈」，王冰注", "已核（顾从德本 p35：春阳上升，气潜发散，生育万物，陈其秀美）"),
 ("「蕃秀」，王冰注", "已核（顾从德本 p36：蕃，茂也、盛也；秀，华也、美也）"),
 ("冬至重病", "已核（顾从德本 p37：冬水胜火，故重，病于冬至之时也）"),
 ("「容平」，王冰注", "已核（顾从德本 p37：万物夏长，华实已成，容状至秋，平而定也）"),
 ("天明则日月不明", "已核（顾从德本 p39：天所以藏德者，为其欲隐大明，故大明见则小明灭）"),
 ("「藏德不止」", "已核·误引已改（顾从德本 p39：德隐则应用不屈，故不下也）"),
 ("「肝气内变」", "已核·误引已改（顾从德本 p41：洞谓中空也）"),
]
cnt = 0
out = []
for ln in s:
    if ln.startswith("| 四气调神大论") and ln.rstrip().endswith("| 待核 |"):
        for k, v in keys:
            if k in ln:
                ln = ln.rstrip()[: -len("| 待核 |")] + "| " + v + " |"
                cnt += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("marked", cnt)
