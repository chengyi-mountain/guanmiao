# 渲染影宋本整页：python ys_pg.py <页…>
# 产物 ys_p<页>.png（整页 dpi110）与 <页>_top.png（上半 62%，宽 1400）
# 注意：输出勿接管道截断（Select-Object 之类会让 Python 抛 OSError: Errno 22）
import sys, os, warnings
warnings.filterwarnings("ignore")
import fitz
from PIL import Image

PDF = r"C:\Users\Administrator\Desktop\相关资料\330000-1705-0004686.重廣補註黃帝內經素問二十四卷.唐王冰注.宋林億等校正.宋孫兆改誤.明嘉靖影宋刻本.pdf"
OUT = os.path.dirname(os.path.abspath(__file__))
DPI_FULL = 110
DPI_TOP = 200


def main():
    if not os.path.exists(PDF):
        print("找不到 PDF：" + PDF)
        sys.exit(1)
    doc = fitz.open(PDF)
    print("总页数 %d" % doc.page_count)
    for a in sys.argv[1:]:
        p = int(a)
        if p < 1 or p > doc.page_count:
            print("跳过越界页 %d" % p)
            continue
        page = doc[p - 1]
        zoom = DPI_FULL / 72.0
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom))
        f1 = os.path.join(OUT, "ys_p%d.png" % p)
        pix.save(f1)
        # 上半叶（含版心卷次、篇题）
        zoom2 = DPI_TOP / 72.0
        pix2 = page.get_pixmap(matrix=fitz.Matrix(zoom2, zoom2))
        im = Image.frombytes("RGB", (pix2.width, pix2.height), pix2.samples)
        im = im.crop((0, 0, im.width, int(im.height * 0.62)))
        im.thumbnail((1400, 1400))
        f2 = os.path.join(OUT, "%d_top.png" % p)
        im.save(f2)
        print("%d -> %s (%dx%d) / %s (%dx%d)" % (p, os.path.basename(f1), pix.width, pix.height, os.path.basename(f2), im.width, im.height))
    doc.close()


main()
