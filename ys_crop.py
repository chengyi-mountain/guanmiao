# 相对坐标裁片：python ys_crop.py <页> <x0> <y0> <x1> <y1> <名>
# dpi240 渲染，坐标取 0–1 相对值，产物 _c_<名>.png
import sys, os, warnings
warnings.filterwarnings("ignore")
import fitz
from PIL import Image

PDF = r"C:\Users\Administrator\Desktop\相关资料\330000-1705-0004686.重廣補註黃帝內經素問二十四卷.唐王冰注.宋林億等校正.宋孫兆改誤.明嘉靖影宋刻本.pdf"
OUT = os.path.dirname(os.path.abspath(__file__))
DPI = 240


def main():
    if len(sys.argv) < 7:
        print("用法：python ys_crop.py <页> <x0> <y0> <x1> <y1> <名>")
        sys.exit(1)
    p = int(sys.argv[1])
    x0, y0, x1, y1 = [float(v) for v in sys.argv[2:6]]
    name = sys.argv[6]
    doc = fitz.open(PDF)
    zoom = DPI / 72.0
    pix = doc[p - 1].get_pixmap(matrix=fitz.Matrix(zoom, zoom))
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    box = (int(im.width * x0), int(im.height * y0), int(im.width * x1), int(im.height * y1))
    im.crop(box).save(os.path.join(OUT, "_c_%s.png" % name))
    print("_c_%s.png  %dx%d" % (name, box[2] - box[0], box[3] - box[1]))
    doc.close()


main()
