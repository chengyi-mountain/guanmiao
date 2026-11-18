import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "底本「天复地载」，「复」通「覆」（王冰注本一作「覆」，义为覆盖），今从通行作「天覆地载」而出校。"
new = ("**底本 p259 篇首实作「天覆地载」**（「覆」字清晰，与通行本同），旧记称底本作「天复地载」、"
       "须改「复」为「覆」而出校——**底本原不误，旧出校失据，已删**。王冰于句下无注。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok", n)
