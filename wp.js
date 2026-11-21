/*
  図書館とおじいちゃんのWordPress（steelstory.jp）をつなぐ設定と、共通の読み取り処理
  作品はすべて投稿「ある日の便りに（詩らしきものとコラム）」（ID 4809）に、新しい順で入っている。
*/
window.WP = {
  site: "https://steelstory.jp",
  postId: 4809,
  // 本（Ver・3）に収めた最後の番号。これより新しい作品は、WordPressから読んで本に差し込む
  after: 68,

  // 作品の頭の行か？　例「92　ゆくかわの流れは絶えずして（2026年11月19日）」
  headRe: /^([0-9０-９]{1,3})[\s　]+([\s\S]*?)[\s　]*[（(](20\d\d)年\s*([0-9０-９]{1,2})月\s*([0-9０-９]{1,2})日[）)]?\s*$/,
  toNum(s) { return +String(s).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); },
  parseHead(t) {
    t = t.split('\n')[0].trim();
    if (t.length > 80) return null;
    const m = t.match(this.headRe);
    return m ? { num: this.toNum(m[1]), title: m[2].trim(), y: +m[3], m: this.toNum(m[4]), d: this.toNum(m[5]) } : null;
  },
  makeHead(w) { return `${w.num}　${w.title}（${w.y}年${w.m}月${w.d}日）`; },

  // 本1冊ぶんの投稿（見出し2＝部・章、見出し3＝小見出し、［目次］＝目次ページ）を本のブロックに変換する
  bookBlocks(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    const blocks = [];
    const push = (t, x) => { if (t === 'gap' && (!blocks.length || blocks[blocks.length - 1][0] === 'gap' || blocks[blocks.length - 1][0] === 'h1')) return; blocks.push([t, x]); };
    for (const el of d.children) {
      el.innerHTML = el.innerHTML.replace(/\n/g, '');   // HTMLの改行は意味がない。改行は<br>だけ
      el.querySelectorAll('br').forEach(b => b.replaceWith('\n'));
      const raw = el.textContent.replace(/\u00a0/g, ' ').replace(/[ \t]+$/gm, '').replace(/^\n+|\n+$/g, '');
      const tag = el.tagName;
      if (tag === 'H1' || tag === 'H2') { while (blocks.length && blocks[blocks.length - 1][0] === 'gap') blocks.pop(); blocks.push(['h1', raw.trim()]); continue; }
      if (/^H[3-6]$/.test(tag)) { push('h2', raw.trim()); continue; }
      if (raw.trim() === '［目次］') { blocks.push(['toc', '目次']); continue; }
      if (!raw.trim()) { push('gap', ''); continue; }
      push('p', raw);
    }
    while (blocks.length && blocks[blocks.length - 1][0] === 'gap') blocks.pop();
    return blocks;
  },

  // 公開されている本文（HTML）を、本のブロックに変換する。after より新しい作品だけ
  toBlocks(html, after) {
    const d = document.createElement('div');
    d.innerHTML = html;
    const blocks = [];
    let started = false;
    for (const p of d.querySelectorAll('p')) {
      p.querySelectorAll('br').forEach(b => b.replaceWith('\n'));
      const raw = p.textContent.replace(/ /g, ' ').replace(/[ \t]+$/gm, '').replace(/^\n+|\n+$/g, '');
      const t = raw.trim();
      if (!t) { if (started && blocks.length && blocks[blocks.length - 1][0] !== 'gap') blocks.push(['gap', '']); continue; }
      const h = this.parseHead(t);
      if (h && h.num <= after) break;
      if (h) {
        started = true;
        blocks.push(['h2', t.split('\n')[0].trim()]);
        const more = t.split('\n').slice(1).join('\n').trim();
        if (more) blocks.push(['p', more]);
        continue;
      }
      if (!started) continue;
      if (/^[0-9０-９]{1,2}[\s　]/.test(t) && t.length <= 40 && !t.endsWith('。')) { blocks.push(['h2', t]); continue; }
      blocks.push(['p', raw]);
    }
    while (blocks.length && blocks[blocks.length - 1][0] === 'gap') blocks.pop();
    return blocks;
  }
};
