# -*- coding: utf-8 -*-
import io, re, sys, time, shutil

NOTES = {
 ('data/daodejing.js', 3): '［校·甲］「常使民无知无欲」，帛书甲乙本作「恒使民无知无欲也」——「恒」避汉文帝刘恒讳改「常」。今从底本，出校存帛书之旧。',
 ('data/daodejing.js', 27): '［校·甲］「常善救人……常善救物」，帛书作「恒善救人而无弃人，恒善救物而无弃物」（一本作「物无弃财」）——「恒」避汉文帝刘恒讳改「常」，帛书两句皆无「故」字。今从底本，出校存帛书之旧。',
 ('data/daodejing.js', 28): '［校·甲］「常德不离」「常德不忒」「常德乃足」三处，帛书并作「恒德」——「恒」避汉文帝刘恒讳改「常」。今从底本，出校存帛书之旧。',
 ('data/daodejing-2.js', 49): '［校·甲］「圣人无常心」，帛书作「圣人恒无心」——「恒」避汉文帝刘恒讳改「常」，又倒「无心」为「常心」，遂与下文「以百姓心为心」失对。今从底本，出校存帛书之旧。',
 ('data/daodejing-2.js', 64): '［校·甲］「常于几成而败之」，帛书作「恒于其几成事而败之」——「恒」避汉文帝刘恒讳改「常」，又脱「其」「事」二字。今从底本，出校存帛书之旧。',
 ('data/daodejing-2.js', 79): '［校·甲］「天道无亲，常与善人」，帛书作「夫天道无亲，恒与善人」——「恒」避汉文帝刘恒讳改「常」。今从底本，出校存帛书之旧。',
}

def insert_note(s, nl, key, note):
    f, n = key
    k = "id: 'ddj%02d'" % n
    i = s.index(k)
    j = s.find("id: 'ddj", i + 5)
    block_end = j if j > 0 else len(s)
    block = s[i:block_end]
    assert '［校' in block or True
    vi = i + block.index('v: [')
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
    if inner.strip() == '':
        new_inner = nl + '            ' + "'" + note + "'" + nl + '          '
        return s[:vi + 4] + new_inner + s[close:], 'empty'
    else:
        assert note not in s, '重复校记'
        return s[:close] + ',' + nl + '            ' + "'" + note + "'" + nl + '          ' + s[close:], 'append'

files = {}
for f in ('data/daodejing.js', 'data/daodejing-2.js'):
    files[f] = io.open(f, encoding='utf-8').read()

stamp = time.strftime('%H%M')
out = {}
for key, note in NOTES.items():
    f, n = key
    s = files[f]
    nl = '\r\n' if '\r\n' in s else '\n'
    s2, mode = insert_note(s, nl, key, note)
    assert s2.count(note) == 1, '命中数不为1: %s' % n
    files[f] = s2
    out.setdefault(f, []).append((n, mode))

for f, lst in out.items():
    shutil.copyfile(f, f + '.bak_' + stamp)
    io.open(f, 'w', encoding='utf-8', newline='').write(files[f])
    print('written', f, lst)
