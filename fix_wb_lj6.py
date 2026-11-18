import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

pairs = [
 ("亦为卷三之首。篇题「六节藏象」：六节，谓天以六六为节（六六三十六，合一年三百六十日之数）；藏象，谓五脏之象见于外者（藏者在内，象者在外，王冰注「象，谓所见于外可阅者也」）。",
  "为卷三第二篇（卷三首篇是灵兰秘典，p105 卷三首叶四篇目：灵兰秘典、六节藏象、五藏生成、五藏别论；旧录「卷三之首」误）。篇题「六节藏象」：六节，谓天以六六为节（六六三十六，合一年三百六十日之数）；藏象，谓五脏之象见于外者（藏者在内，象者在外）。顾从德本 p108 篇题下王冰无注，只新校正「按全元起注本在第三卷」；「象，谓所见于外可阅者也」一语实为下文「帝曰藏象何如」之注（p118），旧录误置于篇题，属引语错位，今移归本句。"),
 ("「平气」谓无太过无不及之气（王冰注「无过，谓不愆常候也」）。",
  "「平气」谓无太过无不及之气。（按：顾从德本《六节藏象论》p108–p122 全篇无「平气」问答，亦无「无过，谓不愆常候也」之注；「平气」之名及三气三十纪实在《五常政大论》。此条疑条目归篇有误，已入《待决与卡点》，注文暂作无释处理，不改正文。）"),
]
for old, new in pairs:
    n = s.count(old)
    if n != 1:
        print("ABORT", n, old[:20]); sys.exit(1)
    s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 2 处")
