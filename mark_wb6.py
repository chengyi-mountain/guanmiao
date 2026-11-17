import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「八八，则齿发去」", "已核（顾从德本 p31：阳气竭，精气衰，故齿发去，不坚离形骸矣）"),
 ("「八八，则齿发去」，王冰注", "已核（顾从德本 p31：阳气竭，精气衰，故齿发去）"),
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
