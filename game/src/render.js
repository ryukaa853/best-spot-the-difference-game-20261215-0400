// render.js — everything around the twin pictures: HUD with the remaining counter,
// gold find-markers on both panels, hint pulse, lens cursor, start screen,
// level-complete recap and the grand finale.
import { W, H, PANEL, panelX, PALETTE, font } from './config.js';
import { LEVELS, TOTAL_DIFFS } from './levels.js';
import { paintScene } from './scenes.js';
import { rr, circle, ellipse, line, poly, glow, shadow, text, star } from './paint.js';

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function pill(ctx, x, y, w, h, fill, stroke) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.stroke(); }
}

export function buttonRects(state) {
  if (state.screen === 'start') {
    const rects = [{ id: 'play', x: W / 2 - 150, y: 548, w: 300, h: 58, label: state.unlocked > 0 ? '▶  Continue the hunt' : '▶  Start the hunt' }];
    LEVELS.forEach((level, i) => {
      rects.push({ id: `level-${i}`, x: 118 + i * 212, y: 622, w: 196, h: 74, label: level.short });
    });
    rects.push({ id: 'zen', x: W / 2 + 170, y: 548, w: 190, h: 58, label: state.zen ? '☾ Zen: ON' : '☾ Zen mode' });
    rects.push({ id: 'mute', x: W / 2 - 360, y: 548, w: 190, h: 58, label: state.muted ? '♪ Sound: off' : '♪ Sound: on' });
    return rects;
  }
  if (state.screen === 'levelWin' || state.screen === 'finale' || state.screen === 'timeUp') {
    const rects = [];
    if (state.screen === 'levelWin') rects.push({ id: 'next', x: W / 2 - 270, y: 596, w: 260, h: 56, label: 'Next scene ▶' });
    if (state.screen === 'finale') rects.push({ id: 'again', x: W / 2 - 270, y: 596, w: 260, h: 56, label: '↻ Play again' });
    if (state.screen === 'timeUp') rects.push({ id: 'retry', x: W / 2 - 270, y: 596, w: 260, h: 56, label: '↻ Try again' });
    rects.push({ id: 'menu', x: W / 2 + 10, y: 596, w: 260, h: 56, label: '☰ All scenes' });
    return rects;
  }
  return [
    { id: 'hint', x: 28, y: 632, w: 196, h: 56, label: `✦ Hint (${state.hintsLeft})` },
    { id: 'zen', x: 240, y: 632, w: 170, h: 56, label: state.zen ? '☾ Zen: ON' : '☾ Zen' },
    { id: 'restart', x: 426, y: 632, w: 170, h: 56, label: '↻ Restart' },
    { id: 'mute', x: 612, y: 632, w: 170, h: 56, label: state.muted ? '♪ Sound: off' : '♪ Sound: on' },
    { id: 'menu', x: 798, y: 632, w: 170, h: 56, label: '☰ Scenes' },
  ];
}

function drawButtons(ctx, state, t) {
  for (const b of buttonRects(state)) {
    const isLevel = b.id.startsWith('level-');
    const levelIndex = isLevel ? Number(b.id.slice(6)) : -1;
    const locked = isLevel && levelIndex > state.unlocked;
    const hover = state.hoverButton === b.id && !locked;
    const primary = b.id === 'play' || b.id === 'next' || b.id === 'again' || b.id === 'retry';
    shadow(ctx, b.x + b.w / 2, b.y + b.h + 4, b.w / 2 - 8, 6);
    rr(ctx, b.x, b.y, b.w, b.h, 16);
    const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
    if (locked) { grad.addColorStop(0, '#3c4a42'); grad.addColorStop(1, '#2c3831'); }
    else if (primary) { grad.addColorStop(0, hover ? '#ffdf8a' : '#ffd97a'); grad.addColorStop(1, '#e8a93d'); }
    else { grad.addColorStop(0, hover ? '#356550' : '#2a5240'); grad.addColorStop(1, '#1d3d2f'); }
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = primary ? '#fff2c0' : 'rgba(255,217,122,0.55)';
    ctx.lineWidth = 2.4; ctx.stroke();
    if (isLevel) {
      const level = LEVELS[levelIndex];
      circle(ctx, b.x + 30, b.y + 30, 17, locked ? '#55665c' : level.accent);
      text(ctx, locked ? '🔒' : String(levelIndex + 1), b.x + 30, b.y + 31, locked ? 14 : 18, '#fff6dd');
      text(ctx, level.short, b.x + 56, b.y + 24, 15, locked ? '#9db3a4' : '#f7eed2', 'left');
      text(ctx, `${level.diffs.length} differences`, b.x + 56, b.y + 47, 13, locked ? '#7d9184' : '#c4d8c2', 'left', 600);
      if (state.cleared[levelIndex]) star(ctx, b.x + b.w - 20, b.y + 52, 9, '#ffd94d');
    } else {
      text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, primary ? 23 : 19,
        primary ? '#4a3410' : '#f7eed2');
    }
  }
}

