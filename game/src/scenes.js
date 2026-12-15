// scenes.js — five hand-painted twin scenes. paintScene(ctx, level, altered, seed, t)
// draws one panel in local 596x500 coordinates; `altered` is true for the right-hand
// twin, where exactly the level's listed differences are applied and nothing else.
// Decorative jitter is seeded, so both twins share it pixel for pixel.
import {
  rr, circle, ellipse, line, poly, vGrad, glow, shadow, text, star, leaf,
  plantInPot, lantern, bookRow, cat, bird, butterfly, owl, clockFace, woodPlanks, bunting,
} from './paint.js';
import { seededPoints } from './random.js';

const PW = 596, PH = 500;

// ---------- 1 · The Twin Conservatory ----------
function paintConservatory(ctx, alt, seed, t) {
  vGrad(ctx, 0, 0, PW, PH, [[0, '#dff3e4'], [0.55, '#b7dfc0'], [1, '#8fc79b']]);
  // glass dome ribs and panes
  ctx.strokeStyle = 'rgba(70,130,105,0.4)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 6; i++) {
    ctx.beginPath(); ctx.moveTo(i * 110, 0); ctx.quadraticCurveTo(298, 150, 596 - i * 40, 0); ctx.stroke();
  }
  [70, 140, 215].forEach((y) => { ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(298, y + 42, PW, y); ctx.stroke(); });
  // sun with rays, top right (same in both twins)
  glow(ctx, 492, 72, 86, 'rgba(255,224,130,0.55)');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 + t * 0.02;
    line(ctx, 492 + Math.cos(a) * 34, 72 + Math.sin(a) * 34, 492 + Math.cos(a) * 46, 72 + Math.sin(a) * 46, '#e8a93d', 4);
  }
  circle(ctx, 492, 72, 30, '#ffd94d'); circle(ctx, 492, 72, 24, '#ffe98a');
  circle(ctx, 483, 66, 3, '#b97e1e'); circle(ctx, 501, 66, 3, '#b97e1e');
  ctx.beginPath(); ctx.arc(492, 74, 10, 0.25, Math.PI - 0.25); ctx.strokeStyle = '#b97e1e'; ctx.lineWidth = 3; ctx.stroke();
  // arched windows with garden silhouettes
  [86, 510].forEach((x) => {
    rr(ctx, x - 52, 96, 104, 190, 52); ctx.fillStyle = 'rgba(190,232,220,0.75)'; ctx.fill();
    ctx.strokeStyle = '#4a7d5e'; ctx.lineWidth = 5; ctx.stroke();
    line(ctx, x, 100, x, 282, '#4a7d5e', 4); line(ctx, x - 50, 196, x + 50, 196, '#4a7d5e', 4);
    ellipse(ctx, x - 24, 268, 34, 20, 'rgba(70,140,90,0.55)');
    ellipse(ctx, x + 26, 276, 30, 16, 'rgba(70,140,90,0.45)');
  });
  // floor tiles
  vGrad(ctx, 0, 402, PW, 98, [[0, '#cfe3c2'], [1, '#9dbf92']]);
  ctx.strokeStyle = 'rgba(90,130,90,0.35)'; ctx.lineWidth = 2;
  for (let x = 0; x <= PW; x += 74) { ctx.beginPath(); ctx.moveTo(x, 402); ctx.lineTo(x - 26, 500); ctx.stroke(); }
  [428, 458, 486].forEach((y) => { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PW, y); ctx.stroke(); });
  // rug
  ellipse(ctx, 368, 458, 196, 34, '#b84a5e');
  ellipse(ctx, 368, 458, 172, 26, '#d4697a');
  ellipse(ctx, 368, 458, 140, 18, '#e89aa4');
  // clock — DIFFERENCE: the hour
  line(ctx, 298, 0, 298, 44, '#6a4a2b', 5);
  if (alt) clockFace(ctx, 298, 88, 38, 1.27, 2.62);
  else clockFace(ctx, 298, 88, 38, 5.24, 1.05);
  // hanging lanterns — DIFFERENCE: the middle one is missing in the twin
  lantern(ctx, 120, 182, 0.95, '#f2b04d');
  if (!alt) lantern(ctx, 298, 182, 1.05, '#e86a5e');
  lantern(ctx, 476, 182, 0.95, '#f2b04d');
  // branch with a songbird, top left
  ctx.beginPath(); ctx.moveTo(-6, 128); ctx.quadraticCurveTo(70, 104, 158, 116);
  ctx.strokeStyle = '#6a4a2b'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  [30, 66, 104, 140].forEach((x, i) => leaf(ctx, x, 112 - i * 2, 30, -0.7 + i * 0.3, i % 2 ? '#4a9e5e' : '#35784a'));
  bird(ctx, 94, 88, 0.95, '#4a90c9', '#2e6aa8');
  // butterflies — DIFFERENCE: the orange one has flown away
  butterfly(ctx, 150, 196, 0.9, '#9e6ac9');
  if (!alt) butterfly(ctx, 196, 156, 0.85, '#f28c3d');
  butterfly(ctx, 408, 140, 0.75, '#e86a9e');
  // bookshelf, left — DIFFERENCE: one book jacket
  rr(ctx, 28, 262, 176, 128, 8); ctx.fillStyle = '#7a5230'; ctx.fill();
  rr(ctx, 36, 270, 160, 112, 5); ctx.fillStyle = '#5e3f24'; ctx.fill();
  const jackets = ['#c94f4f', '#2e8b8b', '#e8a93d', alt ? '#2e8b8b' : '#e86a5e', '#6b4a8a', '#3f7d4e', '#4a6ac9'];
  bookRow(ctx, 44, 348, [20, 18, 22, 20, 18, 22, 20], jackets, 58);
  line(ctx, 36, 352, 196, 352, '#8a6238', 6);
  plantInPot(ctx, 66, 372, 0.55, '#b85c38', '#3f7d4e');
  circle(ctx, 150, 366, 13, '#f2d492'); star(ctx, 150, 366, 8, '#e8a93d');
  text(ctx, 'FERNS & FABLES', 116, 284, 13, '#f7eed2');
  // fountain, centre
  shadow(ctx, 298, 462, 96, 12);
  ellipse(ctx, 298, 448, 92, 22, '#7fb3b0');
  ellipse(ctx, 298, 442, 92, 22, '#a8d8d4');
  ellipse(ctx, 298, 442, 74, 16, '#c9ecec');
  rr(ctx, 286, 356, 24, 84, 8); ctx.fillStyle = '#8fb8b4'; ctx.fill();
  ellipse(ctx, 298, 360, 46, 13, '#a8d8d4');
  circle(ctx, 298, 330, 15, '#ffd94d'); glow(ctx, 298, 330, 40, 'rgba(255,224,130,0.45)');
  ctx.strokeStyle = 'rgba(120,200,220,0.85)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  [-1, 1].forEach((s) => {
    ctx.beginPath(); ctx.moveTo(298, 338);
    ctx.quadraticCurveTo(298 + s * 44, 362, 298 + s * 62, 434); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(298, 344);
    ctx.quadraticCurveTo(298 + s * 26, 380, 298 + s * 34, 438); ctx.stroke();
  });
  // tea table, right — DIFFERENCE: teapot colour
  shadow(ctx, 498, 448, 74, 9);
  rr(ctx, 428, 366, 140, 12, 6); ctx.fillStyle = '#8a6238'; ctx.fill();
  line(ctx, 444, 378, 438, 444, '#6a4a2b', 7); line(ctx, 552, 378, 558, 444, '#6a4a2b', 7);
  const pot = alt ? '#e86a5e' : '#2e8b8b';
  ellipse(ctx, 498, 340, 34, 26, pot);
  circle(ctx, 498, 316, 7, '#ffd94d');
  poly(ctx, [[528, 330], [552, 316], [532, 344]], pot);
  ctx.beginPath(); ctx.arc(464, 340, 15, Math.PI * 0.5, Math.PI * 1.6);
  ctx.strokeStyle = pot; ctx.lineWidth = 7; ctx.stroke();
  ellipse(ctx, 498, 334, 20, 7, 'rgba(255,255,255,0.35)');
  [[448, '#f2d492'], [548, '#f2d492']].forEach(([x, c]) => {
    rr(ctx, x - 13, 348, 26, 16, 4); ctx.fillStyle = c; ctx.fill();
    ellipse(ctx, x, 348, 13, 4, '#8a5a3a');
  });
  // tulip pot — DIFFERENCE: tulip colour
  shadow(ctx, 92, 468, 44, 8);
  const tulip = alt ? '#9e6ac9' : '#e84a5e';
  [[62, 404], [92, 392], [122, 404]].forEach(([x, y]) => {
    line(ctx, x, 446, x, y + 12, '#35784a', 4);
    leaf(ctx, x, 438, 26, -2.4, '#4a9e5e'); leaf(ctx, x, 440, 26, -0.7, '#35784a');
    poly(ctx, [[x - 11, y + 14], [x - 11, y - 8], [x - 4, y + 2], [x, y - 12], [x + 4, y + 2], [x + 11, y - 8], [x + 11, y + 14]], tulip);
  });
  poly(ctx, [[58, 446], [126, 446], [116, 486], [68, 486]], '#b85c38');
  rr(ctx, 54, 440, 76, 12, 5); ctx.fillStyle = '#9e4a2c'; ctx.fill();
  // cat on the rug — DIFFERENCE: present / gone
  if (!alt) cat(ctx, 452, 434, 1.05);
  // hanging vines with blossom, a flower garland and a watering can
  [196, 400].forEach((x, vine) => {
    ctx.beginPath(); ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + (vine ? -16 : 16), 90, x, 168);
    ctx.strokeStyle = '#35784a'; ctx.lineWidth = 3.4; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const vy = 22 + i * 26;
      leaf(ctx, x + Math.sin(i * 1.4 + vine) * 8, vy, 24, i % 2 ? -0.4 : -2.6, i % 2 ? '#4a9e5e' : '#35784a');
      if (i % 2 === 0) circle(ctx, x + (i % 4 ? 12 : -12), vy + 8, 5, '#e86a9e');
    }
  });
  bunting(ctx, 210, 238, 386, 238, ['#e86a9e', '#ffd94d', '#57b86a', '#e86a5e'], 30);
  shadow(ctx, 392, 470, 34, 7);
  poly(ctx, [[368, 438], [404, 438], [398, 468], [374, 468]], '#4a90c9');
  poly(ctx, [[404, 444], [428, 428], [432, 436], [406, 456]], '#3578a8');
  ctx.beginPath(); ctx.arc(386, 438, 17, Math.PI, 0);
  ctx.strokeStyle = '#3578a8'; ctx.lineWidth = 5; ctx.stroke();
  circle(ctx, 434, 430, 6, '#9ecfe8');
  // corner ferns and scattered petals (seeded, shared)
  plantInPot(ctx, 210, 452, 0.8, '#7a9e5e', '#2e6a44');
  plantInPot(ctx, 566, 458, 0.7, '#b85c38', '#35784a');
  seededPoints(seed + 11, 26, PW, 90).forEach((p) => {
    ellipse(ctx, p.x, 408 + p.y, 5, 3, p.r > 0.5 ? 'rgba(232,106,158,0.7)' : 'rgba(255,217,122,0.7)', p.r * 3);
  });
}

