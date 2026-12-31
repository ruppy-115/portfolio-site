// ═════════ 店内の背景。壁、酒棚、看板、窓、額と黒板、カウンター、ランプ ═════════
// 動かない絵なので backgroundCanvas に一度だけ描き、画面の大きさなどが変わったら描き直す
const backgroundCanvas = createCanvas();
let backgroundKey = ''; // どの状態で描いた背景か。空にすると描き直す

// 背景が古くなっていたら描き直す
function updateBackground() {
  const { width, height, centerX, counterY } = view;
  const hour = Math.floor(Date.now() / HOUR); // 開いたままでも月が変わるよう、1時間ごとに描き直す
  const key = [width, height, centerX, counterY, hour].join();
  if (key === backgroundKey) return;
  drawBackground();
  backgroundKey = key;
}

function drawBackground() {
  backgroundCanvas.width = view.width;
  backgroundCanvas.height = view.height;
  const g = backgroundCanvas.getContext('2d');
  // 瓶や星の並びは、この乱数を順に使って決まる。描く順番を変えると並びも変わる
  const random = seededRandom(77);
  drawWall(g);
  drawShelf(g, random);
  drawSign(g);
  drawWindow(g, random);
  drawPicture(g);
  drawBlackboard(g);
  drawCounter(g, random);
  drawLamps(g);
}

