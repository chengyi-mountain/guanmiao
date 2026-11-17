import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")

keys = [
 ("「起亟」，一本作「起亟也」无异", "已核·误引已改（顾从德本 p49：亟，數也）"),
 ("「强力，谓强力入房也」", "已核（顾从德本 p50）"),
 ("以下五段，皆以五行相克立说", "已核·误引已改（顾从德本 p52：肝多津液，津液內溢）"),
 ("是王冰读津为溢", "已核·误引已改（顾从德本 p52）"),
 ("「央，久也」", "已核（顾从德本 p52）"),
 ("王冰注「沮，坏也」", "已核·误引已改（顾从德本 p52：沮，潤也）"),
]
cnt = 0
out = []
for ln in s:
    if ln.startswith("| 生气通天论") and ln.rstrip().endswith("| 待核 |"):
        for k, v in keys:
            if k in ln:
                ln = ln.rstrip()[: -len("| 待核 |")] + "| " + v + " |"
                cnt += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("marked", cnt)
