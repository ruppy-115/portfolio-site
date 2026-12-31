// ═════════ ミニゲーム「ぴったり注ぎ」。マスターを連打すると始まる ═════════
{
  // ───────── ここを書きかえると、始まり方・グラス・セリフが変わります ─────────
  const TAPS = 5, // この回数を
    WITHIN = 2000; // このミリ秒のあいだに押すと始まる
  // h: グラスの深さ（ドット）、w: 底からの高さごとの幅、stem: 脚の長さ、
  // sec: いっぱいになるまでの秒数、c: お酒の色（ふつう・影・水面）
  const CUPS = [
    {
      say: '……お客さん、遊びたいのかい？ 押しているあいだ注ぐから、線ぴったりで離してごらん。',
      h: 36,
      w: () => 30,
      stem: 0,
      sec: 3.8,
      ice: true,
      c: ['#f2a24b', '#c86f35', '#ffe0a0'],
    },
    {
      say: '二杯めはハイボール。細いグラスは、すぐに満ちる。……恋と同じで、焦りは禁物さ。',
      h: 54,
      w: () => 20,
      stem: 0,
      sec: 3.2,
      ice: true,
      c: ['#f0c869', '#c9993f', '#fff3c4'],
    },
    {
      say: '最後はカクテル。底は細く、上は広い。夜の深さをはかるように、注いでごらん。',
      h: 30,
      w: (y) => 6 + (y >> 1) * 2,
      stem: 18,
      sec: 3,
      ice: false,
      c: ['#e8607a', '#a8384f', '#ffc2cc'],
    },
  ];
  const LINE = {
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
  const LAST = [
    [300, '満点だ。……参ったな。今夜からこのカウンターは、きみのものさ。'],
    [270, 'その指先、夜に愛されてるね。隣に立ってくれないか？'],
    [210, 'いい夜を注いでくれたね。この三杯は、忘れないよ。'],
    [120, '不器用な一杯ほど、心に残るものさ。乾杯しよう。'],
    [0, 'お酒より、笑い声のほうが多くこぼれた夜だね。それが一番さ。'],
  ];

  const hits = ['hMaster', 'hDisc', 'hGlass', 'hMoon', 'hCat'].map($),
    // 続けて同じセリフにならないように選ぶ
    pick = (a) => {
      const b = a.filter((l) => l != said);
      return (said = b[(Math.random() * b.length) | 0] ?? a[0]);
    };
  let round, total, cup, mark, level, state, score, key, from, lastPress, said;

  // 注ぎはじめてから ms ミリ秒後の水面の高さ。幅が広いところほど、ゆっくり上がる
  function rise(ms) {
    const ws = Array.from({ length: cup.h }, (_, y) => cup.w(y));
    let v = (ms / 1000 / cup.sec) * ws.reduce((a, b) => a + b);
    for (let y = 0; y < cup.h; y++) {
      if (v < ws[y]) return y + v / ws[y];
      v -= ws[y];
    }
    return cup.h;
  }

  function begin() {
    game = { draw: paint, end };
    total = 0;
    hits.forEach((b) => (b.inert = true));
    next(0);
    $('menu').firstChild.focus({ preventScroll: true });
  }
  function end() {
    game = null;
    state = '';
    $('hPour').hidden = true;
    hits.forEach((b) => (b.inert = false));
    draw();
  }
  const quit = ['やめる', () => leave('ああ、続きはまた今度。夜は、逃げたりしないさ。')];
  function leave(t) {
    end();
    home(t);
  }
  function next(i) {
    round = i;
    cup = CUPS[i];
    mark = Math.round(cup.h * (0.55 + Math.random() * 0.3));
    ready(cup.say);
  }
  function ready(t) {
    level = 0;
    state = 'ready';
    lastPress = -1e9;
    $('hPour').hidden = false;
    say(t, [['押して注ぐ', () => {}], quit]);
    const b = $('menu').firstChild;
    b.className = 'pour';
    b.onpointerdown = press;
    b.oncontextmenu = (e) => e.preventDefault();
    draw();
  }

  function press(e) {
    if (state != 'ready' || (e.type == 'pointerdown' && e.button)) return;
    const now = performance.now(),
      wait = now - lastPress;
    lastPress = now;
    if (wait < 500) return; // 連打の続きで、うっかり注がないように
    key = e.pointerId ?? e.code;
    from = now;
    state = 'pour';
    requestAnimationFrame(flow);
  }
  function flow() {
    if (state != 'pour') return;
    level = rise(performance.now() - from);
    if (level >= cup.h) return judge();
    // 音楽を流しているときだけ、注ぐ音も鳴らす。満ちるほど高くなる
    if (playing && performance.now() - lastPress > 70) {
      lastPress = performance.now();
      hiss(ac.currentTime, 0.12, 0.12, 900 + (level / cup.h) * 2200);
    }
    draw();
    requestAnimationFrame(flow);
  }
  function release(e) {
    if (state != 'pour' || (e && (e.pointerId ?? e.code) !== key)) return;
    level = rise(performance.now() - from);
    judge();
  }
  function judge() {
    const got = Math.round(level),
      d = got - mark,
      spill = level >= cup.h;
    if (got < 4) return ready('おっと、まだ香りだけだ。線に届くまで、押したままでいてごらん。');
    state = spill ? 'spill' : 'done';
    score = spill ? 0 : Math.max(0, Math.round(100 - (Math.abs(d) / cup.h) * 250));
    total += score;
    $('hPour').hidden = true;
    const kind = spill ? 'spill' : !d ? 'perfect' : Math.abs(d) < 3 ? 'near' : d < 0 ? 'less' : 'more';
    if (playing && kind == 'perfect')
      [76, 79, 84].forEach((m, i) => tone(m, ac.currentTime + i * 0.09, 0.3, 0.12, 'triangle'));
    say(
      `${score}点。${pick(LINE[kind])}`,
      round < CUPS.length - 1
        ? [['次の一杯', () => next(round + 1)], quit]
        : [['合計を聞く', result], quit],
    );
    draw();
  }
  function result() {
    state = 'total';
    say(`三杯で${total}点。${LAST.find(([n]) => total >= n)[1]}`, [
      ['もう一度', begin],
      ['もどる', () => leave('さて、夜の続きをしようか。何の話がいい？')],
    ]);
    draw();
  }

  // ───────── グラスとボトルの絵 ─────────
  function paint(g) {
    const x = CX + 52, // グラスの中心
      foot = CY + 6,
      b = foot - 2 - cup.stem, // グラスの底
      got = Math.round(level),
      pouring = state == 'pour',
      t = calm.matches ? 0 : (performance.now() / 60) | 0,
      left = (w) => x - (w >> 1);
    // 右腕とボトル。注ぐときは口を下げる
    outlined(g, 64, 80, CX + 4, CY - 98, (s) => {
      const p = (a, c, w, h, k) => R(s, a, c, w, h, k),
        tilt = pouring ? 0.55 : 0.1,
        up = pouring ? 0 : -2;
      for (let i = 0; i < 38; i++) {
        const a = 11 + Math.round(i * 0.32);
        p(a, 72 - i, 8, 1, '#fdf3e4');
        p(a + 6, 72 - i, 2, 1, '#d3bdbf');
      }
      p(22, 33, 9, 2, '#e8553f');
      for (let i = 0; i < 28; i++) {
        const y = Math.round(28 - (27 - i) * tilt) + up,
          neck = i > 17,
          w = neck ? 4 : i > 15 ? 7 : 10;
        p(21 + i, y - (w >> 1), 1, w, neck && i > 25 ? '#e9c9a0' : '#33735c');
        p(21 + i, y - (w >> 1) + 1, 1, 1, '#b4e6b4');
        if (i > 4 && i < 13) p(21 + i, y - 2, 1, 5, '#f6e3c5');
      }
      const hy = Math.round(28 - 21 * tilt) + up;
      p(24, hy + 1, 8, 33 - hy, '#eab38c');
      p(24, hy + 1, 2, 33 - hy, '#ffd3ab');
      p(30, hy + 2, 2, 32 - hy, '#c9835f');
    });
    // コースターと脚
    R(g, x - 13, foot, 26, 2, '#f0dcc0');
    R(g, x - 13, foot + 1, 26, 1, '#b79c86');
    if (cup.stem) {
      R(g, x - 1, b, 2, cup.stem, '#a5ded6');
      R(g, x - 9, foot - 2, 18, 2, '#a5ded6');
      R(g, x - 9, foot - 2, 18, 1, '#eaffff');
    }
    // お酒とグラス
    for (let y = 0; y < cup.h; y++) {
      const w = cup.w(y) | 0,
        l = left(w),
        row = b - 1 - y;
      R(g, l, row, w, 1, '#2d6a6c');
      if (y < got) {
        R(g, l, row, w, 1, y == got - 1 ? cup.c[2] : cup.c[0]);
        if (y < got - 1) R(g, l + w - 4, row, 3, 1, cup.c[1]);
      }
      R(g, l - 1, row, 1, 1, '#c4f0ea');
      R(g, l + w, row, 1, 1, '#7cc4bd');
      if (y > 3 && y < cup.h - 3) R(g, l + 1, row, 1, 1, '#eaffff');
    }
    if (cup.ice && got > 12)
      [
        [-7, 9],
        [1, 11],
      ].forEach(([a, d]) => {
        R(g, x + a, b - got + d - 7, 6, 6, '#ffe9bf');
        R(g, x + a, b - got + d - 7, 5, 1, '#fffaf0');
      });
    const bw = (cup.w(0) | 0) + 2,
      tw = (cup.w(cup.h - 1) | 0) + 2,
      top = b - cup.h;
    R(g, left(bw), b, bw, 2, '#a5ded6');
    R(g, left(tw), top, tw, 1, '#eaffff');
    // 注がれているお酒
    if (pouring) {
      const from = CY - 69;
      R(g, x, from, 2, b - got - from, cup.c[0]);
      R(g, x, from + (t % 6), 1, 5, cup.c[2]);
      R(g, x - 3 + (t % 3), b - got - 1, 2, 1, cup.c[2]);
      R(g, x + 3 - (t % 3), b - got - 2, 2, 1, cup.c[2]);
    }
    if (state == 'spill') {
      R(g, left(tw) - 1, top, 2, cup.h + cup.stem, cup.c[0]);
      R(g, left(tw) + tw - 1, top, 2, cup.h + cup.stem, cup.c[0]);
      R(g, x - 21, foot + 1, 42, 2, cup.c[0]);
      R(g, x - 17, foot + 1, 30, 1, cup.c[2]);
    }
    // ねらう線。水面がこの高さに来ると、ぴったり
    const my = b - mark,
      mw = (cup.w(mark - 1) | 0) + 2;
    for (let i = 0; i < mw; i += 4) R(g, left(mw) + i, my, 2, 1, '#fff1dc');
    for (let i = 0; i < 4; i++) {
      R(g, left(mw) - 3 - i, my - i, 1, i * 2 + 1, '#ff7a66');
      R(g, left(mw) + mw + 2 + i, my - i, 1, i * 2 + 1, '#ff7a66');
    }
    // 点数
    if (state == 'done' || state == 'spill') {
      const sx = Math.min(x, W - 29); // せまい画面でもはみ出さないように
      R(g, sx - 26, CY - 110, 52, 24, '#fff1dc');
      R(g, sx - 25, CY - 109, 50, 22, '#26101f');
      text(g, score + '点', sx, CY - 108, '#fff1dc');
    }
  }

  // ───────── 操作 ─────────
  let taps = [];
  $('hMaster').onclick = () => {
    const now = performance.now();
    taps = [...taps, now].slice(-TAPS);
    if (taps.length < TAPS || now - taps[0] > WITHIN) return chat();
    taps = [];
    home(''); // 開いているパネルを閉じる
    begin();
    lastPress = performance.now();
  };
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
}
