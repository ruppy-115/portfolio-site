// ═════════ 来店回数。このブラウザの localStorage に保存する ═════════
const VISITS_KEY = 'bar-runa'; // 変えると、これまでの来店回数が消えます
const MAX_VISITS = 255;

const visits = countVisit();

// 前に開いてから1時間より長くたっていたら、1回増やす
function countVisit() {
  let count = 1;
  try {
    // n: 来店回数、t: 最後に開いた時刻
    const saved = JSON.parse(localStorage.getItem(VISITS_KEY) || '{}');
    const now = Date.now();
    const isNewVisit = now - (saved.t || 0) > HOUR;
    count = Math.min(MAX_VISITS, Math.max(1, (saved.n | 0) + (isNewVisit ? 1 : 0)));
    localStorage.setItem(VISITS_KEY, JSON.stringify({ n: count, t: now }));
  } catch {
    // 保存できないブラウザでも、サイトは開けるようにする
  }
  return count;
}

// 常連度（0〜3）。lines.js の RANK_NAMES・HELLO・CHAT の何番目を使うか
function rank() {
  if (visits >= 10) return 3;
  if (visits >= 5) return 2;
  if (visits >= 2) return 1;
  return 0;
}