// ───────── 位置を決める ─────────
// 毎回同じ順番で数が出る乱数。描き直しても、瓶や星の並びが変わらない
function seededRandom(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
// size ごとに繰り返す模様を、どこから描きはじめるか
const patternStart = (size) => (((view.centerX % size) + size) % size) - size;

const SHELF_ROW = 33; // 棚の1段の高さ
const shelfWidth = () => Math.min(178, view.width - 14);
const shelfRows = () => Math.max(1, Math.floor((view.counterY - 58) / SHELF_ROW));
const shelfTop = () => view.counterY - 24 - shelfRows() * SHELF_ROW;

const WINDOW_TOP = -116; // カウンターから見た窓の高さ
const windowOffsetX = () => shelfWidth() / 2 + 22; // マスターから見た窓の左はし
const pictureLeft = () => view.centerX - shelfWidth() / 2 - 84;

// ───────── 壁と腰板 ─────────
function drawWall(g) {
  const { width, height, counterY } = view;
  rect(g, 0, 0, width, height, '#4a1626');
  for (let x = patternStart(16); x < width; x += 16) {
    rect(g, x, 0, 8, counterY, '#521a2b');
    for (let y = 6; y < counterY - 46; y += 18) {
      rect(g, x + 11, y, 2, 2, '#6b2838');
      rect(g, x + 10, y + 2, 4, 1, '#6b2838');
      rect(g, x + 11, y + 3, 2, 2, '#6b2838');
    }
  }
  rect(g, 0, 0, width, 5, '#260c17');
  rect(g, 0, 5, width, 2, '#7a3340');
  // 腰板
  rect(g, 0, counterY - 44, width, 44, '#35111d');
  rect(g, 0, counterY - 45, width, 2, '#8a4442');
  for (let x = patternStart(34); x < width; x += 34) {
    rect(g, x + 4, counterY - 38, 26, 34, '#2a0d17');
    rect(g, x + 4, counterY - 38, 26, 1, '#1c0810');
    rect(g, x + 4, counterY - 5, 26, 1, '#5c2530');
  }
}

// ───────── 酒棚 ─────────
const BOTTLE_COLORS = [
  // [ふつう, 影, 光]
  ['#c8463f', '#8a2733', '#ff9a80'],
  ['#e3a04f', '#a3662f', '#ffdb94'],
  ['#5fae7c', '#33735c', '#b4e6b4'],
  ['#7a4b8f', '#4c2c66', '#c394cf'],
  ['#d98a94', '#9c5266', '#ffd0cc'],
  ['#3d7fb0', '#24507c', '#9ad3ea'],
  ['#efe2c8', '#b79c86', '#ffffff'],
];
const BOTTLE_SHAPES = [
  // [幅, 高さ, 首の長さ]
  [6, 17, 5],
  [8, 13, 4],
  [5, 20, 7],
  [7, 15, 6],
];
function drawShelf(g, random) {
  const { centerX, counterY } = view;
  const shelfW = shelfWidth();
  const rows = shelfRows();
  const left = centerX - (shelfW >> 1);
  const top = shelfTop();
  const catLeft = centerX + catOffset().x; // せまい画面では、猫が寝るところに瓶を置かない
  rect(g, left - 6, top - 8, shelfW + 12, counterY - top + 8, '#5d2a24');
  rect(g, left - 6, top - 8, shelfW + 12, 2, '#a8604a');
  rect(g, left - 9, top - 11, shelfW + 18, 4, '#7c3c30');
  rect(g, left - 9, top - 11, shelfW + 18, 1, '#c98363');
  rect(g, left + shelfW + 4, top - 7, 2, counterY - top + 7, '#3d1719');
  rect(g, left, top, shelfW, counterY - top, '#123f45');
  for (let i = 0; i < rows; i++) {
    const y = top + i * SHELF_ROW;
    rect(g, left, y, shelfW, 30, '#17555a');
    rect(g, left, y + 13, shelfW, 17, '#1f7473');
    rect(g, left, y + 22, shelfW, 8, '#36968c');
    for (let x = 0; x < shelfW; x += 2) {
      rect(g, left + x, y + 12, 1, 1, '#1f7473');
      rect(g, left + x + 1, y + 21, 1, 1, '#36968c');
    }
    for (let x = left + 4; x < left + shelfW - 9;) {
      const shape = (random() * 4) | 0;
      const colors = BOTTLE_COLORS[(random() * 7) | 0];
      const isCatSpot = isCatOnShelf() && i === rows - 1 && x > catLeft - 8 && x < catLeft + 52;
      if (!isCatSpot) drawBottle(g, x, y + 30, shape, colors);
      x += 9 + ((random() * 4) | 0) + (random() < 0.12 ? 7 : 0);
    }
    rect(g, left, y + 30, shelfW, 3, '#8a4a38');
    rect(g, left, y + 30, shelfW, 1, '#d99a74');
    rect(g, left, y + SHELF_ROW, shelfW, 2, '#0f3339');
  }
  rect(
    g,
    left,
    top + rows * SHELF_ROW + 2,
    shelfW,
    counterY - top - rows * SHELF_ROW - 2,
    '#1b0a12',
  );
}
function drawBottle(g, x, bottom, shape, [color, shade, light]) {
  const [w, h, neck] = BOTTLE_SHAPES[shape];
  const body = h - neck;
  const top = bottom - body;
  const neckX = x + (w >> 1) - 1;
  const labelY = bottom - (body >> 1) - 2;
  rect(g, x, top, w, body, color);
  rect(g, x + w - 2, top + 1, 2, body - 1, shade);
  rect(g, x + 1, top + 1, 1, body - 3, light);
  rect(g, neckX, bottom - h, 2, neck, color);
  rect(g, neckX, bottom - h - 1, 2, 2, '#e9c9a0');
  rect(g, x + 1, labelY, w - 2, 4, '#f6e3c5');
  rect(g, x + 2, labelY + 1, w - 4, 1, shade);
}

// ───────── 看板 ─────────
function drawSign(g) {
  const { centerX } = view;
  const signW = 100;
  const left = centerX - signW / 2;
  const top = Math.max(9, shelfTop() - 9);
  rect(g, left - 2, top - 2, signW + 4, 28, '#1d0a14');
  rect(g, left, top, signW, 24, '#7a2434');
  rect(g, left, top, signW, 1, '#d8705f');
  rect(g, left, top + 23, signW, 1, '#4d1322');
  rect(g, left + 2, top + 2, signW - 4, 1, '#e9b98a');
  rect(g, left + 2, top + 21, signW - 4, 1, '#e9b98a');
  drawText(g, DATA.bar, centerX + 1, top + 3, '#3d0f1c');
  drawText(g, DATA.bar, centerX, top + 2, '#fff1dc');
}

// ───────── 窓（右） ─────────
function drawWindow(g, random) {
  const left = view.centerX + windowOffsetX();
  const top = view.counterY + WINDOW_TOP;
  const windowW = 64;
  const windowH = 66;
  if (left >= view.width) return;
  // 窓わくと空
  rect(g, left - 4, top - 4, windowW + 8, windowH + 8, '#7c3c30');
  rect(g, left - 4, top - 4, windowW + 8, 1, '#c98363');
  rect(g, left, top, windowW, windowH, '#24264f');
  rect(g, left, top + 26, windowW, 40, '#3b3468');
  rect(g, left, top + 44, windowW, 22, '#6a4a7c');
  for (let x = 0; x < windowW; x += 2) {
    rect(g, left + x, top + 25, 1, 1, '#3b3468');
    rect(g, left + x, top + 43, 1, 1, '#6a4a7c');
  }
  drawMoon(g, left + 19, top + 17);
  // 星。月の上には置かない
  for (let i = 0; i < 13; i++) {
    const x = Math.round(random() * windowW);
    const y = Math.round(random() * 34);
    if ((x - 19) ** 2 + (y - 17) ** 2 > 80) rect(g, left + x, top + y, 1, 1, '#d9d0f0');
  }
  // 街の明かり
  let x = 0;
  while (x < windowW) {
    const w = Math.min(8 + ((random() * 8) | 0), windowW - x);
    const h = 12 + ((random() * 20) | 0);
    rect(g, left + x, top + windowH - h, w, h, '#1d1a3a');
    for (let a = 2; a < w - 2; a += 3)
      for (let b = 3; b < h - 2; b += 4)
        if (random() < 0.45) rect(g, left + x + a, top + windowH - h + b, 1, 2, '#ffd58a');
    x += w;
  }
  // 窓のさんと、下の台
  rect(g, left + 31, top, 2, windowH, '#7c3c30');
  rect(g, left, top + 32, windowW, 2, '#7c3c30');
  rect(g, left - 7, top + windowH + 3, windowW + 14, 4, '#96503c');
  rect(g, left - 7, top + windowH + 3, windowW + 14, 1, '#d99a74');
}
// いまの満ち欠けに合わせ、影の部分もうっすら見せる
function drawMoon(g, centerX, centerY) {
  const angle = moonAngle(Date.now());
  const edge = Math.cos((angle * Math.PI) / 180);
  for (let y = -8; y <= 8; y++)
    for (let x = -8; x <= 8; x++) {
      if (x * x + y * y > 68) continue;
      // 満ちていくときは右から、欠けていくときは左が光る（日本からの見え方）
      const isLit = (angle < 180 ? x : -x) > (Math.sqrt(68 - y * y) + 0.3) * edge;
      rect(g, centerX + x, centerY + y, 1, 1, isLit ? '#fff1c9' : '#34365f');
    }
}

// ───────── 額と黒板（左） ─────────
function drawPicture(g) {
  const { counterY } = view;
  const left = pictureLeft();
  rect(g, left, counterY - 112, 44, 34, '#c98f5a');
  rect(g, left, counterY - 112, 44, 1, '#f3cd97');
  rect(g, left + 3, counterY - 109, 38, 28, '#f0dcc0');
  rect(g, left + 3, counterY - 94, 38, 13, '#3a8a84');
  rect(g, left + 22, counterY - 106, 1, 14, '#5d2a24');
  for (let i = 0; i < 9; i++) rect(g, left + 23, counterY - 105 + i, 1 + i, 1, '#c8463f');
  for (let i = 0; i < 7; i++) rect(g, left + 21 - i, counterY - 103 + i, i + 1, 1, '#fff');
  rect(g, left + 13, counterY - 94, 19, 3, '#5d2a24');
  rect(g, left + 15, counterY - 91, 15, 1, '#5d2a24');
}
function drawBlackboard(g) {
  const { counterY } = view;
  const left = pictureLeft();
  rect(g, left + 50, counterY - 98, 20, 26, '#7c3c30');
  rect(g, left + 52, counterY - 96, 16, 22, '#1d3a38');
  for (let i = 0; i < 4; i++)
    rect(g, left + 54, counterY - 92 + i * 4, 6 + ((i * 5) % 7), 1, '#d8e6d4');
}

// ───────── カウンター ─────────
function drawCounter(g, random) {
  const { width, height, counterY } = view;
  rect(g, 0, counterY, width, height - counterY, '#3d1517');
  rect(g, 0, counterY, width, 9, '#a65a3e');
  rect(g, 0, counterY, width, 1, '#f0b184');
  rect(g, 0, counterY + 1, width, 1, '#c47850');
  rect(g, 0, counterY + 9, width, 2, '#6e3128');
  rect(g, 0, counterY + 11, width, 3, '#210a0e');
  for (let i = 0; i < width / 9; i++)
    rect(g, random() * width, counterY + 3 + ((random() * 5) | 0), 6 + random() * 16, 1, '#934b36');
  for (let x = patternStart(40); x < width; x += 40) {
    rect(g, x, counterY + 14, 1, height, '#260b0f');
    rect(g, x + 1, counterY + 14, 1, height, '#572322');
    rect(g, x + 7, counterY + 20, 26, height, '#34110f');
    rect(g, x + 7, counterY + 20, 26, 1, '#1f080b');
  }
}

// ───────── 吊りランプと灯り ─────────
function drawLamps(g) {
  const { width, centerX } = view;
  const gap = Math.min(68, width / 2 - 16);
  for (const offset of [-gap, gap, -gap - 110, gap + 110, gap + 220, gap + 330]) {
    const x = centerX + offset;
    if (x > -30 && x < width + 30) drawLamp(g, x);
  }
}
function drawLamp(g, x) {
  const { counterY } = view;
  const shadeY = Math.max(30, Math.round(counterY * 0.27)); // かさの高さ
  // 下に広がる灯り。まばらなドットで、うすく重ねる
  for (let y = shadeY + 11; y < counterY; y++) {
    const reach = (9 + (y - shadeY) * 0.28) | 0;
    for (let i = -reach; i <= reach; i++)
      if (((x + i + y) & 1) === 0 && (Math.abs(i) < reach * 0.6 || (((x + i) >> 1) + y) % 2 === 0))
        rect(g, x + i, y, 1, 1, 'rgba(255,214,150,.17)');
  }
  rect(g, x - 22, counterY + 2, 44, 1, '#ffd9a6');
  rect(g, x - 15, counterY + 4, 30, 1, '#e0996b');
  rect(g, x, 0, 1, shadeY, '#1d0a14');
  rect(g, x - 2, shadeY - 2, 5, 3, '#c98f5a');
  for (let i = 0; i < 8; i++)
    rect(g, x - 3 - i, shadeY + i, 7 + i * 2, 1, i < 1 ? '#6fd0bb' : '#2c8579');
  for (let i = 1; i < 8; i++) {
    rect(g, x - 1 - i, shadeY + i, 2, 1, '#6fd0bb');
    rect(g, x + 1 + i, shadeY + i, 2, 1, '#1b5c5a');
  }
  rect(g, x - 11, shadeY + 8, 23, 1, '#e9b98a');
  rect(g, x - 5, shadeY + 9, 11, 2, '#fff6da');
  rect(g, x - 3, shadeY + 11, 7, 1, '#ffe3a3');
}