function drawPanel(ctx, state, side, t) {
  const x = panelX(side), y = PANEL.y;
  const level = LEVELS[state.levelIndex];
  shadow(ctx, x + PANEL.w / 2, y + PANEL.h + 12, PANEL.w / 2 - 10, 10);
  ctx.save();
  rr(ctx, x, y, PANEL.w, PANEL.h, 18);
  ctx.clip();
  ctx.translate(x, y);
  const shake = state.shakeUntil > t ? Math.sin(t * 90) * 4 : 0;
  ctx.translate(shake, 0);
  paintScene(ctx, state.levelIndex, side === 1, state.seed, t);
  ctx.restore();
  rr(ctx, x, y, PANEL.w, PANEL.h, 18);
  ctx.strokeStyle = 'rgba(255,217,122,0.75)'; ctx.lineWidth = 3.4; ctx.stroke();
  // panel caption tab
  pill(ctx, x + 16, y + 14, side === 0 ? 118 : 142, 32, 'rgba(16,35,27,0.82)', 'rgba(255,217,122,0.6)');
  text(ctx, side === 0 ? 'ORIGINAL' : 'THE TWIN', x + (side === 0 ? 75 : 87), y + 31, 15, '#ffd97a');
  // gold markers on every difference found, mirrored on both panels
  level.diffs.forEach((diff, i) => {
    if (!state.found.has(diff.id)) return;
    const mx = x + diff.x, my = y + diff.y;
    const pop = Math.min(1, Math.max(0, (t - (state.foundAt[diff.id] ?? 0)) * 3.2));
    const r = (diff.r * 0.82) * (0.6 + 0.4 * pop) + Math.sin(t * 2.4 + i) * 1.6;
    glow(ctx, mx, my, r + 26, 'rgba(255,217,122,0.35)');
    ctx.beginPath(); ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(mx, my, r + 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,246,210,0.85)'; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, mx + r * 0.72, my - r * 0.72, 13, '#3f9e5e');
    ctx.strokeStyle = '#fff6dd'; ctx.lineWidth = 2.4; ctx.stroke();
    line(ctx, mx + r * 0.72 - 5.4, my - r * 0.72, mx + r * 0.72 - 1.6, my - r * 0.72 + 4.4, '#ffffff', 3.2);
    line(ctx, mx + r * 0.72 - 1.6, my - r * 0.72 + 4.4, mx + r * 0.72 + 5.8, my - r * 0.72 - 4.6, '#ffffff', 3.2);
  });
  // hint pulse around one unfound difference
  if (state.hintDiff && state.hintUntil > t) {
    const diff = level.diffs.find((d) => d.id === state.hintDiff);
    if (diff && !state.found.has(diff.id)) {
      const pulse = 1 + Math.sin(t * 7) * 0.14;
      const mx = x + diff.x, my = y + diff.y;
      glow(ctx, mx, my, 84 * pulse, 'rgba(150,220,255,0.4)');
      ctx.beginPath(); ctx.arc(mx, my, 58 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#96dcff'; ctx.lineWidth = 4; ctx.setLineDash([12, 9]); ctx.stroke();
      ctx.setLineDash([]);
      star(ctx, mx, my - 66 * pulse, 12, '#96dcff');
    }
  }
  // wrong-click crosses
  for (const mark of state.wrongMarks) {
    if (mark.side !== side || mark.until <= t) continue;
    const mx = x + mark.x, my = y + mark.y;
    const fade = Math.min(1, (mark.until - t) * 2);
    ctx.globalAlpha = fade;
    circle(ctx, mx, my, 21, 'rgba(160,40,50,0.85)');
    line(ctx, mx - 9, my - 9, mx + 9, my + 9, '#ffffff', 4.4);
    line(ctx, mx + 9, my - 9, mx - 9, my + 9, '#ffffff', 4.4);
    ctx.globalAlpha = 1;
  }
  // keyboard lens, mirrored on both twins
  if (state.screen === 'play' && state.lens.visible) {
    const mx = x + state.lens.x, my = y + state.lens.y;
    ctx.beginPath(); ctx.arc(mx, my, 30, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,217,122,0.95)'; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(mx, my, 36, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,246,210,0.5)'; ctx.lineWidth = 1.8; ctx.stroke();
    line(ctx, mx - 44, my, mx - 36, my, '#ffd97a', 3.4);
    line(ctx, mx + 36, my, mx + 44, my, '#ffd97a', 3.4);
    line(ctx, mx, my - 44, mx, my - 36, '#ffd97a', 3.4);
    line(ctx, mx, my + 36, mx, my + 44, '#ffd97a', 3.4);
    circle(ctx, mx, my, 2.6, '#ffd97a');
  }
}

function drawHud(ctx, state, t) {
  const level = LEVELS[state.levelIndex];
  const remaining = level.diffs.length - state.found.size;
  // title block, left
  text(ctx, 'THE TWIN CONSERVATORY', 28, 30, 21, '#ffd97a', 'left');
  text(ctx, level.name, 28, 60, 19, '#f7eed2', 'left');
  text(ctx, level.tagline, 28, 84, 14, '#c4d8c2', 'left', 600);
  // remaining counter, centre — the heart of the game
  const urgent = !state.zen && state.timeLeft <= 20 && state.screen === 'play';
  pill(ctx, W / 2 - 196, 14, 392, 74, urgent && Math.sin(t * 8) > 0 ? '#7a2c34' : '#173b2b', '#ffd97a');
  text(ctx, remaining === 0 ? 'ALL FOUND!' : `${remaining} STILL HIDING`, W / 2, 40, 27, '#ffd97a');
  // found / remaining dots
  const total = level.diffs.length;
  const dotGap = 30, dotsW = (total - 1) * dotGap;
  level.diffs.forEach((diff, i) => {
    const dx = W / 2 - dotsW / 2 + i * dotGap;
    if (state.found.has(diff.id)) {
      circle(ctx, dx, 70, 10, '#ffd94d');
      line(ctx, dx - 4.4, 70, dx - 1.2, 73.6, '#4a3410', 2.8);
      line(ctx, dx - 1.2, 73.6, dx + 4.8, 66.4, '#4a3410', 2.8);
    } else {
      ctx.beginPath(); ctx.arc(dx, 70, 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(247,238,210,0.75)'; ctx.lineWidth = 2.6; ctx.stroke();
      text(ctx, '?', dx, 71, 13, 'rgba(247,238,210,0.85)');
    }
  });
  // score / clock / hearts / streak, right
  text(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, W - 28, 30, 21, '#f7eed2', 'right');
  if (state.zen) {
    text(ctx, '☾ ZEN — no clock', W - 28, 60, 19, '#96dcff', 'right');
  } else {
    text(ctx, `⏱ ${formatTime(state.timeLeft)}`, W - 28, 60, 22,
      urgent ? '#ff9a8a' : '#f7eed2', 'right');
  }
  const hearts = state.zen ? '∞' : '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, 3 - state.hearts));
  text(ctx, hearts, W - 28, 86, 17, '#ff8a9e', 'right');
  if (state.streak >= 2) {
    text(ctx, `🔥 streak ×${state.streak}`, W - 150, 86, 16, '#ffb84d', 'right');
  }
  text(ctx, `found ${state.found.size} of ${total}`, 28, 0, 1, 'rgba(0,0,0,0)', 'left', 400);
}

function drawParticles(ctx, state, t) {
  for (const p of state.particles) {
    const age = t - p.born;
    if (age < 0 || age > p.life) continue;
    const k = age / p.life;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 260 * age * age;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(p.rot + age * p.spin);
    ctx.globalAlpha = 1 - k;
    ctx.fillStyle = p.colour;
    ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  for (const f of state.floaters) {
    const age = t - f.born;
    if (age < 0 || age > 1.25) continue;
    ctx.globalAlpha = 1 - age / 1.25;
    text(ctx, f.label, f.x, f.y - age * 52, 24, f.colour);
  }
  ctx.globalAlpha = 1;
}

function drawPlay(ctx, state, t) {
  drawHud(ctx, state, t);
  drawPanel(ctx, state, 0, t);
  drawPanel(ctx, state, 1, t);
  // centre seam badge
  circle(ctx, W / 2, PANEL.y + PANEL.h / 2, 27, '#173b2b');
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, 'vs', W / 2, PANEL.y + PANEL.h / 2 + 1, 19, '#ffd97a');
  drawParticles(ctx, state, t);
  drawButtons(ctx, state, t);
  // level progress rail, bottom right
  text(ctx, 'SCENES', 1006, 640, 13, '#c4d8c2', 'left');
  LEVELS.forEach((level, i) => {
    const x = 1006 + i * 50, y = 668;
    circle(ctx, x + 18, y, 18, i === state.levelIndex ? '#ffd97a' : state.cleared[i] ? '#3f9e5e' : i <= state.unlocked ? '#2a5240' : '#33463b');
    ctx.strokeStyle = 'rgba(255,217,122,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, state.cleared[i] && i !== state.levelIndex ? '✓' : String(i + 1), x + 18, y + 1, 16,
      i === state.levelIndex ? '#4a3410' : '#f7eed2');
  });
  if (state.message && state.messageUntil > t) {
    text(ctx, state.message, W / 2, 620, 17, '#ffe9a8');
  }
}

function drawStart(ctx, state, t) {
  // backdrop: the conservatory twins, dimmed, as living cover art
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.translate(28, 132); ctx.scale(PANEL.w / PANEL.w, 1);
  ctx.restore();
  text(ctx, '✦  THE TWIN CONSERVATORY  ✦', W / 2, 56, 46, '#ffd97a');
  text(ctx, 'Two pictures. A handful of lies. Find every difference before the clock runs out.',
    W / 2, 96, 19, '#f7eed2', 'center', 600);
  // preview twins with two finds already ringed
  const preview = { ...state, levelIndex: 0, found: new Set(['clock', 'cat']),
    foundAt: { clock: 0, cat: 0 }, hintDiff: null, hintUntil: 0, wrongMarks: [],
    lens: { visible: false, x: 0, y: 0 }, shakeUntil: 0, screen: 'start' };
  ctx.save();
  ctx.translate(0, 26);
  ctx.scale(1, 0.78);
  drawPanel(ctx, preview, 0, t);
  drawPanel(ctx, preview, 1, t);
  ctx.restore();
  pill(ctx, W / 2 - 210, 500, 420, 40, '#173b2b', '#ffd97a');
  text(ctx, '2 found · 5 STILL HIDING in scene one', W / 2, 521, 18, '#ffd97a');
  drawButtons(ctx, state, t);
  text(ctx, `5 scenes · ${TOTAL_DIFFS} differences · click either picture · wrong guess −5s and a heart · H hint · Z Zen`,
    W / 2, 712, 14, '#c4d8c2', 'center', 600);
  if (state.bestScore > 0) text(ctx, `Best score ${state.bestScore.toLocaleString('en-US')}`, W - 28, 30, 16, '#ffe9a8', 'right');
}

function drawOverlay(ctx, state, t) {
  drawPlay(ctx, { ...state, screen: 'play' }, t);
  ctx.fillStyle = 'rgba(8,22,16,0.72)';
  ctx.fillRect(0, 0, W, H);
  const level = LEVELS[state.levelIndex];
  rr(ctx, W / 2 - 400, 92, 800, 478, 26);
  const grad = ctx.createLinearGradient(0, 92, 0, 570);
  grad.addColorStop(0, '#1d4632'); grad.addColorStop(1, '#122c20');
  ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3.4; ctx.stroke();
  drawParticles(ctx, state, t);
  if (state.screen === 'finale') {
    // golden trophy
    glow(ctx, W / 2, 196, 110, 'rgba(255,217,122,0.45)');
    poly(ctx, [[W / 2 - 52, 138], [W / 2 + 52, 138], [W / 2 + 38, 214], [W / 2 - 38, 214]], '#ffd94d');
    ellipse(ctx, W / 2, 138, 52, 13, '#ffe98a');
    ctx.beginPath(); ctx.arc(W / 2 - 62, 168, 24, Math.PI * 0.5, Math.PI * 1.6);
    ctx.strokeStyle = '#e8a93d'; ctx.lineWidth = 9; ctx.stroke();
    ctx.beginPath(); ctx.arc(W / 2 + 62, 168, 24, Math.PI * 1.4, Math.PI * 0.5);
    ctx.stroke();
    star(ctx, W / 2, 176, 22, '#b97e1e');
    rr(ctx, W / 2 - 12, 214, 24, 30, 5); ctx.fillStyle = '#e8a93d'; ctx.fill();
    rr(ctx, W / 2 - 46, 242, 92, 16, 6); ctx.fillStyle = '#b97e1e'; ctx.fill();
    [-70, 0, 70].forEach((dx, i) => star(ctx, W / 2 + dx, 292, i === 1 ? 24 : 18, '#ffd94d'));
    text(ctx, 'GRAND FINALE — EVERY LIE FOUND!', W / 2, 344, 34, '#ffd97a');
    text(ctx, `All ${TOTAL_DIFFS} differences across five scenes, spotted by one sharp eye.`, W / 2, 384, 19, '#f7eed2', 'center', 600);
    text(ctx, `Final score  ${state.score.toLocaleString('en-US')}`, W / 2, 432, 30, '#ffffff');
    text(ctx, `Best score  ${Math.max(state.bestScore, state.score).toLocaleString('en-US')}   ·   Mistakes ${state.mistakes}   ·   Hints used ${state.hintsUsed}`,
      W / 2, 472, 18, '#c4d8c2', 'center', 600);
    text(ctx, 'The conservatory keeper bows. The twins are identical again — almost.', W / 2, 516, 17, '#ffe9a8', 'center', 600);
  } else if (state.screen === 'levelWin') {
    [-70, 0, 70].forEach((dx, i) => star(ctx, W / 2 + dx, 168, i === 1 ? 30 : 22, '#ffd94d'));
    text(ctx, `${level.short} — ALL ${level.diffs.length} FOUND!`, W / 2, 228, 34, '#ffd97a');
    text(ctx, state.zen ? 'Zen clear — no clock, no hearts, just eyes.'
      : `Time bonus +${state.lastBonus} · ${formatTime(state.timeLeft)} to spare · score ${state.score.toLocaleString('en-US')}`,
      W / 2, 268, 18, '#f7eed2', 'center', 600);
    // recap: what was hiding
    level.diffs.forEach((diff, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = W / 2 - 330 + col * 340, y = 312 + row * 42;
      circle(ctx, x, y, 12, '#3f9e5e');
      line(ctx, x - 5, y, x - 1.4, y + 4, '#ffffff', 3);
      line(ctx, x - 1.4, y + 4, x + 5.4, y - 4.4, '#ffffff', 3);
      text(ctx, diff.label, x + 22, y + 1, 16, '#f7eed2', 'left', 600);
    });
  } else {
    text(ctx, '⏱', W / 2, 196, 64, '#ff9a8a');
    text(ctx, state.hearts <= 0 ? 'OUT OF HEARTS' : 'TIME’S UP', W / 2, 272, 38, '#ff9a8a');
    const remaining = level.diffs.length - state.found.size;
    text(ctx, `${remaining} difference${remaining === 1 ? '' : 's'} still hiding in ${level.short}.`,
      W / 2, 322, 20, '#f7eed2', 'center', 600);
    text(ctx, 'The twins keep their secrets — this time. Hints are free of shame (only of points).',
      W / 2, 362, 17, '#c4d8c2', 'center', 600);
    text(ctx, `Score ${state.score.toLocaleString('en-US')} · found ${state.found.size} of ${level.diffs.length}`,
      W / 2, 412, 20, '#ffe9a8');
  }
  drawButtons(ctx, state, t);
}

export function drawGame(ctx, state, t) {
  const bg = ctx.createRadialGradient(W / 2, H * 0.32, 80, W / 2, H * 0.4, 900);
  bg.addColorStop(0, '#274b3a'); bg.addColorStop(0.6, '#142e22'); bg.addColorStop(1, '#0a1d15');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // faint leaf silhouettes in the frame corners
  ctx.save(); ctx.globalAlpha = 0.16;
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 30 + i * 26, 700 - (i % 3) * 16, 30, 12, '#57a05e', -0.7 + i * 0.18);
    ellipse(ctx, 1250 - i * 26, 24 + (i % 3) * 16, 30, 12, '#57a05e', 0.7 - i * 0.18);
  }
  ctx.restore();
  if (state.screen === 'start') drawStart(ctx, state, t);
  else if (state.screen === 'play') drawPlay(ctx, state, t);
  else drawOverlay(ctx, state, t);
}
