import io, sys

R = [
 ('校记分级说明.md',
  "| 道德经 | 0 | 2 | 0 | 0 | 2 |",
  "| 道德经 | 3 | 1 | 0 | 0 | 4 |"),
 ('校勘说明.md',
  "| 道德经 | 81 | 81 | 2 | 王弼注本系统白文",
  "| 道德经 | 81 | 81 | 4 | 王弼注本系统白文"),
]
for f, old, new in R:
    s = io.open(f, encoding='utf-8').read()
    c = s.count(old)
    print(('OK ' if c == 1 else 'XX ') + f + ' ' + str(c))
    if c != 1:
        sys.exit(1)
for f, old, new in R:
    s = io.open(f, encoding='utf-8').read()
    io.open(f, 'w', encoding='utf-8', newline='').write(s.replace(old, new, 1))
print('写回完成')
