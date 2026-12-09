// Motor v19 (9 dic 2026) — "¿Por qué te interesa este rubro?" (gris vs AMARILLO, perritos)
// Premisa: la entrevista es una CITA ROMÁNTICA CON EL RUBRO (un edificio con cara, corbatín y vergüenza).
// El gris responde "por la plata": su silla es un resorte y el rubro lo saca volando; queda persiguiendo un cartel "OFERTA MEJOR" que nunca alcanza.
// El amarillo llega con 3 regalos (HISTORIA = ramo, PRUEBA = bombones con diploma, APORTE = anillo) y el rubro se enamora.
// Look: restaurante de noche (vino + luz de vela), fondos lisos, sombras de contacto, viñeta; narradora sola (regla de KD del 7 dic).
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, burst, pill, endPanel, LOGO } = E;
const C = { wine1: '#6B1B3D', wine2: '#22071A', pink: '#FF4F87', gold: '#FFC145', cream: '#FFF1E0', stone: '#EBDCC8', stoneD: '#B89F84', teal: '#37B7AE', ink: '#1b1b1f', night1: '#1B2450', night2: '#070B1F' };
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); return p; }
// tiempos (voz em_alex, out/v16c/timing.json + words.json)
const T = { H: 3.1, PLATA: 4.1, LAUNCH: 5.5, POR: 6.38, AM: 10.5, G1: 12.85, TB: 14.715, LOGO: 13.4, G2: 16.9, G3: 20.7, MATCH: 22.35, REM: 23.25, CARD: 24.55, Q: 25.2, END: 27.2 };
const FL = 1880, TOPY = 1520;
const GX = 210, BX = 600, YX = 300;
function hearts(x, y, s, col = C.pink) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, 14); X.bezierCurveTo(-34, -8, -20, -38, 0, -20); X.bezierCurveTo(20, -38, 34, -8, 0, 14); X.fillStyle = col; X.fill(); X.lineWidth = 4 / s; X.strokeStyle = C.ink; X.stroke(); X.restore(); }
function shadow(x, w, y = FL) { X.save(); X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(x, y + 4, w, w * .16, 0, 0, 7); X.fill(); X.restore(); }
function room(t, candleFlare) {
  // guirnalda de ampolletas cálidas + piso de madera oscura + resplandor de vela
  X.save(); X.strokeStyle = 'rgba(0,0,0,.45)'; X.lineWidth = 4; X.beginPath(); X.moveTo(-200, 1040); X.quadraticCurveTo(540, 1180, 1280, 1040); X.stroke();
  for (let i = 0; i < 13; i++) { const u = i / 12; const x = lerp(-120, 1200, u); const y = (1 - u) * (1 - u) * 1040 + 2 * u * (1 - u) * 1180 + u * u * 1040 - 4 * 0; const a = .55 + .35 * Math.sin(t * 3 + i * 1.7); const g = X.createRadialGradient(x, y + 16, 0, x, y + 16, 46); g.addColorStop(0, `rgba(255,200,120,${a * .55})`); g.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = g; X.fillRect(x - 50, y - 34, 100, 100); X.fillStyle = `rgba(255,214,150,${.6 + a * .4})`; X.beginPath(); X.ellipse(x, y + 16, 10, 14, 0, 0, 7); X.fill(); }
  X.restore();
  const g = X.createLinearGradient(0, 1760, 0, 2100); g.addColorStop(0, '#3B1A22'); g.addColorStop(1, '#14070B'); X.fillStyle = g; X.fillRect(-600, 1760, 2050, 500);
  X.fillStyle = 'rgba(255,200,150,.1)'; X.fillRect(-600, 1760, 2050, 8);
  const fl = 1 + .06 * Math.sin(t * 17) + candleFlare * .8; const cg = X.createRadialGradient(780, 1440, 10, 780, 1440, 520 * fl); cg.addColorStop(0, 'rgba(255,190,110,.32)'); cg.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = cg; X.fillRect(200, 900, 1200, 1100);
}
function table(t, candleFlare) {
  X.save(); X.lineWidth = 7; X.strokeStyle = C.ink;
  X.fillStyle = '#F7EEE4'; X.beginPath(); X.moveTo(330, TOPY); X.lineTo(850, TOPY); X.lineTo(890, 1770); X.lineTo(290, 1770); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = C.pink; X.beginPath(); for (let i = 0; i <= 12; i++) { const x = lerp(292, 888, i / 12); X.lineTo(x, 1740 + (i % 2) * 22); } X.lineTo(888, 1770); X.lineTo(292, 1770); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#E6D6C6'; X.fillRect(334, TOPY + 6, 512, 14);
  // vela
  X.fillStyle = C.cream; rr(762, 1395, 36, 125, 8); X.fill(); X.stroke(); X.fillStyle = C.gold; rr(744, 1505, 72, 18, 8); X.fill(); X.stroke();
  const fh = 46 * (1 + .12 * Math.sin(t * 19) + candleFlare * 1.6); X.fillStyle = '#FFB347'; X.beginPath(); X.moveTo(780, 1395 - fh); X.quadraticCurveTo(805, 1380, 780, 1392); X.quadraticCurveTo(755, 1380, 780, 1395 - fh); X.fill(); X.lineWidth = 4; X.stroke();
  X.restore();
}
// EL RUBRO: edificio con cara. o: frown, blush, love (ventanas corazón), sq, look, wow, kiss
function rubro(x, base, t, o = {}) {
  const sq = o.sq || 0, wob = Math.sin(t * 2.2) * .012;
  X.save(); X.translate(x, base); X.rotate(wob + (o.tilt || 0)); X.scale(1 + sq * .4, 1 - sq); X.lineWidth = 8; X.strokeStyle = C.ink;
  const W = 340, Hh = 470;
  X.fillStyle = C.stone; rr(-W / 2, -Hh, W, Hh + 40, 22); X.fill(); X.stroke();
  X.fillStyle = C.stoneD; rr(-W / 2 - 18, -Hh - 22, W + 36, 40, 12); X.fill(); X.stroke();
  // placa
  if (!o.noPlaque) { X.fillStyle = C.ink; rr(-110, -Hh - 82, 220, 62, 14); X.fill(); otext('EL RUBRO', 0, -Hh - 50, 40, C.gold); }
  // ojos (ventanas grandes)
  for (const sd of [-1, 1]) {
    const ex = sd * 72, ey = -Hh + 120; X.fillStyle = '#fff'; rr(ex - 46, ey - 52, 92, 104, 16); X.fill(); X.stroke();
    if (o.love > .5) hearts(ex, ey + 6, 1.35 + .1 * Math.sin(t * 10), '#E8204F');
    else if (o.frown) { X.fillStyle = C.ink; X.beginPath(); X.arc(ex + (o.look || 0) * 12, ey + 10, 18, 0, 7); X.fill(); }
    else { X.fillStyle = C.ink; X.beginPath(); X.arc(ex + (o.look || 0) * 14, ey + 6, o.wow ? 14 : 20, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(ex + (o.look || 0) * 14 + 7, ey - 2, 6, 0, 7); X.fill(); }
    // cejas
    X.lineWidth = 11; X.beginPath(); if (o.frown) { X.moveTo(ex - sd * 54, ey - 78); X.lineTo(ex + sd * 40, ey - 56); } else if (o.wow) { X.arc(ex, ey - 50, 46, Math.PI * 1.2, Math.PI * 1.8); } else { X.moveTo(ex - 40, ey - 70); X.lineTo(ex + 40, ey - 70); } X.stroke(); X.lineWidth = 8;
  }
  // mejillas
  if (o.blush > 0) { X.fillStyle = `rgba(255,90,130,${.55 * o.blush})`; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 118, -Hh + 210, 34, 20, 0, 0, 7); X.fill(); } }
  // boca
  X.lineWidth = 8; X.beginPath(); const my = -Hh + 225;
  if (o.frown) { X.arc(0, my + 40, 46, Math.PI * 1.15, Math.PI * 1.85); X.stroke(); }
  else if (o.wow) { X.fillStyle = '#7a1f2b'; X.ellipse(0, my + 8, 22, 28, 0, 0, 7); X.fill(); X.stroke(); }
  else if (o.kiss) { X.fillStyle = '#E8204F'; X.beginPath(); X.ellipse(0, my + 6, 18, 14, 0, 0, 7); X.fill(); X.stroke(); }
  else { X.arc(0, my - 10, 44, Math.PI * .15, Math.PI * .85); X.stroke(); }
  // corbatín
  X.fillStyle = C.pink; X.beginPath(); X.moveTo(0, my + 62); X.lineTo(-52, my + 38); X.lineTo(-52, my + 86); X.closePath(); X.moveTo(0, my + 62); X.lineTo(52, my + 38); X.lineTo(52, my + 86); X.closePath(); X.fill(); X.stroke(); X.beginPath(); X.arc(0, my + 62, 13, 0, 7); X.fill(); X.stroke();
  // ventanas chicas
  for (let r = 0; r < 2; r++) for (let c = -1; c <= 1; c++) { const wx = c * 96, wy = -Hh + 350 + r * 72; X.fillStyle = o.red ? '#E84A3C' : (o.love > .2 ? '#FFD1DE' : C.teal); rr(wx - 30, wy - 24, 60, 48, 8); X.fill(); X.stroke(); if (o.love > .2 && (r * 3 + c + 1) < o.love * 6.5) hearts(wx, wy + 4, .7, '#E8204F'); }
  X.restore();
}
function bill(x, y, rot, s = 1) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.fillStyle = '#7BD389'; X.lineWidth = 5; X.strokeStyle = C.ink; rr(-56, -30, 112, 60, 8); X.fill(); X.stroke(); X.beginPath(); X.arc(0, 0, 18, 0, 7); X.stroke(); otext('$', 0, 2, 36, '#1E6B33'); X.restore(); }
function springChair(x, k, t) { // k: 0 = comprimido, 1 = estirado
  X.save(); X.lineWidth = 7; X.strokeStyle = C.ink; const top = lerp(1800, 1500, k);
  X.strokeStyle = '#C9CED6'; X.lineWidth = 12; X.beginPath(); const n = 7; for (let i = 0; i <= n * 8; i++) { const u = i / (n * 8); X.lineTo(x + Math.sin(u * n * 6.283) * 38, lerp(FL, top, u)); } X.stroke();
  X.lineWidth = 7; X.strokeStyle = C.ink; X.fillStyle = '#8B3A3A'; rr(x - 80, top - 26, 160, 30, 10); X.fill(); X.stroke(); X.restore();
}
function bouquet(x, y, s, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = C.ink; X.strokeStyle = '#2E8B57'; X.lineWidth = 9; for (const a of [-.25, 0, .25]) { X.beginPath(); X.moveTo(0, 60); X.lineTo(Math.sin(a) * 90, -40); X.stroke(); } X.lineWidth = 6; X.strokeStyle = C.ink; for (const [dx, dy, c] of [[-34, -50, '#FF4F87'], [34, -54, '#FF6F59'], [0, -86, '#E8204F']]) { X.fillStyle = c; X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; const r = i % 2 ? 22 : 34; X.lineTo(dx + Math.cos(a) * r, dy + Math.sin(a) * r); } X.closePath(); X.fill(); X.stroke(); X.fillStyle = C.gold; X.beginPath(); X.arc(dx, dy, 10, 0, 7); X.fill(); } X.fillStyle = '#FFE0EC'; X.beginPath(); X.moveTo(-46, 10); X.lineTo(46, 10); X.lineTo(14, 90); X.lineTo(-14, 90); X.closePath(); X.fill(); X.stroke(); X.restore(); }
function chocobox(x, y, s, open, t) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = C.ink;
  X.fillStyle = '#7A2E3A'; rr(-90, -30, 180, 80, 14); X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { X.fillStyle = '#4A1C10'; X.beginPath(); X.arc(-60 + i * 40, 4, 14, 0, 7); X.fill(); }
  if (open > 0) { const dy = -eoBack(open) * 120; X.save(); X.translate(0, dy); X.rotate(-.1 * open); X.fillStyle = '#fff'; rr(-62, -76, 124, 88, 6); X.fill(); X.stroke(); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 3; i++) { rr(-44, -58 + i * 20, 88 - i * 18, 9, 4); X.fill(); } X.fillStyle = C.gold; X.beginPath(); X.arc(38, -4, 16, 0, 7); X.fill(); X.stroke(); X.restore(); }
  X.save(); X.translate(open > 0 ? -150 * ease(open) : 0, open > 0 ? -40 * ease(open) : 0); X.rotate(-.6 * ease(open)); X.fillStyle = C.pink; rr(-96, -44, 192, 30, 12); X.fill(); X.stroke(); X.restore(); X.restore(); }
