// ═════════ 店内の動くもの。マスター、レコード、グラス、猫、音符 ═════════
// frame は 0.1 秒ごとに増える数。これをもとに、いまの動きを決める

// ───────── マスター ─────────
const MASTER_COLORS = {
  skin: '#eab38c',
  skinShade: '#c9835f',
  skinLight: '#ffd3ab',
  hair: '#d8d3dc',
  hairShade: '#a29bb3',
  hairLight: '#ffffff',
  shirt: '#fdf3e4',
  shirtShade: '#d3bdbf',
  vest: '#23504f',
  vestShade: '#163839',
  vestLight: '#38716c',
};
function drawMaster(g, frame) {
  const { centerX, counterY } = view;
  drawOutlined(g, 64, 80, centerX - 32, counterY - 80, (sprite) => {
    // 足もとの中央を (0, 0) として描く
    const dot = (x, y, w, h, color) => rect(sprite, 32 + x, 80 + y, w, h, color);
    const bob = !calm.matches && (frame >> 3) % 4 === 3 ? 1 : 0; // 息をして、少し沈む
    drawMasterBody(dot, bob);
    drawMasterFace(dot, bob, frame);
    drawMasterLeftArm(dot);
    if (!game) drawMasterPolishing(dot, frame); // ゲーム中の右手は、ボトルを持つ（game.js）
  });
}
function drawMasterBody(dot, bob) {
  const { shirt, shirtShade, vest, vestShade, vestLight } = MASTER_COLORS;
  [
    [-37, 20],
    [-36, 28],
    [-35, 34],
    [-34, 38],
    [-33, 40],
    [-32, 42],
  ].forEach(([y, w]) => dot(-w / 2, y + bob, w, 1, shirt));
  dot(-22, -31 + bob, 44, 31 - bob, shirt);
  dot(14, -30 + bob, 8, 30 - bob, shirtShade);
  dot(-22, -12, 2, 12, shirtShade);
  dot(-13, -36 + bob, 26, 36 - bob, vest);
  dot(9, -34 + bob, 4, 34 - bob, vestShade);
  dot(-13, -34 + bob, 1, 34 - bob, vestLight);
  dot(-14, -33 + bob, 1, 33, shirtShade);
  dot(13, -33 + bob, 1, 33, '#a88e9b');
  for (let i = 0; i < 13; i++)
    dot(
      -((7 - i * 0.5) | 0),
      -37 + i + bob,
      ((7 - i * 0.5) | 0) * 2,
      1,
      i % 4 === 3 ? '#f0dccd' : shirt,
    );
  dot(-1, -21 + bob, 1, 21, vestShade);
  [-18, -12, -6].forEach((y) => dot(1, y + bob, 2, 2, '#e9b98a'));
  // 蝶ネクタイ
  dot(-6, -37 + bob, 4, 5, '#e8553f');
  dot(2, -37 + bob, 4, 5, '#b5342f');
  dot(-2, -36 + bob, 4, 3, '#ff8a70');
}
function drawMasterFace(dot, bob, frame) {
  const { skin, skinShade, skinLight, hair, hairShade, hairLight } = MASTER_COLORS;
  const blink = !calm.matches && frame % 34 < 2;
  // 首と顔
  dot(-4, -42 + bob, 8, 5, skinShade);
  dot(-10, -63 + bob, 20, 20, skin);
  dot(-9, -43 + bob, 18, 2, skin);
  dot(-7, -41 + bob, 14, 1, skinShade);
  dot(7, -60 + bob, 3, 17, skinShade);
  dot(-10, -60 + bob, 1, 13, skinLight);
  dot(-12, -55 + bob, 2, 6, skin);
  dot(10, -55 + bob, 2, 6, skinShade);
  // 髪（オールバック）
  dot(-8, -70 + bob, 15, 1, hair);
  dot(-10, -69 + bob, 20, 2, hair);
  dot(-11, -67 + bob, 22, 5, hair);
  dot(-11, -62 + bob, 3, 8, hairShade);
  dot(8, -62 + bob, 3, 8, hairShade);
  dot(-8, -62 + bob, 3, 1, hair);
  dot(5, -62 + bob, 3, 1, hairShade);
  dot(-7, -69 + bob, 8, 1, hairLight);
  dot(-9, -67 + bob, 7, 1, hairLight);
  [-4, 0, 4].forEach((x) => dot(x, -67 + bob, 1, 5, hairShade));
  dot(6, -68 + bob, 4, 4, hairShade);
  // 眉・目・丸めがね
  dot(-8, -59 + bob, 6, 2, hair);
  dot(2, -59 + bob, 6, 2, hair);
  const lens = (x) => {
    dot(x + 1, -56 + bob, 5, 1, '#5d2a24');
    dot(x + 1, -50 + bob, 5, 1, '#5d2a24');
    dot(x, -55 + bob, 1, 5, '#5d2a24');
    dot(x + 6, -55 + bob, 1, 5, '#5d2a24');
  };
  const look = swapping ? -1 : 0; // かけ替えのときはレコードを見る
  if (blink) {
    dot(-6, -52 + bob, 3, 1, '#3a1a20');
    dot(3, -52 + bob, 3, 1, '#3a1a20');
  } else {
    dot(-5 + look, -54 + bob, 2, 3, '#2a1018');
    dot(4 + look, -54 + bob, 2, 3, '#2a1018');
  }
  lens(-8);
  lens(1);
  dot(-1, -54 + bob, 2, 1, '#5d2a24');
  // 鼻・ひげ・口
  dot(-1, -51 + bob, 2, 3, skinLight);
  dot(1, -51 + bob, 1, 3, skinShade);
  dot(-1, -48 + bob, 3, 1, skinShade);
  dot(-6, -47 + bob, 12, 2, hair);
  dot(-8, -46 + bob, 4, 2, hair);
  dot(4, -46 + bob, 4, 2, hairShade);
  dot(-9, -47 + bob, 1, 1, hair);
  dot(8, -47 + bob, 1, 1, hairShade);
  dot(-5, -47 + bob, 4, 1, hairLight);
  dot(-2, -44 + bob, 4, 1, '#9c4a40');
}
// 曲をかけ替えるときは、レコードに手をのばす
function drawMasterLeftArm(dot) {
  const { skin, skinShade, shirt, shirtShade } = MASTER_COLORS;
  if (swapping) {
    dot(-31, -17, 14, 7, shirt);
    dot(-31, -11, 14, 1, shirtShade);
    dot(-32, -16, 3, 6, '#e9b98a');
  } else {
    dot(-22, -15, 16, 7, shirt);
    dot(-22, -9, 15, 1, shirtShade);
    dot(-8, -15, 2, 7, '#e8553f');
    dot(-6, -15, 6, 6, skin);
    dot(-6, -10, 6, 1, skinShade);
  }
}
// 右腕と、布でグラスを磨く手もと
function drawMasterPolishing(dot, frame) {
  const { skin, skinShade, shirtShade } = MASTER_COLORS;
  const wipe = calm.matches ? 0 : [0, 1, 2, 1][(frame >> 1) & 3];
  dot(8, -15 + wipe, 14, 7, shirtShade);
  dot(8, -9 + wipe, 14, 1, '#a88e9b');
  dot(7, -15 + wipe, 2, 7, '#b5342f');
  // グラスと布
  dot(-3, -21, 9, 12, '#8fd6d0');
  dot(-2, -20, 7, 10, '#4fa39d');
  dot(-2, -20, 1, 9, '#eaffff');
  dot(-3, -21, 9, 1, '#eaffff');
  dot(1, -17 + wipe, 7, 8, '#fff');
  dot(1, -10 + wipe, 8, 2, '#e6cfd0');
  dot(3, -16 + wipe, 5, 5, skin);
  dot(3, -12 + wipe, 5, 1, skinShade);
}

