// ═════════ ドット絵を描く道具 ═════════
// 画面の大きさと、ものの位置。layout.js の fit() が決める。scale 以外の単位はドット
const view = {
  scale: 3, // 1ドットを画面の何ピクセルで見せるか
  width: 320,
  height: 200,
  centerX: 160, // マスターの立つ位置
  targetX: 160, // マスターがこれから動いていく位置
  counterY: 140, // カウンターの上のふち
};

const createCanvas = () => document.createElement('canvas');
const spriteCanvas = createCanvas();
const outlineCanvas = createCanvas();
const textCanvas = createCanvas();

// 四角をひとつ塗る。どの絵も、これを重ねて描いている
function rect(g, x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

// 文字をドットにして描く。x は文字の中央
function drawText(g, text, x, y, color) {
  const width = 160;
  const height = 20;
  textCanvas.width = width;
  textCanvas.height = height;
  const t = textCanvas.getContext('2d', { willReadFrequently: true });
  t.font = '16px DotGothic16,monospace';
  t.textBaseline = 'top';
  t.fillStyle = '#fff';
  let textWidth = 0;
  for (const char of text) {
    // となりの字とくっつかないよう、1ドットずつあける
    t.fillText(char, textWidth, 1);
    textWidth += Math.round(t.measureText(char).width) + 1;
  }
  textWidth--;

  const pixels = t.getImageData(0, 0, width, height).data;
  const left = x - (textWidth >> 1);
  for (let j = 0; j < height; j++)
    for (let i = 0; i < textWidth; i++) {
      const alpha = pixels[(j * width + i) * 4 + 3];
      if (alpha > 120) rect(g, left + i, y + j, 1, 1, color);
    }
}

// paint が描いた w×h の絵に、暗いふちどりをつけて (x, y) に置く
function drawOutlined(g, w, h, x, y, paint) {
  spriteCanvas.width = w;
  spriteCanvas.height = h;
  paint(spriteCanvas.getContext('2d'));

  // 同じ形を暗い色で塗りつぶし、上下左右に1ドットずらして下に敷く
  outlineCanvas.width = w;
  outlineCanvas.height = h;
  const o = outlineCanvas.getContext('2d');
  o.drawImage(spriteCanvas, 0, 0);
  o.globalCompositeOperation = 'source-in';
  o.fillStyle = '#1d0a14';
  o.fillRect(0, 0, w, h);
  g.drawImage(outlineCanvas, x + 1, y);
  g.drawImage(outlineCanvas, x - 1, y);
  g.drawImage(outlineCanvas, x, y - 1);
  g.drawImage(outlineCanvas, x, y + 1);
  g.drawImage(spriteCanvas, x, y);
}
