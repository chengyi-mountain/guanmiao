# -*- coding: utf-8 -*-
import io

NOTE = ('\n> **口径勘正（2026-11-23 补注）**：本件成文时基线为校 8,794／甲 594／乙 7,685。今基线为'
        '**校 8,833／甲 609／乙 7,709／丙 502／无标 13**（33 条按甲降级执行后，甲 634→609、乙 7,684→7,709，校记总数未变）。'
        '文中旧数一律视为当时快照，不作现账引用；现账以 `node chk_book.js` 为准。\n')

files = ['无标13复核.md', '两本并引复核.md', '义理改字专节草案.md']
for f in files:
    t = io.open(f, encoding='utf-8').read()
    if '口径勘正（2026-11-23 补注）' in t:
        print(f + ' already'); continue
    lines = t.split('\n')
    # 插在标题行之后
    t2 = lines[0] + '\n' + NOTE + '\n'.join(lines[1:])
    io.open(f, 'w', encoding='utf-8', newline='').write(t2)
    print(f + ' ok')
