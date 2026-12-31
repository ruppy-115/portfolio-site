// ═════════ ロード画面。サイトを開いたときに出す。タップかキーで飛ばせる ═════════
const LOADING_TIME = 1800; // バーがたまるまでの時間（ミリ秒）
const LOADING_MAX = 4000; // 読み込みが終わらなくても、ここまで待ったら開店する
const LOADING_HOLD = 250; // 100% を見せておく時間
const LOADING_FADE = 300; // 消えていく時間

const FONT_URL = 'https://fonts.googleapis.com/css2?family=DotGothic16&display=swap';

// サイトの文字のフォントを読み込む。ここから読むと、届くのを待たずにロード画面を出せる
// 失敗したときも先へ進む（文字は端末のフォントになる）
const fontSheet = new Promise((resolve) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = FONT_URL;
  link.onload = link.onerror = resolve;
  document.head.append(link);
});

// ───────── ドット文字。フォントが届く前に出すので、自分で持っておく ─────────
const LOADING_GLYPHS = {
  L: ['##.....', '##.....', '##.....', '##.....', '##.....', '##...##', '#######'],
  O: ['.#####.', '##...##', '##...##', '##...##', '##...##', '##...##', '.#####.'],
  A: ['..###..', '.##.##.', '##...##', '##...##', '#######', '##...##', '##...##'],
  D: ['#####..', '##..##.', '##...##', '##...##', '##...##', '##..##.', '#####..'],
  I: ['######', '..##..', '..##..', '..##..', '..##..', '..##..', '######'],
  N: ['##...##', '###..##', '####.##', '#######', '##.####', '##..###', '##...##'],
  G: ['.#####.', '##...##', '##.....', '##.####', '##...##', '##...##', '.######'],
  '.': ['..', '..', '..', '..', '..', '##', '##'],
  '%': ['##...#', '##..##', '...##.', '..##..', '.##...', '##..##', '#...##'],
  0: ['.#####.', '##...##', '##..###', '##.#.##', '###..##', '##...##', '.#####.'],
  1: ['..##...', '.###...', '..##...', '..##...', '..##...', '..##...', '.####..'],
  2: ['.#####.', '##...##', '.....##', '...###.', '.###...', '##.....', '#######'],
  3: ['.#####.', '##...##', '.....##', '..####.', '.....##', '##...##', '.#####.'],
  4: ['...###.', '..####.', '.##.##.', '##..##.', '#######', '....##.', '....##.'],
  5: ['#######', '##.....', '######.', '.....##', '.....##', '##...##', '.#####.'],
  6: ['.#####.', '##.....', '##.....', '######.', '##...##', '##...##', '.#####.'],
  7: ['#######', '##...##', '....##.', '...##..', '..##...', '..##...', '..##...'],
  8: ['.#####.', '##...##', '##...##', '.#####.', '##...##', '##...##', '.#####.'],
  9: ['.#####.', '##...##', '##...##', '.######', '.....##', '.....##', '.#####.'],
};

// ───────── 描く。単位はドット ─────────
const LOADING_W = 146;
const LOADING_H = 35;

function drawLoading(percent) {
  const canvas = $('loadingCv');
  canvas.width = LOADING_W;
  canvas.height = LOADING_H;
  const scale = Math.max(2, Math.min(8, Math.floor((innerWidth * 0.55) / LOADING_W)));
  canvas.style.width = `${LOADING_W * scale}px`;

  const g = canvas.getContext('2d');
  g.fillStyle = '#fff1dc';
  drawLoadingText(g, 'LOADING...', 0);
  drawLoadingText(g, `${percent}%`, LOADING_H - 7);

  // バーの枠。角を1ドットずつ欠く
  const top = 12;
  const height = 11;
  g.fillRect(1, top, LOADING_W - 2, 1);
  g.fillRect(1, top + height - 1, LOADING_W - 2, 1);
  g.fillRect(0, top + 1, 1, height - 2);
  g.fillRect(LOADING_W - 1, top + 1, 1, height - 2);
  // 中身。残りは暗い色
  const inner = LOADING_W - 4;
  const filled = Math.round((inner * percent) / 100);
  g.fillRect(2, top + 2, filled, height - 4);
  g.fillStyle = '#4d4448';
  g.fillRect(2 + filled, top + 2, inner - filled, height - 4);
}
// 文字を左右の中央にそろえて描く
function drawLoadingText(g, text, y) {
  const glyphs = [...text].map((char) => LOADING_GLYPHS[char]);
  const width = glyphs.reduce((sum, rows) => sum + rows[0].length + 1, -1);
  let x = (LOADING_W - width) >> 1;
  for (const rows of glyphs) {
    rows.forEach((row, j) =>
      [...row].forEach((dot, i) => dot === '#' && g.fillRect(x + i, y + j, 1, 1)),
    );
    x += rows[0].length + 1;
  }
}

// ───────── 進める ─────────
let loadingReady = false; // 準備ができたら、main.js が true にする

// ロード画面が消えたら resolve する。main.js は、これを待ってから話しはじめる
const loadingDone = new Promise((resolve) => {
  const screen = $('loading');
  const startedAt = performance.now();
  let isSkipped = false;

  const tick = () => {
    const elapsed = performance.now() - startedAt;
    // 飛ばすのは、お店のスクリプトを読み終えてから
    const canSkip = isSkipped && document.readyState !== 'loading';
    const isFull = elapsed >= LOADING_TIME && loadingReady;
    if (canSkip || isFull || elapsed >= LOADING_MAX) {
      clearInterval(timer);
      drawLoading(100);
      setTimeout(close, canSkip ? 0 : LOADING_HOLD);
      return;
    }
    // 準備ができるまでは 90% で待つ
    const percent = Math.floor((elapsed / LOADING_TIME) * 100);
    drawLoading(Math.min(percent, loadingReady ? 99 : 90));
  };
  const close = () => {
    screen.classList.add('closing');
    setTimeout(finish, calm.matches ? 0 : LOADING_FADE);
  };
  const finish = () => {
    screen.hidden = true;
    removeEventListener('keydown', onKey);
    resolve();
  };
  // ロード中のキーを、うしろの店内に届かせない
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    e.stopImmediatePropagation();
    if (e.key === 'Tab') e.preventDefault();
    if (['Enter', ' ', 'Escape'].includes(e.key)) isSkipped = true;
  };

  const timer = setInterval(tick, 40);
  addEventListener('keydown', onKey);
  screen.onclick = () => (isSkipped = true);
  screen.hidden = false;
  drawLoading(0);
});