// ───────── レコードプレーヤー ─────────
function drawRecordPlayer(g, frame) {
  const x = view.centerX - 71;
  const y = view.counterY + 4;
  rect(g, x, y - 9, 38, 9, '#6e3128');
  rect(g, x, y - 9, 38, 1, '#d99a74');
  rect(g, x, y - 2, 38, 2, '#451a1b');
  rect(g, x + 36, y - 8, 2, 8, '#451a1b');
  rect(g, x + 3, y - 6, 3, 2, '#e9b98a');
  rect(g, x + 8, y - 6, 3, 2, playing ? '#ff7a66' : '#451a1b');
  // 斜め上から見た盤
  [
    [10, -15],
    [16, -14],
    [20, -13],
    [22, -12],
    [20, -11],
    [16, -10],
  ].forEach(([w, j]) => rect(g, x + 15 - w / 2, y + j + 1, w, 1, '#15080f'));
  rect(g, x + 12, y - 12, 6, 2, '#e8553f');
  rect(g, x + 14, y - 12, 1, 1, '#fff1dc');
  if (playing && !calm.matches) {
    // 盤の光が、ぐるぐる回る
    const [shineX, shineY] = [
      [5, -12],
      [9, -14],
      [21, -12],
      [17, -10],
    ][(frame >> 1) & 3];
    rect(g, x + shineX, y + shineY + 1, 4, 1, '#6d5468');
  } else rect(g, x + 6, y - 11, 4, 1, '#6d5468');
  // 針。止まっているあいだは、上げておく
  rect(g, x + 31, y - 17, 3, 8, '#e9b98a');
  if (playing) for (let i = 0; i < 9; i++) rect(g, x + 31 - i, y - 16 + (i >> 1), 1, 1, '#fff1dc');
  else for (let i = 0; i < 8; i++) rect(g, x + 32, y - 17 - i, 1, 1, '#fff1dc');
}

