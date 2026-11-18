import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

# --- 段4：改归语（「疑此误」系王冰注语，非新校正语）
o4 = ("又「刺大者多血，小者深之」，新校正云：「按《甲乙经》云『刺大者多而深之』，此文云『小者深之』，疑此误。」本书仍之，出校存疑。")
n4 = ("又「刺大者多血，小者深之」，**旧校系之新校正，回核 p466 原叶则「疑此误」一语实出王冰注**：注云「癰小者淺刺之，癰大者深刺之；經云刺大者多而深之，必端內鍼為故正也；此文云小者深之，疑此誤」——"
      "是王冰自疑底本，非林亿之说。今改归王冰注，并出校存疑：底本作「小者深之」，王冰已疑其误，《甲乙经》作「刺大者多而深之」，"
      "然无他本可据，仍存底本之文，不改。")

if s.count(o4) != 1:
    print("ABORT4", s.count(o4)); sys.exit(1)
s = s.replace(o4, n4)

# --- 段5：删重复的短「校·甲」，保留长条（含新校正原文照录）
o5 = ("      \"［校·甲］底本「刺皮𩩻以下」，「𩩻」为俗刻之字（骶骨、尾骨之部，《甲乙经》作「皮䯏」、一本作「皮腄」；旧注「𩩻，谓䯒下倚」），"
      "本书从底本作「𩩻」而出校，不径改（避改无从考定之字）。\",\n")
if s.count(o5) != 1:
    print("ABORT5", s.count(o5)); sys.exit(1)
s = s.replace(o5, "")

io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok")
