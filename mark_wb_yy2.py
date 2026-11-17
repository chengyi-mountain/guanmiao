import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「壮火食气」", "已核（顾从德本 p66：气生壮火，故云壮火食气；少火滋气，故云气食少火）"),
]
cnt = 0
out = []
for ln in s:
    if ln.startswith("| 阴阳应象大论") and ln.rstrip().endswith("| 待核 |"):
        for k, v in keys:
            if k in ln:
                ln = ln.rstrip()[: -len("| 待核 |")] + "| " + v + " |"
                cnt += 1
                break
    out.append(ln)
io.open(p, "w", encoding="utf-8", newline="").write("\n".join(out))
print("marked", cnt)
