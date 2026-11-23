# -*- coding: utf-8 -*-
import io, time, shutil

NOTES = {
 ('data/daodejing.js', 28): '［校·甲］「知其荣，守其辱」，帛书作「知其白，守其辱」——帛书三组并作「知其白」，今本改第三组为「荣」，与「守其辱」偶对而三句整齐，当是后人为求对文而改。今从底本，出校存帛书之旧。',
 ('data/daodejing-2.js', 76): '［校·甲］「木强则共」，帛书作「木强则折」——「共」于此无义，「折」与上句「兵强则不胜」相对，当是「折」之讹。今从底本，出校存帛书之旧。',
}

def insert_note(s, nl, n, note):
    k = "id: 'ddj%02d'" % n
    i = s.index(k)
    j = s.find("id: 'ddj", i + 5)
    block_end = j if j > 0 else len(s)
    vi = i + s[i:block_end].index('v: [')
    p = vi + 4
    depth = 1
    while depth > 0:
        ch = s[p]
        if ch == '[':
            depth += 1
        elif ch == ']':
            depth -= 1
        p += 1
    close = p - 1
    inner = s[vi + 4:close]
    assert note not in s, '重复校记'
    if inner.strip() == '':
        return s[:vi + 4] + nl + '            ' + "'" + note + "'" + nl + '          ' + s[close:], 'empty'
    return s[:close] + ',' + nl + '            ' + "'" + note + "'" + nl + '          ' + s[close:], 'append'

files = {f: io.open(f, encoding='utf-8').read() for f in ('data/daodejing.js', 'data/daodejing-2.js')}
stamp = time.strftime('%H%M')
out = {}
for (f, n), note in NOTES.items():
    s = files[f]
    nl = '\r\n' if '\r\n' in s else '\n'
    s2, mode = insert_note(s, nl, n, note)
    assert s2.count(note) == 1, '命中数不为1'
    files[f] = s2
    out.setdefault(f, []).append((n, mode))
for f, lst in out.items():
    shutil.copyfile(f, f + '.bak_' + stamp)
    io.open(f, 'w', encoding='utf-8', newline='').write(files[f])
    print('written', f, lst)
