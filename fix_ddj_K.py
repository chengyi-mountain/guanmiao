# -*- coding: utf-8 -*-
import io, time, shutil

NOTES = [
 ('data/daodejing.js', 30, '［校·甲］「大军之后，必有凶年」，帛书甲乙本无此二句——帛书只作「师之所处，荆棘生之」，即接「善者果而已矣」，二句当是后人所增。今从底本，出校存帛书之旧。'),
 ('data/daodejing.js', 38, '［校·甲］「下德为之而有以为」，帛书甲乙本无此句——帛书「上德无为而无以为也」下即接「上仁为之而无以为也」，并无「下德」一层；今本增此句以配上文「上德不德／下德不失德」，当是后人为求整齐而增。今从底本，出校存帛书之旧。'),
 ('data/daodejing.js', 38, '［校·甲］「前识者，道之华，而愚之始」，帛书作「前识者，道之华也，而愚之首也」——上文「夫礼者，忠信之薄也，而乱之首也」正以「首」与「薄」为对，此句亦当作「首」，「始」为后改。今从底本，出校存帛书之旧。'),
 ('data/daodejing-2.js', 42, '［校·甲］「人之所教，我亦教之」，帛书作「人之所教，我亦议而教人」——今本脱「议」「人」二字，遂使「教」字前后重叠、文不成义。今从底本，出校存帛书之旧。'),
]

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
for f, n, note in NOTES:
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
