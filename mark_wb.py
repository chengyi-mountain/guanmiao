import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read()
lines = s.split("\n")
out = []
changed = 0
keys = {
 "「九州、九窍、五脏十二节」三者并列": "已核·误引已改（顾从德本 p43）",
 "「传精神」之「传」，王冰注": "已核·误引已改（顾从德本 p43）",
 "「精则养神，柔则养筋」八字": "已核（顾从德本 p47）",
 "「开阖不得」谓汗孔开阖失其常度": "已核（顾从德本 p47）",
 "「四维相代」，王冰注": "已核（顾从德本 p45）",
 "此段为全篇最著名之喻：阳气于人": "已核（顾从德本 p44）",
}
for ln in lines:
    if ln.startswith("| 生气通天论"):
        for k, v in keys.items():
            if k in ln:
                ln = ln.rstrip().rstrip("|").rstrip() + " " + v + " |"
                changed += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("changed", changed)
