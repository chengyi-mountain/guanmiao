#!/usr/bin/env python3
# 构建单文件窄屏测试站：把 index.html 引用的 data/*.js 全部内联，并给 loadBook 加内存短路。
# 产物：观妙_窄屏测试.html（构建产物，已入 .gitignore，不入库）
import os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "index.html")
OUT = os.path.join(ROOT, "观妙_窄屏测试.html")

html = open(SRC, encoding="utf-8").read()

# 1. 收集引用的数据脚本（含 <script src="data/xxx.js"></script> 与 meta.files 中的相对路径）
refs = re.findall(r"data/[A-Za-z0-9_.-]+\.js", html)
refs = sorted(set(refs), key=lambda p: (0, "") if "-" not in os.path.basename(p) else (1, os.path.basename(p)))

# 2. 逐份读取并内联（内容中不得出现 </script）
chunks = []
for ref in refs:
    path = os.path.join(ROOT, ref)
    body = open(path, encoding="utf-8").read()
    assert "</script" not in body.lower(), "内联内容含 </script，需转义：" + ref
    chunks.append("/* ==== %s ==== */\n%s" % (ref, body))

inline = "\n".join(chunks)

# 3. 去掉原有的 <script src="data/hujian.js"></script>（已并入内联块）
html = re.sub(r'<script src="data/hujian\.js"></script>\s*\n', "", html)

# 4. 主脚本前插入内联块 + loadBook 短路
anchor = '<script>\n(function(){\n  "use strict";'
assert anchor in html, "找不到主脚本锚点"
html = html.replace(anchor, "<script>\n/* ---- 内联数据（构建） ---- */\n" + inline + "\n</script>\n" + anchor, 1)

# 5. loadBook 首行短路：命中内存即返回，不再注入网络脚本
old = """    return new Promise(function(res, rej){
      if (loaded[id]) return res(loaded[id]);"""
new = """    return new Promise(function(res, rej){
      if (loaded[id]) return res(loaded[id]);
      if (window.__BOOKS && window.__BOOKS[id]) { loaded[id] = window.__BOOKS[id]; return res(window.__BOOKS[id]); }"""
assert old in html, "loadBook 锚点已变，需人工核对"
html = html.replace(old, new, 1)

open(OUT, "w", encoding="utf-8").write(html)
print("已写出：%s（%.2f MB，内联 %d 份 data 脚本）" % (OUT, os.path.getsize(OUT)/1048576.0, len(refs)))
