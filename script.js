// ───────── ここを書きかえると中身が変わります ─────────
const DATA = {
  name: 'るな',
  bar: 'BAR rivage', // 店名。変えるときは index.html の title と h1 も
  about: [
    ['名前', 'るな', ''],
    ['やっていること', '株式会社L&E Groupのエンジニア', ''],
    [
      'SNS',
      // url にプロフィールのURLを入れるとリンクになります。空のあいだは「準備中」と出ます
      [
        { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/t.runa_1105' },
        { icon: 'x', label: 'X', url: 'https://x.com/ruppydesu' },
      ],
      '',
    ],
    ['最近頑張りたいこと', 'AIの勉強', ''],
  ],
  career: [
    ['2024年', '株式会社L&E Group', 'SEOメディア事業部所属 インターン'],
    ['2026年', '慶應義塾大学文学部卒業', '社会学を専攻'],
    ['いま', '株式会社L&E Group', 'プロダクト開発部所属'],
  ],
  hobby: [
    ['音楽を聴く', 'あたたかい曲が好き', '奇妙礼太郎さん、星野源さん...'],
    ['ゲームをする', 'スプラトゥーン', 'わかばシューター好き'],
    ['楽器演奏', 'サックス', '中高では吹奏楽、大学ではFunkやSoul'],
    ['その他', 'アニメ、漫画も好き', '『暗殺教室』、『亜人』が好き'],
  ],
  steps: {
    goal: 8000, // この歩数でグラスがなみなみになる
    // iPhoneから届いた歩数の置き場所。読めないあいだ、グラスは飾りになります
    url: 'https://raw.githubusercontent.com/ruppy-115/portfolio-site/steps/steps.json',
  },
};

// ───────── 曲。1文字列=1小節（8分音符×8）、-はのばす、.は休み ─────────
const TRACKS = [
  {
    name: '月あかりのカウンター',
    mood: 'しっとり',
    say: '静かな夜には、これだな。',
    bpm: 92,
    swing: 0.3,
    wave: 'triangle',
    feel: 'swing',
    ch: ['D m7', 'G 7', 'C M7', 'A m7', 'D m7', 'G 7', 'C M7', 'C M7'],
    mel: [
      'A4 - F4 A4 C5 - A4 -',
      'B4 - - G4 F4 - D4 -',
      'E4 - G4 B4 - - G4 -',
      'A4 - - - . . E4 G4',
      'A4 - C5 - D5 - C5 A4',
      'B4 - A4 G4 F4 - A4 -',
      'G4 - - - - - E4 -',
      '. . . . . . . .',
    ],
  },
  {
    name: '雨やどりボサ',
    mood: 'のんびり',
    say: '雨がやむまで、ゆっくりしていきな。',
    bpm: 124,
    swing: 0,
    wave: 'triangle',
    feel: 'bossa',
    ch: ['A m7', 'D m7', 'G 7', 'C M7', 'F M7', 'B m7b5', 'E 7', 'A m7'],
    mel: [
      'E5 - - C5 - - A4 -',
      'F4 - A4 - C5 - - D5',
      'B4 - - D5 - - F5 -',
      'E5 - - - - . G4 .',
      'A4 - - C5 - - E5 -',
      'D5 - - B4 - - A4 -',
      'G#4 - B4 - D5 - - C5',
      'A4 - - - - . . .',
    ],
  },
  {
    name: 'はしご酒マーチ',
    mood: 'にぎやか',
    say: 'よし、景気よくいこう。',
    bpm: 152,
    swing: 0,
    wave: 'square',
    feel: 'march',
    ch: ['G M', 'E m', 'C M', 'D M', 'G M', 'E m', 'C M', 'D M'],
    mel: [
      'D5 . B4 . G4 . B4 .',
      'E5 - D5 B4 G4 - . .',
      'C5 . E5 . G5 . E5 .',
      'D5 - C5 A4 F#4 - . .',
      'D5 . B4 . G4 . B4 .',
      'G5 - F#5 E5 D5 - B4 -',
      'C5 - D5 - E5 - C5 -',
      'D5 - F#5 - A5 - . .',
    ],
  },
  {
    name: 'ラストオーダー',
    mood: '帰りぎわ',
    say: '名残おしいときの、とっておきさ。',
    bpm: 72,
    swing: 0.15,
    wave: 'sine',
    feel: 'ballad',
    ch: ['F M7', 'E m7', 'D m7', 'C M7', 'F M7', 'F m6', 'C M7', 'C M7'],
    mel: [
      'C5 - - - A4 - C5 -',
      'B4 - - - G4 - - -',
      'A4 - F4 - A4 - C5 -',
      'E5 - - - - - - -',
      'E5 - D5 - C5 - A4 -',
      'G#4 - - - C5 - D5 -',
      'G4 - - - E4 - - -',
      'C4 - - - - - - .',
    ],
  },
];
const $ = (i) => document.getElementById(i),
  calm = matchMedia('(prefers-reduced-motion:reduce)');

// ═════════ 音楽 ═════════
const N = {
  C: 0,
  'C#': 1,
  D: 2,
  'D#': 3,
  E: 4,
  F: 5,
  'F#': 6,
  G: 7,
  'G#': 8,
  A: 9,
  'A#': 10,
  B: 11,
};
const Q = {
  M7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  7: [0, 4, 7, 10],
  m7b5: [0, 3, 6, 10],
  m6: [0, 3, 7, 9],
  M: [0, 4, 7],
  m: [0, 3, 7],
};
const hz = (m) => 440 * 2 ** ((m - 69) / 12),
  midi = (s) => N[s.slice(0, -1)] + 12 * (+s.slice(-1) + 1);
let ac,
  bus,
  noise,
  cur = 0,
  playing = false,
  step = 0,
  nextT = 0,
  timer,
  swapping = false;
function boot() {
  if (ac) return;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  bus = ac.createGain();
  bus.gain.value = 0;
  const lp = ac.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3200;
  const cp = ac.createDynamicsCompressor();
  bus.connect(lp).connect(cp).connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function tone(m, t, len, vol, type) {
  const o = ac.createOscillator(),
    g = ac.createGain();
  o.type = type;
  o.frequency.value = hz(m);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(vol * 0.45, t + len * 0.7 + 0.013);
  g.gain.linearRampToValueAtTime(0, t + len + 0.03);
  o.connect(g).connect(bus);
  o.start(t);
  o.stop(t + len + 0.05);
}
function hiss(t, len, vol, f) {
  const s = ac.createBufferSource(),
    g = ac.createGain(),
    b = ac.createBiquadFilter();
  s.buffer = noise;
  b.type = 'bandpass';
  b.frequency.value = f;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  s.connect(b).connect(g).connect(bus);
  s.start(t);
  s.stop(t + len);
}
function play(T, s, t, e) {
  const bar = s >> 3,
    k = s & 7,
    [r, q] = T.ch[bar].split(' '),
    c = Q[q],
    root = 36 + N[r],
    up = c.map((v) => root + 24 + v - (N[r] > 6 ? 12 : 0)),
    m = T.mel[bar].split(' ');
  if (m[k] != '.' && m[k] != '-') {
    let l = 1;
    while (k + l < 8 && m[k + l] == '-') l++;
    tone(
      midi(m[k]) + (T.wave == 'square' ? 0 : 0),
      t,
      l * e * 0.94,
      T.wave == 'square' ? 0.085 : 0.24,
      T.wave,
    );
  }
  const bass = (v, l) => tone(root + v, t, l * e, 0.26, 'triangle'),
    pad = (l, v) => up.forEach((n) => tone(n, t, l * e, v, 'square'));
  if (T.feel == 'swing') {
    if (k % 2 == 0) bass([0, c[1], c[2], c[3] ?? 12][k / 2], 1.7);
    if (k == 0 || k == 5) pad(1.3, 0.018);
    if (k % 2 == 0 || k == 3 || k == 7) hiss(t, 0.07, k % 4 == 2 ? 0.09 : 0.05, 6500);
  }
  if (T.feel == 'bossa') {
    if (k == 0 || k == 4) bass(0, 2.6);
    if (k == 3 || k == 7) bass(c[2], 0.9);
    if ([0, 3, 6].includes(k)) pad(1, 0.018);
    hiss(t, 0.04, k % 2 ? 0.03 : 0.055, 7000);
  }
  if (T.feel == 'march') {
    if (k % 4 == 0) bass(k ? 7 : 0, 1.2);
    if (k % 4 == 2) pad(0.7, 0.026);
    if (k % 4 == 0) hiss(t, 0.09, 0.2, 160);
    if (k % 4 == 2) hiss(t, 0.09, 0.12, 2400);
  }
  if (T.feel == 'ballad') {
    if (k == 0) bass(0, 7);
    tone(up[[0, 1, 2, 3, 2, 3, 2, 1][k]] + 12, t, e * 1.6, 0.05, 'triangle');
  }
}
function pump() {
  const T = TRACKS[cur];
  while (nextT < ac.currentTime + 0.25) {
    const e = 30 / T.bpm,
      off = step % 2 ? e * T.swing * 0.66 : 0;
    play(T, step, nextT + off, e);
    nextT += e;
    step = (step + 1) % 64;
  }
}
const fade = (v, s) => {
  const t = ac.currentTime;
  bus.gain.cancelScheduledValues(t);
  bus.gain.setTargetAtTime(v, t, s);
};
function start(i) {
  boot();
  ac.resume().catch(() => {});
  clearInterval(timer);
  cur = i;
  step = 0;
  nextT = ac.currentTime + 0.12;
  playing = true;
  fade(0.6, 0.08);
  pump();
  timer = setInterval(pump, 60);
  label();
}
function stop() {
  playing = false;
  clearInterval(timer);
  if (ac) fade(0, 0.05);
  label();
}
function label() {
  $('sound').textContent = playing ? '♪ ' + TRACKS[cur].name + '　止める' : '♪ 音楽を流す';
  $('sound').setAttribute('aria-pressed', playing);
}
let swapT;
function change(i) {
  // 針を上げて、かけ替える
  boot();
  ac.resume().catch(() => {});
  clearTimeout(swapT);
  clearInterval(timer);
  fade(0, 0.04);
  swapping = true;
  playing = false;
  say(TRACKS[i].say, MENU.music());
  swapT = setTimeout(() => {
    swapping = false;
    start(i);
  }, 1000);
}
document.addEventListener('visibilitychange', () => {
  if (ac && playing)
    document.hidden
      ? ac.suspend()
      : ac.resume().then(() => (nextT = Math.max(nextT, ac.currentTime + 0.1)));
});

// ═════════ 会話 ═════════
let full = '',
  shown = 0,
  typer;
function say(t, menu) {
  clearInterval(typer);
  full = t;
  shown = calm.matches ? t.length : 0;
  $('line').setAttribute('aria-label', t);
  $('line').textContent = t.slice(0, shown);
  if (shown < t.length)
    typer = setInterval(() => {
      $('line').textContent = full.slice(0, ++shown);
      if (shown >= full.length) clearInterval(typer);
    }, 38);
  const had = $('menu').contains(document.activeElement);
  $('menu').replaceChildren(
    ...menu.map(([l, f]) => {
      const b = document.createElement('button');
      b.textContent = l;
      b.onclick = f;
      return b;
    }),
  );
  if (had) $('menu').firstChild.focus({ preventScroll: true });
}
$('line').onclick = () => {
  clearInterval(typer);
  shown = full.length;
  $('line').textContent = full;
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt() + ';');
// SNSのアイコン。#の場所をドットで塗る
const ICON = {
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
const icon = (k) =>
  `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${ICON[k]
    .map((r, y) => [...r].map((c, x) => (c == '#' ? `M${x} ${y}h1v1h-1z` : '')).join(''))
    .join('')}"/></svg>`;
const sns = (a) =>
  a
    .map(({ icon: k, label, url }) =>
      url
        ? `<a class="sns" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon(k)}${esc(label)}</a>`
        : `<p class="sns off">${icon(k)}${esc(label)}（準備中）</p>`,
    )
    .join('');
const rows = (a) =>
  '<dl>' +
  a
    .map(
      ([k, h, d]) =>
        `<div><dt>${esc(k)}</dt><dd>${Array.isArray(h) ? sns(h) : esc(h)}${d ? `<span>${esc(d)}</span>` : ''}</dd></div>`,
    )
    .join('') +
  '</dl>';
const VIEWS = {
  about: {
    h: DATA.name + 'のこと',
    n: 'はじめましての方へ。',
    b: () => rows(DATA.about),
    s: `${DATA.name}のことかい？ うちの常連でね。まあ、これを読んでごらん。`,
  },
  career: {
    h: '経歴',
    n: 'これまでと、いま。',
    b: () => rows(DATA.career),
    s: 'ここまでの道のりか。ボトルの年数みたいに、味が出てるだろう。',
  },
  hobby: {
    h: '趣味のお品書き',
    n: '気になるものがあれば、話しかけてください。',
    b: () => rows(DATA.hobby),
    s: '好きなものの話は、いい酒のつまみになる。気になるのはあるかい？',
  },
};

// ───────── 来店回数と会員証。ふだんはこのブラウザに保存、合言葉は復活用 ─────────
const KEY = 'bar-runa',
  WORD = [
    'みかづき クロネコ レコード とまりぎ ランプ コースター ほろよい はしご とびら まちあかり あまやどり よふかし ピアノ マッチ ふうりん ほしぞら'.split(
      ' ',
    ),
    'レモン ミント ジンジャー はちみつ シナモン オリーブ チェリー ライム ミルク こおり ココア ぶどう りんご うめ ゆず メロン'.split(
      ' ',
    ),
    'ソーダ ハイボール フィズ トニック サワー ラムネ カクテル モヒート ジュレップ スプリッツ パンチ コーヒー サイダー ロック トディ エール'.split(
      ' ',
    ),
  ];
let visits = 1;
try {
  const o = JSON.parse(localStorage.getItem(KEY) || '{}'),
    n = Date.now();
  visits = Math.min(255, Math.max(1, (o.n | 0) + (n - (o.t || 0) > 36e5 ? 1 : 0)));
  localStorage.setItem(KEY, JSON.stringify({ n: visits, t: n }));
} catch {}
const keep = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ n: visits, t: Date.now() }));
  } catch {}
};
const phrase = (n) => {
  const a = n >> 4,
    b = ((n & 15) + a * 5 + 3) & 15;
  return [WORD[0][a], WORD[1][b], WORD[2][(a * 7 + b * 3 + 5) & 15]].join('・');
};
const decode = (t) => {
  const c = t.normalize('NFKC').replace(/[\s・･、,.]/g, '');
  for (let n = 1; n < 256; n++) if (phrase(n).replace(/・/g, '') == c) return n;
  return 0;
};
const rank = () => (visits >= 10 ? 3 : visits >= 5 ? 2 : visits >= 2 ? 1 : 0),
  RANK = ['はじめてのお客', '顔なじみ', '常連', 'いちばん奥の席の人'];
