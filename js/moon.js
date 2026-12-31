// ═════════ 月の満ち欠け ═════════
// 角度で返す（0=新月、90=上弦、180=満月、270=下弦）
function moonAngle(ms) {
  const days = (ms - Date.UTC(2000, 0, 1, 12)) / DAY; // 2000年1月1日正午からの日数
  const sin = (deg) => Math.sin((deg * Math.PI) / 180);
  const gap = 297.8502 + 12.19074912 * days; // 太陽と月の平均の離れ具合
  const sun = 357.5291 + 0.98560028 * days; // 太陽の位置によるずれ
  const moon = 134.9634 + 13.06499295 * days; // 月の位置によるずれ
  const angle =
    gap +
    6.289 * sin(moon) -
    2.1 * sin(sun) +
    1.274 * sin(2 * gap - moon) +
    0.658 * sin(2 * gap) +
    0.214 * sin(2 * moon);
  return ((angle % 360) + 360) % 360;
}
