# -*- coding: utf-8 -*-
"""按 meta_plan.json 回填章节 meta：python meta_apply.py [--apply]
① 先按章 id 定位章块，替换块内 meta（精确定位）；
② 定位不到时退化为「书域内唯一命中」替换；仍有多处命中则报冲突不动。
兼容元数据两种写法：`meta: '…'`（单引号 JS）与 `"meta": "…"`（JSON 风格）。
改前写 .bak_meta_<时分>。
"""
import json, os, re, shutil, sys, time

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, 'data')
APPLY = '--apply' in sys.argv
stamp = time.strftime('%H%M%S')

plan = json.load(open(os.path.join(ROOT, 'meta_plan.json'), encoding='utf-8'))
files = [f for f in os.listdir(DATA) if f.endswith('.js') and '.bak_' not in f]
texts = {f: open(os.path.join(DATA, f), encoding='utf-8', newline='').read() for f in files}

ID_RE = re.compile(r"""["']?id["']?\s*:\s*(["'])([^"']+)\1""")
META_FORMS = [
    ('meta: ' + "'", ''),
    ('meta: "', ''),
    ('"meta": "', ''),
    ("'meta': '", ''),
]


def find_meta_literal(seg, old, neu):
    for pre, _ in META_FORMS:
        q = pre[-1]
        needle = pre + old + q
        if needle in seg:
            return needle, pre + neu + q
    return None


def spans(txt):
    out = []
    ms = list(ID_RE.finditer(txt))
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(txt)
        out.append((m.group(2), m.start(), end))
    return out


ok_span, ok_uniq, ok_ins, conflict, miss = 0, 0, 0, [], []
for p in plan:
    book, chap, old, neu = p['book'], p['chap'], p['old'], p['neu']
    cand = [f for f in files if f == book + '.js' or re.match(r'^%s-\d+\.js$' % re.escape(book), f)]
    replaced = False
    for f in cand:
        for cid, s, e in spans(texts[f]):
            if cid != chap:
                continue
            seg = texts[f][s:e]
            lit = find_meta_literal(seg, old, neu)
            if lit:
                texts[f] = texts[f][:s] + seg.replace(lit[0], lit[1], 1) + texts[f][e:]
                ok_span += 1
                replaced = True
                break
        if replaced:
            break
    if replaced:
        continue
    hits = []
    for f in cand:
        for pre, _ in META_FORMS:
            q = pre[-1]
            needle = pre + old + q
            n = texts[f].count(needle)
            for _ in range(n):
                hits.append((f, needle, pre + neu + q))
    if len(hits) == 1:
        f, needle, repl = hits[0]
        texts[f] = texts[f].replace(needle, repl, 1)
        ok_uniq += 1
    elif not hits and old == '':
        # 原章无 meta：在 paras 键前插入一行，缩进随该行
        ins = False
        for f in cand:
            for cid, s, e in spans(texts[f]):
                if cid != chap:
                    continue
                seg = texts[f][s:e]
                m = re.search(r'(\n)([ \t]*)(["\']?)paras["\']?\s*:', seg)
                if not m:
                    continue
                q = '"' if '"meta"' in texts[f] or '": ' in texts[f][:200] else "'"
                line = '%s%smeta%s: %s%s%s,%s' % (m.group(1), m.group(2), q, q, neu, q, m.group(1))
                newseg = seg[:m.start()] + line + seg[m.start() + 1:]
                texts[f] = texts[f][:s] + newseg + texts[f][e:]
                ok_ins += 1
                ins = True
                break
            if ins:
                break
        if not ins:
            miss.append((book, chap, '无 meta 且插入失败'))
    elif not hits:
        miss.append((book, chap, old[:26]))
    else:
        conflict.append((book, chap, old[:26], len(hits)))

print('按章定位替换 %d 条；无 meta 插入 %d 条；兜底 %d 条；冲突 %d 条；未命中 %d 条' % (ok_span, ok_ins, ok_uniq, len(conflict), len(miss)))
for x in conflict[:8]:
    print('  冲突：', x)
for x in miss[:8]:
    print('  未命中：', x)

if not APPLY:
    print('（演习，未写盘）加 --apply 落盘')
    sys.exit(0)
for f in files:
    shutil.copyfile(os.path.join(DATA, f), os.path.join(DATA, f + '.bak_meta_' + stamp))
for f, txt in texts.items():
    with open(os.path.join(DATA, f), 'w', encoding='utf-8', newline='') as fp:
        fp.write(txt)
print('已写回 %d 个文件；备份后缀 .bak_meta_%s' % (len(files), stamp))
