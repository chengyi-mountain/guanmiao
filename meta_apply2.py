# -*- coding: utf-8 -*-
"""meta 回填（安全版）：python meta_apply2.py [--apply]
与初版差别：**逐文件改、逐文件 `node --check` 验语法，通不过就整文件放弃**，
避免一个文件写坏导致整本装载失败、全库章数下降。改前写 .bak_meta_<时分>。
"""
import json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, 'data')
APPLY = '--apply' in sys.argv
stamp = time.strftime('%H%M%S')

plan = json.load(open(os.path.join(ROOT, 'meta_plan.json'), encoding='utf-8'))
files = [f for f in os.listdir(DATA) if f.endswith('.js') and '.bak_' not in f]

ID_RE = re.compile(r"""["']?id["']?\s*:\s*(["'])([^"']+)\1""")
FORMS = ["meta: '", 'meta: "', '"meta": "', "'meta': '", '"meta": \'']


def spans(txt):
    ms = list(ID_RE.finditer(txt))
    return [(m.group(2), m.start(), ms[i + 1].start() if i + 1 < len(ms) else len(txt)) for i, m in enumerate(ms)]


def set_meta(seg, old, neu):
    for pre in FORMS:
        q = pre[-1]
        needle = pre + old + q
        if needle in seg:
            return seg.replace(needle, pre + neu + q, 1), 'replace'
    if old == '':
        m = re.search(r'(\n)([ \t]*)(["\']?)paras["\']?\s*:', seg)
        if m:
            q = '"' if ('"meta"' in seg or '"paras"' in seg or '"title"' in seg) else "'"
            line = '%s%s%smeta%s: %s%s%s,%s' % (m.group(1), m.group(2), q, q, q, neu, q, m.group(1))
            return seg[:m.start()] + line + seg[m.start() + 1:], 'insert'
    return seg, None


ok_r, ok_i, bad, failed_files = 0, 0, [], []
for f in files:
    items = [p for p in plan if p['book'] == f[:-3] or re.match(r'^%s-\d+\.js$' % re.escape(p['book']), f)]
    if not items:
        continue
    txt = open(os.path.join(DATA, f), encoding='utf-8', newline='').read()
    orig = txt
    for p in items:
        for cid, s, e in spans(txt):
            if cid != p['chap']:
                continue
            seg = txt[s:e]
            newseg, mode = set_meta(seg, p['old'], p['neu'])
            if mode:
                txt = txt[:s] + newseg + txt[e:]
                if mode == 'replace':
                    ok_r += 1
                else:
                    ok_i += 1
            break
    if txt == orig:
        continue
    tmp = os.path.join(ROOT, '_chk_tmp.js')
    open(tmp, 'w', encoding='utf-8', newline='').write(txt)
    rc = subprocess.run(['node', '--check', tmp], capture_output=True).returncode
    if rc == 0:
        if APPLY:
            shutil.copyfile(os.path.join(DATA, f), os.path.join(DATA, f + '.bak_meta_' + stamp))
            open(os.path.join(DATA, f), 'w', encoding='utf-8', newline='').write(txt)
        bad.append((f, 'ok'))
    else:
        failed_files.append(f)
for p in [os.path.join(ROOT, '_chk_tmp.js')]:
    if os.path.exists(p):
        os.remove(p)

print('替换 %d 条／插入 %d 条；语法通过 %d 个文件；语法失败 %d 个文件' % (ok_r, ok_i, len(bad), len(failed_files)))
if failed_files:
    print('  失败文件：', failed_files[:8])
if not APPLY:
    print('（演习，未写盘）')
    sys.exit(0)
print('已落盘；备份后缀 .bak_meta_%s' % stamp)
