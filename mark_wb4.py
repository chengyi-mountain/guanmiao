import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「真牙」，即智齿", "已核（顾从德本 p27：真牙，谓牙之最后生者）"),
 ("「三阳脉」谓手足三阳", "已核（顾从德本 p27：三阳之脉尽上于头）"),
 ("「地道不通」，王冰注", "已核（顾从德本 p27：经水绝止，是为地道不通）"),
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