// ---------- 2 · Lantern Night Market ----------
function paintMarket(ctx, alt, seed, t) {
  vGrad(ctx, 0, 0, PW, PH, [[0, '#262452'], [0.55, '#4a3260'], [1, '#6b3a52']]);
  seededPoints(seed + 22, 90, PW, 240).forEach((p) => {
    circle(ctx, p.x, p.y, p.r > 0.85 ? 2.2 : 1.3, 'rgba(255,246,210,0.85)');
  });
  // moon — DIFFERENCE: full / bitten
  glow(ctx, 512, 66, 70, 'rgba(255,240,190,0.4)');
  circle(ctx, 512, 66, 30, '#f7e8b8');
  circle(ctx, 500, 56, 6, '#e3d09c'); circle(ctx, 524, 78, 4.4, '#e3d09c');
  if (alt) circle(ctx, 534, 54, 26, '#2e2a58');
  // rooftops silhouette
  poly(ctx, [[0, 210], [70, 160], [140, 210], [220, 168], [300, 210], [380, 162], [470, 210], [540, 172], [596, 210], [596, 500], [0, 500]], 'rgba(30,26,58,0.55)');
  // cobbled ground
  vGrad(ctx, 0, 404, PW, 96, [[0, '#5e4258'], [1, '#42304a']]);
  ctx.strokeStyle = 'rgba(255,220,190,0.16)'; ctx.lineWidth = 2;
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.ellipse(36 + i * 68 + (row % 2) * 30, 424 + row * 28, 30, 11, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // lantern string — DIFFERENCE: middle lantern colour
  ctx.beginPath(); ctx.moveTo(-6, 66); ctx.quadraticCurveTo(298, 150, 602, 58);
  ctx.strokeStyle = 'rgba(20,18,40,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  lantern(ctx, 90, 104, 0.85, '#e86a5e');
  lantern(ctx, 194, 126, 0.9, '#f2b04d');
  lantern(ctx, 298, 118, 1.0, alt ? '#2e8b8b' : '#e84a5e');
  lantern(ctx, 402, 122, 0.9, '#f2b04d');
  lantern(ctx, 492, 100, 0.8, '#e86a9e');
  bunting(ctx, 30, 150, 566, 142, ['#e86a5e', '#f2b04d', '#2e8b8b', '#e86a9e'], 26);
  // left stall with striped awning — DIFFERENCE: a lost stripe
  woodPlanks(ctx, 44, 262, 192, 150, '#6a4630', 32);
  rr(ctx, 36, 252, 208, 16, 6); ctx.fillStyle = '#8a5a38'; ctx.fill();
  for (let i = 0; i < 8; i++) {
    const stripe = i % 2 ? '#f7eed2' : '#d94f5e';
    poly(ctx, [[36 + i * 26, 216], [62 + i * 26, 216], [70 + i * 26, 168], [44 + i * 26, 168]],
      alt && i === 4 ? '#d94f5e' : stripe);
  }
  rr(ctx, 36, 210, 208, 10, 5); ctx.fillStyle = '#b83a4a'; ctx.fill();
  // vendor with a tall hat, steam pots
  circle(ctx, 140, 238, 17, '#f2c49b');
  poly(ctx, [[122, 228], [158, 228], [148, 196], [132, 196]], '#f7eed2');
  rr(ctx, 118, 224, 44, 9, 4); ctx.fillStyle = '#e8dcc0'; ctx.fill();
  circle(ctx, 134, 238, 2.4, '#20301f'); circle(ctx, 146, 238, 2.4, '#20301f');
  ctx.beginPath(); ctx.arc(140, 244, 6, 0.2, Math.PI - 0.2); ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 2.4; ctx.stroke();
  ellipse(ctx, 140, 272, 30, 20, '#2e8b8b');
  [[92, '#c9c9d4'], [188, '#c9c9d4']].forEach(([x, c]) => {
    ellipse(ctx, x, 300, 26, 18, c); ellipse(ctx, x, 286, 26, 8, '#e8e8f0');
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 8, 276); ctx.quadraticCurveTo(x - 16, 258, x - 6, 244); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, 276); ctx.quadraticCurveTo(x + 16, 258, x + 6, 244); ctx.stroke();
  });
  text(ctx, 'HOT BUNS', 140, 340, 17, '#ffd97a');
  // right stall — DIFFERENCE: the sign's star
  woodPlanks(ctx, 360, 262, 192, 150, '#5e3f52', 32);
  rr(ctx, 352, 252, 208, 16, 6); ctx.fillStyle = '#7a4a5e'; ctx.fill();
  for (let i = 0; i < 8; i++) {
    poly(ctx, [[352 + i * 26, 216], [378 + i * 26, 216], [386 + i * 26, 168], [360 + i * 26, 168]],
      i % 2 ? '#f7eed2' : '#2e8b8b');
  }
  rr(ctx, 382, 182, 160, 52, 10); ctx.fillStyle = '#3a2c4a'; ctx.fill();
  ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, 'TEA & STARS', 452, 208, 19, '#f7eed2');
  if (!alt) star(ctx, 522, 196, 11, '#ffd94d');
  circle(ctx, 456, 244, 16, '#c98a5e');
  poly(ctx, [[438, 236], [474, 236], [456, 208]], '#e8a93d');
  circle(ctx, 450, 244, 2.4, '#20301f'); circle(ctx, 462, 244, 2.4, '#20301f');
  ellipse(ctx, 456, 276, 28, 19, '#b84a6e');
  [396, 456, 516].forEach((x, i) => {
    rr(ctx, x - 15, 292, 30, 34, 6); ctx.fillStyle = ['#2e8b8b', '#e8a93d', '#6b4a8a'][i]; ctx.fill();
    ellipse(ctx, x, 292, 15, 5, '#f7eed2');
    circle(ctx, x, 310, 6, 'rgba(255,246,210,0.85)');
  });
  text(ctx, 'MOON TEA', 456, 348, 16, '#ffd97a');
  // umbrella over a stool — DIFFERENCE: canopy colour
  line(ctx, 72, 302, 72, 420, '#4a3428', 6);
  const canopy = alt ? '#2e8b8b' : '#e86a5e';
  ctx.beginPath(); ctx.arc(72, 308, 56, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = canopy; ctx.fill();
  for (let i = 0; i < 4; i++) {
    const a = Math.PI + (i + 0.5) * (Math.PI / 4);
    line(ctx, 72, 308, 72 + Math.cos(a) * 56, 308 + Math.sin(a) * 56, 'rgba(255,246,210,0.55)', 3);
  }
  circle(ctx, 72, 248, 6, '#ffd94d');
  rr(ctx, 48, 392, 48, 12, 5); ctx.fillStyle = '#8a5a38'; ctx.fill();
  line(ctx, 56, 404, 52, 438, '#6a4630', 6); line(ctx, 88, 404, 92, 438, '#6a4630', 6);
  // fruit crate — DIFFERENCE: oranges / apples
  shadow(ctx, 128, 446, 58, 8);
  woodPlanks(ctx, 76, 392, 104, 52, '#8a6238', 26);
  ctx.strokeStyle = '#6a4630'; ctx.lineWidth = 4; ctx.strokeRect(76, 392, 104, 52);
  const fruit = alt ? '#d94f4f' : '#f28c3d';
  [[96, 384], [128, 376], [160, 384], [112, 396], [144, 396]].forEach(([x, y]) => {
    circle(ctx, x, y, 15, fruit);
    ellipse(ctx, x - 5, y - 6, 5, 3, 'rgba(255,255,255,0.5)', -0.6);
    if (alt) leaf(ctx, x, y - 14, 15, -0.9, '#3f7d4e');
    else circle(ctx, x, y - 14, 3, '#35784a');
  });
  // festival drum — DIFFERENCE: painted dots
  shadow(ctx, 298, 478, 56, 8);
  rr(ctx, 252, 404, 92, 66, 12); ctx.fillStyle = '#c94f4f'; ctx.fill();
  ellipse(ctx, 298, 404, 46, 13, '#f7e8c8');
  ellipse(ctx, 298, 404, 34, 9, '#e8d5a8');
  if (!alt) [268, 298, 328].forEach((x) => { circle(ctx, x, 438, 8, '#ffd94d'); circle(ctx, x, 438, 3.4, '#b83a4a'); });
  line(ctx, 262, 412, 334, 462, 'rgba(255,217,122,0.7)', 3);
  line(ctx, 334, 412, 262, 462, 'rgba(255,217,122,0.7)', 3);
  line(ctx, 258, 396, 226, 366, '#8a5a2b', 6); circle(ctx, 224, 364, 8, '#e86a5e');
  line(ctx, 338, 396, 370, 366, '#8a5a2b', 6); circle(ctx, 372, 364, 8, '#e86a5e');
  // barrel with a fox — DIFFERENCE: the fox
  shadow(ctx, 498, 478, 52, 8);
  rr(ctx, 458, 414, 80, 62, 14); ctx.fillStyle = '#7a5230'; ctx.fill();
  [428, 452].forEach((y) => { rr(ctx, 458, y, 80, 8, 4); ctx.fillStyle = '#4a4a55'; ctx.fill(); });
  ellipse(ctx, 498, 414, 40, 10, '#9e7040');
  if (!alt) {
    ellipse(ctx, 498, 396, 30, 17, '#e87a3d');
    circle(ctx, 472, 380, 15, '#e87a3d');
    poly(ctx, [[460, 372], [462, 354], [472, 368]], '#e87a3d');
    poly(ctx, [[476, 366], [486, 352], [488, 370]], '#e87a3d');
    poly(ctx, [[458, 384], [440, 392], [460, 394]], '#f7eed2');
    circle(ctx, 468, 378, 2.6, '#20301f');
    ctx.beginPath(); ctx.arc(530, 392, 17, -0.6, 2.2);
    ctx.strokeStyle = '#e87a3d'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, 544, 404, 7, '#f7eed2');
  }
  // string bulbs along the ground line
  seededPoints(seed + 23, 14, PW, 10).forEach((p, i) => {
    glow(ctx, 24 + i * 42, 486, 16, 'rgba(255,214,120,0.35)');
    circle(ctx, 24 + i * 42, 486, 4, '#ffd94d');
  });
}