function ringbox(x, y, s, open, t) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = C.ink;
  X.fillStyle = '#5B2C83'; rr(-60, -20, 120, 70, 12); X.fill(); X.stroke();
  X.save(); X.translate(0, -20); X.rotate(-1.9 * ease(open)); X.fillStyle = '#6E3A9E'; rr(-62, -34, 124, 36, 12); X.fill(); X.stroke(); X.restore();
  if (open > .2) { X.strokeStyle = C.gold; X.lineWidth = 9; X.beginPath(); X.ellipse(0, -10, 26, 20, 0, 0, 7); X.stroke(); X.fillStyle = '#BFF4FF'; X.strokeStyle = C.ink; X.lineWidth = 5; X.beginPath(); X.moveTo(-18, -34); X.lineTo(18, -34); X.lineTo(26, -46); X.lineTo(0, -74); X.lineTo(-26, -46); X.closePath(); X.fill(); X.stroke();
    const tw2 = .5 + .5 * Math.sin(t * 9); X.fillStyle = `rgba(255,255,255,${tw2})`; for (const [dx, dy, r] of [[44, -80, 14], [-46, -66, 10], [8, -110, 12]]) { X.beginPath(); X.moveTo(dx, dy - r); X.lineTo(dx + r * .3, dy); X.lineTo(dx, dy + r); X.lineTo(dx - r * .3, dy); X.closePath(); X.fill(); } }
  X.restore(); }
