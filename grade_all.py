# 全库分级（演习／落盘两用）：python grade_all.py          演习，只出报告不动数据
#                          python grade_all.py --apply    写入（把 ［按］／［校］ 改成 ［按·X］／［校·X］）
# 口径（沿用素问／灵枢既定的 v2 规则）：
#   1. 先剥「」引文再判词——引文内「疑是」不算本书之疑。
#   2. 含存疑类词 → 丙。
#   3. 剥引文后仍有具体书名／版本名（《…》、影宋本、宋本、道藏本、四库本、顾从德、四部丛刊、王明校释等）→ 甲。
#   4. 其余 → 乙。
#   5. 已带 ［按·X］／［校·X］／〔X〕 者不动（作者显式定级优先）。
# 技术要点：校记是多行拼接的字符串（'［按］…' + '…'），故按「引号＋［按/校］」定位，
#   只替换标记本身四个字，正文一字不动；不解析 JSON、不整本回写。
import os, re, sys, shutil, time, subprocess

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
BING = re.compile(r"存疑|无一本|无可据|无据|不臆改|不敢|未定|著疑|孰是|不能定|不强配|不强齐|存以俟考|姑存|疑当作|不为强解")
QT = re.compile(r"「[^」]*」")
# 甲：须同时满足「引具体版本／字书韵书」与「在说底本字句」两条，否则只在提书名作背景者归乙
SRC = re.compile(r"影宋本|宋本|道藏本|四库本|顾从德|四部丛刊|涵芬楼|王明校释|正统道藏"
                 r"|《释文》|《经典释文》|《说文》|《广韵》|《集韵》|《玉篇》|《甲乙经》|《太素》|《类经》")
ONBASE = re.compile(r"底本|原作|今从|一本作|别本作|诸本|旧本")
HEAD = re.compile(r"(['\"])［(按|校)］")
GLUE = re.compile(r"['\"]\s*\+\s*\n\s*['\"]")


def at_note_start(src, pos):
    """标记须落在字符串值开头：前一个非空白字符是 [ , : ( 之一，排除 ' + ' 拼接"""
    i = pos - 1
    while i >= 0 and src[i] in " \t\r\n":
        i -= 1
    return i >= 0 and src[i] in "[,:(，”"


def snippet(src, pos, span=700):
    """从标记处取一段，抹掉拼接胶水，用作判词材料"""
    raw = src[pos:pos + span]
    return GLUE.sub("", raw)


def judge(txt):
    s = QT.sub("", txt)
    if BING.search(s):
        return "丙"
    if SRC.search(s) and ONBASE.search(s):
        return "甲"
    return "乙"


def note_total():
    r = subprocess.run(["node", os.path.join(ROOT, "chk_book.js")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
    m = re.search(r"校 (\d+)", r.stdout)
    return int(m.group(1)) if m else None


def main():
    apply = "--apply" in sys.argv
    files = [f for f in os.listdir(DATA) if f.endswith(".js") and not re.search(r"\.bak_|\.tmp$|\.bak$", f)]
    before = note_total()
    stats = {"甲": 0, "乙": 0, "丙": 0}
    per_book, samples, skipped = [], [], 0
    for f in sorted(files):
        path = os.path.join(DATA, f)
        src = open(path, encoding="utf-8").read()
        marks = [m for m in HEAD.finditer(src) if at_note_start(src, m.start())]
        # 去重：同一字符串元素内只取第一个标记（元素分界为 ' , ／ ' ] ／ " , 之类）
        uniq, prev_end, sep = [], None, re.compile(r"['\"]\s*[,;\]\)]")
        for m in marks:
            if prev_end is not None and not sep.search(src[prev_end:m.start()]):
                continue
            uniq.append(m)
            prev_end = m.end()
        marks = uniq
        if not marks:
            continue
        parts, last, cnt = [], 0, {"甲": 0, "乙": 0, "丙": 0}
        for m in marks:
            g = judge(snippet(src, m.start()))
            cnt[g] += 1
            stats[g] += 1
            if len(samples) < 16:
                samples.append((f[:-3], m.group(2), g, snippet(src, m.start(), 120)))
            parts.append(src[last:m.start()])
            parts.append(m.group(1) + "［" + m.group(2) + "·" + g + "］")
            last = m.end()
        parts.append(src[last:])
        n = sum(cnt.values())
        per_book.append((f[:-3], n, cnt["甲"], cnt["乙"], cnt["丙"]))
        if apply:
            bak = path + ".bak_grade_" + time.strftime("%H%M%S")
            shutil.copy2(path, bak)
            with open(path, "w", encoding="utf-8", newline="") as fh:
                fh.write("".join(parts))
    print("模式：" + ("写入" if apply else "演习（不改数据）"))
    print("id".ljust(14) + "待判".rjust(6) + "甲".rjust(6) + "乙".rjust(6) + "丙".rjust(6))
    for b in sorted(per_book, key=lambda x: -x[1]):
        print(b[0].ljust(14) + str(b[1]).rjust(6) + str(b[2]).rjust(6) + str(b[3]).rjust(6) + str(b[4]).rjust(6))
    print("---")
    print("合计待判 %d：甲 %d、乙 %d、丙 %d" % (sum(stats.values()), stats["甲"], stats["乙"], stats["丙"]))
    print("--- 判例抽查（前 16 条）---")
    for bid, tag, g, txt in samples:
        print("［%s·%s］%s…" % (tag, g, txt[:70].replace("\n", " ")))
    if apply:
        after = note_total()
        print("全库校记总数 %s -> %s %s" % (before, after, "（一致）" if before == after else "（掉数！回退各 .bak_grade_*）"))


main()
