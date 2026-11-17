import io

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md"
s = io.open(p, encoding="utf-8").read().split("\n")
keys = [
 ("「以为经风」", "已核·引语正（顾从德本 p53：八风发邪，经脉受之，则循经而触于五藏）"),
 ("「雌雄」谓阴阳之相对", "已核·误引已删（顾从德本 p56：注止「以其气象参合，故能上应于天」，未释雌雄）"),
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