// ---------- 3 · The Owl Observatory ----------
function paintObservatory(ctx, alt, seed, t) {
  vGrad(ctx, 0, 0, PW, PH, [[0, '#1c2450'], [0.6, '#2c3468'], [1, '#3a3a68']]);
  seededPoints(seed + 33, 130, PW, 330).forEach((p) => {
    circle(ctx, p.x, p.y, p.r > 0.9 ? 2.4 : 1.3, 'rgba(255,248,220,0.9)');
  });
  // dome ribs
  ctx.strokeStyle = 'rgba(160,175,230,0.35)'; ctx.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * 149, 0); ctx.quadraticCurveTo(298, 190, 596 - i * 149, 0); ctx.stroke();
  }
  // great arched window behind the telescope
  rr(ctx, 196, 58, 204, 300, 102); ctx.fillStyle = 'rgba(38,52,110,0.85)'; ctx.fill();
  ctx.strokeStyle = '#8a7a4a'; ctx.lineWidth = 6; ctx.stroke();
  line(ctx, 298, 62, 298, 354, '#8a7a4a', 4);
  line(ctx, 200, 208, 396, 208, '#8a7a4a', 4);
  seededPoints(seed + 34, 40, 180, 270).forEach((p) => circle(ctx, 208 + p.x, 74 + p.y, 1.6, 'rgba(255,248,220,0.9)'));
  // comet — DIFFERENCE: present / absent
  if (!alt) {
    glow(ctx, 252, 72, 44, 'rgba(170,220,255,0.5)');
    const grad = ctx.createLinearGradient(252, 72, 168, 116);
    grad.addColorStop(0, 'rgba(210,240,255,0.95)'); grad.addColorStop(1, 'rgba(140,190,255,0)');
    ctx.fillStyle = grad;
    poly(ctx, [[252, 62], [252, 84], [164, 122]], null);
    circle(ctx, 252, 72, 11, '#eaf6ff');
  }
  // constellation — DIFFERENCE: one star out
  const cons = [[84, 66], [148, 112], [118, 168], [176, 196], [96, 226]];
  ctx.strokeStyle = 'rgba(190,210,255,0.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); cons.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (alt && i === 1) { circle(ctx, x, y, 3, 'rgba(160,175,230,0.35)'); return; }
    star(ctx, x, y, i === 1 ? 13 : 9, '#ffe98a');
    glow(ctx, x, y, 24, 'rgba(255,233,138,0.4)');
  });
  text(ctx, 'THE OWL', 128, 252, 13, 'rgba(220,228,255,0.85)');
  // ringed planet — DIFFERENCE: the ring
  glow(ctx, 472, 112, 76, 'rgba(200,170,255,0.35)');
  circle(ctx, 472, 112, 34, '#c9a0e8');
  ctx.save(); ctx.beginPath(); ctx.arc(472, 112, 34, 0, Math.PI * 2); ctx.clip();
  [-16, 0, 16].forEach((dy, i) => ellipse(ctx, 472, 112 + dy, 36, 8, ['#b088d8', '#dcbcf2', '#b088d8'][i]));
  circle(ctx, 488, 98, 8, 'rgba(255,255,255,0.4)');
  ctx.restore();
  if (!alt) {
    ctx.beginPath(); ctx.ellipse(472, 118, 58, 15, -0.28, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(472, 118, 58, 15, -0.28, Math.PI * 1.05, Math.PI * 1.95);
    ctx.strokeStyle = '#e8a93d'; ctx.stroke();
  }
  circle(ctx, 540, 52, 12, '#e8e0c8'); circle(ctx, 536, 48, 3, '#cfc4a4');
  // floor and rug
  vGrad(ctx, 0, 402, PW, 98, [[0, '#4a4268'], [1, '#332e50']]);
  ellipse(ctx, 298, 462, 210, 32, '#5e4a8a');
  ellipse(ctx, 298, 462, 182, 24, '#7a62a8');
  star(ctx, 298, 462, 15, '#ffd97a');
  // star-chart board — DIFFERENCE: a moon phase
  rr(ctx, 392, 216, 160, 116, 10); ctx.fillStyle = '#efe3c2'; ctx.fill();
  ctx.strokeStyle = '#8a7a4a'; ctx.lineWidth = 5; ctx.stroke();
  text(ctx, 'MOON LEDGER', 472, 236, 14, '#5e4a2b');
  [424, 472, 520].forEach((x, i) => {
    circle(ctx, x, 272, 17, '#2c3468');
    if (i === 1) {
      if (alt) { circle(ctx, x - 6, 272, 13, '#f7e8b8'); circle(ctx, x + 4, 272, 12, '#2c3468'); }
      else { circle(ctx, x, 272, 14, '#e8a93d'); circle(ctx, x - 4, 266, 3.4, '#c98a2c'); circle(ctx, x + 5, 278, 2.6, '#c98a2c'); }
    } else if (i === 0) { circle(ctx, x - 6, 272, 13, '#f7e8b8'); circle(ctx, x + 4, 272, 12, '#2c3468'); }
    else { circle(ctx, x, 272, 14, '#e8a93d'); circle(ctx, x + 4, 267, 3, '#c98a2c'); }
  });
  [424, 472, 520].forEach((x, i) => text(ctx, ['WAX', 'FULL', 'OLD'][i], x, 304, 11, '#5e4a2b'));
  // telescope — DIFFERENCE: brass / copper
  shadow(ctx, 298, 458, 84, 10);
  line(ctx, 298, 352, 238, 452, '#6a4a2b', 9);
  line(ctx, 298, 352, 358, 452, '#6a4a2b', 9);
  line(ctx, 298, 352, 298, 456, '#54381f', 8);
  circle(ctx, 298, 352, 13, '#8a7a4a');
  ctx.save(); ctx.translate(298, 302); ctx.rotate(-0.62);
  const tube = alt ? '#b85c38' : '#d9a83d';
  rr(ctx, -104, -21, 208, 42, 19); ctx.fillStyle = tube; ctx.fill();
  rr(ctx, -104, -21, 208, 15, 8); ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fill();
  [-70, -18, 40, 88].forEach((x) => { rr(ctx, x, -24, 13, 48, 5); ctx.fillStyle = '#6a4a2b'; ctx.fill(); });
  ellipse(ctx, 108, 0, 10, 23, '#3a4a8a');
  ellipse(ctx, 108, 0, 6, 16, '#a8d8f2');
  rr(ctx, -128, -9, 26, 18, 6); ctx.fillStyle = '#6a4a2b'; ctx.fill();
  star(ctx, 8, 0, 10, 'rgba(255,246,210,0.9)');
  ctx.restore();
  // owl on books — DIFFERENCE: the owl
  bookRow(ctx, 44, 398, [24, 20, 26, 20], ['#6b4a8a', '#2e8b8b', '#c94f4f', '#e8a93d'], 46);
  line(ctx, 36, 402, 162, 402, '#8a7a4a', 6);
  if (!alt) owl(ctx, 98, 320, 1.0);
  // candles — DIFFERENCE: middle flame
  rr(ctx, 84, 458, 136, 12, 6); ctx.fillStyle = '#8a7a4a'; ctx.fill();
  [[118, 44], [152, 58], [186, 38]].forEach(([x, h], i) => {
    rr(ctx, x - 11, 458 - h, 22, h, 5); ctx.fillStyle = '#f7e8c8'; ctx.fill();
    line(ctx, x, 458 - h, x, 450 - h, '#5e4a2b', 2.6);
    if (!(alt && i === 1)) {
      glow(ctx, x, 442 - h, 30, 'rgba(255,205,110,0.55)');
      ellipse(ctx, x, 442 - h, 6.4, 11, '#ffb84d');
      ellipse(ctx, x, 445 - h, 3.2, 6, '#fff2c0');
    }
  });
  // globe — DIFFERENCE: continent colour
  shadow(ctx, 470, 478, 52, 8);
  line(ctx, 470, 452, 470, 474, '#8a7a4a', 8);
  ellipse(ctx, 470, 476, 34, 7, '#8a7a4a');
  circle(ctx, 470, 424, 34, '#4a90c9');
  ctx.save(); ctx.beginPath(); ctx.arc(470, 424, 34, 0, Math.PI * 2); ctx.clip();
  ellipse(ctx, 456, 410, 17, 12, alt ? '#e86a5e' : '#57a05e', -0.4);
  ellipse(ctx, 488, 438, 14, 10, '#57a05e', 0.5);
  ellipse(ctx, 462, 444, 10, 7, '#3f7d4e', 0.3);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
  [-20, 0, 20].forEach((dy) => { ctx.beginPath(); ctx.ellipse(470, 424 + dy, 34, 9, 0, 0, Math.PI * 2); ctx.stroke(); });
  ctx.restore();
  ctx.beginPath(); ctx.arc(470, 424, 38, -0.6, 2.4); ctx.strokeStyle = '#d9a83d'; ctx.lineWidth = 4; ctx.stroke();
  // armillary sphere, left wall
  circle(ctx, 66, 330, 26, 'rgba(217,168,61,0.16)');
  [0, 0.8, 1.6].forEach((rot) => {
    ctx.beginPath(); ctx.ellipse(66, 330, 26, 10, rot, 0, Math.PI * 2);
    ctx.strokeStyle = '#d9a83d'; ctx.lineWidth = 2.6; ctx.stroke();
  });
  circle(ctx, 66, 330, 6, '#ffd94d');
  // scattered star maps on the floor
  rr(ctx, 196, 452, 62, 40, 4); ctx.fillStyle = '#efe3c2'; ctx.fill();
  star(ctx, 216, 468, 7, '#b84a6e'); star(ctx, 240, 478, 5, '#4a5aa8');
  line(ctx, 204, 484, 250, 460, 'rgba(94,74,43,0.5)', 2);
}

