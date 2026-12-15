// main.js — game state, input (mouse + keyboard lens), scoring, timer, hints,
// localStorage progress, and the deterministic ?shot= poses used for screenshots.
import { W, H, PANEL, panelX, RULES } from './config.js';
import { LEVELS } from './levels.js';
import { seedFromUrl, mulberry32 } from './random.js';
import { drawGame, buttonRects } from './render.js';
import {
  setMuted, playFind, playWrong, playHint, playClick, playFanfare, playTick,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const SAVE_KEY = 'twin-conservatory-save-v1';
function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return {
      unlocked: Math.min(LEVELS.length - 1, Math.max(0, raw.unlocked | 0)),
      cleared: Array.isArray(raw.cleared) ? raw.cleared.slice(0, LEVELS.length) : [],
      bestScore: Math.max(0, raw.bestScore | 0),
      muted: Boolean(raw.muted),
      zen: Boolean(raw.zen),
    };
  } catch {
    return { unlocked: 0, cleared: [], bestScore: 0, muted: false, zen: false };
  }
}

const save = loadSave();
const state = {
  screen: 'start',
  levelIndex: 0,
  seed: seedFromUrl(),
  found: new Set(),
  foundAt: {},
  score: 0,
  streak: 0,
  hearts: RULES.hearts,
  hintsLeft: RULES.hintsPerLevel,
  hintsUsed: 0,
  mistakes: 0,
  timeLeft: LEVELS[0].time,
  zen: save.zen,
  muted: save.muted,
  unlocked: save.unlocked,
  cleared: LEVELS.map((_, i) => Boolean(save.cleared[i])),
  bestScore: save.bestScore,
  hintDiff: null,
  hintUntil: 0,
  wrongMarks: [],
  particles: [],
  floaters: [],
  lens: { visible: false, x: PANEL.w / 2, y: PANEL.h / 2 },
  hoverButton: null,
  shakeUntil: 0,
  message: '',
  messageUntil: 0,
  lastBonus: 0,
  lastTickSecond: -1,
};
setMuted(state.muted);

let now = 0;
let lastFrame = performance.now();

function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      unlocked: state.unlocked,
      cleared: state.cleared,
      bestScore: state.bestScore,
      muted: state.muted,
      zen: state.zen,
    }));
  } catch { /* private mode: progress simply does not persist */ }
}

function say(message, seconds = 2.6) {
  state.message = message;
  state.messageUntil = now + seconds;
}

const CONFETTI = ['#ffd94d', '#e86a5e', '#57b86a', '#4a90c9', '#e86a9e', '#f7eed2'];
function burst(x, y, count = 26, spread = 240) {
  const rng = mulberry32((x * 31 + y * 17 + state.found.size * 101) >>> 0);
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2;
    const speed = 60 + rng() * spread;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 130,
      size: 7 + rng() * 8,
      colour: CONFETTI[i % CONFETTI.length],
      rot: rng() * Math.PI,
      spin: (rng() - 0.5) * 14,
      born: now,
      life: 0.9 + rng() * 0.7,
    });
  }
}

function startLevel(index, keepScore = false) {
  state.levelIndex = index;
  state.screen = 'play';
  state.found = new Set();
  state.foundAt = {};
  state.streak = 0;
  state.hearts = RULES.hearts;
  state.hintsLeft = RULES.hintsPerLevel;
  state.timeLeft = LEVELS[index].time;
  state.hintDiff = null;
  state.hintUntil = 0;
  state.wrongMarks = [];
  state.lens = { visible: false, x: PANEL.w / 2, y: PANEL.h / 2 };
  if (!keepScore) { state.score = 0; state.mistakes = 0; state.hintsUsed = 0; }
  say(`${LEVELS[index].name} — ${LEVELS[index].diffs.length} differences hiding. Click either picture!`, 3.4);
}

function finishLevel() {
  const level = LEVELS[state.levelIndex];
  state.cleared[state.levelIndex] = true;
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length - 1, state.levelIndex + 1));
  state.lastBonus = state.zen ? 0 : Math.ceil(state.timeLeft) * RULES.timeBonusPerSecond;
  state.score += state.lastBonus;
  if (state.score > state.bestScore) state.bestScore = state.score;
  persist();
  playFanfare();
  burst(W / 2, 240, 90, 380);
  burst(W / 4, 320, 50, 300);
  burst((3 * W) / 4, 320, 50, 300);
  const allCleared = state.cleared.every(Boolean);
  state.screen = allCleared && state.levelIndex === LEVELS.length - 1 ? 'finale' : 'levelWin';
  if (state.screen === 'finale') say('', 0);
  void level;
}