const HELLO = [
  'いらっしゃい。はじめて見る顔だね。ここは「N」。……音楽、かけてもいいかい？',
  'おや、V回目だね。覚えてるよ。今夜も一曲、かけようか？',
  'V回目か。もう席は決まってるんだろう？ いつものように、一曲いくかい？',
  'V回目。……おかえり。今夜は少し、深い話でもしようか。まずは一曲。',
];
const hello = () => HELLO[rank()].replace('N', DATA.bar).replace('V', visits);
VIEWS.card = {
  h: '会員証',
  n: '来店回数はこのブラウザが覚えています。合言葉は、別の端末や記録が消えたとき用です。',
  s: 'うちの会員証だ。この合言葉を言ってくれれば、どこから来ても思い出すよ。',
  b: () => `<div id="card"><p>${esc(DATA.bar)}　${RANK[rank()]}</p><p class="big">${visits}<small> 回目の来店</small></p><p>合言葉<strong>${phrase(visits)}</strong></p></div>
 <div class="row"><button id="copy">合言葉をコピー</button></div>
 <label for="word">合言葉を伝える</label><form class="row" id="tell"><input id="word" autocomplete="off" placeholder="例 みかづき・レモン・ソーダ"><button>伝える</button></form>
 <p class="note" style="margin:0">たたき台の確認用：来店回数を変えてみる</p><div class="row" style="margin-bottom:0">${[1, 3, 5, 10].map((n) => `<button data-v="${n}">${n}回目</button>`).join('')}</div>`,
};
$('panel').addEventListener('submit', (e) => {
  e.preventDefault();
  const n = decode($('word').value);
  if (!n) return say('うーん、聞き覚えのない合言葉だな。もう一度言ってくれるかい？', MENU.card());
  const up = n > visits;
  visits = Math.max(visits, n);
  keep();
  panel(VIEWS.card);
  say(
    up
      ? `ああ、思い出した！ ${visits}回目のお客さんだ。おかえり。`
      : `その合言葉は${n}回目のものだね。今はもう${visits}回目だよ。`,
    MENU.card(),
  );
});
$('panel').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id == 'copy')
    navigator.clipboard.writeText(phrase(visits)).then(
      () => (b.textContent = 'コピーしました'),
      () => (b.textContent = '文字を選んでコピーしてください'),
    );
  if (b.dataset.v) {
    visits = +b.dataset.v;
    keep();
    panel(VIEWS.card);
    say(hello(), MENU.card());
  }
});
const go = (v) => () => {
  if (location.hash.slice(1) == v) show();
  else location.hash = v;
};
const MENU = {
  ask: () => [
    [
      'いいね、お願い',
      () => {
        start(0);
        home('それじゃ、一曲。……さて、何の話をしようか。');
      },
    ],
    ['静かに飲みたい', () => home('承知した。聴きたくなったら、レコードを押してくれ。')],
  ],
  home: () => [
    [DATA.name + 'ってどんな人？', go('about')],
    ['曲を変えて', go('music')],
    ['マスターと話す', chat],
    ['会員証', go('card')],
  ],
  // 経歴と趣味は「るなってどんな人？」の中から開く
  about: () => [
    ['経歴を聞く', go('career')],
    ['趣味を聞く', go('hobby')],
    ['もどる', go('bar')],
  ],
  career: () => [
    ['趣味を聞く', go('hobby')],
    ['もどる', go('about')],
  ],
  hobby: () => [
    ['経歴を聞く', go('career')],
    ['もどる', go('about')],
  ],
  card: () => [
    [
      'マスターと話す',
      () => {
        location.hash = 'bar';
        setTimeout(chat, 60);
      },
    ],
    ['曲を変えて', go('music')],
    ['もどる', go('bar')],
  ],
  music: () => [...TRACKS.map((t, i) => [`${t.name}`, () => change(i)]), ['もどる', go('bar')]],
};
const CHAT = [
  // 来店回数で深くなる話。0:初来店 1:2回目から 2:5回目から 3:10回目から
  [
    'グラスを磨いてるとね、だいたいの悩みは小さく見えてくるもんさ。',
    'あの猫かい？ いちばん古い常連さ。勘定は一度も払ってない。',
    '何度か通ってくれたら、もう少し深い話をしよう。',
  ],
  [
    '顔なじみには、少しだけ。……' + DATA.name + 'はね、カレーを焦がしたことがあるんだ。',
    'カウンターのグラスかい？ あれは、' + DATA.name + 'のぶんさ。歩いたぶんだけ、満ちるんだよ。',
  ],
  [
    '常連さんだから話すがね。……' + DATA.name + 'が大切にしているのは、「自分にされて嫌なことはしない」ことさ。',
    'いまの仕事を選んだ理由かい？ どこでも誰かの役に立てる人になりたいと思ったから、だそうだ。',
  ],
  [
    'ここだけの話だ。……' + DATA.name + 'には、いつか喫茶店を開きたいって夢があるんだよ。',
    '親しい人しか知らない話だがね。……' + DATA.name + 'は、自転車に乗りながらよく歌っているんだ。',
  ],
];

