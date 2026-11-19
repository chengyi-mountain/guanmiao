import io, sys
p = r'C:\Users\Administrator\Desktop\GitHub\guanmiao\王冰注回核清单.md'
kw = sys.argv[1]
sec = sys.argv[2] if len(sys.argv) > 2 else None
for ln in io.open(p, encoding='utf-8'):
    if '|' in ln and kw in ln and (sec is None or ln.split('|')[2].strip() == sec):
        print(ln.rstrip())
