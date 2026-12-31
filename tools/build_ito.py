# 伊藤信治の原稿（Word）→ books/ito.js
# 目次の行（行頭が字下げなし＝章、字下げあり＝節）と同じ文の本文の行を、見出しにする
import docx, re, json, sys
src, out = sys.argv[1], sys.argv[2]
ps = [p.text.replace('\r', '') for p in docx.Document(src).paragraphs]
TOC_START, TOC_END, BODY = 34, 72, 73          # 目次の範囲と本文の始まり（行番号）
clean = lambda t: re.sub(r'[\s　]+', '', re.sub(r'[\s　]*[0-9０-９]+[\s　]*$', '', t))
heads = {}
for t in ps[TOC_START + 1:TOC_END]:
    if t.strip():
        heads.setdefault(clean(t), 2 if t.startswith(('\u3000', ' ')) else 1)
heads[clean('始めに')] = 1
blocks, used = [['toc', '目次']], set()
def add(t, s=''):
    if t == 'gap' and (not blocks or blocks[-1][0] in ('gap', 'h1', 'h2', 'toc')):
        return
    if t in ('h1', 'h2'):
        while blocks and blocks[-1][0] == 'gap':
            blocks.pop()
    blocks.append([t, s])
for t in ps[BODY:]:
    s = t.rstrip().rstrip('\u3000 '); k = clean(s)
    if not k:
        add('gap'); continue
    hit = k if k in heads and k not in used else next((h for h in heads if h not in used and len(k) >= 6 and (h.startswith(k[:8]) or k.startswith(h[:8]))), None)
    if hit and len(s) <= 60:          # 目次と少し違う書き方でも、頭の8字が同じなら見出しとみなす
        used.add(hit); add('h1' if heads[hit] == 1 else 'h2', s.strip('\u3000 ')); continue
    if re.search(r'―伊藤戦術その[0-9０-９]+$', s.strip()) and len(s) <= 40:   # 「―伊藤戦術その〇」で終わる短い行も節の見出し
        add('h2', s.strip('\u3000 ')); continue
    if re.match(r'^[＊*]エピソード', s.strip()) and len(s) <= 60:
        add('h2', s.strip('\u3000 ')); continue
    add('p', s)
while blocks and blocks[-1][0] == 'gap':
    blocks.pop()
open(out, 'w').write('(window.BOOK_DATA = window.BOOK_DATA || {})["ito"] = '
                     + json.dumps({'blocks': blocks}, ensure_ascii=False, separators=(',', ':')) + ';\n')
missing = [k for k in heads if k not in used]
from collections import Counter
print(dict(Counter(b[0] for b in blocks)), '| 見つからない目次:', missing)
