# -*- coding: utf-8 -*-
"""R102：据新得《四库全书》本《遵生八笺》影印，改三条校记措辞（不动正文、级别、条数）"""
import io, os, shutil, time

BAK = time.strftime('.bak_r102_%H%M')


def backup(p):
    shutil.copyfile(p, p + BAK)


def subst1(path, old, new):
    p = os.path.join('data', path)
    s = io.open(p, encoding='utf-8').read()
    c = s.count(old)
    if c != 1:
        raise SystemExit('ABORT %s count=%d %r' % (path, c, old[:30]))
    io.open(p, 'w', encoding='utf-8', newline='').write(s.replace(old, new))
    print('OK subst', path)


# ① 寿世青编·卫生二歌 段2（原为跨行拼接，按行整块替换）
p = os.path.join('data', 'shoushi.js')
backup(p)
lines = io.open(p, encoding='utf-8', newline='').read().split('\n')
idx = [i for i, l in enumerate(lines) if '底本此段有三处夺字，本校径标' in l]
if len(idx) != 1:
    raise SystemExit('ABORT shoushi anchor=%d' % len(idx))
i = idx[0]
if not ('「食物稍冷休□啜」' in lines[i + 2] and '不代古人补字**。' in lines[i + 3]):
    raise SystemExit('ABORT shoushi block shape')
ind = lines[i][:len(lines[i]) - len(lines[i].lstrip())]
new_block = [
    ind + "'［按·丙］底本此段有**五处**夺字，本校径标「□」，不臆补：「陈臭腌□」、「炙□之物」、" + "' +",
    ind + "'「食物稍冷休□啜」、「嘘呵呼嘻吹及□」、「新旧有□皆可治」。' +",
    ind + "'今以《四库全书》本《遵生八笺》卷一影印（所收《真西山先生卫生歌》，第107–111叶）对勘，其中**四处有明文可据**：' +",
    ind + "'①「陈臭腌□」，四库本作「陳臭**醃藏**皆陰類」；②「炙□之物」，四库本作「**炙煿**之物須冷啖」，底本作「冷吃」，「啖」「吃」亦异；' +",
    ind + "'③「嘘呵呼嘻吹及□」，四库本作「噓呵呼吸吹及**呬**」；④「食物稍冷休□啜」，四库本同卷另一首卫生歌（「聞避風如避箭」一首）作' +",
    ind + "'「無食肉稍冷，休**哺**啜」——前拟作「餔」，影印实为口旁之「哺」。' +",
    ind + "'惟⑤「新旧有□皆可治」，四库本该句作「斷然百病皆可治」，是**整句异文而非一字之缺**，「疴」字终无明文。' +",
    ind + "'**明文虽可据，本校仍不代古人补字**——补字是改古人之文，出校存疑是记其所阙，两事不可混。',",
]
lines[i:i + 4] = new_block
io.open(p, 'w', encoding='utf-8', newline='').write('\n'.join(lines))
print('OK block shoushi.js')

# ②③ 遵生八笺两条
p2 = os.path.join('data', 'zunsheng-2.js')
backup(p2)
subst1('zunsheng-2.js',
       "与「早饭宜早、午饭宜少」的养老之说相合**。'",
       "与「早饭宜早、午饭宜少」的养老之说相合**。"
       "今以《四库全书》本《遵生八笺》卷三（春季摄生消息论，影印第132叶）复勘，亦作「少飡申後飯」，"
       "「飡」即「餐」之异体，与底本、中华藏本三本同字，**此条同字校至此实证**。'")
subst1('zunsheng-2.js',
       "与下文「澄和心神」对看，可通**。'",
       "与下文「澄和心神」对看，可通**。"
       "今以《四库全书》本《遵生八笺》卷四《相心脏病法》影印（第9叶）复勘，作「心通微」、「定息火熾，澄和心神」——"
       "「熾」即「炽」，与底本、中华藏本三本并同，「于」字乃一本所增，「火炽」无别文，**二条同字校至此实证**。'")
print('done backups', BAK)
