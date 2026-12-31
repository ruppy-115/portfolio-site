// ═════════ 画面の大きさに合わせて、店内とボタンの位置を決める ═════════
function fit() {
  const stage = $('stage');
  const panel = $('panel');
  const stageW = stage.clientWidth;
  const stageH = stage.clientHeight;
  const talkTop = $('talk').offsetTop - 22; // 会話ウィンドウの上のふち
  const isPanelBeside = !panel.hidden && stageW > 640; // 広い画面では、パネルが店の右に開く

  // 1ドットの大きさは 0.5 きざみ。高さと幅の、きついほうに合わせる
  const scaleByHeight = Math.round((talkTop / 185) * 2) / 2;
  const scaleByWidth = Math.floor((stageW / 150) * 2) / 2;
  const scale = Math.max(1.5, Math.min(scaleByHeight, scaleByWidth));
  const width = Math.ceil(stageW / scale);
  const height = Math.ceil(stageH / scale);

  view.scale = scale;
  view.width = width;
  view.height = height;
  view.counterY = Math.round(talkTop / scale) - 7;
  view.targetX = Math.round(isPanelBeside ? Math.max(width * 0.23, 48) : width / 2);

  // 大きさが変わったときは、マスターを歩かせずにすぐ動かす
  const canvas = $('cv');
  const isResized = canvas.width !== width || canvas.height !== height;
  if (isResized) {
    canvas.width = width;
    canvas.height = height;
  }
  if (isResized || calm.matches) view.centerX = view.targetX;
  canvas.style.width = `${width * scale}px`;
  canvas.style.height = `${height * scale}px`;
  panel.style.maxHeight = `${talkTop - panel.offsetTop - 8}px`;

  placeButtons();
  backgroundKey = '';
  draw();
}

// 店内のものの上に、透明なボタンを重ねる
function placeButtons() {
  const { scale, width, targetX, counterY } = view;
  const place = (id, x, y, w, h) => {
    const left = (targetX + x) * scale;
    const top = (counterY + y) * scale;
    $(id).style.cssText = `left:${left}px;top:${top}px;width:${w * scale}px;height:${h * scale}px`;
  };
  place('hMaster', -25, -76, 50, 74);
  place('hDisc', -73, -24, 42, 30);
  place('hGlass', 40, -28, 26, 32);
  if (isCatOnShelf()) place('hCat', -73, -54, 48, 29);
  else place('hCat', 84, -24, 52, 30);
  // 窓の左上のガラス。月が画面の外にあるときは押せなくする
  const moonX = windowOffsetX();
  place('hMoon', moonX, WINDOW_TOP, 31, 32);
  $('hMoon').hidden = targetX + moonX + 19 >= width;
}