// ───────── カウンターのグラス。歩数でお酒の量が変わる ─────────
function drawStepsGlass(g) {
  const x = view.centerX + 45;
  const y = view.counterY + 4;
  const w = 15;
  const h = 22;
  const level = stepsGlassLevel(h - 10);
  rect(g, x - 3, y, w + 6, 2, '#f0dcc0');
  rect(g, x - 3, y + 1, w + 6, 1, '#b79c86');
  rect(g, x, y - h, w, h, '#2d6a6c');
  rect(g, x + 1, y - 2 - level, w - 2, level, '#f2a24b');
  rect(g, x + w - 4, y - 2 - level, 3, level, '#c86f35');
  rect(g, x + 1, y - 2 - level, w - 2, 1, '#ffe0a0');
  // 氷
  rect(g, x + 4, y - level, 4, 4, '#ffd08a');
  rect(g, x + 4, y - level, 3, 1, '#fff6da');
  rect(g, x, y - h, 1, h, '#c4f0ea');
  rect(g, x + w - 1, y - h, 1, h, '#7cc4bd');
  rect(g, x, y - 2, w, 2, '#a5ded6');
  rect(g, x + 2, y - h + 2, 1, h - 6, '#eaffff');
  rect(g, x, y - h, w, 1, '#eaffff');
}
// お酒の高さ。0歩でも空にはせず、6ドットは入れておく
function stepsGlassLevel(range) {
  if (!walk) return 13;
  return 6 + Math.round(Math.min(1, walk.steps / DATA.steps.goal) * range);
}

// ───────── 猫 ─────────
// せまい画面ではカウンターに席がないので、酒棚のいちばん下の段で寝る
const isCatOnShelf = () => view.width <= 250;
// マスターとカウンターから見た、猫の絵の左上
const catOffset = () => (isCatOnShelf() ? { x: -73, y: -54 } : { x: 84, y: -23 });
function drawCat(g, frame) {
  const { x: offsetX, y: offsetY } = catOffset();
  drawOutlined(g, 54, 30, view.centerX + offsetX, view.counterY + offsetY, (sprite) => {
    const dot = (x, y, w, h, color) => rect(sprite, x, y + 1, w, h, color);
    const fur = '#4d4258';
    const furLight = '#7a6b88';
    const breath = !calm.matches && (frame >> 3) & 1;
    dot(14, 12 - breath, 20, 1, fur);
    dot(10, 13 - breath, 28, 2, fur);
    dot(8, 15, 33, 11, fur);
    dot(14, 13 - breath, 16, 1, furLight);
    dot(2, 13, 14, 12, fur);
    dot(1, 15, 16, 8, fur);
    dot(2, 9, 2, 4, fur);
    dot(4, 11, 2, 2, fur);
    dot(13, 9, 2, 4, fur);
    dot(11, 11, 2, 2, fur);
    dot(3, 11, 1, 2, '#d98a94');
    dot(13, 11, 1, 2, '#d98a94');
    dot(4, 18, 3, 1, '#fff1dc');
    dot(10, 18, 3, 1, '#fff1dc');
    dot(8, 20, 2, 1, '#d98a94');
    dot(4, 24, 12, 2, furLight);
    const tail = !calm.matches && frame % 20 < 5 ? -2 : 0; // しっぽを上げる
    dot(38, 22, 10, 4, fur);
    dot(46, 18 + tail, 4, 7 - tail, fur);
    dot(47, 16 + tail, 3, 3, furLight);
  });
}

// ───────── 音楽が流れているあいだ、レコードからのぼる音符 ─────────
const NOTE_COLORS = ['#ff9a80', '#fff1dc', '#8fe0cf'];
function drawMusicNotes(g, frame) {
  NOTE_COLORS.forEach((color, i) => {
    const rise = calm.matches ? i * 12 : (frame + i * 13) % 39;
    if (rise >= 36) return;
    const x = view.centerX - 56 + i * 5 + [0, 1, 2, 1][(rise >> 2) & 3];
    const y = view.counterY - 20 - rise;
    rect(g, x, y, 3, 2, color);
    rect(g, x + 2, y - 6, 1, 6, color);
    rect(g, x + 3, y - 6, 2, 2, color);
  });
}
