// paint.js — shared vector-painting primitives: gradients, rounded shapes,
// plants, lanterns, animals and props. Every scene is drawn from these so the
// twins share one illustration style and differ only where a level says so.
import { font } from './config.js';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
export function vGrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  stops.forEach(([at, colour]) => g.addColorStop(at, colour));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}
export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour); g.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function shadow(ctx, x, y, rx, ry = 8) {
  ellipse(ctx, x, y, rx, ry, 'rgba(20,30,20,0.22)');
}
export function text(ctx, str, x, y, size, colour, align = 'center', weight = 800) {
  ctx.font = font(size, weight); ctx.fillStyle = colour;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
export function leaf(ctx, x, y, len, angle, fill) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.fillStyle = fill; ctx.fill();
  line(ctx, 2, 0, len - 3, 0, 'rgba(255,255,255,0.35)', 1.6);
  ctx.restore();
}
export function plantInPot(ctx, x, y, scale, potColour, leafColour) {
  shadow(ctx, x, y + 34 * scale, 30 * scale, 6 * scale);
  for (let i = -2; i <= 2; i++) leaf(ctx, x, y, 52 * scale, -Math.PI / 2 + i * 0.42, i % 2 ? leafColour : '#57a05e');
  poly(ctx, [[x - 24 * scale, y], [x + 24 * scale, y], [x + 17 * scale, y + 34 * scale], [x - 17 * scale, y + 34 * scale]], potColour);
  rr(ctx, x - 27 * scale, y - 7 * scale, 54 * scale, 11 * scale, 4 * scale);
  ctx.fillStyle = potColour; ctx.fill();
}
export function lantern(ctx, x, y, scale, body, glowOn = true) {
  if (glowOn) glow(ctx, x, y, 52 * scale, 'rgba(255,214,120,0.5)');
  line(ctx, x, y - 46 * scale, x, y - 20 * scale, 'rgba(40,40,40,0.65)', 2.4);
  ellipse(ctx, x, y, 21 * scale, 25 * scale, body);
  ctx.strokeStyle = 'rgba(90,40,20,0.45)'; ctx.lineWidth = 1.6;
  [-13, 0, 13].forEach((dx) => {
    ctx.beginPath(); ctx.ellipse(x + dx * scale, y, 8 * scale, 24 * scale, 0, 0, Math.PI * 2); ctx.stroke();
  });
  rr(ctx, x - 10 * scale, y - 29 * scale, 20 * scale, 7 * scale, 3); ctx.fillStyle = '#8a5a2b'; ctx.fill();
  rr(ctx, x - 10 * scale, y + 22 * scale, 20 * scale, 7 * scale, 3); ctx.fillStyle = '#8a5a2b'; ctx.fill();
  line(ctx, x, y + 29 * scale, x, y + 42 * scale, '#c94f4f', 3);
  circle(ctx, x, y, 7 * scale, 'rgba(255,244,190,0.9)');
}
export function bookRow(ctx, x, y, widths, colours, height = 58) {
  let cx = x;
  widths.forEach((w, i) => {
    rr(ctx, cx, y - height + (i % 3) * 4, w, height - (i % 3) * 4, 3);
    ctx.fillStyle = colours[i % colours.length]; ctx.fill();
    line(ctx, cx + 4, y - height + 12 + (i % 3) * 4, cx + w - 4, y - height + 12 + (i % 3) * 4, 'rgba(255,240,200,0.75)', 2);
    circle(ctx, cx + w / 2, y - 16, 3, 'rgba(255,240,200,0.8)');
    cx += w + 3;
  });
  return cx;
}
export function cat(ctx, x, y, scale = 1, fur = '#e8913d') {
  shadow(ctx, x, y + 20 * scale, 40 * scale, 7 * scale);
  // tail curled around the body
  ctx.beginPath(); ctx.arc(x + 30 * scale, y + 8 * scale, 20 * scale, -0.4, 2.4);
  ctx.strokeStyle = fur; ctx.lineWidth = 9 * scale; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, x, y + 4 * scale, 34 * scale, 22 * scale, fur);
  circle(ctx, x - 26 * scale, y - 14 * scale, 19 * scale, fur);
  poly(ctx, [[x - 42 * scale, y - 26 * scale], [x - 34 * scale, y - 44 * scale], [x - 24 * scale, y - 30 * scale]], fur);
  poly(ctx, [[x - 20 * scale, y - 32 * scale], [x - 10 * scale, y - 44 * scale], [x - 6 * scale, y - 24 * scale]], fur);
  poly(ctx, [[x - 37 * scale, y - 29 * scale], [x - 33 * scale, y - 39 * scale], [x - 27 * scale, y - 30 * scale]], '#f6c6a5');
  // stripes, closed happy eyes, whiskers
  [-6, 6, 18].forEach((dx) => line(ctx, x + dx * scale, y - 14 * scale, x + (dx - 3) * scale, y + 2 * scale, 'rgba(140,70,20,0.55)', 3.4 * scale));
  line(ctx, x - 36 * scale, y - 14 * scale, x - 28 * scale, y - 14 * scale, '#5a3418', 2.4 * scale);
  line(ctx, x - 20 * scale, y - 14 * scale, x - 12 * scale, y - 14 * scale, '#5a3418', 2.4 * scale);
  circle(ctx, x - 24 * scale, y - 7 * scale, 2.6 * scale, '#c95f6e');
  [-4, 0, 4].forEach((dy) => line(ctx, x - 34 * scale, y - 6 * scale + dy * scale, x - 50 * scale, y - 8 * scale + dy * 1.6 * scale, 'rgba(90,60,40,0.6)', 1.4));
  ellipse(ctx, x - 18 * scale, y + 22 * scale, 12 * scale, 6 * scale, fur);
  ellipse(ctx, x + 14 * scale, y + 22 * scale, 12 * scale, 6 * scale, fur);
}
export function bird(ctx, x, y, scale, body, wing) {
  ellipse(ctx, x, y, 20 * scale, 14 * scale, body, -0.25);
  circle(ctx, x + 16 * scale, y - 10 * scale, 10 * scale, body);
  poly(ctx, [[x + 24 * scale, y - 12 * scale], [x + 36 * scale, y - 8 * scale], [x + 24 * scale, y - 4 * scale]], '#e8a93d');
  circle(ctx, x + 19 * scale, y - 12 * scale, 2.4 * scale, '#20301f');
  ellipse(ctx, x - 2 * scale, y - 2 * scale, 13 * scale, 8 * scale, wing, -0.5);
  poly(ctx, [[x - 18 * scale, y + 2 * scale], [x - 36 * scale, y - 6 * scale], [x - 32 * scale, y + 10 * scale]], wing);
  line(ctx, x + 2 * scale, y + 12 * scale, x + 2 * scale, y + 20 * scale, '#8a5a2b', 2.2);
  line(ctx, x + 10 * scale, y + 11 * scale, x + 10 * scale, y + 20 * scale, '#8a5a2b', 2.2);
}
export function butterfly(ctx, x, y, scale, colour) {
  ellipse(ctx, x - 11 * scale, y - 6 * scale, 12 * scale, 8 * scale, colour, -0.6);
  ellipse(ctx, x + 11 * scale, y - 6 * scale, 12 * scale, 8 * scale, colour, 0.6);
  ellipse(ctx, x - 9 * scale, y + 7 * scale, 9 * scale, 6 * scale, colour, 0.5);
  ellipse(ctx, x + 9 * scale, y + 7 * scale, 9 * scale, 6 * scale, colour, -0.5);
  ellipse(ctx, x, y, 3.4 * scale, 11 * scale, '#3a2c4a');
  line(ctx, x, y - 10 * scale, x - 8 * scale, y - 20 * scale, '#3a2c4a', 1.8);
  line(ctx, x, y - 10 * scale, x + 8 * scale, y - 20 * scale, '#3a2c4a', 1.8);
  circle(ctx, x - 12 * scale, y - 7 * scale, 2.6 * scale, 'rgba(255,255,255,0.85)');
  circle(ctx, x + 12 * scale, y - 7 * scale, 2.6 * scale, 'rgba(255,255,255,0.85)');
}
export function owl(ctx, x, y, scale = 1, body = '#8a6a4a') {
  ellipse(ctx, x, y + 8 * scale, 24 * scale, 30 * scale, body);
  ellipse(ctx, x, y + 16 * scale, 15 * scale, 19 * scale, '#e8d5b0');
  poly(ctx, [[x - 20 * scale, y - 18 * scale], [x - 14 * scale, y - 34 * scale], [x - 4 * scale, y - 20 * scale]], body);
  poly(ctx, [[x + 20 * scale, y - 18 * scale], [x + 14 * scale, y - 34 * scale], [x + 4 * scale, y - 20 * scale]], body);
  circle(ctx, x - 10 * scale, y - 10 * scale, 9 * scale, '#fff6dd');
  circle(ctx, x + 10 * scale, y - 10 * scale, 9 * scale, '#fff6dd');
  circle(ctx, x - 10 * scale, y - 10 * scale, 4.4 * scale, '#20301f');
  circle(ctx, x + 10 * scale, y - 10 * scale, 4.4 * scale, '#20301f');
  circle(ctx, x - 8.4 * scale, y - 11.6 * scale, 1.5 * scale, '#ffffff');
  circle(ctx, x + 11.6 * scale, y - 11.6 * scale, 1.5 * scale, '#ffffff');
  poly(ctx, [[x - 4 * scale, y - 2 * scale], [x + 4 * scale, y - 2 * scale], [x, y + 5 * scale]], '#e8a93d');
  ellipse(ctx, x - 23 * scale, y + 10 * scale, 8 * scale, 17 * scale, body, 0.35);
  ellipse(ctx, x + 23 * scale, y + 10 * scale, 8 * scale, 17 * scale, body, -0.35);
  [-12, 12].forEach((dx) => line(ctx, x + dx * scale, y + 37 * scale, x + dx * scale, y + 43 * scale, '#e8a93d', 3));
}
export function clockFace(ctx, x, y, r, hourAngle, minuteAngle) {
  shadow(ctx, x, y + r + 4, r * 0.8, 5);
  circle(ctx, x, y, r, '#8a5a2b');
  circle(ctx, x, y, r - 6, '#fff6dd');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, x + Math.sin(a) * (r - 13), y - Math.cos(a) * (r - 13),
      x + Math.sin(a) * (r - 9), y - Math.cos(a) * (r - 9), '#8a5a2b', i % 3 ? 2 : 3.4);
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * (r - 20), y - Math.cos(hourAngle) * (r - 20), '#20301f', 5);
  line(ctx, x, y, x + Math.sin(minuteAngle) * (r - 12), y - Math.cos(minuteAngle) * (r - 12), '#20301f', 3.4);
  circle(ctx, x, y, 4.4, '#c94f4f');
}
export function woodPlanks(ctx, x, y, w, h, base, gap = 26) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(60,35,15,0.28)'; ctx.lineWidth = 2;
  for (let px = x + gap; px < x + w; px += gap) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke(); }
}
export function bunting(ctx, x1, y1, x2, y2, colours, sag = 34) {
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(60,40,30,0.7)'; ctx.lineWidth = 2.4; ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(ctx, [[px - 13, py], [px + 13, py], [px, py + 26]], colours[i % colours.length]);
  }
}
