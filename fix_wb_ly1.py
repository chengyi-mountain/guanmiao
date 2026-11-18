import io, sys, shutil, time

p = r"C:\Users\Administrator\Desktop\GitHub\guanmiao\data\neijing.js"
shutil.copy2(p, p + ".bak_" + time.strftime("%H%M%S"))
s = io.open(p, encoding="utf-8").read()

# ① 正文回改：「启坼」→「启拆」（顾本作「拆」，新校正引《五常政》亦作「拆」）
c = s.count("启坼")
if c != 4:
    print("ABORT 正文 count", c); sys.exit(1)
s = s.replace("启坼", "启拆")

# ② 校记改写
old = ("［校·甲］底本「其化鸣紊启拆」，「拆」当作「坼」（坼，裂开；王冰注「璺，微裂也；启，开坼也」），径改，出校。下壬寅、壬申、壬子、壬午诸段一律。")
new = ("［校·甲］底本作「其化鸣紊启拆」（p721 壬辰、壬戌之纪照录），**大字实为「拆」**；其下新校正云「按《五常政大论》云其德鸣靡启拆」，是宋人所见本亦作「拆」，"
       "顾本此系四见（壬辰壬戌、壬寅壬申、壬子壬午、壬…）皆一律作「拆」。旧校径改「坼」而谓「当作坼」，**版本无据**——「坼」虽为裂开之义，然无一本作「坼」可据，"
       "且旧校所称王冰注「璺，微裂也；启，开坼也」一语，此叶实无（王冰于此仅无注，唯存新校正），其语若出《五常政大论》王氏注，则彼自释彼篇之文，不得移以改此篇之字。"
       "**今回改为「拆」**，仍存「坼」义于注，两不失之。")
if s.count(old) != 1:
    print("ABORT 校记 count", s.count(old)); sys.exit(1)
s = s.replace(old, new)

io.open(p, "w", encoding="utf-8", newline="").write(s)
print("ok 启坼→启拆 4 处；校记改 1 处")
