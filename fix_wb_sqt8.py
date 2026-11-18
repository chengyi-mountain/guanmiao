import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

old = "据王冰注「弛，纵缓也」改作「弛」，出校。此为本篇首条形误。"
new = ("据王冰注改作「弛」，出校。此为本篇首条形误。顾从德本 p45 全注作「**表热为病，当汗泄之，反湿其首，若湿物裹之，望除其热，热气不释，兼湿内攻，大筋受热则缩而短，小筋得湿则引而长，缩短故拘挛而不伸，引长故痿弱而无力攘除也。緛，缩也。弛，引也**」——"
       "王冰释「弛」为「**引**」不是「纵缓」：上文既云「小筋得湿则引而长」，末句「弛，引也」正承此，旧录「纵缓也」与注文自相违，已正。")
n = s.count(old)
if n != 1:
    print("ABORT", n); sys.exit(1)
s = s.replace(old, new)
io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 1 处")
