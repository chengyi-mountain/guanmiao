import io, sys

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
lines = io.open(p, encoding="utf-8").read().split("\n")

marks = [
 ("底本「合夜至鸡鸣」", "已核·伪引已删（顾从德本 p55：王冰于「合夜」无释，只注「鸡鸣阳气未出，故曰天之阴」）"),
 ("底本「然其要一也」", "已核（顾从德本 p83：一谓离合也，虽不可胜数，然其要妙以离合推步悉可知之）"),
 ("底本作「夫常则天地四塞」", "已核·异文已证（顾从德本 p83 作「失常」，王冰注「若失其常道…四时之气闭塞」）"),
 ("「阳予之正，阴为之主」", "已核·误引已改（顾从德本 p83：阳施正气，万物方生；阴为主持，群形乃立）"),
 ("「搏而勿浮，命曰一阳」", "已核·引语已正（顾从德本 p85：三经之至，搏击于手，而无轻重之异）"),
 ("「外者为阳，内者为阴；然则中为阴」", "已核·引语已正（顾从德本 p86：冲脉在脾之下，故言其冲在下也）"),
 ("「少阴之前，名曰厥阴」", "已核·引语已正（顾从德本 p86：两阴相合故曰阴之绝阴，阴气至此而尽故名曰阴）"),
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
