# -*- coding: utf-8 -*-
"""PDF→长图：python raster_changtu.py
扫描 _ct/raw-<书id>-<NN>.pdf，把每篇 PDF 全部页面光栅化、纵向拼接、裁底、按 9,800px 切分，
命名沿用 nj-01all.png / nj-03all1.png。超长篇章自动降分辨率，避免像素上限与内存爆掉。
"""
import glob, os, re, warnings
warnings.filterwarnings('ignore')
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
import fitz

ROOT = os.path.dirname(os.path.abspath(__file__))
TMP = os.path.join(ROOT, '_ct')
NEW = os.path.join(ROOT, '长图_new')

BG = (251, 248, 242)
LIMIT = 9800
PAD = 34
BASE_ZOOM = 300 / 72.0
MAX_H = 26000          # 拼贴总高度上限（像素），超过则降 zoom
PREFIX = {'neijing': 'nj', 'lingshu': 'lj'}


def bottom(im):
    w, h = im.size
    px = im.load()
    for y in range(h - 1, -1, -1):
        row = [px[x, y] for x in range(0, w, 7)]
        if any(abs(c[0] - BG[0]) + abs(c[1] - BG[1]) + abs(c[2] - BG[2]) > 14 for c in row):
            return min(h, y + PAD)
    return h


def raster(src, zoom):
    doc = fitz.open(src)
    pages = []
    for pg in doc:
        pix = pg.get_pixmap(matrix=fitz.Matrix(zoom, zoom))
        pages.append(Image.frombytes('RGB', (pix.width, pix.height), pix.samples))
    doc.close()
    return pages


pdfs = sorted(glob.glob(os.path.join(TMP, 'raw-*.pdf')))
done = 0
for src in pdfs:
    m = re.match(r'raw-(\w+)-(\d{2})\.pdf$', os.path.basename(src))
    if not m:
        continue
    bid, idx = m.group(1), int(m.group(2))
    zoom = BASE_ZOOM
    pages = raster(src, zoom)
    total = sum(p.height for p in pages)
    if total > MAX_H:                      # 超长篇降分辨率，宽度后续再拉到 390
        zoom = BASE_ZOOM * (MAX_H / total) * 0.98
        pages = raster(src, zoom)
        total = sum(p.height for p in pages)
    W = pages[0].width
    canvas = Image.new('RGB', (W, total), BG)
    y = 0
    for p in pages:
        canvas.paste(p, (0, y))
        y += p.height
    canvas = canvas.crop((0, 0, W, bottom(canvas)))
    if canvas.width != 390:
        canvas = canvas.resize((390, int(canvas.height * 390 / canvas.width)), Image.LANCZOS)
    base = '%s-%02dall' % (PREFIX.get(bid, bid), idx)
    out = os.path.join(NEW, bid)
    os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(out, base + '*.png')):
        os.remove(f)
    if canvas.height <= LIMIT:
        canvas.save(os.path.join(out, base + '.png'), optimize=True)
    else:
        parts = -(-canvas.height // LIMIT)
        step = -(-canvas.height // parts)
        for i in range(parts):
            seg = canvas.crop((0, i * step, canvas.width, min(canvas.height, (i + 1) * step)))
            seg.save(os.path.join(out, '%s%d.png' % (base, i + 1)), optimize=True)
    os.remove(src)
    done += 1
print('已出长图 %d 篇，剩 PDF %d 个' % (done, len(glob.glob(os.path.join(TMP, 'raw-*.pdf')))))
