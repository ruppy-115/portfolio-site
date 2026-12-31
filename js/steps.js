// ═════════ 歩数。カウンターのグラスの量と、押したときのセリフが変わる ═════════
const STEPS_MAX_AGE = 7; // この日数より古い歩数は使わない

let walk = null; // { steps: 歩数, daysAgo: 何日前の歩数か }。読めないあいだは null

function loadSteps() {
  fetch(DATA.steps.url, { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      walk = readWalk(data);
      draw();
    })
    .catch(() => {});
}

// 届いたデータを確かめて walk の形にする。使えないときは null
function readWalk(data) {
  const today = new Date(Date.now() + 9 * HOUR).toISOString().slice(0, 10); // 日本の日付
  const daysAgo = Math.round((Date.parse(today) - Date.parse(data?.date)) / DAY);
  const isValid = Number.isInteger(data?.steps) && data.steps >= 0;
  const isRecent = daysAgo >= 0 && daysAgo < STEPS_MAX_AGE;
  return isValid && isRecent ? { steps: data.steps, daysAgo } : null;
}
