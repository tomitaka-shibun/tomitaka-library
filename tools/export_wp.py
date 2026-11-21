# 本のデータ（books/*.js）→ WordPressの「テキスト」タブに貼る本文
import json, sys, re, html
src, out = sys.argv[1], sys.argv[2]
s = open(src).read()
data = json.loads(s[s.index('] = ') + 4:s.rstrip().rindex(';')])
e = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
parts = []
for t, x in data['blocks']:
    if t == 'h1': parts.append(f'<h2>{e(x)}</h2>')
    elif t == 'h2': parts.append(f'<h3>{e(x)}</h3>')
    elif t == 'toc': parts.append('［目次］')
    elif t == 'gap': parts.append('&nbsp;')
    else:
        x = e(x).strip('\n')
        x = re.sub(r'\n\s*\n', '\n', x)       # 段落の中の空行は1つの改行に
        parts.append(x)
open(out, 'w').write('\n\n'.join(parts) + '\n')
print(out, len(parts), 'blocks', len(open(out).read()), 'chars')
