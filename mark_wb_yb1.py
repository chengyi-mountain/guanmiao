import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
lines = io.open(p, encoding="utf-8").read().split("\n")

marks = [
 ("「真脏」谓无胃气之脉", "已核·引语已正（顾从德本 p88：五脏为阴，故曰阴者真藏也；藏败神去故必死）"),
 ("「胃脘之阳」即胃气", "已核（顾从德本 p88：胃脘之阳，谓人迎之气也；人迎在结喉两傍，左小常以候藏，右大常以候府）"),
 ("「三阳在头，三阴在手」", "已核（顾从德本 p88–89：两者相应，俱往俱来，若引绳小大齐等者名曰平人）"),
 ("底本「肝至悬绝急」", "已核·伪引已删（顾从德本 p89：王冰于「悬绝」无专释，只注「真脉之藏脉者，谓真藏之脉也」）"),
 ("「二阳之病发心脾」", "已核·引语已正（顾从德本 p89：二阳，谓阳明大肠及胃之脉也；隐曲，谓隐蔽委曲之事也）"),
 ("「三阳三阴」谓太阳与太阴", "已核（顾从德本 p91：易，谓变易常用，而痿弱无力也）"),
]
c = 0
for i, ln in enumerate(lines):
    if not ln.rstrip().endswith("| 待核 |"):
        continue
    for key, note in marks:
        if key in ln:
            lines[i] = ln.rstrip()[:-6] + note + " |"
            c += 1
            break
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(lines))
print("marked", c)