// ───────── 歩数。カウンターのグラスの量と、押したときのセリフが変わる ─────────
let walk = null; // { steps, ago } ago は何日前の歩数か
function loadSteps() {
  fetch(DATA.steps.url, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      const today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), // 日本の日付
        ago = Math.round((Date.parse(today) - Date.parse(d?.date)) / 864e5);
      // 1週間より古い歩数は使わない
      walk = Number.isInteger(d?.steps) && d.steps >= 0 && ago >= 0 && ago < 7 ? { steps: d.steps, ago } : null;
      draw();
    })
    .catch(() => {});
}
function glassTalk() {
  if (!walk) return `これは、${DATA.name}のぶんさ。たくさん歩いた日は、たくさん用意しておくんだ。`;
  const { steps, ago } = walk,
    r = steps / DATA.steps.goal,
    n = steps.toLocaleString('ja-JP'),
    day = ['今日', '昨日'][ago] ?? `${ago}日前`,
    who = `${day}の${DATA.name}は、`;
  if (r >= 1) return `${who}${n}歩も歩いたみたいだ。だから、たくさん用意してるよ。`;
  if (r >= 0.5) return `${who}${n}歩、歩いたみたいだ。だから、多めに用意してるよ。`;
  if (ago) return `${who}${n}歩だったみたいだ。だから、少なめに用意してるよ。`;
  if (!steps) return `${who}まだ0歩みたいだ。歩いたぶんだけ、用意するとしよう。`;
  return `${who}まだ${n}歩みたいだ。だから、いまは少なめに用意してるよ。`;
}
// 窓の月を押したときのセリフ。[この角度まで, セリフ]。角度は moonAngle と同じ
const MOON = [
  [10, '今夜は新月だね。見えなくても、月はちゃんとそこにいるよ。'],
  [50, '三日月だね。細いけれど、いい光だ。'],
  [80, '少しずつ満ちてきたね。もうすぐ、上弦の月だ。'],
  [100, '上弦の月だね。ちょうど半分、ここから満ちていくんだ。'],
  [170, 'ふくらんできたね。満月まで、もう少しだ。'],
  [190, '満月だね。こんな夜は、ゆっくりしていくといい。'],
  [260, '満月を過ぎて、少しずつ欠けていくところだね。'],
  [280, '下弦の月だね。ちょうど半分、ここから細くなっていくんだ。'],
  [350, '細くなってきたね。もうすぐ、新月だ。'],
  [360, '今夜は新月だね。見えなくても、月はちゃんとそこにいるよ。'],
];
const moonTalk = () => {
  const a = moonAngle(Date.now());
  return MOON.find(([to]) => a < to)[1];
};
let game = null; // 遊んでいるあいだだけ、ミニゲームの中身が入る（game.js）
let ci = 0;
function chat() {
  const c = CHAT[rank()];
  home(c[ci++ % c.length]);
}
function home(t) {
  if (location.hash && location.hash != '#bar') {
    history.replaceState(null, '', '#bar');
    panel();
  }
  say(t, MENU.home());
}
function panel(v) {
  const p = $('panel');
  p.hidden = !v;
  if (v) {
    p.innerHTML = `<h2>${esc(v.h)}</h2><p class="note">${esc(v.n)}</p>` + v.b();
    p.scrollTop = 0;
  }
  fit();
}
function show() {
  game?.end();
  const id = location.hash.slice(1),
    v = VIEWS[id];
  panel(v);
  if (v) say(v.s, MENU[id]());
  else if (id == 'music') say('曲かい？ どんな気分か、選んでくれ。', MENU.music());
  else say('さて、ほかに聞きたいことは？', MENU.home());
}
addEventListener('hashchange', show);
$('hMaster').onclick = chat;
$('hDisc').onclick = go('music');
$('hGlass').onclick = () => home(glassTalk());
$('hMoon').onclick = () => home(moonTalk());
$('hCat').onclick = () => home('この子は、うちの常連なんだよ。いつもその席で、うとうとしてるのさ。');
$('sound').onclick = () => (playing ? stop() : start(cur));
addEventListener('keydown', (e) => {
  const b = [...$('menu').children],
    i = b.indexOf(document.activeElement),
    c = getComputedStyle($('menu')).gridTemplateColumns.split(' ').length,
    d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: c, ArrowUp: -c }[e.key];
  if (e.key == 'Escape') return go('bar')();
  if (!d || $('panel').contains(document.activeElement)) return;
  e.preventDefault();
  b[i < 0 ? 0 : Math.max(0, Math.min(b.length - 1, i + d))].focus();
});