function logoFrame(x, y, k, t) { if (k <= 0) return; const sw = Math.sin(t * 2.4) * .04 * (1 + 3 * (1 - clamp(k))); X.save(); X.translate(x, y - 260 * (1 - eoBack(k))); X.rotate(sw);
  X.strokeStyle = C.ink; X.lineWidth = 4; X.beginPath(); X.moveTo(-90, -80); X.lineTo(0, -150); X.lineTo(90, -80); X.stroke(); X.fillStyle = C.gold; X.beginPath(); X.arc(0, -150, 9, 0, 7); X.fill();
  X.fillStyle = '#A0703A'; rr(-190, -90, 380, 190, 16); X.fill(); X.lineWidth = 7; X.stroke(); X.fillStyle = '#fff'; rr(-168, -70, 336, 150, 8); X.fill();
  if (LOGO.complete && LOGO.naturalWidth) { const lw = 300, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, 5 - lh / 2, lw, lh); }
  X.restore(); }
// el cartel inalcanzable que persigue el gris
function offerSign(x, y, t) { X.save(); X.translate(x, y); X.rotate(Math.sin(t * 3) * .06); X.strokeStyle = C.ink; X.lineWidth = 6; X.beginPath(); X.moveTo(-60, 60); X.lineTo(-60, 150); X.stroke(); X.restore(); pill(x, y + 20, 'OFERTA MEJOR →', 46, C.gold, C.ink, 1, Math.sin(t * 3) * .06); }
function sky(t) { // región del cielo en x 1600-2800
  X.save(); for (let i = 0; i < 40; i++) { const x = 1500 + (i * 233) % 1400, y = 120 + (i * 151) % 1500; const a = .4 + .6 * Math.abs(Math.sin(t * 2 + i)); X.fillStyle = `rgba(255,255,230,${a})`; X.beginPath(); X.arc(x, y, 3 + (i % 3) * 2, 0, 7); X.fill(); }
  const mg = X.createRadialGradient(2420, 520, 60, 2420, 520, 330); mg.addColorStop(0, 'rgba(255,240,200,.35)'); mg.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = mg; X.fillRect(2000, 100, 900, 900);
  X.fillStyle = '#FFF4D6'; X.strokeStyle = C.ink; X.lineWidth = 7; X.beginPath(); X.arc(2420, 520, 160, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#EADFC0'; for (const [dx, dy, r] of [[-50, -40, 30], [40, 30, 22], [-20, 70, 16]]) { X.beginPath(); X.arc(2420 + dx, 520 + dy, r, 0, 7); X.fill(); }
  X.fillStyle = 'rgba(255,255,255,.85)'; for (const [cx, cy, s] of [[1800, 1250, 1], [2650, 1150, .8], [2150, 1500, 1.2]]) { const ox = Math.sin(t * .6 + cx) * 30; X.beginPath(); X.arc(cx + ox - 60 * s, cy, 50 * s, 0, 7); X.arc(cx + ox, cy - 30 * s, 65 * s, 0, 7); X.arc(cx + ox + 70 * s, cy, 50 * s, 0, 7); X.fill(); }
  X.restore(); }
function flyingGray(x, y, t, rot, o = {}) { // el gris volando con billetes
  for (let i = 0; i < 4; i++) { const q = (t * .9 + i * .25) % 1; bill(x - 120 - q * 380, y + 100 + Math.sin(t * 4 + i) * 80 - q * 80, t * 3 + i, .7); }
  X.save(); X.translate(x, y); X.rotate(rot); animal('dog', 0, 180, .95, 'gray', { t, look: 1, armUp: 1, bothArms: true, open: true, sweat: true, surprise: o.surprise, tears: o.tears }); X.restore();
  bill(x + 70, y - 160, Math.sin(t * 6) * .3, .8);
}
WORLDS.v16 = function (t, S) {
  if (window.UIQ) window.UIQ.unshift(() => { const v = X.createRadialGradient(540, 900, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920); });
  E.background(t, C.wine1, C.wine2, 'none', '#fff');
  sky(t);
  const flare = Math.exp(-Math.max(0, t - .3) * 6) * (t > .3 ? 1 : 0) + (t > T.MATCH ? Math.exp(-(t - T.MATCH) * 4) : 0);
  room(t, flare);
  // cuadro con el logo en la pared (desde el 45 %)
  if (t > T.LOGO && t < T.REM) logoFrame(930, 1180, prog(t, T.LOGO, .5), t);
  // ---------- EL RUBRO ----------
  const land = .3; const dropK = clamp(t / land);
  const by = t < land ? lerp(300, TOPY + 10, dropK * dropK) : TOPY + 10;
  const bsq = t > land && t < land + .35 ? .14 * Math.sin((t - land) / .35 * Math.PI) : 0;
  const jumpM = t > T.MATCH && t < T.MATCH + 1.2 ? Math.sin(prog(t, T.MATCH, 1.2) * Math.PI) * 120 : 0;
  const love = t > T.G3 + .4 ? 1 : (t > T.G2 + .3 ? .45 : (t > T.G1 + .3 ? .25 : 0));
  const blush = t > T.G3 ? 1 : t > T.G2 ? .8 : t > T.G1 + .2 ? .45 : 0;
  const frown = t > T.PLATA + .35 && t < T.POR + .4;
  rubro(BX, by - jumpM, t, { sq: bsq + (t > T.MATCH && t < T.MATCH + .15 ? .1 : 0), frown, red: frown && Math.sin(t * 18) > 0, wow: (t > land && t < 1.6) || (t > T.AM && t < T.AM + 1.2) || (t > T.G3 && t < T.G3 + .4), look: t < T.POR ? -1 : (t > T.AM ? -1 : 0), blush, love, kiss: t > T.G3 + 1.3 && t < T.REM, tilt: t > T.G1 + .3 && t < T.REM ? Math.sin(t * 3) * .03 : 0, noPlaque: t < T.H });
  if (t > land && t < land + .7) burst(BX, TOPY - 10, prog(t, land, .7), '#E9D3B8', 14, 360);
  table(t, flare);
  // corazones que suben del rubro
  for (const [a, n] of [[T.G1 + .3, 1], [T.G2 + .3, 2], [T.G3 + .4, 4]]) for (let i = 0; i < n; i++) { const q = prog(t, a + i * .25, 1.6); if (q > 0 && q < 1) { X.save(); X.globalAlpha = 1 - q; hearts(BX + 140 + i * 40 - 60 * Math.sin(q * 6 + i), 1160 - q * 360, 1.4); X.restore(); } }
  if (t > T.MATCH && t < T.MATCH + 1.4) for (let i = 0; i < 12; i++) { const q = prog(t, T.MATCH, 1.4); const a = i / 12 * 6.283; X.save(); X.globalAlpha = 1 - q; hearts(BX + Math.cos(a) * 420 * eoBack(q), 1250 + Math.sin(a) * 320 * eoBack(q) + q * 120, 1.2, i % 2 ? C.pink : C.gold); X.restore(); }
  // ---------- EL GRIS ----------
  if (t < T.POR) {
    const lk = prog(t, T.LAUNCH - .35, .35); // anticipación
    const fly = t > T.LAUNCH ? prog(t, T.LAUNCH, .85) : 0;
    const sk = t > T.LAUNCH - .5 ? (t < T.LAUNCH ? 1 - lk * .6 : .4 + Math.min(1, fly * 4) * .6) : 0;
    if (sk > 0) springChair(GX, t < T.LAUNCH ? .3 - lk * .25 : Math.min(1, fly * 4), t);
    const hopH = t < 1 ? Math.max(0, Math.sin(clamp((t - .3) / .5) * Math.PI)) * 120 : 0;
    const gy = t < T.LAUNCH ? FL - hopH + (t > T.LAUNCH - .35 ? lk * 30 : 0) : lerp(FL - 300, -700, fly) - Math.sin(fly * Math.PI) * 250;
    const gxx = t < T.LAUNCH ? GX : lerp(GX, -150, fly);
    if (gy > FL - 50) shadow(GX, 110);
    animal('dog', gxx, gy, 1.12, 'gray', { t, look: 1, squash: t > T.LAUNCH - .35 && t < T.LAUNCH ? lk * .18 : (t > .78 && t < 1 ? .12 : 0), surprise: (t > .3 && t < 1.1) || t > T.LAUNCH, open: (t > T.PLATA - .1 && t < T.PLATA + 1) || t > T.LAUNCH, armUp: t > T.PLATA && t < T.LAUNCH - .3 ? 1 : (t > T.LAUNCH ? 1 : 0), bothArms: t > T.LAUNCH, proud: t > T.PLATA + .9 && t < T.LAUNCH - .4, tilt: t > T.LAUNCH ? fly * -2.4 : 0, sweat: t > T.LAUNCH - .5 });
    // billetes que agita (gancho y "por la plata")
    if (t < T.LAUNCH) for (let i = 0; i < 3; i++) { const fan = t > T.PLATA ? 1 : .4; bill(gxx + 90 + i * 22, gy - 330 - i * 16 + Math.sin(t * 8 + i) * 6 * fan, -.5 + i * .3 * fan, .8); }
    if (t > T.PLATA && t < T.LAUNCH) { const k = prog(t, T.PLATA, .3); X.save(); X.translate(GX + 250, 1100); X.scale(eoBack(k), eoBack(k)); rr(-215, -64, 430, 128, 36); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = C.ink; X.stroke(); X.beginPath(); X.moveTo(-120, 60); X.lineTo(-170, 130); X.lineTo(-70, 60); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#fff'; X.fillRect(-118, 50, 46, 12); otext('¡POR LA PLATA!', 0, 4, 66, '#1E8A4A'); X.restore(); }
    if (t > T.LAUNCH && t < T.POR) for (let i = 0; i < 6; i++) { const q = prog(t, T.LAUNCH + i * .05, .8); if (q > 0 && q < 1) bill(GX + (i - 3) * 60 + q * (i - 3) * 90, lerp(1400, 1700, q) - Math.sin(q * Math.PI) * 200, q * 6 + i, .7); }
  }
  // ---------- EL GRIS VOLANDO (cielo, x 1600-2800) ----------
  if (t > T.POR - .1 && t < T.AM + .2) {
    const k = prog(t, T.POR - .1, T.AM - T.POR + .3); const x = lerp(1650, 2550, k), y = 1050 - Math.sin(k * Math.PI) * 300 + Math.sin(t * 5) * 20;
    flyingGray(x, y, t, -.2 + Math.sin(t * 3) * .15, { surprise: true });
    offerSign(x + 420 + Math.sin(t * 2) * 20, y - 60, t);
  }
  if (t > T.REM - .2 && t < T.Q + .3) {
    const k = prog(t, T.REM - .2, 2.4); const x = lerp(1950, 2750, k), y = 640 + Math.sin(k * 6.283) * 60;
    flyingGray(x, y, t, .3 + k * 1.2, { tears: true });
    offerSign(x + 400, y - 40, t);
  }
  // ---------- EL AMARILLO ----------
  if (t < T.H + .1) { // gancho: espera su turno con una bolsa de regalos
    const hop = t > .3 && t < .9 ? Math.sin(clamp((t - .3) / .6) * Math.PI) * 140 : 0; shadow(930, 100);
    animal('dog', 930, FL - hop, 1.12, 'yellow', { t, look: -1, surprise: t > .3 && t < 1.3, joy: t > 1.6, squash: t > .25 && t < .32 ? .14 : 0, armUp: .2 });
    X.save(); X.translate(840, 1650); X.rotate(-.1); X.fillStyle = C.pink; X.lineWidth = 6; X.strokeStyle = C.ink; rr(-60, -50, 120, 110, 10); X.fill(); X.stroke(); X.beginPath(); X.arc(0, -50, 34, Math.PI, 0); X.stroke(); X.restore();
  }
  if (t > T.AM - .3) {
    const k = prog(t, T.AM - .3, 1.0); const x = lerp(1250, YX, ease(k)); const hops = k < 1 ? Math.abs(Math.sin(k * Math.PI * 3)) * 110 : 0;
    const give = [T.G1, T.G2, T.G3].some(a => t > a - .1 && t < a + .7);
    const jy = t > T.MATCH && t < T.MATCH + 1.2 ? Math.abs(Math.sin((t - T.MATCH) * 6)) * 80 : 0;
    shadow(x, 100);
    animal('dog', x, FL - hops - jy, 1.12, 'yellow', { t, look: 1, squash: k < 1 ? .1 * Math.cos(k * Math.PI * 6) : 0, armUp: give ? 1 : (jy ? 1 : .2), bothArms: give || jy > 0, proud: t > T.G2 + .8 && t < T.G3 - .2, joy: t > T.MATCH, surprise: t > T.AM + .5 && t < T.G1 - .2, headTilt: t > T.G1 && t < T.G2 ? Math.sin(t * 4) * .08 : 0 });
  }
  // regalos: aparecen en las manos y vuelan a la mesa
  const gifts = [[T.G1, 420, 'HISTORIA', (x, y, s) => bouquet(x, y - 30, s * 1.1, .05)], [T.G2, 590, 'PRUEBA', (x, y, s) => chocobox(x, y, s * 1.05, prog(t, T.G2 + .9, .5), t)], [T.G3, 720, 'APORTE', (x, y, s) => ringbox(x, y, s * 1.15, prog(t, T.G3 + .8, .45), t)]];
  for (const [a, tx, lab, fn] of gifts) {
    if (t < a - .1 || t > T.REM) continue; const k = prog(t, a + .2, .55); const x = lerp(YX + 40, tx, ease(k)), y = lerp(1430, TOPY - 40, ease(k)) - Math.sin(k * Math.PI) * 180;
    fn(x, y, lerp(1.25, 1, k)); if (k < 1 && k > 0) X.globalAlpha = 1;
    if (t > a && t < a + 3.0 && !(t > T.TB && t < T.TB + 1.5 && lab === 'HISTORIA')) pill(tx, TOPY + 95, lab, 52, lab === 'APORTE' ? '#B07CFF' : (lab === 'PRUEBA' ? C.gold : C.pink), C.ink, prog(t, a + .1, .3), -.03);
    if (t > a + .7 && t < a + 1.3) burst(tx, TOPY - 60, prog(t, a + .7, .6), C.gold, 10, 160);
  }
  // ---------- GANCHO: marquesina con ampolletas + título grande y quieto ----------
  if (t < T.H) {
    X.save(); rr(50, 360, 980, 690, 40); X.fillStyle = 'rgba(20,4,14,.82)'; X.fill(); X.lineWidth = 10; X.strokeStyle = C.gold; X.stroke();
    for (let i = 0; i < 34; i++) { const per = 2 * (980 + 690); let d = i / 34 * per; let x, y; if (d < 980) { x = 50 + d; y = 360; } else if ((d -= 980) < 690) { x = 1030; y = 360 + d; } else if ((d -= 690) < 980) { x = 1030 - d; y = 1050; } else { d -= 980; x = 50; y = 1050 - d; } const on = (Math.floor(t * 8) + i) % 3 !== 0; X.fillStyle = on ? '#FFE7A8' : '#7A5A2A'; X.beginPath(); X.arc(x, y, 11, 0, 7); X.fill(); }
    X.restore();
    ftext('¿POR QUÉ TE INTERESA', 540, 500, 100, 900, '#fff', '#111', 14);
    ftext('ESTE RUBRO?', 540, 720, 220, 930, C.pink, '#111', 20);
    pill(540, 940, 'PREGUNTA DE ENTREVISTA', 46, C.gold, C.ink, 1, -.02);
  }
  // ---------- REMATE: tarjeta en pantalla ----------
  if (t > T.CARD && t < T.Q && window.UIQ) { const kb = prog(t, T.CARD, .35); window.UIQ.push(() => { X.save(); X.translate(540, 1330); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-450, -135, 900, 270, 40); X.fillStyle = C.wine2; X.fill(); X.lineWidth = 9; X.strokeStyle = C.pink; X.stroke(); otext('MISMO RUBRO,', 0, -48, 86, '#fff'); otext('DISTINTO FINAL', 0, 56, 96, C.pink); X.restore(); }); }
  subtitles(t, S.words, 1040, [[0, T.H], [T.Q - .02, 99]]);
  if (t > T.Q && window.UIQ) { const k = prog(t, T.Q, .4); window.UIQ.push(() => { X.save(); X.fillStyle = `rgba(0,0,0,${.45 * clamp(k * 2)})`; X.fillRect(0, 0, 1080, 1920); X.translate(540, 820); X.scale(eoBack(k), eoBack(k)); rr(-470, -230, 940, 460, 46); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 10; X.strokeStyle = C.ink; X.stroke(); otext('¿Y TÚ?', 0, -140, 90, C.pink); ftext('¿POR QUÉ ELEGISTE TU RUBRO?', 0, -20, 76, 860, C.ink); rr(-330, 70, 660, 100, 50); X.fillStyle = C.gold; X.fill(); X.lineWidth = 6; X.stroke(); otext('TE LEO EN LOS COMENTARIOS', 0, 122, 46, C.ink); X.restore(); }); }
  endPanel(t, T.END, C.wine2, C.gold);
};
WORLDS.v16.sfx = [[0, 'whoosh'], [.3, 'stamp'], [.34, 'boing'], [.9, 'pop'], [T.PLATA, 'pop'], [T.PLATA + .4, 'scratch'], [T.LAUNCH - .35, 'tick'], [T.LAUNCH, 'spring'], [T.LAUNCH + .05, 'boom'], [T.POR + .3, 'whoosh'],
  [T.AM - .3, 'boing'], [T.AM + .05, 'boing'], [T.AM + .38, 'boing'], [T.G1 + .2, 'whoosh'], [T.G1 + .7, 'chime'], [T.LOGO, 'pop'], [T.G2 + .2, 'whoosh'], [T.G2 + .9, 'pop'], [T.G2 + 1.0, 'chime'], [T.G3 + .2, 'whoosh'], [T.G3 + .8, 'ding'], [T.G3 + .9, 'chime'], [T.MATCH, 'levelup'],
  [T.REM, 'whoosh'], [T.CARD, 'pop'], [T.Q, 'whoosh'], [T.Q + .3, 'pop'], [T.END, 'ding']];
WORLDS.v16c = makeCamWorld({
  base: 'v16', TB: T.TB, DB: 1.4, freeze: false, kind: 'dog', col: 'yellow', accent: C.gold, endReal: T.END, cardY: 520, trans: 'swipe2', transCol: C.wine2, transCol2: C.pink,
  defBg: [C.wine1, C.wine2, 'none', '#ffffff'], punch: [T.LAUNCH, T.MATCH], bgPunch: [0, .3],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [T.H, 420, 1300, 1.12, .02, ['#7A2148', '#2A0A1F', 'none', '#fff'], .05],
    [T.POR, 2150, 900, 1.1, -.03, [C.night1, C.night2, 'none', '#fff'], 0, (w, k, c) => ({ ...c, cx: lerp(1950, 2700, clamp(k / 4.2)), cy: lerp(1000, 800, clamp(k / 4.2)) })],
    [T.AM, 600, 1280, 1.04, -.015, ['#8A2E3E', '#2E0B16', 'none', '#fff'], .04],
    [T.G1 - .2, 470, 1260, 1.22, .02, ['#A3445A', '#3A0F1E', 'none', '#fff'], .05],
    [T.TB + 1.45, 640, 1230, 1.0, -.02, ['#6B1B3D', '#22071A', 'none', '#fff'], .04],
    [T.G3 - .2, 560, 1270, 1.2, .025, ['#5B2C6F', '#1E0A26', 'none', '#fff'], .05],
    [T.MATCH - .05, 560, 1220, .97, 0, ['#C2456A', '#4A0F24', 'none', '#fff'], .03],
    [T.REM - .1, 2200, 760, 1.0, .03, [C.night1, C.night2, 'none', '#fff'], 0, (w, k, c) => ({ ...c, cx: lerp(2150, 2700, clamp(k / 2.2)) })],
    [T.Q, 540, 960, 1, 0, null, 0]]
});
})();
