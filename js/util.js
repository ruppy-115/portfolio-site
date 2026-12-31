// ═════════ どのファイルからも使う小さな道具 ═════════
const HOUR = 60 * 60 * 1000; // ミリ秒
const DAY = 24 * HOUR;

const $ = (id) => document.getElementById(id);

// 端末の設定で「視差効果を減らす」がオンのとき、calm.matches が true になる
const calm = matchMedia('(prefers-reduced-motion:reduce)');

// HTMLに入れる文字を安全な形にする
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);
