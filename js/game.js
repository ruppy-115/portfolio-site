// ═════════ ミニゲーム「ぴったり注ぎ」。マスターを連打すると始まる ═════════

// ───────── ここを書きかえると、始まり方・グラス・セリフが変わります ─────────
const START_TAPS = 5; // この回数を
const START_WITHIN = 2000; // このミリ秒のあいだに押すと始まる
// say: 注ぐ前のセリフ、depth: グラスの深さ（ドット）、widthAt: 底からの高さごとの幅、stem: 脚の長さ
// seconds: いっぱいになるまでの秒数、ice: 氷を入れるか、colors: お酒の色
const CUPS = [
  {
    say: '……お客さん、遊びたいのかい？ 押しているあいだ注ぐから、線ぴったりで離してごらん。',
    depth: 36,
    widthAt: () => 30,
    stem: 0,
    seconds: 3.8,
    ice: true,
    colors: { liquor: '#f2a24b', shade: '#c86f35', surface: '#ffe0a0' },
  },
  {
    say: '二杯めはハイボール。細いグラスは、すぐに満ちる。……恋と同じで、焦りは禁物さ。',
    depth: 54,
    widthAt: () => 20,
    stem: 0,
    seconds: 3.2,
    ice: true,
    colors: { liquor: '#f0c869', shade: '#c9993f', surface: '#fff3c4' },
  },
  {
    say: '最後はカクテル。底は細く、上は広い。夜の深さをはかるように、注いでごらん。',
    depth: 30,
    widthAt: (y) => 6 + (y >> 1) * 2,
    stem: 18,
    seconds: 3,
    ice: false,
    colors: { liquor: '#e8607a', shade: '#a8384f', surface: '#ffc2cc' },
  },
];
// 一杯ごとの、出来ばえに合わせたセリフ
const POUR_LINES = {
  perfect: [
    'ぴったりだ。……グラスのほうが、きみに恋をしたみたいだね。',
    'ぴったりだ。線と水面が、そっと口づけをしたのさ。',
    'ぴったりだ。……いま、店の時計が一秒だけ止まったよ。',
  ],
  near: [
    'あと、まつげ一本ぶん。その惜しさが、夜を美しくするのさ。',
    'いい手つきだ。月も、窓からのぞきこんでいるよ。',
    '惜しいね。……完璧じゃないほうが、また逢いたくなるものさ。',
  ],
  less: [
    '少し控えめだね。言えなかったひとことみたいで、嫌いじゃないよ。',
    'グラスがまだ、寂しそうだ。遠慮は、扉の外に置いておいで。',
  ],
  more: [
    '少し注ぎすぎたね。想いがあふれるのは、悪いことじゃないさ。',
    '線を越えてしまったね。……大人の夜には、よくあることさ。',
  ],
  spill: ['……こぼれたぶんは、月が飲んだことにしておこう。'],
};
// [合計がこの点数以上なら, セリフ]。満点は300点
const TOTAL_LINES = [
  [300, '満点だ。……参ったな。今夜からこのカウンターは、きみのものさ。'],
  [270, 'その指先、夜に愛されてるね。隣に立ってくれないか？'],
  [210, 'いい夜を注いでくれたね。この三杯は、忘れないよ。'],
  [120, '不器用な一杯ほど、心に残るものさ。乾杯しよう。'],
  [0, 'お酒より、笑い声のほうが多くこぼれた夜だね。それが一番さ。'],
];

// 遊んでいるあいだだけ中身が入る。{ draw: グラスとボトルを描く, end: 終わらせる }
let game = null;

