// ═════════ 会話ウィンドウ。マスターのセリフと、その下の選択肢 ═════════
const TYPING_SPEED = 38; // 1文字を出す間隔（ミリ秒）

let fullLine = ''; // いま話しているセリフの全文
let shownLength = 0; // そのうち何文字まで出したか
let typingTimer;

// セリフを1文字ずつ出し、選択肢を入れかえる。menu は [文字, 押したときの動き] の一覧
function say(line, menu) {
  clearInterval(typingTimer);
  fullLine = line;
  $('line').setAttribute('aria-label', line);
  showLine(calm.matches ? line.length : 0);
  if (shownLength < line.length)
    typingTimer = setInterval(() => {
      showLine(shownLength + 1);
      if (shownLength >= fullLine.length) clearInterval(typingTimer);
    }, TYPING_SPEED);
  setMenu(menu);
}
function showLine(length) {
  shownLength = length;
  $('line').textContent = fullLine.slice(0, length);
}
function skipTyping() {
  clearInterval(typingTimer);
  showLine(fullLine.length);
}
function setMenu(menu) {
  const hadFocus = $('menu').contains(document.activeElement);
  const buttons = menu.map(([label, action]) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = action;
    return button;
  });
  $('menu').replaceChildren(...buttons);
  if (hadFocus) $('menu').firstChild.focus({ preventScroll: true });
}

// ───────── 選択肢 ─────────
const MENU = {
  // サイトを開いたとき
  hello: () => [
    [
      'いいね、お願い',
      () => {
        startMusic(0);
        sayAtHome(LINES.musicYes);
      },
    ],
    ['静かに飲みたい', () => sayAtHome(LINES.musicNo)],
  ],
  home: () => [
    [`${DATA.name}ってどんな人？`, goTo('about')],
    ['曲を変えて', goTo('music')],
    ['マスターと話す', chat],
    ['会員証', goTo('card')],
  ],
  // 経歴と趣味は「るなってどんな人？」の中から開く
  about: () => [
    ['経歴を聞く', goTo('career')],
    ['趣味を聞く', goTo('hobby')],
    ['もどる', goTo('bar')],
  ],
  career: () => [
    ['趣味を聞く', goTo('hobby')],
    ['もどる', goTo('about')],
  ],
  hobby: () => [
    ['経歴を聞く', goTo('career')],
    ['もどる', goTo('about')],
  ],
  card: () => [
    [
      'マスターと話す',
      () => {
        location.hash = 'bar';
        setTimeout(chat, 60); // 画面が切りかわってから話す
      },
    ],
    ['曲を変えて', goTo('music')],
    ['もどる', goTo('bar')],
  ],
  music: () => [
    ...TRACKS.map((track, i) => [track.name, () => changeTrack(i)]),
    ['もどる', goTo('bar')],
  ],
};

// ───────── 画面の切りかえ。URLの # のうしろが画面の名前になる ─────────
const currentPage = () => location.hash.slice(1);

// 押すと、その画面へ移る動きを作る
function goTo(page) {
  return () => {
    if (currentPage() === page) showPage();
    else location.hash = page; // hashchange で showPage が呼ばれる
  };
}
function showPage() {
  game?.end();
  const page = currentPage();
  const view = VIEWS[page];
  setPanel(view);
  if (view || page === 'music') say(LINES[page], MENU[page]());
  else say(LINES.back, MENU.home());
}

// パネルを閉じて、最初の選択肢にもどって話す
function sayAtHome(line) {
  if (location.hash && currentPage() !== 'bar') {
    history.replaceState(null, '', '#bar');
    setPanel(null);
  }
  say(line, MENU.home());
}

let chatIndex = 0;
function chat() {
  const lines = CHAT[rank()];
  sayAtHome(lines[chatIndex++ % lines.length]);
}
