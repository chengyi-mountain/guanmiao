import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old_note = ("［校·甲］底本此段末作「德化之常也」，与前段「德化之常」重出；按本篇之例，毛、羽、倮、介、鳞乃五虫之化，当为「虫化之常也」（王冰本作「虫化之常」），径改，出校。")
new_note = ("［校·甲］底本此段末作「**德化之常也**」（p781 照录：太阳所至为鳞化之下即接「德化之常也」，其下王冰注「有羽之类……非德化则无能化生也」）"
            "与前段「德化之常」重出，旧校以为当为「虫化之常」而径改。**回核：底本两处皆作「德化之常」，并无作「虫化」者**——"
            "毛、羽、倮、介、鳞固属五虫，然此句所标者为「德」（王冰注正以「德化」立说，谓非德化则无能化生），非标「虫」；"
            "且通行本此句亦作「德化之常」。旧校所据「王冰本作虫化之常」一语，底本无验，**径改失据，今回改为「德化之常」**，"
            "并存「虫化」之义于注，以见五虫之实。")

if s.count(old_note) != 1:
    print("ABORT note", s.count(old_note)); sys.exit(1)
s = s.replace(old_note, new_note)

# 正文与白话回改
c1 = s.count("——虫化之常也。")
c2 = s.count("此「虫化之常」")
if c1 != 1 or c2 != 1:
    print("ABORT body", c1, c2); sys.exit(1)
s = s.replace("——虫化之常也。", "——德化之常也。")
s = s.replace("此「虫化之常」", "此「德化之常」")

io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok")