// ゲームの中だけで使う変数が、ほかのファイルとぶつからないように包んでいる。
// 外から使うのは、最後に return している2つだけ
const { isRapidTap, startGame } = (() => {
  const TAP_GUARD = 500; // 連打の続きで、うっかり注がないように待つミリ秒
  const MIN_LEVEL = 4; // これより少ないと、注いだことにならない
  const barButtons = ['hMaster', 'hDisc', 'hGlass', 'hMoon', 'hCat'].map($);

  let state = ''; // ready: 注ぐ前、pour: 注いでいる、done: 採点、spill: あふれた、total: 合計
  let round; // 何杯めか（0から）
  let cup; // いまのグラス（CUPS のひとつ）
  let mark; // ねらう線の高さ
  let level; // 水面の高さ
  let score; // この一杯の点数
  let total; // ここまでの合計
  let pourStart; // 注ぎはじめた時刻
  let pourKey; // どの指やキーで注いでいるか
  let lastPress; // 最後に押した時刻
  let lastSound; // 最後に注ぐ音を鳴らした時刻
  let lastLine; // 最後に選んだ採点のセリフ

  // ───────── 始まりと終わり ─────────
  let taps = [];
  function isRapidTap() {
    const now = performance.now();
    taps = [...taps, now].slice(-START_TAPS);
    if (taps.length < START_TAPS || now - taps[0] > START_WITHIN) return false;
    taps = [];
    return true;
  }
  function startGame() {
    sayAtHome(''); // 開いているパネルを閉じる
    begin();
    lastPress = performance.now();
  }
  function begin() {
    game = { draw: drawGame, end };
    total = 0;
    barButtons.forEach((button) => (button.inert = true));
    startRound(0);
    $('menu').firstChild.focus({ preventScroll: true });
  }
  function end() {
    game = null;
    state = '';
    $('hPour').hidden = true;
    barButtons.forEach((button) => (button.inert = false));
    draw();
  }
  function leave(line) {
    end();
    sayAtHome(line);
  }
  const quit = ['やめる', () => leave('ああ、続きはまた今度。夜は、逃げたりしないさ。')];

  // ───────── 一杯ごとの流れ ─────────
  function startRound(index) {
    round = index;
    cup = CUPS[index];
    mark = Math.round(cup.depth * (0.55 + Math.random() * 0.3));
    getReady(cup.say);
  }
  function getReady(line) {
    level = 0;
    state = 'ready';
    lastPress = -Infinity;
    $('hPour').hidden = false;
    say(line, [['押して注ぐ', () => {}], quit]);
    const button = $('menu').firstChild;
    button.className = 'pour';
    button.onpointerdown = press;
    button.oncontextmenu = (e) => e.preventDefault();
    draw();
  }

  const inputKey = (e) => e.pointerId ?? e.code;
  function press(e) {
    if (state !== 'ready' || (e.type === 'pointerdown' && e.button)) return;
    const now = performance.now();
    const wait = now - lastPress;
    lastPress = now;
    if (wait < TAP_GUARD) return;
    pourKey = inputKey(e);
    pourStart = now;
    lastSound = now;
    state = 'pour';
    requestAnimationFrame(pour);
  }
  function pour() {
    if (state !== 'pour') return;
    const now = performance.now();
    level = levelAfter(now - pourStart);
    if (level >= cup.depth) return judge();
    // 音楽を流しているときだけ、注ぐ音も鳴らす。満ちるほど高くなる
    if (playing && now - lastSound > 70) {
      lastSound = now;
      playHiss(audio.currentTime, 0.12, 0.12, 900 + (level / cup.depth) * 2200);
    }
    draw();
    requestAnimationFrame(pour);
  }
  // e がないとき（ほかの画面に移ったときなど）は、どの指で注いでいても止める
  function release(e) {
    if (state !== 'pour' || (e && inputKey(e) !== pourKey)) return;
    level = levelAfter(performance.now() - pourStart);
    judge();
  }
  // 注ぎはじめてから ms ミリ秒後の水面の高さ。幅が広いところほど、ゆっくり上がる
  function levelAfter(ms) {
    const widths = Array.from({ length: cup.depth }, (_, y) => cup.widthAt(y));
    const capacity = widths.reduce((a, b) => a + b);
    let rest = (ms / 1000 / cup.seconds) * capacity;
    for (let y = 0; y < cup.depth; y++) {
      if (rest < widths[y]) return y + rest / widths[y];
      rest -= widths[y];
    }
    return cup.depth;
  }

  // ───────── 採点 ─────────
  function judge() {
    const poured = Math.round(level);
    if (poured < MIN_LEVEL)
      return getReady('おっと、まだ香りだけだ。線に届くまで、押したままでいてごらん。');

    const diff = poured - mark;
    const result = level >= cup.depth ? 'spill' : rateDiff(diff);
    state = result === 'spill' ? 'spill' : 'done';
    score = result === 'spill' ? 0 : scoreDiff(diff);
    total += score;
    $('hPour').hidden = true;
    if (playing && result === 'perfect') playChime();

    const isLast = round === CUPS.length - 1;
    const next = isLast ? ['合計を聞く', showTotal] : ['次の一杯', () => startRound(round + 1)];
    say(`${score}点。${pickLine(POUR_LINES[result])}`, [next, quit]);
    draw();
  }
  function rateDiff(diff) {
    if (diff === 0) return 'perfect';
    if (Math.abs(diff) < 3) return 'near';
    return diff < 0 ? 'less' : 'more';
  }
  // グラスの深さに対して、線から何割ずれたかで減点する
  function scoreDiff(diff) {
    return Math.max(0, Math.round(100 - (Math.abs(diff) / cup.depth) * 250));
  }
  // 続けて同じセリフにならないように選ぶ
  function pickLine(lines) {
    const others = lines.filter((line) => line !== lastLine);
    lastLine = others[Math.floor(Math.random() * others.length)] ?? lines[0];
    return lastLine;
  }
  function playChime() {
    [76, 79, 84].forEach((note, i) =>
      playTone(note, audio.currentTime + i * 0.09, 0.3, 0.12, 'triangle'),
    );
  }
  function showTotal() {
    state = 'total';
    const [, line] = TOTAL_LINES.find(([min]) => total >= min);
    say(`三杯で${total}点。${line}`, [
      ['もう一度', begin],
      ['もどる', () => leave('さて、夜の続きをしようか。何の話がいい？')],
    ]);
    draw();
  }

  // ───────── グラスとボトルの絵 ─────────
  const leftOf = (centerX, w) => centerX - (w >> 1);

  function drawGame(g) {
    const x = view.centerX + 52; // グラスの中央
    const foot = view.counterY + 6; // コースターの上
    const bottom = foot - 2 - cup.stem; // グラスの底
    const poured = Math.round(level);
    drawBottleArm(g);
    drawCup(g, x, foot, bottom, poured);
    if (state === 'pour') drawStream(g, x, bottom - poured);
    if (state === 'spill') drawSpill(g, x, foot, bottom);
    drawMark(g, x, bottom - mark);
    if (state === 'done' || state === 'spill') drawScore(g, x);
  }
  // 右腕とボトル。注ぐときは口を下げる
  function drawBottleArm(g) {
    const isPouring = state === 'pour';
    const tilt = isPouring ? 0.55 : 0.1;
    const lift = isPouring ? 0 : -2;
    drawOutlined(g, 64, 80, view.centerX + 4, view.counterY - 98, (sprite) => {
      const dot = (x, y, w, h, color) => rect(sprite, x, y, w, h, color);
      // そで
      for (let i = 0; i < 38; i++) {
        const x = 11 + Math.round(i * 0.32);
        dot(x, 72 - i, 8, 1, '#fdf3e4');
        dot(x + 6, 72 - i, 2, 1, '#d3bdbf');
      }
      dot(22, 33, 9, 2, '#e8553f');
      // ボトル。左の底から右の口へ、1列ずつ描く
      for (let i = 0; i < 28; i++) {
        const y = Math.round(28 - (27 - i) * tilt) + lift;
        const isNeck = i > 17;
        const isCork = i > 25;
        const w = isNeck ? 4 : i > 15 ? 7 : 10;
        dot(21 + i, y - (w >> 1), 1, w, isCork ? '#e9c9a0' : '#33735c');
        dot(21 + i, y - (w >> 1) + 1, 1, 1, '#b4e6b4');
        if (i > 4 && i < 13) dot(21 + i, y - 2, 1, 5, '#f6e3c5'); // ラベル
      }
      // 手
      const handY = Math.round(28 - 21 * tilt) + lift;
      dot(24, handY + 1, 8, 33 - handY, '#eab38c');
      dot(24, handY + 1, 2, 33 - handY, '#ffd3ab');
      dot(30, handY + 2, 2, 32 - handY, '#c9835f');
    });
  }
  function drawCup(g, x, foot, bottom, poured) {
    const { liquor, shade, surface } = cup.colors;
    // コースターと脚
    rect(g, x - 13, foot, 26, 2, '#f0dcc0');
    rect(g, x - 13, foot + 1, 26, 1, '#b79c86');
    if (cup.stem) {
      rect(g, x - 1, bottom, 2, cup.stem, '#a5ded6');
      rect(g, x - 9, foot - 2, 18, 2, '#a5ded6');
      rect(g, x - 9, foot - 2, 18, 1, '#eaffff');
    }
    // お酒とグラス。底から1段ずつ描く
    for (let y = 0; y < cup.depth; y++) {
      const w = cup.widthAt(y);
      const left = leftOf(x, w);
      const row = bottom - 1 - y;
      const isSurface = y === poured - 1;
      rect(g, left, row, w, 1, '#2d6a6c');
      if (y < poured) rect(g, left, row, w, 1, isSurface ? surface : liquor);
      if (y < poured - 1) rect(g, left + w - 4, row, 3, 1, shade);
      rect(g, left - 1, row, 1, 1, '#c4f0ea');
      rect(g, left + w, row, 1, 1, '#7cc4bd');
      if (y > 3 && y < cup.depth - 3) rect(g, left + 1, row, 1, 1, '#eaffff');
    }
    if (cup.ice && poured > 12) {
      drawIce(g, x - 7, bottom - poured + 2);
      drawIce(g, x + 1, bottom - poured + 4);
    }
    // 底とふち
    const bottomW = cup.widthAt(0) + 2;
    rect(g, leftOf(x, bottomW), bottom, bottomW, 2, '#a5ded6');
    rect(g, leftOf(x, rimWidth()), bottom - cup.depth, rimWidth(), 1, '#eaffff');
  }
  const rimWidth = () => cup.widthAt(cup.depth - 1) + 2;
  function drawIce(g, x, y) {
    rect(g, x, y, 6, 6, '#ffe9bf');
    rect(g, x, y, 5, 1, '#fffaf0');
  }
  // ボトルの口から水面まで、注がれているお酒
  function drawStream(g, x, surfaceY) {
    const { liquor, surface } = cup.colors;
    const t = calm.matches ? 0 : Math.floor(performance.now() / 60);
    const mouthY = view.counterY - 69;
    rect(g, x, mouthY, 2, surfaceY - mouthY, liquor);
    rect(g, x, mouthY + (t % 6), 1, 5, surface);
    rect(g, x - 3 + (t % 3), surfaceY - 1, 2, 1, surface);
    rect(g, x + 3 - (t % 3), surfaceY - 2, 2, 1, surface);
  }
  function drawSpill(g, x, foot, bottom) {
    const { liquor, surface } = cup.colors;
    const left = leftOf(x, rimWidth());
    const top = bottom - cup.depth;
    rect(g, left - 1, top, 2, cup.depth + cup.stem, liquor);
    rect(g, left + rimWidth() - 1, top, 2, cup.depth + cup.stem, liquor);
    rect(g, x - 21, foot + 1, 42, 2, liquor);
    rect(g, x - 17, foot + 1, 30, 1, surface);
  }
  // ねらう線。水面がこの高さに来ると、ぴったり
  function drawMark(g, x, y) {
    const w = cup.widthAt(mark - 1) + 2;
    const left = leftOf(x, w);
    for (let i = 0; i < w; i += 4) rect(g, left + i, y, 2, 1, '#fff1dc');
    for (let i = 0; i < 4; i++) {
      rect(g, left - 3 - i, y - i, 1, i * 2 + 1, '#ff7a66');
      rect(g, left + w + 2 + i, y - i, 1, i * 2 + 1, '#ff7a66');
    }
  }
  function drawScore(g, x) {
    const centerX = Math.min(x, view.width - 29); // せまい画面でもはみ出さないように
    const top = view.counterY - 110;
    rect(g, centerX - 26, top, 52, 24, '#fff1dc');
    rect(g, centerX - 25, top + 1, 50, 22, '#26101f');
    drawText(g, `${score}点`, centerX, top + 2, '#fff1dc');
  }

  // ───────── 操作 ─────────
  $('hPour').onpointerdown = press;
  $('hPour').onmousedown = (e) => e.preventDefault(); // 選択肢の「注ぐ」を選んだままにする
  $('hPour').oncontextmenu = (e) => e.preventDefault();
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  addEventListener('blur', () => release());
  document.addEventListener('visibilitychange', () => release());
  // キーボードは、「押して注ぐ」を選んでスペースかエンター
  addEventListener('keydown', (e) => {
    if (game && e.repeat && e.target.closest?.('#menu')) e.preventDefault(); // 押したままで次へ進まないように
    if (!['Space', 'Enter'].includes(e.code) || !e.target.matches?.('.pour')) return;
    e.preventDefault();
    if (!e.repeat) press(e);
  });
  addEventListener('keyup', release);

  return { isRapidTap, startGame };
})();
