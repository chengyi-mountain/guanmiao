import sys, pymupdf
P = r'C:\Users\Administrator\Desktop\相关资料\重广补注黄帝内经素问.24卷.王冰注.顾从德刻.明嘉靖1550年.pdf'
dpi = 150
pages = []
for a in sys.argv[1:]:
    if '-' in a:
        s, e = a.split('-')
        pages += list(range(int(s), int(e) + 1))
    else:
        pages.append(int(a))
d = pymupdf.open(P)
for n in pages:
    d[n - 1].get_pixmap(matrix=pymupdf.Matrix(dpi / 72, dpi / 72)).save('_w%d.png' % n)
print('ok', pages)
d.close()