// ---------- 4 · The Ship’s Galley ----------
function paintGalley(ctx, alt, seed, t) {
  woodPlanks(ctx, 0, 0, PW, PH, '#8a6238', 44);
  vGrad(ctx, 0, 0, PW, PH, [[0, 'rgba(255,220,160,0.14)'], [1, 'rgba(60,35,15,0.28)']]);
  // floor boards
  woodPlanks(ctx, 0, 410, PW, 90, '#6e4c2a', 60);
  line(ctx, 0, 410, PW, 410, '#54381f', 5);
  // treasure map — DIFFERENCE: the red X
  rr(ctx, 36, 62, 118, 132, 6); ctx.fillStyle = '#efe3c2'; ctx.fill();
  ctx.strokeStyle = '#a8845a'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,90,50,0.55)'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(52, 168); ctx.quadraticCurveTo(96, 110, 128, 84); ctx.stroke();
  ctx.setLineDash([]);
  ellipse(ctx, 70, 150, 20, 12, 'rgba(87,160,94,0.7)', -0.4);
  ellipse(ctx, 122, 158, 15, 9, 'rgba(87,160,94,0.6)', 0.4);
  circle(ctx, 128, 84, 5, '#4a90c9');
  if (!alt) {
    line(ctx, 84, 118, 104, 138, '#c94f4f', 6);
    line(ctx, 104, 118, 84, 138, '#c94f4f', 6);
  }
  text(ctx, 'GROG ISLE', 95, 76, 12, '#7a5a34');
  // centre porthole with sea — DIFFERENCE: the whale
  glow(ctx, 298, 112, 96, 'rgba(160,220,240,0.35)');
  circle(ctx, 298, 112, 62, '#54381f');
  circle(ctx, 298, 112, 54, '#a8dcef');
  ctx.save(); ctx.beginPath(); ctx.arc(298, 112, 54, 0, Math.PI * 2); ctx.clip();
  vGrad(ctx, 244, 58, 108, 108, [[0, '#cdeef7'], [0.55, '#8fcfe8'], [1, '#4a90c9']]);
  circle(ctx, 338, 84, 15, '#fff2b8');
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  [126, 142, 156].forEach((y, row) => {
    ctx.beginPath();
    for (let x = 248; x <= 348; x += 10) ctx.lineTo(x, y + Math.sin((x + row * 30) * 0.14) * 3.4);
    ctx.stroke();
  });
  if (!alt) {
    // whale tail rising from the swell
    poly(ctx, [[286, 128], [272, 96], [292, 108], [298, 92], [306, 108], [326, 96], [312, 128]], '#3a5a8a');
    ellipse(ctx, 298, 130, 20, 8, 'rgba(255,255,255,0.8)');
    circle(ctx, 282, 116, 3, '#ffffff'); circle(ctx, 316, 114, 2.6, '#ffffff');
  }
  bird(ctx, 272, 82, 0.42, '#ffffff', '#c9d8e8');
  ctx.restore();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    circle(ctx, 298 + Math.cos(a) * 58, 112 + Math.sin(a) * 58, 3.4, '#d9a83d');
  }
  // side portholes
  [452, 544].forEach((x) => {
    circle(ctx, x, 92, 34, '#54381f'); circle(ctx, x, 92, 27, '#a8dcef');
    ellipse(ctx, x, 104, 24, 8, '#6ab3d9');
    circle(ctx, x + 10, 80, 7, '#fff2b8');
  });
  // hanging pans rail — DIFFERENCE: one pan missing
  line(ctx, 56, 158, 250, 158, '#4a3428', 6);
  const pans = [[84, '#c98a4a'], [150, '#b87347'], [216, '#c98a4a']];
  pans.forEach(([x, c], i) => {
    if (alt && i === 1) { line(ctx, x, 158, x, 176, '#4a3428', 3); circle(ctx, x, 180, 4, '#4a3428'); return; }
    line(ctx, x, 158, x, 176, '#4a3428', 4);
    circle(ctx, x, 202, 27, c);
    circle(ctx, x, 202, 20, 'rgba(255,235,200,0.35)');
    circle(ctx, x - 8, 192, 6, 'rgba(255,255,255,0.5)');
  });
  // preserve shelf — DIFFERENCE: one jar
  line(ctx, 356, 238, 560, 238, '#54381f', 8);
  [[386, '#c94f4f'], [420, '#e8a93d'], [452, alt ? '#57a05e' : '#c94f4f'], [486, '#6b4a8a'], [520, '#2e8b8b']].forEach(([x, c]) => {
    rr(ctx, x - 14, 198, 28, 40, 7); ctx.fillStyle = c; ctx.fill();
    rr(ctx, x - 14, 198, 10, 40, 7); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill();
    rr(ctx, x - 11, 190, 22, 10, 4); ctx.fillStyle = '#d9a83d'; ctx.fill();
    circle(ctx, x, 220, 7, 'rgba(255,246,210,0.85)');
  });
  text(ctx, 'PRESERVES', 452, 262, 12, '#f7e8c8');
  // stove with a great pot — DIFFERENCE: the lid
  rr(ctx, 96, 330, 172, 96, 10); ctx.fillStyle = '#3c3c46'; ctx.fill();
  rr(ctx, 96, 330, 172, 16, 8); ctx.fillStyle = '#55555f'; ctx.fill();
  circle(ctx, 140, 386, 22, '#26262e'); glow(ctx, 140, 386, 30, 'rgba(255,150,60,0.5)');
  circle(ctx, 140, 386, 12, '#e87a3d'); circle(ctx, 140, 386, 6, '#ffd94d');
  circle(ctx, 222, 386, 22, '#26262e'); circle(ctx, 222, 386, 10, '#8a8a94');
  shadow(ctx, 182, 336, 62, 7);
  ellipse(ctx, 182, 322, 56, 30, '#7a7a86');
  ellipse(ctx, 182, 306, 56, 15, '#9a9aa6');
  if (!alt) {
    ellipse(ctx, 182, 300, 46, 13, '#b8b8c4');
    circle(ctx, 182, 290, 8, '#d9a83d');
  } else {
    ellipse(ctx, 182, 306, 44, 11, '#e8a93d'); // stew surface
    circle(ctx, 164, 304, 5, '#c94f4f'); circle(ctx, 198, 308, 5, '#57a05e'); circle(ctx, 182, 302, 4, '#f2d492');
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  [-22, 0, 22].forEach((dx) => {
    ctx.beginPath(); ctx.moveTo(182 + dx, 288);
    ctx.quadraticCurveTo(182 + dx - 10, 266, 182 + dx + 2, 246); ctx.stroke();
  });
  line(ctx, 226, 292, 262, 256, '#8a5a2b', 6); ellipse(ctx, 266, 252, 10, 7, '#c9c9d4', -0.7);
  // parrot on a perch — DIFFERENCE: the parrot
  line(ctx, 520, 340, 520, 428, '#54381f', 7);
  line(ctx, 488, 340, 552, 340, '#6a4a2b', 7);
  if (!alt) {
    ellipse(ctx, 520, 308, 17, 24, '#3fae6a', 0.15);
    circle(ctx, 514, 280, 14, '#57c47e');
    poly(ctx, [[502, 276], [486, 286], [504, 290]], '#e8a93d');
    circle(ctx, 510, 277, 3, '#20301f');
    ellipse(ctx, 526, 310, 10, 18, '#2e8b8b', 0.3);
    poly(ctx, [[530, 328], [546, 374], [520, 340]], '#4a6ac9');
    circle(ctx, 514, 292, 6, '#e86a5e');
  }
  // long table with bread and fish — DIFFERENCES: a loaf, the fish
  shadow(ctx, 412, 478, 140, 10);
  rr(ctx, 292, 420, 248, 14, 7); ctx.fillStyle = '#6e4c2a'; ctx.fill();
  line(ctx, 312, 434, 306, 476, '#54381f', 8); line(ctx, 520, 434, 526, 476, '#54381f', 8);
  rr(ctx, 300, 404, 120, 18, 8); ctx.fillStyle = '#f7eed2'; ctx.fill();
  const loaves = alt ? [[330, 402], [384, 402]] : [[322, 402], [352, 394], [384, 402]];
  loaves.forEach(([x, y]) => {
    ellipse(ctx, x, y, 24, 14, '#d99a4d');
    [-10, 0, 10].forEach((dx) => line(ctx, x + dx - 4, y - 10, x + dx + 4, y - 4, '#a86e2c', 3));
  });
  ellipse(ctx, 472, 414, 44, 12, '#e8e8f0');
  const fishColour = alt ? '#b8c4cc' : '#e87a9e';
  ellipse(ctx, 468, 402, 30, 12, fishColour, -0.08);
  poly(ctx, [[494, 402], [514, 388], [514, 416]], fishColour);
  circle(ctx, 448, 398, 3.4, '#20301f');
  ctx.beginPath(); ctx.arc(458, 402, 9, -1.1, 1.1); ctx.strokeStyle = 'rgba(60,60,80,0.5)'; ctx.lineWidth = 2.6; ctx.stroke();
  ellipse(ctx, 470, 392, 10, 5, fishColour, -0.5);
  // barrel — DIFFERENCE: a missing hoop
  shadow(ctx, 94, 484, 52, 8);
  rr(ctx, 52, 398, 84, 82, 16); ctx.fillStyle = '#7a5230'; ctx.fill();
  [70, 94, 118].forEach((x) => line(ctx, x, 402, x, 476, 'rgba(60,35,15,0.4)', 3));
  ellipse(ctx, 94, 398, 42, 11, '#9e7040');
  rr(ctx, 52, 416, 84, 9, 4); ctx.fillStyle = '#4a4a55'; ctx.fill();
  if (!alt) { rr(ctx, 52, 454, 84, 9, 4); ctx.fillStyle = '#4a4a55'; ctx.fill(); }
  text(ctx, 'RUM', 94, 442, 15, '#f7e8c8');
  // lantern, garlic braid, ship's cat asleep on a sack
  lantern(ctx, 316, 196, 0.9, '#f2b04d');
  line(ctx, 316, 120, 316, 150, '#4a3428', 3);
  [0, 1, 2, 3].forEach((i) => {
    ellipse(ctx, 566, 196 + i * 26, 11, 14, '#f2e8d8');
    line(ctx, 566, 182 + i * 26, 566, 190 + i * 26, '#a8b88a', 3);
  });
  ellipse(ctx, 240, 462, 44, 22, '#b89a6a');
  ellipse(ctx, 240, 452, 36, 18, '#c9ac7c');
  text(ctx, 'FLOUR', 240, 458, 12, '#7a5a34');
  seededPoints(seed + 44, 18, PW, 60).forEach((p) => {
    ellipse(ctx, p.x, 436 + p.y, 4, 2.4, 'rgba(247,238,210,0.35)', p.r * 3);
  });
}

