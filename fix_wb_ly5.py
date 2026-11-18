import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = ("然其中有一疑：土与火皆系于「四气」（土作「以其四气」，火作「其气四」），一郁一位，而此处重出。"
       "依五行之序推之，火当王于三之气（夏至前后），土当王于四之气（长夏），则火之「四」或本作「三」；"
       "然王冰注于此无说，他本亦无作「三」者，无据不敢改，两存其文而著疑于此。")
new = ("土与火皆系于「四气」（土作「以其四气」，火作「其气四」），旧按曾疑火之「四」本作「三」"
       "（谓火当王于三之气），以王冰无说、他本无作「三」者而两存其文。**回核 p775 原叶：底本「火郁之发」实作「其氣四」**，"
       "其下王冰注云「**四氣者何？蓋火有二位，為水發之所，又大熱發於申未，故火鬱之發在四氣也**」，"
       "又新校正云「詳二火俱發」——是王冰于此非无说，正以「火有二位」「大热发于申未」解其何以在四气。"
       "则「四」非字误，亦不当疑；旧按「王冰注于此无说」一语失检，今正，"
       "「或本作三」之疑一并撤销，仍存底本本文，不校改。")

if s.count(old) != 1:
    print("ABORT", s.count(old)); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok")
