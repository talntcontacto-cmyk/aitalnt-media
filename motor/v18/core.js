// Motor AITalnt v11 (4 dic 2026; v10 + pingüino 'penguin' + perro 'dog') - canvas 1080x1920, dibujo determinista por tiempo t
const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const X = cv.getContext('2d');
const LOGO = new Image(); LOGO.src = window.LOGO_URL;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const eoBack = k => { k = clamp(k); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const prog = (t, a, d) => clamp((t - a) / d);
function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function font(px, fam = 'Anton', w = '400') { X.font = `${w} ${px}px ${fam}`; }
// texto con contorno grueso
function otext(s, x, y, px, fill, stroke = '#111', lw = 0, fam = 'Anton', align = 'center') {
  font(px, fam); X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round';
  if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.strokeText(s, x, y); }
  X.fillStyle = fill; X.fillText(s, x, y);
}
function tw(s, px, fam = 'Anton') { font(px, fam); return X.measureText(s).width; }
// fondo con patrón animado
function background(t, c1, c2, pat, pc) {
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.save(); X.globalAlpha = .13; X.fillStyle = pc; X.strokeStyle = pc;
  if (pat === 'dots') { const o = (t * 40) % 90; for (let y = -90; y < H + 90; y += 90) for (let x = -90; x < W + 90; x += 90) { X.beginPath(); X.arc(x + o + ((y / 90) % 2) * 45, y + o, 10, 0, 7); X.fill(); } }
  if (pat === 'rays') { X.translate(W / 2, 760); X.rotate(t * .15); for (let i = 0; i < 16; i++) { X.rotate(Math.PI / 8); X.beginPath(); X.moveTo(0, 0); X.lineTo(1600, -120); X.lineTo(1600, 120); X.closePath(); if (i % 2) X.fill(); } }
  if (pat === 'stripes') { const o = (t * 60) % 120; X.lineWidth = 34; for (let k = -2200; k < 2200; k += 120) { X.beginPath(); X.moveTo(k + o, 0); X.lineTo(k + o + 1100, H); X.stroke(); } }
  if (pat === 'grid') { const o = (t * 50) % 100; X.lineWidth = 4; for (let x = -100; x < W + 100; x += 100) { X.beginPath(); X.moveTo(x + o, 0); X.lineTo(x + o, H); X.stroke(); } for (let y = -100; y < H + 100; y += 100) { X.beginPath(); X.moveTo(0, y + o); X.lineTo(W, y + o); X.stroke(); } }
  X.restore();
}
// ---------- animales ----------
const PAL = {
  gray: { b: '#A3A9B1', d: '#6E757E', l: '#D5D9DE' },
  orange: { b: '#FF8A1F', d: '#D9650A', l: '#FFD3A6' },
  // v11b (4 dic, KD: variar colores y personajes en las portadas)
  cream: { b: '#F4E3C3', d: '#B07A45', l: '#FFFFFF' },
  choco: { b: '#9C6B3F', d: '#6B4423', l: '#E8C9A0' },
  green: { b: '#3DDC84', d: '#1E9E5A', l: '#C9F7DD' },
  blue: { b: '#4CC9F0', d: '#2A8FC0', l: '#D6F4FD' },
  pink: { b: '#FF6FAE', d: '#D6337A', l: '#FFD1E6' },
  yellow: { b: '#FFD23F', d: '#D9A400', l: '#FFF2B8' },
  purple: { b: '#9B6BFF', d: '#6A3BF0', l: '#E3D8FF' },
};
function animal(kind, x, y, s, col, o = {}) {
  // (x,y) = pies. s = escala (1 = ~360px de alto)
  const P = PAL[col]; const sq = o.squash || 0; const tilt = o.tilt || 0; const t = o.t || 0;
  X.save(); X.translate(x, y); X.rotate(tilt); X.scale(s * (1 + sq * .5), s * (1 - sq));
  X.lineWidth = 7; X.strokeStyle = '#1b1b1f'; X.lineJoin = 'round';
  // sombra
  X.save(); X.globalAlpha = .18; X.fillStyle = '#000'; X.beginPath(); X.ellipse(0, 0, 95, 16, 0, 0, 7); X.fill(); X.restore();
  // piernas
  if (kind === 'penguin') { X.fillStyle = '#FFB000'; for (const sx of [-45, 45]) { X.beginPath(); X.ellipse(sx, -8, 42, 17, 0, 0, 7); X.fill(); X.stroke(); } }
  else { X.fillStyle = P.d; for (const sx of [-42, 42]) { rr(sx - 26, -60, 52, 62, 22); X.fill(); X.stroke(); } }
  if (kind === 'dog') { X.save(); X.translate(80, -110); X.rotate(-.9 + Math.sin(t * 12) * .35); X.fillStyle = P.b; rr(-14, -95, 28, 100, 14); X.fill(); X.stroke(); X.restore(); }
  if (kind === 'fox') { X.save(); X.translate(70, -90); X.rotate(-.6 + Math.sin(t * 4) * .15); X.fillStyle = P.b; X.beginPath(); X.ellipse(60, -40, 55, 120, .5, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.ellipse(100, -130, 28, 38, .5, 0, 7); X.fill(); X.restore(); }
  if (kind === 'cat') { X.save(); X.translate(75, -80); X.rotate(-.3 + Math.sin(t * 3) * .25); X.lineWidth = 30; X.lineCap = 'round'; X.strokeStyle = '#1b1b1f'; X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(90, -40, 70, -170); X.stroke(); X.lineWidth = 18; X.strokeStyle = P.b; X.stroke(); X.restore(); X.lineWidth = 7; X.strokeStyle = '#1b1b1f'; }
  // cuerpo
  X.fillStyle = P.b; X.beginPath(); X.ellipse(0, -130, 95, 100, 0, 0, 7); X.fill(); X.stroke();
  X.fillStyle = kind === 'penguin' ? '#fff' : P.l; X.beginPath(); if (kind === 'penguin') X.ellipse(0, -118, 70, 84, 0, 0, 7); else X.ellipse(0, -115, 58, 66, 0, 0, 7); X.fill();
  // brazos
  const au = o.armUp || 0; X.fillStyle = P.b;
  const bf = o.buff || 0, bw = 44 + bf * 30; for (const sd of [-1, 1]) { X.save(); X.translate(sd * 82, -165); X.rotate(sd * (0.5 - au * 2.4 * (sd > 0 ? 1 : (o.bothArms ? 1 : 0.15)))); rr(-bw / 2, 0, bw, 105, bw / 2); X.fill(); X.stroke(); if (bf > 0) { X.beginPath(); X.ellipse(sd * 6, 42, bw / 2 + 16 * bf, 26 + 16 * bf, 0, 0, 7); X.fill(); X.stroke(); } X.restore(); }
  if (o.scarf) { X.fillStyle = '#E53935'; rr(-80, -215, 160, 34, 14); X.fill(); X.stroke(); rr(30, -195, 34, 80, 12); X.fill(); X.stroke(); }
  // cabeza
  X.save(); X.translate(0, -290); X.rotate((o.headTilt || 0));
  X.fillStyle = P.b;
  if (kind === 'rabbit') { for (const sd of [-1, 1]) { X.save(); X.translate(sd * 38, -70); X.rotate(sd * (.18 + Math.sin(t * 6 + sd) * .06) + (o.droop ? sd * .9 : 0)); rr(-24, -150, 48, 160, 24); X.fill(); X.stroke(); X.fillStyle = '#FFB3C1'; rr(-11, -130, 22, 120, 11); X.fill(); X.fillStyle = P.b; X.restore(); } }
  if (kind === 'fox') { for (const sd of [-1, 1]) { X.save(); X.translate(sd * 62, -60); X.rotate(sd * (.25 + Math.sin(t * 5 + sd) * .05)); X.beginPath(); X.moveTo(-40, 10); X.lineTo(0, -120); X.lineTo(40, 10); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#2a1d1d'; X.beginPath(); X.moveTo(-18, -2); X.lineTo(0, -80); X.lineTo(18, -2); X.closePath(); X.fill(); X.fillStyle = P.b; X.restore(); } }
  if (kind === 'cat') { for (const sd of [-1, 1]) { X.save(); X.translate(sd * 58, -62); X.rotate(sd * (.2 + Math.sin(t * 4 + sd) * .05) + (o.droop ? sd * .5 : 0)); X.beginPath(); X.moveTo(-42, 18); X.lineTo(-4, -78); X.lineTo(40, 18); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#FFB3C1'; X.beginPath(); X.moveTo(-20, 6); X.lineTo(-4, -46); X.lineTo(18, 6); X.closePath(); X.fill(); X.fillStyle = P.b; X.restore(); } }
  if (kind === 'bear') { for (const sd of [-1, 1]) { X.beginPath(); X.arc(sd * 72, -72, 36, 0, 7); X.fill(); X.stroke(); X.fillStyle = P.l; X.beginPath(); X.arc(sd * 72, -72, 18, 0, 7); X.fill(); X.fillStyle = P.b; } }
  X.beginPath(); X.ellipse(0, 0, 105, 95, 0, 0, 7); X.fill(); X.stroke();
  if (o.band) { X.save(); X.beginPath(); X.ellipse(0, 0, 105, 95, 0, 0, 7); X.clip(); X.fillStyle = o.band; X.fillRect(-110, -66, 220, 28); X.lineWidth = 6; X.strokeStyle = '#1b1b1f'; X.strokeRect(-112, -66, 224, 28); X.restore(); }
  if (kind === 'penguin') { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(-36, -8, 42, 46, 0, 0, 7); X.ellipse(36, -8, 42, 46, 0, 0, 7); X.fill(); X.beginPath(); X.ellipse(0, 30, 62, 42, 0, 0, 7); X.fill(); }
  if (kind === 'dog') { for (const sd of [-1, 1]) { X.save(); X.translate(sd * 92, -40); X.rotate(sd * (.25 + Math.sin(t * 5 + sd) * .08) + (o.droop ? sd * .3 : 0)); X.fillStyle = P.d; X.beginPath(); X.ellipse(0, 50, 36, 78, 0, 0, 7); X.fill(); X.stroke(); X.restore(); } }
  // hocico
  if (kind === 'penguin') { X.fillStyle = '#FFB000'; X.beginPath(); X.moveTo(-30, 14); X.lineTo(30, 14); X.lineTo(0, 46); X.closePath(); X.fill(); X.stroke(); }
  else { X.fillStyle = P.l; X.beginPath(); X.ellipse(0, 30, kind === 'dog' ? 56 : 48, kind === 'dog' ? 42 : 36, 0, 0, 7); X.fill();
  X.fillStyle = '#2a1d1d'; X.beginPath(); X.ellipse(0, 14, kind === 'dog' ? 20 : 15, kind === 'dog' ? 14 : 11, 0, 0, 7); X.fill(); }
  if (kind === 'cat') { X.save(); X.lineWidth = 4; X.strokeStyle = '#2a1d1d'; for (const sd of [-1, 1]) for (const dy of [-8, 8]) { X.beginPath(); X.moveTo(sd * 52, 26 + dy); X.lineTo(sd * 118, 18 + dy * 2.2); X.stroke(); } X.restore(); }
  // ojos
  const blink = (Math.sin(t * 2.3 + (col === 'gray' ? 1 : 0)) > .985);
  for (const sd of [-1, 1]) {
    if (blink) { X.lineWidth = 6; X.beginPath(); X.moveTo(sd * 40 - 14, -18); X.lineTo(sd * 40 + 14, -18); X.stroke(); }
    else { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(sd * 40, -18, 19, 23, 0, 0, 7); X.fill(); X.fillStyle = '#1b1b1f'; X.beginPath(); X.arc(sd * 40 + (o.look || 0) * 6, -14, 11, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(sd * 40 + 4, -19, 4, 0, 7); X.fill(); }
  }
  // v17 (6 dic): sorpresa (cejas altas) y orgullo (párpados a media asta)
  if (o.surprise) { X.lineWidth = 7; X.strokeStyle = '#1b1b1f'; for (const sd of [-1, 1]) { X.beginPath(); X.arc(sd * 40, -40, 22, Math.PI * 1.2, Math.PI * 1.8); X.stroke(); } }
  if (o.proud) { X.fillStyle = P.b; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 40, -30, 24, 16, 0, 0, 7); X.fill(); } X.lineWidth = 6; X.strokeStyle = '#1b1b1f'; for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 40 - 20, -20); X.lineTo(sd * 40 + 20, -20); X.stroke(); } }
  if (o.sad) { X.lineWidth = 6; for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 22, -50); X.lineTo(sd * 58, -58 + 14); X.stroke(); } }
  // v16 (5 dic): expresiones nuevas
  if (o.angry) { X.lineWidth = 9; X.strokeStyle = '#1b1b1f'; for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 62, -58); X.lineTo(sd * 20, -40); X.stroke(); } }
  if (o.joy) { for (const sd of [-1, 1]) { X.fillStyle = P.b; X.beginPath(); X.ellipse(sd * 40, -18, 24, 28, 0, 0, 7); X.fill(); X.lineWidth = 7; X.strokeStyle = '#1b1b1f'; X.beginPath(); X.arc(sd * 40, -8, 16, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); } }
  if (o.tears) { X.fillStyle = '#7fd3ff'; for (const sd of [-1, 1]) { const q = (t * 2.2 + (sd > 0 ? .5 : 0)) % 1; X.beginPath(); X.ellipse(sd * 52, 10 + q * 90, 9, 14, 0, 0, 7); X.fill(); } }
  // boca
  X.lineWidth = 6; X.strokeStyle = '#2a1d1d'; X.beginPath();
  if (o.sad) X.arc(0, 62, 16, Math.PI * 1.15, Math.PI * 1.85); else if (o.surprise && !o.open) { X.fillStyle = '#7a1f2b'; X.ellipse(0, 52, 13, 17, 0, 0, 7); X.fill(); } else if (o.open) { X.fillStyle = '#7a1f2b'; X.ellipse(0, 50, 18, 14 + Math.abs(Math.sin(t * 14)) * 6, 0, 0, 7); X.fill(); } else X.arc(0, 40, 18, Math.PI * .15, Math.PI * .85);
  X.stroke();
  X.fillStyle = 'rgba(255,120,120,.45)'; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 72, 22, 16, 10, 0, 0, 7); X.fill(); }
  if (o.cream > 0) { const k = Math.min(1, o.cream); X.save(); X.fillStyle = '#FFF8EE'; X.strokeStyle = '#1b1b1f'; X.lineWidth = 5; X.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; const r = (i % 2 ? 70 : 96) * k; X.lineTo(Math.cos(a) * r * 1.1, 5 + Math.sin(a) * r * .85); } X.closePath(); X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { const dx = -60 + i * 40, L = (30 + (i % 2) * 40) * k + Math.min(40, t % 7 * 10) * (i % 2); rr(dx - 10, 40, 20, L + 30, 10); X.fill(); } X.fillStyle = '#E8475F'; X.beginPath(); X.arc(10, -30 * k, 16 * k, 0, 7); X.fill(); X.restore(); }
  if (o.sweat) { X.fillStyle = '#7fd3ff'; X.strokeStyle = '#1b1b1f'; X.lineWidth = 4; const k = (t * 1.5) % 1; X.beginPath(); X.ellipse(110, -40 + k * 60, 12, 18, 0, 0, 7); X.fill(); X.stroke(); }
  X.restore(); X.restore();
}
// ---------- piezas de interfaz ----------
function meter(v, label, c1, c2) {
  X.save(); rr(90, 58, 900, 40, 20); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(96, 64, Math.max(28, 888 * clamp(v)), 28, 14); X.fillStyle = c1; X.fill();
  otext(label, 540, 78, 26, '#fff', '#000', 5, 'Inter'); X.restore();
}
function tipCard(t, a, kicker, txt, kc, bg = '#fff', ink = '#111') {
  const k = eoBack(prog(t, a, .35)); if (k <= 0) return; X.save(); X.translate(540, 200); X.scale(k, k);
  font(54, 'Inter', '900'); const w = Math.min(980, Math.max(tw(txt, 52, 'Anton') + 80, 520));
  rr(-w / 2, -66, w, 150, 28); X.fillStyle = bg; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke();
  rr(-w / 2 + 24, -92, tw(kicker, 30, 'Inter') + 40, 50, 25); X.fillStyle = kc; X.fill(); X.stroke();
  otext(kicker, -w / 2 + 44 + tw(kicker, 30, 'Inter') / 2, -67, 30, '#fff', '#000', 0, 'Inter');
  X.font = '400 52px Anton'; otext(txt, 0, 22, 52, ink, '#000', 0, 'Anton'); X.restore();
}
function subtitles(t, words, y = 1270, hide = []) {
  for (const [a, b] of hide) if (t >= a && t < b) return;
  if (window.SUBSTYLE) return window.SUBSTYLE(t, words, y);
  // agrupar en frases de hasta 4 palabras por línea
  let i = words.findIndex(w => t >= w.s && t < (w.e2));
  if (i < 0) return;
  const g = words[i].g; const grp = words.filter(w => w.g === g);
  const px = 64; font(px, 'Anton'); const txt = grp.map(w => w.w).join(' ');
  const total = tw(txt, px) + 60; let x = 540 - total / 2 + 30;
  X.save(); rr(540 - total / 2, y - 52, total, 104, 26); X.fillStyle = 'rgba(10,10,20,.72)'; X.fill();
  for (const w of grp) {
    const ww = tw(w.w, px); const on = t >= w.s; const cur = on && t < w.e2 && w === words[i];
    const sc = cur ? 1 + .12 * Math.max(0, 1 - (t - w.s) / .15) : 1;
    X.save(); X.translate(x + ww / 2, y); X.scale(sc, sc);
    otext(w.w, 0, 0, px, cur ? '#FFD60A' : (on ? '#fff' : 'rgba(255,255,255,.55)'), '#000', 8);
    X.restore(); x += ww + tw(' ', px);
  }
  X.restore();
}
function logoSign(x, y, s, k, caption) {
  if (k <= 0) return; X.save(); X.translate(x, y); X.scale(s * eoBack(k), s * eoBack(k));
  X.fillStyle = '#5b4a3a'; X.fillRect(-12, 0, 24, 260); // poste
  rr(-260, -230, 520, 250, 30); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke();
  if (LOGO.complete && LOGO.naturalWidth) { const lw = 440, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -200, lw, lh); }
  if (caption) otext(caption, 0, -18, 34, '#111', '#000', 0, 'Inter');
  X.restore();
}
function burst(x, y, k, col, n = 10, r = 140) {
  if (k <= 0 || k >= 1) return; X.save(); X.globalAlpha = 1 - k; X.fillStyle = col;
  for (let i = 0; i < n; i++) { const a = i / n * 6.283; const d = r * eoBack(k); X.beginPath(); X.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 14 * (1 - k) + 4, 0, 7); X.fill(); }
  X.restore();
}
function star(x, y, r, fill, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2; const rr2 = i % 2 ? r * .45 : r; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } X.closePath(); X.fillStyle = fill; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); X.restore(); }
function pill(x, y, txt, px, bg, fg, k = 1, rot = 0) {
  if (k <= 0) return; const w = tw(txt, px) + px * 1.1, h = px * 1.6; X.save(); X.translate(x, y); X.rotate(rot); X.scale(eoBack(k), eoBack(k));
  rr(-w / 2, -h / 2, w, h, h / 2.4); X.fillStyle = bg; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); otext(txt, 0, 2, px, fg); X.restore();
}
function arrowTo(x1, y1, x2, y2, col, k = 1) {
  if (k <= 0) return; const xe = lerp(x1, x2, k), ye = lerp(y1, y2, k); X.save(); X.strokeStyle = '#111'; X.lineWidth = 18; X.lineCap = 'round';
  X.beginPath(); X.moveTo(x1, y1); X.lineTo(xe, ye); X.stroke(); X.strokeStyle = col; X.lineWidth = 10; X.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1); X.translate(xe, ye); X.rotate(a); X.beginPath(); X.moveTo(10, 0); X.lineTo(-34, -26); X.lineTo(-34, 26); X.closePath(); X.fillStyle = col; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke(); X.restore();
}
function commentButtons(t, a, q, b1, b2, c1, c2) {
  const k = prog(t, a, .4); if (k <= 0) return;
  X.save(); X.fillStyle = 'rgba(0,0,0,.45)'; X.globalAlpha = clamp(k * 2); X.fillRect(0, 0, W, H); X.restore();
  otext(q, 540, 560, 76, '#fff', '#000', 12);
  const pul = 1 + .05 * Math.sin(t * 9);
  for (const [i, lab, sub, c] of [[0, b1, 'SI YA LO SABÍAS', c1], [1, b2, 'SI NO LO SABÍAS', c2]]) {
    const kk = eoBack(prog(t, a + .25 + i * .7, .4)); if (kk <= 0) continue;
    X.save(); X.translate(540, 820 + i * 330); X.scale(kk * pul, kk * pul);
    rr(-400, -130, 800, 260, 60); X.fillStyle = c; X.fill(); X.lineWidth = 10; X.strokeStyle = '#111'; X.stroke();
    otext(sub, 0, -70, 40, '#fff', '#000', 6, 'Inter'); otext('COMENTA ' + lab, 0, 30, 104, '#fff', '#000', 12); X.restore();
  }
}
function endPanel(t, a, bgc = '#101A3D', accent = '#FF9F1C') {
  const k = prog(t, a, .45); if (k <= 0) return; const e = eoBack(k);
  X.save(); X.globalAlpha = clamp(k * 1.5); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(0, 0, W, H); X.restore();
  X.save(); X.translate(540, 760); X.scale(e, e);
  rr(-470, -560, 940, 1040, 50); X.fillStyle = bgc; X.fill(); X.lineWidth = 10; X.strokeStyle = '#fff'; X.stroke();
  rr(-400, -510, 800, 330, 34); X.fillStyle = '#fff'; X.fill();
  if (LOGO.complete && LOGO.naturalWidth) { const lw = 700, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -345 - lh / 2, lw, lh); }
  const p = 1 + .04 * Math.sin(t * 8);
  X.save(); X.translate(0, -80); X.scale(p, p); otext('SIGUE ESTE PERFIL', 0, 0, 112, accent, '#000', 14); X.restore();
  otext('y sigue potenciando tu carrera', 0, 50, 46, '#fff', '#000', 0, 'Inter');
  otext('con AITalnt', 0, 110, 46, '#fff', '#000', 0, 'Inter');
  otext('Tu experiencia, mejor organizada.', 0, 200, 44, '#ddd', '#000', 0, 'Inter');
  rr(-380, 270, 760, 130, 65); X.fillStyle = accent; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke();
  otext('BÚSCANOS COMO AITALNT', 0, 337, 58, '#111');
  X.restore();
}
// subtítulos: construye palabras de pantalla alineadas con whisper
function buildWords(lines, tm, wh, repl, maxPer = 4) {
  const out = []; let g = 0;
  lines.forEach((ln, i) => {
    let disp = ln; for (const [a, b] of repl) disp = disp.split(a).join(b);
    const toks = disp.split(/\s+/).filter(Boolean);
    const a0 = tm[i].aStart, a1 = tm[i].aStart + tm[i].aDur;
    const ww = wh.filter(w => w[1] >= a0 - .15 && w[1] < a1 + .05);
    let times;
    if (ww.length === toks.length) times = ww.map(w => [Math.max(w[1], a0 - .05), w[2]]);
    else { const L = toks.reduce((s, x) => s + x.length + 1, 0); let c = 0; times = toks.map(x => { const s = a0 + (a1 - a0) * c / L; c += x.length + 1; return [s, a0 + (a1 - a0) * c / L]; }); }
    toks.forEach((tk, j) => { if (j % maxPer === 0 || /[.?!:]$/.test(toks[j - 1] || '')) g++; out.push({ w: tk.toUpperCase(), s: times[j][0], e: times[j][1], g, line: i }); });
  });
  for (let i = 0; i < out.length; i++) { const nx = out[i + 1]; out[i].e2 = nx && nx.g === out[i].g ? nx.s : Math.max(out[i].e + .25, out[i].e); if (nx && nx.g !== out[i].g) out[i].e2 = Math.min(nx.s, out[i].e + .5); }
  // regrupar: la frase visible dura desde la primera palabra hasta la última
  return out;
}
const _defer = f => function (...a) { if (window.UIQ) { window.UIQ.push(() => f(...a)); return; } return f(...a); };
const _bg = background; const backgroundW = function (...a) { if (window.CAMBG) return; return _bg(...a); };
window.ENGINE = { W, H, X, clamp, lerp, ease, eoBack, prog, rr, font, otext, tw, background: backgroundW, rawBackground: _bg, animal, meter: _defer(meter), tipCard: _defer(tipCard), subtitles: _defer(subtitles), logoSign, burst, star, pill, arrowTo, commentButtons: _defer(commentButtons), endPanel: _defer(endPanel), buildWords, LOGO };
