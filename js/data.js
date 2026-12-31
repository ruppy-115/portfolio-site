// ═════════ 自己紹介の中身。ここを書きかえると、サイトの内容が変わります ═════════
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
