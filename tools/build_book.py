import docx, re, json, sys
d = docx.Document(sys.argv[1])
ps = [p.text.replace('\r','') for p in d.paragraphs]
H1 = {19,42,520,1287,1579,1905,2051,2290,2427,2639,2680,2693}
SKIP = {15,17,2714,2715} | set(range(0,19)) | set(range(32,42))
blocks = []
def add(t, s):
    if t == 'gap':
        if not blocks or blocks[-1][0] in ('gap','h1'): return
    blocks.append([t, s])
for i, raw in enumerate(ps):
    if i in SKIP: continue
    s = raw.rstrip()
    s = s.rstrip('　 ') if not s.strip('　 ') == '' else ''
    if i == 31: add('toc', '目次'); continue
    if not s.strip(): add('gap', ''); continue
    if i in H1: add('h1', s.strip('　 ')); continue
    if i == 521: add('sub', s); continue
    t = s.strip('　 ')
    if len(t) <= 48 and not t.endswith('。') and (
        re.match(r'^[0-9０-９]{1,3}[　 ]+\S', t) and ('（20' in t or '(20' in t or len(t) <= 40)
        or re.match(r'^[0-9０-９]{1,2}月[0-9０-９]{1,2}日', t)
        or (i == 1289)):
        add('h2', t); continue
    add('p', s)
while blocks and blocks[-1][0] == 'gap': blocks.pop()
book = {"title": "ある日の便りに", "subtitle": "詩らしきものとコラム", "edition": "Ver・3",
        "author": "冨高　幸雄", "kana": "とみたか　ゆきを", "date": "2025年6月", "blocks": blocks}
bid = sys.argv[3]
open(sys.argv[2], 'w').write('(window.BOOK_DATA = window.BOOK_DATA || {})[' + json.dumps(bid) + '] = ' + json.dumps(book, ensure_ascii=False, separators=(',', ':')) + ';\n')
from collections import Counter
print(Counter(b[0] for b in blocks))
for b in blocks:
    if b[0] in ('h1','toc','sub'): print(b)
