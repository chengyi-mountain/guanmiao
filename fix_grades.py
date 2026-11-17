# 分级标记回退：python fix_grades.py [文件名…] [--apply]
# 只回退一种污染：标记落进 正文 t ／白话 g ／导读 lead 等字段（这些字段本不该有分级标记）。
# 做法：切字符串字面量（支持 /" 两种引号），按所属字段决定是否把 ［按·X］ 还原为 ［按］。
# 校记 v 数组里的标记一律保留。
import os, re, sys, time, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
MARK = re.compile(r"［(按|校)·[甲乙丙]］")
STR = re.compile(r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'', re.S)
BAD_FIELDS = {"t", "g", "lead", "w", "meta", "title", "base", "refs"}


def split_strings(src):
    out, last = [], 0
    for m in STR.finditer(src):
        if m.start() > last:
            out.append([False, src[last:m.start()]])
        out.append([True, m.group(0)])
        last = m.end()
    if last < len(src):
        out.append([False, src[last:]])
    return out


def unquote(s):
    return s[1:-1]


def fix_file(path, apply=False):
    parts = split_strings(open(path, encoding="utf-8").read())
    hits, key = 0, None
    for i, (is_str, seg) in enumerate(parts):
        if is_str:
            # 若其后的非字符串片段以冒号开头，本串是字段名
            if i + 1 < len(parts) and not parts[i + 1][0] and re.match(r"\s*:", parts[i + 1][1]):
                key = unquote(seg)
                continue
            if key in BAD_FIELDS and MARK.search(seg):
                hits += len(MARK.findall(seg))
                parts[i][1] = MARK.sub(lambda m: "［%s］" % m.group(1), seg)
    if apply and hits:
        shutil.copy2(path, path + ".bak_fixgrade_" + time.strftime("%H%M%S"))
        open(path, "w", encoding="utf-8", newline="").write("".join(p[1] for p in parts))
    return hits


def main():
    apply = "--apply" in sys.argv
    names = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not names:
        names = [f for f in os.listdir(DATA) if f.endswith(".js") and ".bak_" not in f]
    for n in names:
        p = os.path.join(DATA, n if n.endswith(".js") else n + ".js")
        if not os.path.exists(p):
            print("跳过（不存在）" + n)
            continue
        print("%-22s 回退标记 %d" % (n, fix_file(p, apply)))
    print("模式：" + ("已写入" if apply else "演习"))


main()