// ---------- 5 · Mushroom Forest ----------
function paintForest(ctx, alt, seed, t) {
  vGrad(ctx, 0, 0, PW, PH, [[0, '#2c2a5e'], [0.55, '#3f3a72'], [1, '#2e5e4e']]);
  seededPoints(seed + 55, 110, PW, 260).forEach((p) => {
    circle(ctx, p.x, p.y, p.r > 0.88 ? 2.3 : 1.3, 'rgba(255,248,220,0.9)');
  });
  // moon — DIFFERENCE: which way the crescent faces
  glow(ctx, 512, 68, 74, 'rgba(255,240,190,0.42)');
  circle(ctx, 512, 68, 31, '#f7e8b8');
  circle(ctx, alt ? 496 : 528, 58, 27, '#322e66');
  star(ctx, 452, 44, 8, '#ffe98a'); star(ctx, 556, 128, 6, '#ffe98a');
  // far tree line
  poly(ctx, [[0, 300], [60, 210], [110, 300], [170, 196], [230, 300], [300, 206], [370, 300], [440, 200], [500, 300], [556, 216], [596, 300], [596, 500], [0, 500]], 'rgba(28,52,48,0.65)');
  // ground and stream
  vGrad(ctx, 0, 380, PW, 120, [[0, '#35684e'], [1, '#224a38']]);
  ctx.beginPath();
  ctx.moveTo(0, 452); ctx.quadraticCurveTo(180, 424, 330, 452);
  ctx.quadraticCurveTo(470, 478, 596, 456); ctx.lineTo(596, 500); ctx.lineTo(0, 500);
  ctx.closePath(); ctx.fillStyle = '#3a7ca8'; ctx.fill();
  ctx.strokeStyle = 'rgba(190,235,255,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  [462, 480].forEach((y, row) => {
    ctx.beginPath();
    for (let x = 8; x <= 588; x += 12) ctx.lineTo(x, y + Math.sin((x + row * 40) * 0.05) * 3);
    ctx.stroke();
  });
  // great tree with a hollow — DIFFERENCE: the owl inside
  poly(ctx, [[52, 500], [66, 180], [86, 90], [104, 180], [118, 500]], '#5e4230');
  ctx.beginPath(); ctx.moveTo(88, 130); ctx.quadraticCurveTo(150, 84, 214, 96);
  ctx.strokeStyle = '#5e4230'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(84, 170); ctx.quadraticCurveTo(30, 130, -8, 138);
  ctx.lineWidth = 13; ctx.stroke();
  [[60, 66, 58], [128, 48, 66], [196, 74, 52], [24, 110, 44], [236, 110, 40]].forEach(([x, y, r], i) => {
    circle(ctx, x, y, r, i % 2 ? '#2e6a4e' : '#35785a');
    circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, 'rgba(110,190,140,0.35)');
  });
  ellipse(ctx, 94, 128, 27, 34, '#2c1e14');
  ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 5; ctx.stroke();
  if (!alt) owl(ctx, 94, 122, 0.72, '#9e7a52');
  // giant toadstool — DIFFERENCE: its spots
  shadow(ctx, 142, 404, 84, 11);
  poly(ctx, [[118, 402], [128, 262], [156, 262], [166, 402]], '#f2e3c8');
  ellipse(ctx, 142, 402, 30, 9, '#e0cba4');
  ctx.beginPath(); ctx.arc(142, 262, 88, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#c94f6e'; ctx.fill();
  ctx.beginPath(); ctx.arc(142, 262, 88, Math.PI, 0);
  ctx.strokeStyle = '#9e3550'; ctx.lineWidth = 5; ctx.stroke();
  ellipse(ctx, 142, 262, 88, 15, '#e8dcc0');
  if (!alt) {
    [[96, 224, 13], [142, 196, 16], [188, 226, 12], [120, 246, 9], [168, 248, 8]].forEach(([x, y, r]) => {
      circle(ctx, x, y, r, '#fff3dd');
    });
  }
  // fairy house in a stump — DIFFERENCE: the lit window
  shadow(ctx, 298, 420, 84, 11);
  poly(ctx, [[238, 418], [248, 282], [348, 282], [358, 418]], '#7a5638');
  [266, 298, 330].forEach((x) => line(ctx, x, 292, x - 4, 412, 'rgba(60,38,20,0.4)', 3));
  ctx.beginPath(); ctx.arc(298, 284, 78, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#8a4a9e'; ctx.fill();
  [[262, 240, 10], [310, 220, 13], [344, 252, 8]].forEach(([x, y, r]) => circle(ctx, x, y, r, '#e8d5f2'));
  rr(ctx, 276, 340, 44, 78, 20); ctx.fillStyle = '#4a6ac9'; ctx.fill();
  ctx.strokeStyle = '#33488a'; ctx.lineWidth = 4; ctx.stroke();
  circle(ctx, 310, 382, 4.4, '#ffd94d');
  star(ctx, 298, 366, 9, '#ffd97a');
  // round window
  if (!alt) glow(ctx, 298, 302, 46, 'rgba(255,214,120,0.55)');
  circle(ctx, 298, 302, 21, '#5e4230');
  circle(ctx, 298, 302, 16, alt ? '#2c3468' : '#ffd94d');
  line(ctx, 298, 286, 298, 318, '#5e4230', 3.4);
  line(ctx, 282, 302, 314, 302, '#5e4230', 3.4);
  plantInPot(ctx, 248, 402, 0.55, '#b85c38', '#3f7d4e');
  plantInPot(ctx, 350, 402, 0.55, '#7a9e5e', '#35784a');
  // hanging lantern from the branch — DIFFERENCE: present / absent
  if (!alt) lantern(ctx, 362, 152, 0.9, '#f2b04d');
  else line(ctx, 362, 106, 362, 124, 'rgba(40,40,40,0.65)', 2.4);
  lantern(ctx, 430, 196, 0.7, '#e86a9e');
  // signpost — DIFFERENCE: arrow direction
  line(ctx, 468, 258, 468, 398, '#6a4a2b', 10);
  if (!alt) {
    poly(ctx, [[420, 282], [500, 282], [522, 302], [500, 322], [420, 322]], '#8a6238');
    text(ctx, 'POND →', 464, 302, 15, '#f7eed2');
  } else {
    poly(ctx, [[516, 282], [436, 282], [414, 302], [436, 322], [516, 322]], '#8a6238');
    text(ctx, '← POND', 472, 302, 15, '#f7eed2');
  }
  poly(ctx, [[432, 330], [504, 330], [504, 354], [432, 354]], '#75502e');
  text(ctx, 'HOME', 468, 342, 13, '#f7eed2');
  circle(ctx, 468, 254, 8, '#ffd94d');
  // small toadstool cluster — DIFFERENCE: one cap colour
  [[492, 404, 26, '#c94f6e'], [520, 382, 32, alt ? '#4a6ac9' : '#e87a3d'], [550, 406, 24, '#8a4a9e']].forEach(([x, y, r, c]) => {
    poly(ctx, [[x - 9, y + 26], [x - 6, y], [x + 6, y], [x + 9, y + 26]], '#f2e3c8');
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    circle(ctx, x - r * 0.35, y - r * 0.45, 4.4, '#fff3dd');
    circle(ctx, x + r * 0.3, y - r * 0.6, 3.4, '#fff3dd');
  });
  // lily pads and frog — DIFFERENCE: the frog
  ellipse(ctx, 150, 448, 46, 14, '#3f9e5e');
  ellipse(ctx, 92, 468, 34, 11, '#35785a');
  ellipse(ctx, 216, 470, 30, 10, '#3f9e5e');
  circle(ctx, 206, 462, 8, '#e86a9e'); circle(ctx, 206, 462, 3.4, '#ffd94d');
  if (!alt) {
    ellipse(ctx, 150, 436, 24, 15, '#57b86a');
    circle(ctx, 136, 422, 8, '#57b86a'); circle(ctx, 164, 422, 8, '#57b86a');
    circle(ctx, 136, 421, 4, '#ffffff'); circle(ctx, 164, 421, 4, '#ffffff');
    circle(ctx, 136, 421, 2, '#20301f'); circle(ctx, 164, 421, 2, '#20301f');
    ellipse(ctx, 150, 442, 13, 8, '#d8f2c8');
    ctx.beginPath(); ctx.arc(150, 434, 9, 0.3, Math.PI - 0.3);
    ctx.strokeStyle = '#2e6a44'; ctx.lineWidth = 2.6; ctx.stroke();
    circle(ctx, 128, 434, 4.4, 'rgba(232,106,158,0.7)');
    circle(ctx, 172, 434, 4.4, 'rgba(232,106,158,0.7)');
  }
  // plank bridge over the stream, jumping fish — DIFFERENCE: the fish
  ctx.beginPath(); ctx.arc(300, 470, 86, Math.PI * 1.12, Math.PI * 1.88);
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 15; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (1.16 + i * 0.11);
    const x = 300 + Math.cos(a) * 86, y = 470 + Math.sin(a) * 86;
    line(ctx, x, y - 10, x, y + 10, '#6e4c2a', 4);
  }
  line(ctx, 226, 428, 374, 428, 'rgba(122,86,56,0.0)', 1);
  if (!alt) {
    ctx.save(); ctx.translate(300, 442); ctx.rotate(-0.5);
    ellipse(ctx, 0, 0, 24, 10, '#f2b04d');
    poly(ctx, [[20, 0], [36, -11], [36, 11]], '#e87a3d');
    circle(ctx, -14, -3, 3, '#20301f');
    ellipse(ctx, 2, -8, 9, 4.4, '#e87a3d', -0.5);
    ctx.restore();
    ellipse(ctx, 292, 458, 22, 6, 'rgba(255,255,255,0.75)');
    circle(ctx, 276, 450, 3, '#ffffff'); circle(ctx, 312, 448, 2.6, '#ffffff');
  }
  // snail — DIFFERENCE: shell colour
  shadow(ctx, 470, 478, 44, 7);
  ellipse(ctx, 470, 468, 38, 12, '#a8c98a');
  circle(ctx, 502, 458, 11, '#a8c98a');
  line(ctx, 500, 450, 492, 434, '#a8c98a', 3.4); line(ctx, 508, 450, 508, 432, '#a8c98a', 3.4);
  circle(ctx, 492, 432, 4, '#20301f'); circle(ctx, 508, 430, 4, '#20301f');
  circle(ctx, 458, 448, 24, alt ? '#2e8b8b' : '#e86a5e');
  ctx.beginPath(); ctx.arc(458, 448, 16, 0.4, 5.6); ctx.strokeStyle = 'rgba(255,246,210,0.8)'; ctx.lineWidth = 3.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(458, 448, 8, 0.4, 5.6); ctx.stroke();
  circle(ctx, 504, 460, 2.4, '#20301f');
  // fireflies (seeded, shared) and grass tufts
  seededPoints(seed + 56, 34, PW, 300).forEach((p) => {
    const fy = 120 + p.y;
    glow(ctx, p.x, fy, 13, 'rgba(255,240,150,0.4)');
    circle(ctx, p.x, fy, 2.2, '#fff2a8');
  });
  seededPoints(seed + 57, 40, PW, 40).forEach((p) => {
    const gx = p.x, gy = 402 + p.y;
    line(ctx, gx, gy, gx - 5, gy - 15, '#3f9e5e', 2.6);
    line(ctx, gx, gy, gx + 1, gy - 19, '#57b86a', 2.6);
    line(ctx, gx, gy, gx + 6, gy - 14, '#3f9e5e', 2.6);
  });
  // flower ring around the fairy door
  [252, 278, 324, 348].forEach((x, i) => {
    circle(ctx, x, 424, 6, ['#e86a9e', '#ffd94d', '#9e6ac9', '#e86a5e'][i]);
    circle(ctx, x, 424, 2.4, '#fff3dd');
  });
}

const PAINTERS = [paintConservatory, paintMarket, paintObservatory, paintGalley, paintForest];

export function paintScene(ctx, levelIndex, altered, seed, t = 0) {
  PAINTERS[levelIndex](ctx, altered, seed, t);
}