function markAt(localX, localY, side) {
  if (state.screen !== 'play') return;
  const level = LEVELS[state.levelIndex];
  // nearest unfound difference within its radius wins; already-found rings are inert
  let best = null;
  let bestDist = Infinity;
  for (const diff of level.diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(localX - diff.x, localY - diff.y);
    if (dist <= diff.r + 14 && dist < bestDist) { best = diff; bestDist = dist; }
  }
  const screenX = panelX(side) + localX;
  const screenY = PANEL.y + localY;
  if (best) {
    state.found.add(best.id);
    state.foundAt[best.id] = now;
    state.streak += 1;
    const gained = RULES.baseFindScore + (state.streak - 1) * RULES.streakStep;
    state.score += gained;
    if (state.hintDiff === best.id) state.hintUntil = 0;
    playFind(state.streak);
    burst(panelX(0) + best.x, PANEL.y + best.y, 22);
    burst(panelX(1) + best.x, PANEL.y + best.y, 22);
    state.floaters.push({ x: screenX, y: screenY - 34, label: `+${gained}`, colour: '#ffd94d', born: now });
    const remaining = level.diffs.length - state.found.size;
    if (remaining === 0) { finishLevel(); return; }
    say(remaining === 1 ? 'One last lie hiding…' : `${best.label}. ${remaining} still hiding.`);
    return;
  }
  // wrong guess
  state.streak = 0;
  state.mistakes += 1;
  state.score = Math.max(0, state.score - RULES.wrongScorePenalty);
  state.wrongMarks.push({ x: localX, y: localY, side, until: now + 1.1 });
  state.shakeUntil = now + 0.32;
  playWrong();
  if (state.zen) {
    state.floaters.push({ x: screenX, y: screenY - 30, label: `−${RULES.wrongScorePenalty}`, colour: '#ff9a8a', born: now });
    say('Not there — Zen forgives, the score remembers.');
  } else {
    state.hearts -= 1;
    state.timeLeft = Math.max(0, state.timeLeft - RULES.wrongTimePenalty);
    state.floaters.push({
      x: screenX, y: screenY - 30,
      label: `−${RULES.wrongTimePenalty}s ♥`, colour: '#ff9a8a', born: now,
    });
    if (state.hearts <= 0 || state.timeLeft <= 0) {
      state.screen = 'timeUp';
      return;
    }
    say(`Wrong spot: −${RULES.wrongTimePenalty} seconds and a heart. ${state.hearts} heart${state.hearts === 1 ? '' : 's'} left.`);
  }
}

function useHint() {
  if (state.screen !== 'play') return;
  const level = LEVELS[state.levelIndex];
  const unfound = level.diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  if (state.hintsLeft <= 0) { say('No hints left in this scene — trust your eyes.'); return; }
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - RULES.hintScoreCost);
  const rng = mulberry32((state.seed + state.levelIndex * 977 + state.hintsUsed * 131) >>> 0);
  state.hintDiff = unfound[Math.floor(rng() * unfound.length)].id;
  state.hintUntil = now + 3.2;
  playHint();
  say(`The blue ring circles a lie (−${RULES.hintScoreCost} points).`);
}

function activateButton(id) {
  playClick();
  if (id === 'play') startLevel(Math.min(state.unlocked, LEVELS.length - 1));
  else if (id.startsWith('level-')) {
    const index = Number(id.slice(6));
    if (index <= state.unlocked) startLevel(index);
  } else if (id === 'next') startLevel(Math.min(LEVELS.length - 1, state.levelIndex + 1), true);
  else if (id === 'again') { state.cleared = LEVELS.map(() => false); startLevel(0); }
  else if (id === 'retry') startLevel(state.levelIndex, true);
  else if (id === 'menu') state.screen = 'start';
  else if (id === 'restart') startLevel(state.levelIndex, true);
  else if (id === 'hint') useHint();
  else if (id === 'zen') {
    state.zen = !state.zen;
    persist();
    say(state.zen ? 'Zen mode: no clock, no hearts.' : 'Timed mode: hearts and clock return.');
    if (state.screen === 'play' && !state.zen) {
      state.hearts = RULES.hearts;
      state.timeLeft = Math.max(state.timeLeft, 60);
    }
  } else if (id === 'mute') {
    state.muted = !state.muted;
    setMuted(state.muted);
    persist();
  }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = canvasPoint(event);
  const hit = buttonRects(state).find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  state.hoverButton = hit ? hit.id : null;
  canvas.style.cursor = hit ? 'pointer' : 'crosshair';
});

canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  const hit = buttonRects(state).find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (hit) { activateButton(hit.id); return; }
  if (state.screen !== 'play') return;
  for (const side of [0, 1]) {
    const localX = p.x - panelX(side);
    const localY = p.y - PANEL.y;
    if (localX >= 0 && localX <= PANEL.w && localY >= 0 && localY <= PANEL.h) {
      state.lens = { visible: true, x: localX, y: localY };
      markAt(localX, localY, side);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key.startsWith('Arrow')) {
    event.preventDefault();
    if (state.screen !== 'play') return;
    state.lens.visible = true;
    const step = event.shiftKey ? 42 : 16;
    if (key === 'ArrowLeft') state.lens.x = Math.max(8, state.lens.x - step);
    if (key === 'ArrowRight') state.lens.x = Math.min(PANEL.w - 8, state.lens.x + step);
    if (key === 'ArrowUp') state.lens.y = Math.max(8, state.lens.y - step);
    if (key === 'ArrowDown') state.lens.y = Math.min(PANEL.h - 8, state.lens.y + step);
    return;
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    if (state.screen === 'play') { state.lens.visible = true; markAt(state.lens.x, state.lens.y, 0); }
    else if (state.screen === 'start') activateButton('play');
    else if (state.screen === 'levelWin') activateButton('next');
    else if (state.screen === 'finale') activateButton('again');
    else if (state.screen === 'timeUp') activateButton('retry');
    return;
  }
  const lower = key.toLowerCase();
  if (lower === 'h') useHint();
  else if (lower === 'r' && state.screen === 'play') startLevel(state.levelIndex, true);
  else if (lower === 'z') activateButton('zen');
  else if (lower === 'm') activateButton('mute');
  else if (key === 'Escape') state.screen = 'start';
  else if (/^[1-5]$/.test(key)) {
    const index = Number(key) - 1;
    if (index <= state.unlocked) startLevel(index, state.screen === 'play');
    else say('That scene is still locked — clear the one before it.');
  }
});

// ---- deterministic screenshot poses (?shot=cover|play|deep|win) ----
function applyShotPose() {
  if (!shot) return false;
  state.unlocked = LEVELS.length - 1;
  if (shot === 'cover') {
    state.screen = 'start';
    state.cleared = [true, true, false, false, false];
    state.bestScore = 4820;
  } else if (shot === 'play') {
    startLevel(0);
    state.found = new Set(['clock', 'lantern', 'cat']);
    state.foundAt = { clock: -2, lantern: -2, cat: -2 };
    state.score = 1240; state.streak = 3; state.timeLeft = 98; state.hearts = 3;
    state.lens = { visible: true, x: 196, y: 156 };
    burst(panelX(1) + 452, PANEL.y + 434, 30);
    state.floaters.push({ x: panelX(1) + 452, y: PANEL.y + 392, label: '+150', colour: '#ffd94d', born: -0.25 });
    say('The cat left the rug. 4 still hiding.', 99);
  } else if (shot === 'deep') {
    startLevel(2);
    state.cleared = [true, true, false, false, false];
    state.found = new Set(['comet', 'planet-ring', 'telescope', 'owl']);
    state.foundAt = { comet: -2, 'planet-ring': -2, telescope: -2, owl: -2 };
    state.score = 3860; state.streak = 4; state.timeLeft = 121; state.hintsLeft = 2;
    state.hintDiff = 'globe'; state.hintUntil = 9999;
    state.lens = { visible: true, x: 152, y: 432 };
    say('The blue ring circles a lie (−75 points).', 99);
  } else if (shot === 'win') {
    startLevel(4, true);
    state.cleared = [true, true, true, true, true];
    state.found = new Set(LEVELS[4].diffs.map((d) => d.id));
    state.foundAt = Object.fromEntries(LEVELS[4].diffs.map((d) => [d.id, -2]));
    state.score = 9840; state.bestScore = 9840; state.mistakes = 3; state.hintsUsed = 2;
    state.timeLeft = 74;
    state.screen = 'finale';
    burst(W / 2, 210, 90, 380);
    burst(W / 4, 330, 50, 300);
    burst((3 * W) / 4, 330, 50, 300);
  }
  return true;
}

const posed = applyShotPose();

function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - lastFrame) / 1000);
  lastFrame = timestamp;
  if (!posed) now += dt;
  else now = 0.35; // frozen, readable pose for screenshots (particles mid-burst)
  if (!posed && state.screen === 'play' && !state.zen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'timeUp';
      playWrong();
    }
  }
  state.particles = state.particles.filter((p) => now - p.born < p.life + 0.2);
  state.floaters = state.floaters.filter((f) => now - f.born < 1.4);
  drawGame(ctx, state, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
