// ═════════ パネル。自己紹介・経歴・趣味・会員証の画面 ═════════
// title: 見出し、note: 見出しの下のひとこと、body: 中身のHTML
const VIEWS = {
  about: {
    title: `${DATA.name}のこと`,
    note: 'はじめましての方へ。',
    body: () => listHtml(DATA.about),
  },
  career: {
    title: '経歴',
    note: 'これまでと、いま。',
    body: () => listHtml(DATA.career),
  },
  hobby: {
    title: '趣味のお品書き',
    note: '気になるものがあれば、話しかけてください。',
    body: () => listHtml(DATA.hobby),
  },
  card: {
    title: '会員証',
    note: '来店回数はこのブラウザが覚えています。',
    body: cardHtml,
  },
};

// view を渡すと開き、渡さなければ閉じる
function setPanel(view) {
  const panel = $('panel');
  panel.hidden = !view;
  if (view) {
    panel.innerHTML = `<h2>${escapeHtml(view.title)}</h2><p class="note">${escapeHtml(view.note)}</p>${view.body()}`;
    panel.scrollTop = 0;
  }
  fit();
}

// ───────── 中身のHTMLを作る ─────────
// [見出し, 内容, 補足] の一覧。内容が配列のときは、SNSのリンクにする
function listHtml(rows) {
  const items = rows.map(([label, value, detail]) => {
    const main = Array.isArray(value) ? value.map(snsHtml).join('') : escapeHtml(value);
    const sub = detail ? `<span>${escapeHtml(detail)}</span>` : '';
    return `<div><dt>${escapeHtml(label)}</dt><dd>${main}${sub}</dd></div>`;
  });
  return `<dl>${items.join('')}</dl>`;
}
function snsHtml({ icon, label, url }) {
  const text = iconSvg(icon) + escapeHtml(label);
  if (!url) return `<p class="sns off">${text}（準備中）</p>`;
  return `<a class="sns" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
}
function cardHtml() {
  return `<div id="card"><p>${escapeHtml(DATA.bar)}　${RANK_NAMES[rank()]}</p><p class="big">${visits}<small> 回目の来店</small></p></div>`;
}

// SNSのアイコン。#の場所をドットで塗る
const ICONS = {
  instagram: [
    '..########..',
    '.#........#.',
    '#.......##.#',
    '#...####.#.#',
    '#..#....#..#',
    '#..#....#..#',
    '#..#....#..#',
    '#..#....#..#',
    '#...####...#',
    '#..........#',
    '.#........#.',
    '..########..',
  ],
  x: [
    '####......##',
    '#..#.....##.',
    '.#..#...##..',
    '.##.##.##...',
    '..#..###....',
    '...#..#.....',
    '....#..#....',
    '...###..#...',
    '..##.##.##..',
    '.##...#..#..',
    '##.....#..#.',
    '#......####.',
  ],
};
function iconSvg(name) {
  const dots = ICONS[name].flatMap((row, y) =>
    [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : '')),
  );
  return `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${dots.join('')}"/></svg>`;
}