// ═════════ ドット絵 ═════════
const cv = $('cv'),
  cx2 = cv.getContext('2d'),
  bg = document.createElement('canvas'),
  spr = document.createElement('canvas'),
  tmp = document.createElement('canvas');
let K = 3,
  W = 320,
  H = 200,
  CX = 160,
  TX = 160,
  CY = 140,
  bgKey = '',
  tick = 0;
const R = (g, x, y, w, h, c) => {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
function fit() {
  const st = $('stage'),
    w = st.clientWidth,
    h = st.clientHeight,
    top = $('talk').offsetTop - 22,
    wide = w > 640,
    open = !$('panel').hidden;
  K = Math.max(1.5, Math.min(Math.round((top / 185) * 2) / 2, Math.floor((w / 150) * 2) / 2));
  W = Math.ceil(w / K);
  H = Math.ceil(h / K);
  CY = Math.round(top / K) - 7;
  TX = Math.round(open && wide ? Math.max(W * 0.23, 48) : W / 2);
  if (cv.width != W || cv.height != H) {
    cv.width = W;
    cv.height = H;
    CX = TX;
  }
  if (calm.matches) CX = TX;
  cv.style.width = W * K + 'px';
  cv.style.height = H * K + 'px';
  $('panel').style.maxHeight = top - $('panel').offsetTop - 8 + 'px';
  const put = (e, x, y, a, b) =>
    (e.style.cssText = `left:${(TX + x) * K}px;top:${(CY + y) * K}px;width:${a * K}px;height:${b * K}px`);
  put($('hMaster'), -25, -76, 50, 74);
  put($('hDisc'), -73, -24, 42, 30);
  put($('hGlass'), 40, -28, 26, 32);
  put($('hCat'), 84, -24, 52, 30);
  $('hCat').hidden = W <= 250; // 猫がいない幅では押せなくする
  // 窓の左上のガラス。月が画面の外にあるときは押せなくする
  const mx = Math.min(178, W - 14) / 2 + 22;
  put($('hMoon'), mx, -116, 31, 32);
  $('hMoon').hidden = TX + mx + 19 >= W;
  bgKey = '';
  draw();
}
function text(g, s, x, y, c) {
  // 文字もドットにする
  tmp.width = 160;
  tmp.height = 20;
  const t = tmp.getContext('2d', { willReadFrequently: true });
  t.font = '16px DotGothic16,monospace';
  t.textBaseline = 'top';
  t.fillStyle = '#fff';
  let w = 0;
  for (const ch of s) {
    // となりの字とくっつかないよう、1ドットずつあける
    t.fillText(ch, w, 1);
    w += Math.round(t.measureText(ch).width) + 1;
  }
  w--;
  const d = t.getImageData(0, 0, 160, 20).data;
  for (let j = 0; j < 20; j++)
    for (let i = 0; i < w; i++)
      if (d[(j * 160 + i) * 4 + 3] > 120) R(g, x - (w >> 1) + i, y + j, 1, 1, c);
}
function bottle(g, x, b, k, c) {
  const [w, h, n] = [
      [6, 17, 5],
      [8, 13, 4],
      [5, 20, 7],
      [7, 15, 6],
    ][k],
    [m, d, l] = c;
  R(g, x, b - h + n, w, h - n, m);
  R(g, x + w - 2, b - h + n + 1, 2, h - n - 1, d);
  R(g, x + 1, b - h + n + 1, 1, h - n - 3, l);
  R(g, x + (w >> 1) - 1, b - h, 2, n, m);
  R(g, x + (w >> 1) - 1, b - h - 1, 2, 2, '#e9c9a0');
  R(g, x + 1, b - ((h - n) >> 1) - 2, w - 2, 4, '#f6e3c5');
  R(g, x + 2, b - ((h - n) >> 1) - 1, w - 4, 1, d);
}
// 月の満ち欠けを角度で返す（0=新月、90=上弦、180=満月、270=下弦）
function moonAngle(ms) {
  const d = (ms - Date.UTC(2000, 0, 1, 12)) / 864e5, // 2000年1月1日正午からの日数
    sin = (deg) => Math.sin((deg * Math.PI) / 180),
    D = 297.8502 + 12.19074912 * d, // 太陽と月の平均の離れ具合
    S = 357.5291 + 0.98560028 * d, // 太陽の位置によるずれ
    M = 134.9634 + 13.06499295 * d, // 月の位置によるずれ
    a =
      D +
      6.289 * sin(M) -
      2.1 * sin(S) +
      1.274 * sin(2 * D - M) +
      0.658 * sin(2 * D) +
      0.214 * sin(2 * M);
  return ((a % 360) + 360) % 360;
}
function scene() {
  bg.width = W;
  bg.height = H;
  const g = bg.getContext('2d'),
    r = rnd(77);
  R(g, 0, 0, W, H, '#4a1626');
  for (let x = (((CX % 16) + 16) % 16) - 16; x < W; x += 16) {
    R(g, x, 0, 8, CY, '#521a2b');
    for (let y = 6; y < CY - 46; y += 18) {
      R(g, x + 11, y, 2, 2, '#6b2838');
      R(g, x + 10, y + 2, 4, 1, '#6b2838');
      R(g, x + 11, y + 3, 2, 2, '#6b2838');
    }
  }
  R(g, 0, 0, W, 5, '#260c17');
  R(g, 0, 5, W, 2, '#7a3340');
  // 腰板
  R(g, 0, CY - 44, W, 44, '#35111d');
  R(g, 0, CY - 45, W, 2, '#8a4442');
  for (let x = (((CX % 34) + 34) % 34) - 34; x < W; x += 34) {
    R(g, x + 4, CY - 38, 26, 34, '#2a0d17');
    R(g, x + 4, CY - 38, 26, 1, '#1c0810');
    R(g, x + 4, CY - 5, 26, 1, '#5c2530');
  }
  // 酒棚
  const sw = Math.min(178, W - 14),
    sx = CX - (sw >> 1),
    n = Math.max(1, Math.floor((CY - 58) / 33)),
    sy = CY - 24 - n * 33;
  R(g, sx - 6, sy - 8, sw + 12, CY - sy + 8, '#5d2a24');
  R(g, sx - 6, sy - 8, sw + 12, 2, '#a8604a');
  R(g, sx - 9, sy - 11, sw + 18, 4, '#7c3c30');
  R(g, sx - 9, sy - 11, sw + 18, 1, '#c98363');
  R(g, sx + sw + 4, sy - 7, 2, CY - sy + 7, '#3d1719');
  R(g, sx, sy, sw, CY - sy, '#123f45');
  const cols = [
    ['#c8463f', '#8a2733', '#ff9a80'],
    ['#e3a04f', '#a3662f', '#ffdb94'],
    ['#5fae7c', '#33735c', '#b4e6b4'],
    ['#7a4b8f', '#4c2c66', '#c394cf'],
    ['#d98a94', '#9c5266', '#ffd0cc'],
    ['#3d7fb0', '#24507c', '#9ad3ea'],
    ['#efe2c8', '#b79c86', '#ffffff'],
  ];
  for (let i = 0; i < n; i++) {
    const y = sy + i * 33;
    R(g, sx, y, sw, 30, '#17555a');
    R(g, sx, y + 13, sw, 17, '#1f7473');
    R(g, sx, y + 22, sw, 8, '#36968c');
    for (let x = 0; x < sw; x += 2) {
      R(g, sx + x, y + 12, 1, 1, '#1f7473');
      R(g, sx + x + 1, y + 21, 1, 1, '#36968c');
    }
    for (let x = sx + 4; x < sx + sw - 9;) {
      const k = (r() * 4) | 0;
      bottle(g, x, y + 30, k, cols[(r() * 7) | 0]);
      x += 9 + ((r() * 4) | 0) + (r() < 0.12 ? 7 : 0);
    }
    R(g, sx, y + 30, sw, 3, '#8a4a38');
    R(g, sx, y + 30, sw, 1, '#d99a74');
    R(g, sx, y + 33, sw, 2, '#0f3339');
  }
  R(g, sx, sy + n * 33 + 2, sw, CY - sy - n * 33 - 2, '#1b0a12');
  // 看板
  const by = Math.max(9, sy - 9),
    bw = 100;
  R(g, CX - bw / 2 - 2, by - 2, bw + 4, 28, '#1d0a14');
  R(g, CX - bw / 2, by, bw, 24, '#7a2434');
  R(g, CX - bw / 2, by, bw, 1, '#d8705f');
  R(g, CX - bw / 2, by + 23, bw, 1, '#4d1322');
  R(g, CX - bw / 2 + 2, by + 2, bw - 4, 1, '#e9b98a');
  R(g, CX - bw / 2 + 2, by + 21, bw - 4, 1, '#e9b98a');
  text(g, DATA.bar, CX + 1, by + 3, '#3d0f1c');
  text(g, DATA.bar, CX, by + 2, '#fff1dc');
  // 窓（右）
  const wx = CX + sw / 2 + 22,
    wy = CY - 116;
  if (wx < W) {
    const ww = 64,
      wh = 66;
    R(g, wx - 4, wy - 4, ww + 8, wh + 8, '#7c3c30');
    R(g, wx - 4, wy - 4, ww + 8, 1, '#c98363');
    R(g, wx, wy, ww, wh, '#24264f');
    R(g, wx, wy + 26, ww, 40, '#3b3468');
    R(g, wx, wy + 44, ww, 22, '#6a4a7c');
    for (let x = 0; x < ww; x += 2) {
      R(g, wx + x, wy + 25, 1, 1, '#3b3468');
      R(g, wx + x, wy + 43, 1, 1, '#6a4a7c');
    }
    // 月。いまの満ち欠けに合わせ、影の部分もうっすら見せる
    const age = moonAngle(Date.now()),
      edge = Math.cos((age * Math.PI) / 180);
    for (let y = -8; y <= 8; y++)
      for (let x = -8; x <= 8; x++)
        if (x * x + y * y <= 68) {
          // 満ちていくときは右から、欠けていくときは左が光る（日本からの見え方）
          const lit = (age < 180 ? x : -x) > (Math.sqrt(68 - y * y) + 0.3) * edge;
          R(g, wx + 19 + x, wy + 17 + y, 1, 1, lit ? '#fff1c9' : '#34365f');
        }
    for (let i = 0; i < 13; i++) {
      const x = Math.round(r() * ww),
        y = Math.round(r() * 34);
      // 月の上には星を置かない
      if ((x - 19) ** 2 + (y - 17) ** 2 > 80) R(g, wx + x, wy + y, 1, 1, '#d9d0f0');
    }
    let x = 0;
    while (x < ww) {
      const w = Math.min(8 + ((r() * 8) | 0), ww - x),
        h = 12 + ((r() * 20) | 0);
      R(g, wx + x, wy + wh - h, w, h, '#1d1a3a');
      for (let a = 2; a < w - 2; a += 3)
        for (let b = 3; b < h - 2; b += 4)
          if (r() < 0.45) R(g, wx + x + a, wy + wh - h + b, 1, 2, '#ffd58a');
      x += w;
    }
    R(g, wx + 31, wy, 2, wh, '#7c3c30');
    R(g, wx, wy + 32, ww, 2, '#7c3c30');
    R(g, wx - 7, wy + wh + 3, ww + 14, 4, '#96503c');
    R(g, wx - 7, wy + wh + 3, ww + 14, 1, '#d99a74');
  }
  // 額と黒板（左）
  const px = CX - sw / 2 - 84;
  if (px + 60 > 0) {
    R(g, px, CY - 112, 44, 34, '#c98f5a');
    R(g, px, CY - 112, 44, 1, '#f3cd97');
    R(g, px + 3, CY - 109, 38, 28, '#f0dcc0');
    R(g, px + 3, CY - 94, 38, 13, '#3a8a84');
    R(g, px + 22, CY - 106, 1, 14, '#5d2a24');
    for (let i = 0; i < 9; i++) R(g, px + 23, CY - 105 + i, 1 + i, 1, '#c8463f');
    for (let i = 0; i < 7; i++) R(g, px + 21 - i, CY - 103 + i, i + 1, 1, '#fff');
    R(g, px + 13, CY - 94, 19, 3, '#5d2a24');
    R(g, px + 15, CY - 91, 15, 1, '#5d2a24');
    R(g, px + 50, CY - 98, 20, 26, '#7c3c30');
    R(g, px + 52, CY - 96, 16, 22, '#1d3a38');
    for (let i = 0; i < 4; i++) R(g, px + 54, CY - 92 + i * 4, 6 + ((i * 5) % 7), 1, '#d8e6d4');
  }
  // カウンター
  R(g, 0, CY, W, H - CY, '#3d1517');
  R(g, 0, CY, W, 9, '#a65a3e');
  R(g, 0, CY, W, 1, '#f0b184');
  R(g, 0, CY + 1, W, 1, '#c47850');
  R(g, 0, CY + 9, W, 2, '#6e3128');
  R(g, 0, CY + 11, W, 3, '#210a0e');
  for (let i = 0; i < W / 9; i++)
    R(g, r() * W, CY + 3 + ((r() * 5) | 0), 6 + r() * 16, 1, '#934b36');
  for (let x = (((CX % 40) + 40) % 40) - 40; x < W; x += 40) {
    R(g, x, CY + 14, 1, H, '#260b0f');
    R(g, x + 1, CY + 14, 1, H, '#572322');
    R(g, x + 7, CY + 20, 26, H, '#34110f');
    R(g, x + 7, CY + 20, 26, 1, '#1f080b');
  }
  // 吊りランプと灯り
  const lx = Math.min(68, W / 2 - 16),
    ly = Math.max(30, Math.round(CY * 0.27));
  for (const x of [CX - lx, CX + lx, CX - lx - 110, CX + lx + 110, CX + lx + 220, CX + lx + 330])
    if (x > -30 && x < W + 30) {
      for (let y = ly + 11; y < CY; y++) {
        const q = (9 + (y - ly) * 0.28) | 0;
        for (let i = -q; i <= q; i++)
          if (((x + i + y) & 1) == 0 && (Math.abs(i) < q * 0.6 || (((x + i) >> 1) + y) % 2 == 0))
            R(g, x + i, y, 1, 1, 'rgba(255,214,150,.17)');
      }
      R(g, x - 22, CY + 2, 44, 1, '#ffd9a6');
      R(g, x - 15, CY + 4, 30, 1, '#e0996b');
      R(g, x, 0, 1, ly, '#1d0a14');
      R(g, x - 2, ly - 2, 5, 3, '#c98f5a');
      for (let i = 0; i < 8; i++)
        R(g, x - 3 - i, ly + i, 7 + i * 2, 1, i < 1 ? '#6fd0bb' : '#2c8579');
      for (let i = 1; i < 8; i++) {
        R(g, x - 1 - i, ly + i, 2, 1, '#6fd0bb');
        R(g, x + 1 + i, ly + i, 2, 1, '#1b5c5a');
      }
      R(g, x - 11, ly + 8, 23, 1, '#e9b98a');
      R(g, x - 5, ly + 9, 11, 2, '#fff6da');
      R(g, x - 3, ly + 11, 7, 1, '#ffe3a3');
    }
}
function outlined(g, w, h, ox, oy, f) {
  spr.width = w;
  spr.height = h;
  const s = spr.getContext('2d');
  f(s);
  tmp.width = w;
  tmp.height = h;
  const t = tmp.getContext('2d');
  t.drawImage(spr, 0, 0);
  t.globalCompositeOperation = 'source-in';
  t.fillStyle = '#1d0a14';
  t.fillRect(0, 0, w, h);
  for (const [a, b] of [
    [1, 0],
    [-1, 0],
    [0, -1],
    [0, 1],
  ])
    g.drawImage(tmp, ox + a, oy + b);
  g.drawImage(spr, ox, oy);
}
function master(s, t) {
  const X = 32,
    B = 80,
    p = (x, y, w, h, c) => R(s, X + x, B + y, w, h, c),
    still = calm.matches,
    bob = !still && (t >> 3) % 4 == 3 ? 1 : 0,
    wipe = still ? 0 : [0, 1, 2, 1][(t >> 1) & 3],
    blink = !still && t % 34 < 2,
    reach = swapping;
  const skin = '#eab38c',
    sh = '#c9835f',
    hi = '#ffd3ab',
    hr = '#d8d3dc',
    hs = '#a29bb3',
    hh = '#ffffff',
    shirt = '#fdf3e4',
    ss = '#d3bdbf',
    v = '#23504f',
    vd = '#163839',
    vh = '#38716c';
  // 体
  [
    [-37, 20],
    [-36, 28],
    [-35, 34],
    [-34, 38],
    [-33, 40],
    [-32, 42],
  ].forEach(([y, w]) => p(-w / 2, y + bob, w, 1, shirt));
  p(-22, -31 + bob, 44, 31 - bob, shirt);
  p(14, -30 + bob, 8, 30 - bob, ss);
  p(-22, -12, 2, 12, ss);
  p(-13, -36 + bob, 26, 36 - bob, v);
  p(9, -34 + bob, 4, 34 - bob, vd);
  p(-13, -34 + bob, 1, 34 - bob, vh);
  p(-14, -33 + bob, 1, 33, ss);
  p(13, -33 + bob, 1, 33, '#a88e9b');
  for (let i = 0; i < 13; i++)
    p(
      -((7 - i * 0.5) | 0),
      -37 + i + bob,
      ((7 - i * 0.5) | 0) * 2,
      1,
      i % 4 == 3 ? '#f0dccd' : shirt,
    );
  p(-1, -21 + bob, 1, 21, vd);
  [-18, -12, -6].forEach((y) => p(1, y + bob, 2, 2, '#e9b98a'));
  // 蝶ネクタイ
  p(-6, -37 + bob, 4, 5, '#e8553f');
  p(2, -37 + bob, 4, 5, '#b5342f');
  p(-2, -36 + bob, 4, 3, '#ff8a70');
  // 首と顔
  p(-4, -42 + bob, 8, 5, sh);
  p(-10, -63 + bob, 20, 20, skin);
  p(-9, -43 + bob, 18, 2, skin);
  p(-7, -41 + bob, 14, 1, sh);
  p(7, -60 + bob, 3, 17, sh);
  p(-10, -60 + bob, 1, 13, hi);
  p(-12, -55 + bob, 2, 6, skin);
  p(10, -55 + bob, 2, 6, sh);
  // 髪（オールバック）
  p(-8, -70 + bob, 15, 1, hr);
  p(-10, -69 + bob, 20, 2, hr);
  p(-11, -67 + bob, 22, 5, hr);
  p(-11, -62 + bob, 3, 8, hs);
  p(8, -62 + bob, 3, 8, hs);
  p(-8, -62 + bob, 3, 1, hr);
  p(5, -62 + bob, 3, 1, hs);
  p(-7, -69 + bob, 8, 1, hh);
  p(-9, -67 + bob, 7, 1, hh);
  [-4, 0, 4].forEach((x) => p(x, -67 + bob, 1, 5, hs));
  p(6, -68 + bob, 4, 4, hs);
  // 眉・目・丸めがね
  p(-8, -59 + bob, 6, 2, hr);
  p(2, -59 + bob, 6, 2, hr);
  const lens = (x) => {
    p(x + 1, -56 + bob, 5, 1, '#5d2a24');
    p(x + 1, -50 + bob, 5, 1, '#5d2a24');
    p(x, -55 + bob, 1, 5, '#5d2a24');
    p(x + 6, -55 + bob, 1, 5, '#5d2a24');
  };
  const look = reach ? -1 : 0;
  if (blink) {
    p(-6, -52 + bob, 3, 1, '#3a1a20');
    p(3, -52 + bob, 3, 1, '#3a1a20');
  } else {
    p(-5 + look, -54 + bob, 2, 3, '#2a1018');
    p(4 + look, -54 + bob, 2, 3, '#2a1018');
  }
  lens(-8);
  lens(1);
  p(-1, -54 + bob, 2, 1, '#5d2a24');
  // 鼻・ひげ・口
  p(-1, -51 + bob, 2, 3, hi);
  p(1, -51 + bob, 1, 3, sh);
  p(-1, -48 + bob, 3, 1, sh);
  p(-6, -47 + bob, 12, 2, hr);
  p(-8, -46 + bob, 4, 2, hr);
  p(4, -46 + bob, 4, 2, hs);
  p(-9, -47 + bob, 1, 1, hr);
  p(8, -47 + bob, 1, 1, hs);
  p(-5, -47 + bob, 4, 1, hh);
  p(-2, -44 + bob, 4, 1, '#9c4a40');
  // 腕
  if (reach) {
    p(-31, -17, 14, 7, shirt);
    p(-31, -11, 14, 1, ss);
    p(-32, -16, 3, 6, '#e9b98a');
  } else {
    p(-22, -15, 16, 7, shirt);
    p(-22, -9, 15, 1, ss);
    p(-8, -15, 2, 7, '#e8553f');
    p(-6, -15, 6, 6, skin);
    p(-6, -10, 6, 1, sh);
  }
  if (game) return; // ゲーム中の右手は、ボトルを持つ
  p(8, -15 + wipe, 14, 7, ss);
  p(8, -9 + wipe, 14, 1, '#a88e9b');
  p(7, -15 + wipe, 2, 7, '#b5342f');
  // グラスと布
  p(-3, -21, 9, 12, '#8fd6d0');
  p(-2, -20, 7, 10, '#4fa39d');
  p(-2, -20, 1, 9, '#eaffff');
  p(-3, -21, 9, 1, '#eaffff');
  p(1, -17 + wipe, 7, 8, '#fff');
  p(1, -10 + wipe, 8, 2, '#e6cfd0');
  p(3, -16 + wipe, 5, 5, skin);
  p(3, -12 + wipe, 5, 1, sh);
}
function player(g, x, y, t) {
  R(g, x, y - 9, 38, 9, '#6e3128');
  R(g, x, y - 9, 38, 1, '#d99a74');
  R(g, x, y - 2, 38, 2, '#451a1b');
  R(g, x + 36, y - 8, 2, 8, '#451a1b');
  R(g, x + 3, y - 6, 3, 2, '#e9b98a');
  R(g, x + 8, y - 6, 3, 2, playing ? '#ff7a66' : '#451a1b');
  // 斜め上から見た盤
  [
    [10, -15],
    [16, -14],
    [20, -13],
    [22, -12],
    [20, -11],
    [16, -10],
  ].forEach(([w, j]) => R(g, x + 15 - w / 2, y + j + 1, w, 1, '#15080f'));
  R(g, x + 12, y - 12, 6, 2, '#e8553f');
  R(g, x + 14, y - 12, 1, 1, '#fff1dc');
  if (playing && !calm.matches) {
    const f = (t >> 1) & 3;
    [
      [5, -12],
      [9, -14],
      [21, -12],
      [17, -10],
    ].forEach(([a, b], i) => i == f && R(g, x + a, y + b + 1, 4, 1, '#6d5468'));
  } else R(g, x + 6, y - 11, 4, 1, '#6d5468');
  R(g, x + 31, y - 17, 3, 8, '#e9b98a');
  if (playing) for (let i = 0; i < 9; i++) R(g, x + 31 - i, y - 16 + (i >> 1), 1, 1, '#fff1dc');
  else for (let i = 0; i < 8; i++) R(g, x + 32, y - 17 - i, 1, 1, '#fff1dc');
}
function glass(g, x, y) {
  const h = 22,
    w = 15,
    f = Math.round((walk ? Math.min(1, walk.steps / DATA.steps.goal) : 0.73) * (h - 4));
  R(g, x - 3, y, w + 6, 2, '#f0dcc0');
  R(g, x - 3, y + 1, w + 6, 1, '#b79c86');
  R(g, x, y - h, w, h, '#2d6a6c');
  R(g, x + 1, y - 2 - f, w - 2, f, '#f2a24b');
  R(g, x + w - 4, y - 2 - f, 3, f, '#c86f35');
  if (f) R(g, x + 1, y - 2 - f, w - 2, 1, '#ffe0a0');
  if (f > 5) {
    // 氷
    R(g, x + 4, y - f, 4, 4, '#ffd08a');
    R(g, x + 4, y - f, 3, 1, '#fff6da');
  }
  R(g, x, y - h, 1, h, '#c4f0ea');
  R(g, x + w - 1, y - h, 1, h, '#7cc4bd');
  R(g, x, y - 2, w, 2, '#a5ded6');
  R(g, x + 2, y - h + 2, 1, h - 6, '#eaffff');
  R(g, x, y - h, w, 1, '#eaffff');
}
function cat(g, x, y, t) {
  outlined(g, 54, 30, x, y - 27, (s) => {
    const c = '#4d4258',
      l = '#7a6b88',
      p = (a, b, w, h, k) => R(s, a, b + 1, w, h, k);
    const br = !calm.matches && (t >> 3) & 1;
    p(14, 12 - br, 20, 1, c);
    p(10, 13 - br, 28, 2, c);
    p(8, 15, 33, 11, c);
    p(14, 13 - br, 16, 1, l);
    p(2, 13, 14, 12, c);
    p(1, 15, 16, 8, c);
    p(2, 9, 2, 4, c);
    p(4, 11, 2, 2, c);
    p(13, 9, 2, 4, c);
    p(11, 11, 2, 2, c);
    p(3, 11, 1, 2, '#d98a94');
    p(13, 11, 1, 2, '#d98a94');
    p(4, 18, 3, 1, '#fff1dc');
    p(10, 18, 3, 1, '#fff1dc');
    p(8, 20, 2, 1, '#d98a94');
    p(4, 24, 12, 2, l);
    const f = !calm.matches && t % 20 < 5 ? -2 : 0;
    p(38, 22, 10, 4, c);
    p(46, 18 + f, 4, 7 - f, c);
    p(47, 16 + f, 3, 3, l);
  });
}
function draw() {
  // 開いたままでも月が変わるよう、1時間ごとに背景を描き直す
  const key = [W, H, CX, CY, Math.floor(Date.now() / 36e5)].join();
  if (key != bgKey) {
    scene();
    bgKey = key;
  }
  const g = cx2,
    t = tick;
  g.drawImage(bg, 0, 0);
  outlined(g, 64, 80, CX - 32, CY - 80, (s) => master(s, t));
  player(g, CX - 71, CY + 4, t);
  if (game) game.draw(g);
  else glass(g, CX + 45, CY + 4);
  if (W > 250) cat(g, CX + 84, CY + 4, t);
  // 手前に残る影と音符
  if (playing)
    for (let i = 0; i < 3; i++) {
      const a = calm.matches ? i * 12 : (t + i * 13) % 39,
        x = CX - 56 + i * 5 + [0, 1, 2, 1][(a >> 2) & 3],
        y = CY - 20 - a;
      if (a < 36) {
        const c = ['#ff9a80', '#fff1dc', '#8fe0cf'][i];
        R(g, x, y, 3, 2, c);
        R(g, x + 2, y - 6, 1, 6, c);
        R(g, x + 3, y - 6, 2, 2, c);
      }
    }
}
setInterval(() => {
  if (document.hidden) return;
  if (CX != TX) {
    const d = TX - CX;
    CX += Math.abs(d) < 3 ? d : Math.round(d * 0.4);
  }
  if (!calm.matches || swapping != draw.s || playing != draw.p) {
    tick++;
    draw();
    draw.s = swapping;
    draw.p = playing;
  }
}, 100);
loadSteps();
setInterval(loadSteps, 6e5);
new ResizeObserver(fit).observe($('stage'));
document.fonts
  ?.load('16px DotGothic16', DATA.bar)
  .then(() => {
    bgKey = '';
    fit();
  })
  .catch(() => {});
if (VIEWS[location.hash.slice(1)] || location.hash == '#music') show();
else {
  say(hello(), MENU.ask());
  fit();
}
