# 分级落盘完整性校验：check_grade.py
# 1) 每本 data/*.js 与其 .bak_grade_* 逐字比对：把新文件的 ［按·X］／［校·X］ 还原成 ［按］／［校］ 后必须与原文件完全一致
# 2) 顺手列出仍未带级标记的校记（前 20 条）
import os, re, glob, json

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
UNMARK = re.compile(r"［(按|校)·[甲乙丙]］")

bad, ok = [], 0
for bak in sorted(glob.glob(os.path.join(DATA, "*.bak_grade_*"))):
    src = re.sub(r"\.bak_grade_\d+$", "", bak)
    if not os.path.exists(src):
        continue
    old = open(bak, encoding="utf-8").read()
    new = open(src, encoding="utf-8").read()
    if UNMARK.sub(lambda m: "［" + m.group(1) + "］", new) == old:
        ok += 1
    else:
        # 找第一处差异位置
        rev = UNMARK.sub(lambda m: "［" + m.group(1) + "］", new)
        i = next((k for k in range(min(len(old), len(rev))) if old[k] != rev[k]), None)
        bad.append((os.path.basename(src), i, (old[i-30:i+30] if i else ""), (rev[i-30:i+30] if i else "")))

print("逐字还原一致 %d 本，不一致 %d 本" % (ok, len(bad)))
for b in bad[:6]:
    print("  ! %s @ %s\n    旧: %s\n    新: %s" % b)

# 未标级校记
W = {}
for f in sorted(os.listdir(DATA)):
    if f.endswith(".js") and not re.search(r"\.bak_", f):
        try:
            exec(compile(open(os.path.join(DATA, f), encoding="utf-8").read(), f, "exec"), {"window": W})
        except Exception:
            pass
print("--- 未带级标记的校记 ---")
n = 0
for bid in W.get("__BOOKS", {}):
    bk = W["__BOOKS"][bid]
    for ch in bk.get("chapters", []):
        for pi, p in enumerate(ch.get("paras", []), 1):
            for v in (p.get("v") or []):
                if not UNMARK.search(v):
                    n += 1
                    if n <= 20:
                        print("[%s／%s／段%d] %s" % (bid, ch.get("title", "")[:12], pi, v[:56].replace("\n", " ")))
print("合计 %d 条" % n)
