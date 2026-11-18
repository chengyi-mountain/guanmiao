import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

o = ("此篇为《内经》论络脉颜色之专篇（五段、约一百八十字），为卷十七之三，篇幅最短而义最精。")
n = ("此篇为《内经》论络脉颜色之专篇（五段、一百四十四字，与篇首 meta 之字数合），"
     "为本书自定编组卷十七之三，篇幅最短而义最精。"
     "**回核补正（顾从德刻底本）**：王冰注本原刻此篇实在**卷十五**，紧接《皮部论》末段之后，"
     "篇题「經絡論篇第五十七」下即新校正「按全元起本在皮部論末，王氏分」（p484 原叶）；"
     "卷十五卷首目次作「皮部論第五十六、氣穴論、經络論、氣府論」，与正文次第（皮部→经络→气穴→气府）小异，"
     "当是目次先脏腑后奇经之编次，非篇序有误。旧云「卷十七之三」系本书自定编组，非底本卷次，故补注如此。")

if s.count(o) != 1:
    print("ABORT", s.count(o)); sys.exit(1)
s = s.replace(o, n)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok")
