// ═════════ はじまり。絵を動かし、ボタンをつなぎ、最初の画面を出す ═════════

// ───────── 絵を描く。奥にあるものから順に重ねる ─────────
const screen2d = $('cv').getContext('2d');
let frame = 0;

function draw() {
  updateBackground();
  screen2d.drawImage(backgroundCanvas, 0, 0);
  if (isCatOnShelf()) drawCat(screen2d, frame); // 棚はマスターの後ろ
  drawMaster(screen2d, frame);
  drawRecordPlayer(screen2d, frame);
  if (game) game.draw(screen2d);
  else drawStepsGlass(screen2d);
  if (!isCatOnShelf()) drawCat(screen2d, frame);
  if (playing) drawMusicNotes(screen2d, frame);
}

let drawnSwapping, drawnPlaying; // 最後に描いたときの、音楽の状態
function animate() {
  if (document.hidden) return;
  if (view.centerX !== view.targetX) {
    const distance = view.targetX - view.centerX;
    view.centerX += Math.abs(distance) < 3 ? distance : Math.round(distance * 0.4);
  }
  // 動きを減らす設定のときは、音楽の状態が変わったときだけ描く
  if (calm.matches && swapping === drawnSwapping && playing === drawnPlaying) return;
  frame++;
  draw();
  drawnSwapping = swapping;
  drawnPlaying = playing;
}

// ───────── ボタンとキーボード ─────────
$('hMaster').onclick = () => {
  if (isRapidTap())
    startGame(); // 連打するとミニゲーム（game.js）
  else chat();
};
$('hDisc').onclick = goTo('music');
$('hGlass').onclick = () => sayAtHome(glassLine());
$('hMoon').onclick = () => sayAtHome(moonLine());
$('hCat').onclick = () => sayAtHome(isCatOnShelf() ? LINES.catOnShelf : LINES.cat);
$('sound').onclick = () => (playing ? stopMusic() : startMusic(trackIndex));
$('line').onclick = skipTyping;
addEventListener('hashchange', showPage);

// Escでもどる。矢印キーで選択肢を動く
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return goTo('bar')();
  const columns = getComputedStyle($('menu')).gridTemplateColumns.split(' ').length;
  const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[e.key];
  if (!move || $('panel').contains(document.activeElement)) return;
  e.preventDefault();
  const buttons = [...$('menu').children];
  const current = buttons.indexOf(document.activeElement);
  const next = Math.max(0, Math.min(buttons.length - 1, current + move));
  buttons[current < 0 ? 0 : next].focus();
});

// ───────── 開店 ─────────
setInterval(animate, 100);
loadSteps();
setInterval(loadSteps, 10 * 60 * 1000); // 10分ごとに読み直す
new ResizeObserver(fit).observe($('stage'));

// フォントが届いたら、看板の文字を描き直す。最初のセリフの文字も、ここで読んでおく
const hello = HELLO[rank()](visits);
fontSheet
  .then(() => document.fonts?.load('16px DotGothic16', DATA.bar + hello))
  .then(fit)
  .catch(() => {})
  .then(() => (loadingReady = true));

// ロード画面が消えたら、マスターが話しはじめる
loadingDone.then(() => {
  if (VIEWS[currentPage()] || currentPage() === 'music') showPage();
  else {
    say(hello, MENU.hello());
    fit();
  }
});
