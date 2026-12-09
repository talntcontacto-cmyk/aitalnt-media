// Mundos v17 (6 dic 2026) — historia loca + look pro (referencia: worlds_i.js, aprobado por KD)
// v10: "¿Te ascendieron? Así va en tu CV" (nivel 1 → 5, zorros gris vs MORADO). Premisa: TU EXPERIENCIA VA AL GIMNASIO.
//      Cada nivel le suma un disco a la barra del morado (y una línea a su CV en la pizarra del gimnasio); la barra del gris es tan liviana
//      que al final se va flotando como globo ("no pesa").
// v11: cadena "Te ofrecen la pega: qué revisar antes de aceptar" (pingüino ROSADO). Premisa: LA OFERTA ES UN GENIO DE LA LÁMPARA CON LETRA CHICA.
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, logoSign, burst, pill, commentButtons, endPanel, LOGO } = E;
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0, fam = 'Anton') { const w = tw(s, px, fam); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px, fam); return p; }
function vignette(a = .5) { if (window.UIQ) window.UIQ.unshift(() => { const v = X.createRadialGradient(540, 900, 560, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920); }); }
function cone(x, top, bot, w, a, t, col = '255,236,200') { const g = X.createLinearGradient(x, top, x, bot); g.addColorStop(0, `rgba(${col},${a + .03 * Math.sin(t * 2 + x)})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.beginPath(); X.moveTo(x - 40, top); X.lineTo(x + 40, top); X.lineTo(x + w, bot); X.lineTo(x - w, bot); X.closePath(); X.fill(); }
function cshadow(x, y, w, a = .35) { X.save(); X.fillStyle = `rgba(0,0,0,${a})`; X.beginPath(); X.ellipse(x, y + 6, w, w * .16, 0, 0, 7); X.fill(); X.restore(); }
// salto con anticipación (aplastar) → estirar → asentarse
function lift(t, a) { const pre = prog(t, a - .22, .22), post = prog(t, a, .45); if (t < a - .22 || t > a + .45) return { sq: 0, dy: 0 }; if (t < a) return { sq: .22 * ease(pre), dy: 0 }; const k = post; return { sq: -.14 * Math.sin(k * Math.PI) * (1 - k) + .06 * Math.sin(k * Math.PI * 2) * (1 - k), dy: -60 * Math.sin(k * Math.PI) }; }

// =====================================================================
// v10 — GIMNASIO
// =====================================================================
const G = { coal: '#1D1E26', coal2: '#2C2E3A', mus: '#FFB627', cream: '#F3EBDD', plum: '#6A3BF0', coral: '#FF6B5B', ink: '#17171c' };
const FL = 1700;
const H10 = 2.87, GR = 3.03, NADIE = 5.04, P2 = 6.42, L2 = 7.26, L3 = 10.44, TB10 = 12.852, L4 = 14.48, ASC = 16.2, L5 = 18.34, CARGO = 19.7, AIT = 21.14, REM10 = 22.34, CMT10 = 23.92, END10 = 26.97;
const LIFT = [L2 + .1, L3 + .2, L4 + .2, L5 + .15];
function gym(t) {
  // pared con paneles y franja, conos de luz, piso de goma con franja mostaza
  X.save(); X.globalAlpha = .07; X.fillStyle = '#fff'; for (let x = -200; x < 1300; x += 260) X.fillRect(x, 0, 6, FL); X.restore();
  X.fillStyle = 'rgba(0,0,0,.22)'; X.fillRect(-500, FL - 220, 2100, 220);
  X.fillStyle = G.mus; X.fillRect(-500, FL - 232, 2100, 12);
  X.save(); for (const [x, a] of [[200, .1], [540, .14], [880, .1]]) cone(x, -150, FL, 340, a, t); X.restore();
  const g = X.createLinearGradient(0, FL, 0, FL + 300); g.addColorStop(0, '#2A2A30'); g.addColorStop(1, '#101014'); X.fillStyle = g; X.fillRect(-500, FL, 2100, 700);
  X.fillStyle = 'rgba(255,182,39,.5)'; X.fillRect(-500, FL + 2, 2100, 6);
}
function plate(x, y, r, col) { X.save(); X.lineWidth = 6; X.strokeStyle = G.ink; X.fillStyle = col; rr(x - 13, y - r, 26, 2 * r, 10); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.25)'; rr(x - 7, y - r + 10, 6, 2 * r - 20, 3); X.fill(); X.restore(); }
// barra: lista de discos [r, color] desde adentro hacia afuera
function barbell(x, y, plates, bend = 0, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  const half = 150 + plates.length * 30 + 40;
  X.lineWidth = 16; X.strokeStyle = G.ink; X.lineCap = 'round'; X.beginPath(); X.moveTo(-half, bend); X.quadraticCurveTo(0, -bend, half, bend); X.stroke();
  X.lineWidth = 8; X.strokeStyle = '#C9CDD4'; X.stroke();
  for (const sd of [-1, 1]) plates.forEach(([r, c], i) => plate(sd * (165 + i * 30), bend * Math.pow((165 + i * 30) / half, 2), r, c));
  X.restore();
}
function platesAt(t) { const p = [[48, G.coal2]]; if (t > LIFT[0] - .22) p.push([78, G.mus]); if (t > LIFT[1] - .22) p.push([96, G.cream]); if (t > LIFT[2] - .22) p.push([128, G.coral]); if (t > LIFT[3] - .22) p.push([165, G.plum]); return p; }
// pizarra del gimnasio = CV que crece (texto principal)
const CVL = [ // [nivel desde el que aparece, texto, tipo]
  [2, 'TIENDA SUR', 'h'], [2, 'Supervisor · 2022–2025', 'r'], [4, '★ Ascendido a supervisor en 2022', 'x'], [3, 'Coordiné turnos y cierre de caja', 'v'], [5, 'A cargo de un equipo de 6', 'x'],
  [2, 'Vendedor · 2019–2022', 'r'], [3, 'Atendí clientes y repuse sala', 'v']];
function levelAt(t) { if (t < P2) return 1; if (t < LIFT[0] - .22) return 1; if (t < LIFT[1] - .22) return 2; if (t < LIFT[2] - .22) return 3; if (t < LIFT[3] - .22) return 4; return 5; }
function cvBoard(t, cx, top, k) {
  if (k <= 0) return; const lv = levelAt(t); const owner = t < P2 ? 'gray' : 'plum';
  const rows = lv === 1 ? [[1, 'Supervisor · Tienda Sur · 2019–2025', 'r']] : CVL.filter(r => r[0] <= lv);
  const lh = 60, w = 820, h = 120 + rows.length * lh; const e = eoBack(k);
  X.save(); X.translate(cx, top); X.scale(e * 1.15, e * 1.15); X.rotate(-.012);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-w / 2 + 12, 14, w, h, 26); X.fill();
  X.fillStyle = '#FBF8F2'; rr(-w / 2, 0, w, h, 26); X.fill(); X.lineWidth = 8; X.strokeStyle = owner === 'gray' ? '#8A9099' : G.plum; X.stroke();
  // cabecera: CV + nivel
  X.fillStyle = owner === 'gray' ? '#8A9099' : G.plum; rr(-w / 2, 0, w, 74, 26); X.fill(); X.fillRect(-w / 2, 40, w, 34);
  otext('CV · EXPERIENCIA', -w / 2 + 30, 38, 40, '#fff', '#000', 0, 'Anton', 'left');
  const nk = t < P2 ? 1 : 1 + .18 * Math.max(0, 1 - Math.min(...LIFT.map(a => Math.abs(t - a + .22) * 4)));
  X.save(); X.translate(w / 2 - 110, 37); X.scale(nk, nk); rr(-90, -26, 180, 52, 26); X.fillStyle = G.mus; X.fill(); X.lineWidth = 5; X.strokeStyle = G.ink; X.stroke(); otext(`NIVEL ${lv}/5`, 0, 2, 36, G.ink); X.restore();
  rows.forEach(([n, s, ty], i) => {
    const y = 110 + i * lh; const born = n === 1 ? -9 : (n === 2 ? LIFT[0] - .22 : LIFT[n - 2] - .22); const fresh = clamp(1 - (t - born) / 1.6) * (n > 1 ? 1 : 0); const ap = n === 1 ? 1 : eoBack(prog(t, born, .3));
    if (ap <= 0) return; X.save(); X.translate(-w / 2 + 36, y); X.scale(1, ap);
    if (fresh > 0) { X.fillStyle = `rgba(255,182,39,${.55 * fresh})`; rr(-14, -28, w - 44, 56, 12); X.fill(); }
    if (ty === 'h') otext(s, 0, 0, 44, G.ink, '#000', 0, 'Anton', 'left');
    else if (ty === 'r') otext(s, 0, 0, 40, G.ink, '#000', 0, 'Inter', 'left');
    else if (ty === 'x') otext(s, 30, 0, 38, n === 4 ? '#B5179E' : G.plum, '#000', 0, 'Inter', 'left');
    else otext('• ' + s, 30, 0, 36, '#4A4D57', '#000', 0, 'Inter', 'left');
    X.restore();
  });
  X.restore();
}
function bench(x) { X.save(); X.lineWidth = 7; X.strokeStyle = G.ink; X.fillStyle = '#3A3D4A'; rr(x - 150, FL - 120, 300, 46, 18); X.fill(); X.stroke(); X.fillStyle = '#555A68'; X.fillRect(x - 120, FL - 74, 20, 74); X.fillRect(x + 100, FL - 74, 20, 74); X.strokeRect(x - 120, FL - 74, 20, 74); X.strokeRect(x + 100, FL - 74, 20, 74); X.restore(); }
function cracks(x, k) { if (k <= 0) return; X.save(); X.strokeStyle = '#000'; X.lineWidth = 6; X.globalAlpha = .8; for (const [a, l] of [[-.3, 180], [.2, 220], [3.0, 200], [3.5, 160]]) { X.beginPath(); X.moveTo(x, FL + 8); let px = x, py = FL + 8; for (let i = 1; i <= 4; i++) { px = x + Math.cos(a) * l * k * i / 4 + (i % 2 ? 12 : -12); py = FL + 8 + Math.abs(Math.sin(a)) * 40 * k * i / 4 + i * 6; X.lineTo(px, py); } X.stroke(); } X.restore(); }
WORLDS.v10 = function (t, S) {
  vignette(.5);
  E.background(t, '#2B2D38', '#16171D', 'none', '#fff');
  gym(t);
  const PX = 700, GX = 290;
  // ---------- GANCHO: título grande quieto; un disco gigante rueda por delante y bota al gris; el morado cae desde arriba ----------
  if (t < H10) {
    // disco rodando (cuadro 0)
    const rk = prog(t, 0, .75); const rx = lerp(-260, 1400, rk);
    const hit = .32; const fall = t > hit;
    const HY = 1830, HS = 1.55;
    cshadow(GX - 20, HY, 130); cshadow(PX + 20, HY, 130);
    const gk = ease(prog(t, hit, .3)); const gTilt = fall ? -.42 * gk + (t > .62 ? .06 * Math.sin((t - .62) * 9) * Math.exp(-(t - .62) * 2) : 0) : 0;
    animal('fox', GX - 40 * gk, HY, HS, 'gray', { t, look: fall ? 1 : -1, tilt: gTilt, surprise: true, open: fall && t < 1.4, squash: t > hit && t < hit + .15 ? .18 : 0, sweat: t > 1.2 });
    const dk = prog(t, .12, .45); const land = t > .57; const lsq = land ? .25 * Math.exp(-(t - .57) * 9) * Math.cos((t - .57) * 20) : 0;
    const px = land ? PX + 20 : lerp(1300, PX + 20, ease(dk)); const py = land ? HY : HY - Math.sin(dk * Math.PI) * 300 * (1 - dk * .3);
    animal('fox', px, py, HS, 'purple', { t, look: -1, squash: lsq, band: G.mus, armUp: .9, bothArms: true, proud: t > 1.0, buff: .2 });
    barbell(px, py - HS * 175 * (1 - lsq), [[48, G.coal2], [78, G.mus]].map(([r, c]) => [r * 1.4, c]), 0);
    if (rk < 1) { X.save(); X.translate(rx, 1660); X.rotate(rk * 14); X.lineWidth = 10; X.strokeStyle = G.ink; X.fillStyle = G.coral; X.beginPath(); X.arc(0, 0, 220, 0, 7); X.fill(); X.stroke(); X.fillStyle = G.coal; X.beginPath(); X.arc(0, 0, 60, 0, 7); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.3)'; X.beginPath(); X.arc(0, 0, 160, 0, 1.2); X.lineTo(0, 0); X.fill(); X.restore(); }
    if (land && t < 1.0) burst(PX, 1880, prog(t, .57, .45), G.mus, 10, 260);
    otext('¿TE', 540, 470, 130, '#fff', '#111', 16);
    X.save(); X.translate(540, 680); X.rotate(-.045); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-640, -118, 1280, 250); X.fillStyle = G.mus; X.fillRect(-640, -132, 1280, 250); X.lineWidth = 8; X.strokeStyle = G.ink; X.strokeRect(-640, -132, 1280, 250); ftext('ASCENDIERON?', 0, -4, 220, 960, G.ink); X.restore();
    otext('ASÍ VA EN TU CV', 540, 890, 110, G.cream, '#111', 14);
    return;
  }
  // ---------- pizarra-CV (el objeto que crece) ----------
  cvBoard(t, 540, 330 - 900 * ease(prog(t, REM10 - .35, .5)), prog(t, H10, .35));
  // ---------- cartel del gimnasio con el logo (desde ~50 %) ----------
  if (t > 14.3 && t < REM10) { const big = 1 + .3 * Math.sin(Math.PI * prog(t, AIT, .9)); X.save(); X.translate(930, 1262); X.rotate(.05); X.scale(big, big); logoSign(0, 0, .44, prog(t, 14.3, .4)); X.restore(); }
  // ---------- EL GRIS ----------
  bench(GX);
  const gLv = t > L5 + .4 && t < REM10; // en el nivel 5 el gris sale volando y queda colgado del disco del morado
  if (!gLv && t < REM10) {
    const yawn = t > GR + .3 && t < NADIE; const watch = t > P2;
    const shake = t > LIFT[2] && t < LIFT[2] + .6 ? Math.sin(t * 60) * 10 * (1 - prog(t, LIFT[2], .6)) : 0;
    const tip = t > LIFT[2] + .05 ? -.5 * eoBack(prog(t, LIFT[2] + .05, .35)) : 0;
    cshadow(GX, FL - 120, 90);
    animal('fox', GX + shake, FL - 120, .95, 'gray', { t, look: watch ? 1 : 0, open: yawn && Math.sin(t * 2) > 0, proud: t < NADIE && !yawn, sad: t > NADIE + .1 && t < P2 + .3, surprise: t > LIFT[0] && t < LIFT[2], sweat: t > LIFT[1], armUp: .9, bothArms: !watch, tilt: tip });
    if (!watch || t < LIFT[2]) barbell(GX + shake, FL - 120 - .95 * 175, [[22, G.coal2]].map(([r, c]) => [r, c]), 0, .0);
  }
  // ---------- EL MORADO ----------
  if (t > P2 - .3) {
    const ent = prog(t, P2 - .3, .5); const x = lerp(1400, PX, ease(ent)); const jump = ent < 1 ? -Math.sin(ent * Math.PI) * 220 : 0;
    let sq = 0, dy = 0; for (const a of LIFT) { const l = lift(t, a); sq += l.sq; dy += l.dy; }
    const lv = levelAt(t); const buff = [0, 0, .25, .55, .8, 1][lv];
    const strain = t > LIFT[2] + .3 && t < L5 + .5;
    cshadow(x, FL, 110 + lv * 10);
    const bend = lv >= 4 ? 26 + 10 * Math.sin(t * 8) : 0;
    animal('fox', x, FL + jump + dy * .2, 1.0, 'purple', { t, look: -1, squash: sq, band: G.mus, armUp: .9, bothArms: true, buff, proud: lv >= 2 && !strain && t > LIFT[0] + .4, sweat: strain, open: t > ASC && t < ASC + .8, joy: t > L5 + .6 });
    barbell(x, FL + jump + dy * .2 - 175 * (1 - sq) + dy * .8, platesAt(t), bend);
    cracks(x, prog(t, LIFT[2], .3)); if (t > LIFT[3]) cracks(x + 120, prog(t, LIFT[3], .3));
    for (const a of LIFT) if (t > a && t < a + .6) burst(x, FL - 200, prog(t, a, .6), G.mus, 12, 300);
  }
  // gris colgado del disco gigante (nivel 5)
  if (gLv) { const k = prog(t, L5 + .4, .45); const lx = PX - 285, ly = FL - 175 - 165; const wob = Math.sin(t * 7) * .12; const x = lerp(GX, lx, ease(k)), y = k < 1 ? lerp(FL - 120, ly, k) - Math.sin(k * Math.PI) * 260 : ly + Math.sin(t * 9) * 6; animal('fox', x, y, .7, 'gray', { t, look: 1, surprise: true, open: true, armUp: 1.3, bothArms: true, tilt: wob, sweat: true, squash: k >= 1 && t < L5 + 1.05 ? .15 : 0 }); }
  // ---------- REMATE: la barra del gris "no pesa" y se lo lleva flotando ----------
  if (t > REM10 - .3 && t < CMT10) {
    const k = prog(t, REM10 - .3, 1.1); const y = lerp(FL - 120, 760, ease(k));
    X.save(); X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 3; X.restore();
    animal('fox', GX, y, .9, 'gray', { t, look: 1, surprise: true, armUp: 1.3, bothArms: true, tilt: Math.sin(t * 3) * .12 });
    barbell(GX, y - .9 * 330, [[22, G.coal2]], 0, Math.sin(t * 3) * .1);
    const kb = prog(t, REM10 + .05, .35);
    if (kb > 0) { X.save(); X.translate(560, 1300); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-430, -120, 860, 240, 36); X.fillStyle = G.coal; X.fill(); X.lineWidth = 8; X.strokeStyle = G.mus; X.stroke(); otext('MISMA PEGA,', 0, -44, 84, '#fff'); otext('DISTINTO PESO', 0, 54, 96, G.mus); X.restore(); }
  }
  subtitles(t, S.words, 1040, [[0, H10], [REM10 - .02, 99]]);
  commentButtons(t, CMT10, '¿YA LO SABÍAS?', 'ASCENSO', 'PESA', G.plum, '#C77800');
  endPanel(t, END10, G.coal, G.mus);
};
WORLDS.v10.sfx = [[0, 'roll'], [.32, 'stamp'], [.35, 'boing'], [.57, 'boom'], [.9, 'pop'], [GR + .3, 'pop'], [NADIE, 'sad'], [P2 - .3, 'whoosh'], [P2 + .2, 'stamp'],
  ...LIFT.flatMap(a => [[a - .22, 'whoosh'], [a, 'clank'], [a + .05, 'levelup']]), [LIFT[2] + .05, 'boom'], [LIFT[3] + .05, 'boom'], [L5 + .4, 'boing'], [ASC, 'ding'], [14.3, 'pop'], [AIT, 'ding'],
  [REM10 - .1, 'boing'], [REM10, 'stamp'], [REM10 + .3, 'scratch'], [CMT10, 'whoosh'], [CMT10 + .3, 'pop'], [CMT10 + 1.0, 'pop'], [END10, 'ding']];
WORLDS.v10c = makeCamWorld({
  base: 'v10', TB: TB10, DB: 1.49, freeze: false, kind: 'fox', col: 'purple', accent: G.mus, endReal: END10, cardY: 520, trans: 'swipe2', transCol: G.coal, transCol2: G.mus,
  defBg: ['#2B2D38', '#16171D', 'none', '#ffffff'], punch: [NADIE, LIFT[2], ASC, LIFT[3]], bgPunch: [0, .32, .57],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [H10, 540, 1000, 1.1, .02, ['#3A3F4F', '#15161C', 'none', '#fff'], .05],
    [P2 - .3, 540, 1120, 1.0, -.02, ['#4B2E83', '#17102B', 'none', '#fff'], .05],
    [L3, 540, 1000, 1.0, .015, ['#5A4320', '#1A1309', 'none', '#fff'], .05],
    [L4, 560, 1000, 1.05, -.03, ['#7A2A2A', '#1E0B0B', 'none', '#fff'], .06],
    [ASC, 540, 900, 1.1, 0, ['#2B2D38', '#16171D', 'none', '#fff'], .04],
    [L5, 560, 980, .97, .02, ['#4B2E83', '#120C22', 'none', '#fff'], .04, (w, k, c) => ({ ...c, z: lerp(1.2, .97, ease(clamp(k / .6))) })],
    [AIT - .2, 540, 980, 1.0, 0, ['#3A3F4F', '#15161C', 'none', '#fff'], .03],
    [REM10, 540, 1050, .95, 0, ['#C77800', '#3A2200', 'none', '#fff'], 0, (w, k, c) => ({ ...c, z: lerp(1.15, .95, ease(clamp(k / .8))) })],
    [CMT10, 540, 960, 1, 0, null, 0]]
});

// =====================================================================
// v11 — EL GENIO DE LA OFERTA (cadena Pero → Entonces)
// =====================================================================
const N = { wall1: '#C8553D', wall2: '#6E2A1E', sand: '#E9C99A', ink: '#1b1b1f', gold: '#F4B942', tq: '#2EC4B6', tqd: '#178F86', paper: '#FFF4DC', red: '#D1462F', ind: '#2B2D6E' };
const FL2 = 1720;
const H11 = 2.69, PH = 1.66, E1 = 2.86, P1 = 4.4, E2 = 6.14, LIQ = 6.95, P2b = 8.26, E3 = 9.6, CON = 10.6, TB11 = 12.066, P3 = 13.8, E4 = 15.34, LEY = 16.3, P4 = 18.34, E5 = 19.32, AIT2 = 21.46, LISTO = 22.26, CMT11 = 24.26, END11 = 27.645;
function room(t) {
  // pared con zócalo, ventana con luna, cono de luz cálida de lámpara de pie, piso de madera
  X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-500, FL2 - 160, 2100, 160); X.fillStyle = 'rgba(255,220,170,.25)'; X.fillRect(-500, FL2 - 166, 2100, 8);
  X.save(); for (const [x, a] of [[300, .12], [820, .1]]) cone(x, -100, FL2, 360, a, t, '255,214,150'); X.restore();
  const g = X.createLinearGradient(0, FL2, 0, FL2 + 300); g.addColorStop(0, '#B07A4F'); g.addColorStop(1, '#4A2A18'); X.fillStyle = g; X.fillRect(-500, FL2, 2100, 700);
  X.strokeStyle = 'rgba(0,0,0,.15)'; X.lineWidth = 4; for (let x = -480; x < 1600; x += 170) { X.beginPath(); X.moveTo(x, FL2); X.lineTo(x - 120, FL2 + 300); X.stroke(); }
}
function sideTable(x, top) { X.save(); X.lineWidth = 7; X.strokeStyle = N.ink; X.fillStyle = '#7A4A2A'; rr(x - 130, top, 260, 34, 12); X.fill(); X.stroke(); X.fillStyle = '#5E3820'; X.fillRect(x - 100, top + 34, 22, FL2 - top - 34); X.strokeRect(x - 100, top + 34, 22, FL2 - top - 34); X.fillRect(x + 78, top + 34, 22, FL2 - top - 34); X.strokeRect(x + 78, top + 34, 22, FL2 - top - 34); X.restore(); }
function lamp(x, y, s, rot = 0, cork = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 7; X.strokeStyle = N.ink; X.fillStyle = N.gold;
  X.beginPath(); X.moveTo(-90, -10); X.quadraticCurveTo(-100, -80, 0, -80); X.quadraticCurveTo(80, -80, 95, -40); X.lineTo(170, -90); X.lineTo(178, -78); X.quadraticCurveTo(120, -10, 60, 0); X.closePath(); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-90, -40); X.quadraticCurveTo(-160, -60, -130, -10); X.stroke();
  rr(-60, -112, 90, 34, 14); X.fill(); X.stroke(); X.beginPath(); X.arc(-15, -122, 16, 0, 7); X.fill(); X.stroke();
  rr(-70, -4, 130, 18, 8); X.fill(); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.45)'; X.beginPath(); X.ellipse(-30, -55, 30, 10, -.2, 0, 7); X.fill();
  if (cork > 0) { X.fillStyle = '#A0703C'; X.save(); X.translate(174, -90 - 40 * (1 - cork)); X.rotate(.6); rr(-16, -22, 32, 34, 8); X.fill(); X.stroke(); X.restore(); }
  X.restore();
}
// genio: (hx,hy) = centro de la cabeza; cola de humo hasta (lx,ly) (pico de la lámpara)
function genie(hx, hy, s, lx, ly, t, o = {}) {
  const su = o.suck || 0; if (su >= 1) return;
  const k = 1 - ease(su); hx = lerp(lx, hx, k); hy = lerp(ly, hy, k); s *= Math.max(.05, k);
  X.save(); X.lineJoin = 'round';
  // cola de humo (curva gruesa que se adelgaza)
  const bx = hx, by = hy + 330 * s;
  for (let i = 0; i < 18; i++) { const q = i / 17; const x = (1 - q) * (1 - q) * bx + 2 * (1 - q) * q * (bx + 160 * s + Math.sin(t * 3) * 30 * s) + q * q * lx; const y = (1 - q) * (1 - q) * by + 2 * (1 - q) * q * (by + 80 * s) + q * q * ly; const r = lerp(95, 14, q) * s * (1 + .06 * Math.sin(t * 6 + i)); X.fillStyle = N.ink; X.beginPath(); X.arc(x, y, r + 6, 0, 7); X.fill(); }
  for (let i = 0; i < 18; i++) { const q = i / 17; const x = (1 - q) * (1 - q) * bx + 2 * (1 - q) * q * (bx + 160 * s + Math.sin(t * 3) * 30 * s) + q * q * lx; const y = (1 - q) * (1 - q) * by + 2 * (1 - q) * q * (by + 80 * s) + q * q * ly; const r = lerp(95, 14, q) * s * (1 + .06 * Math.sin(t * 6 + i)); X.fillStyle = i % 3 ? N.tq : '#3FD6C8'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); }
  X.translate(hx, hy); X.scale(s, s); X.rotate(o.tilt || 0); X.lineWidth = 7; X.strokeStyle = N.ink;
  // torso
  X.fillStyle = N.tq; X.beginPath(); X.ellipse(0, 220, 150, 140, 0, 0, 7); X.fill(); X.stroke();
  X.fillStyle = N.ind; X.beginPath(); X.moveTo(-120, 140); X.quadraticCurveTo(0, 230, 120, 140); X.lineTo(110, 175); X.quadraticCurveTo(0, 260, -110, 175); X.closePath(); X.fill(); X.stroke();
  // brazos
  const arms = o.arms || 'cross';
  for (const sd of [-1, 1]) {
    X.save(); X.translate(sd * 130, 170);
    let a = sd * .5; if (arms === 'up') a = sd * 2.6; if (arms === 'offer' && sd > 0) a = 1.9 + Math.sin(t * 4) * .08; if (arms === 'shrug') a = sd * (2.2 + Math.sin(t * 8) * .15); if (arms === 'phone' && sd < 0) a = -2.7; if (arms === 'cross') a = sd * -.9;
    X.rotate(-a); X.fillStyle = N.tq; rr(-30, 0, 60, 160, 30); X.fill(); X.stroke(); X.fillStyle = N.gold; rr(-34, 110, 68, 26, 10); X.fill(); X.stroke(); X.fillStyle = N.tq; X.beginPath(); X.arc(0, 168, 34, 0, 7); X.fill(); X.stroke();
    if (arms === 'phone' && sd < 0) { X.fillStyle = N.red; rr(-30, 150, 60, 150, 26); X.fill(); X.stroke(); }
    X.restore();
  }
  // cabeza
  X.fillStyle = N.tq; X.beginPath(); X.ellipse(0, 0, 112, 104, 0, 0, 7); X.fill(); X.stroke();
  X.fillStyle = N.ink; X.beginPath(); X.ellipse(0, -112, 30, 22, 0, 0, 7); X.fill(); X.beginPath(); X.moveTo(-8, -126); X.quadraticCurveTo(-40 + Math.sin(t * 5) * 10, -190, 20, -220); X.lineWidth = 16; X.stroke(); X.lineWidth = 7;
  for (const sd of [-1, 1]) { X.fillStyle = N.gold; X.beginPath(); X.arc(sd * 112, 18, 14, 0, 7); X.fill(); X.stroke(); }
  const ex = o.expr || 'grin'; const lk = o.look || 0; const ly2 = ex === 'whistle' ? -8 : 0;
  for (const sd of [-1, 1]) { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(sd * 40, -20, 22, ex === 'shock' ? 30 : 24, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = N.ink; X.beginPath(); X.arc(sd * 40 + lk * 8, -18 + ly2, 10, 0, 7); X.fill(); }
  X.lineWidth = 9; for (const sd of [-1, 1]) { X.beginPath(); if (ex === 'sly') { X.moveTo(sd * 66, -56); X.lineTo(sd * 18, -46); } else if (ex === 'shock') { X.moveTo(sd * 62, -66); X.lineTo(sd * 20, -70); } else { X.moveTo(sd * 64, -52); X.lineTo(sd * 18, -58); } X.stroke(); } X.lineWidth = 7;
  // bigote y boca
  X.fillStyle = N.ink; for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 30, 30, 32, 13, sd * .25, 0, 7); X.fill(); }
  if (ex === 'whistle') { X.fillStyle = '#7a1f2b'; X.beginPath(); X.arc(0, 62, 11, 0, 7); X.fill(); X.stroke(); }
  else if (ex === 'shock') { X.fillStyle = '#7a1f2b'; X.beginPath(); X.ellipse(0, 70, 26, 30, 0, 0, 7); X.fill(); X.stroke(); }
  else { X.fillStyle = o.talk ? '#7a1f2b' : '#fff'; X.beginPath(); X.moveTo(-50, 50); X.quadraticCurveTo(0, 110 + (o.talk ? Math.abs(Math.sin(t * 14)) * 16 : 0), 50, 50); X.closePath(); X.fill(); X.stroke(); }
  X.restore();
}
function phone(x, y, s, glow) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = N.ink; X.fillStyle = '#222'; rr(-34, -60, 68, 120, 14); X.fill(); X.stroke(); X.fillStyle = glow ? '#9FF3EA' : '#4a4a55'; rr(-26, -50, 52, 96, 8); X.fill(); X.restore(); }
function envelope(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = N.ink; X.fillStyle = '#fff'; rr(-60, -40, 120, 80, 8); X.fill(); X.stroke(); X.beginPath(); X.moveTo(-60, -40); X.lineTo(0, 8); X.lineTo(60, -40); X.stroke(); X.restore(); }
function plane(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 5; X.strokeStyle = N.ink; X.fillStyle = '#fff'; X.beginPath(); X.moveTo(70, 0); X.lineTo(-60, -40); X.lineTo(-30, 0); X.lineTo(-60, 40); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#C9D3E6'; rr(-40, -6, 50, 6, 3); X.fill(); X.restore(); }
// el pergamino de la oferta (objeto que crece) + contador REVISADO n/4
const SCR = [[E1 + 1.05, 'POR ESCRITO'], [LIQ, 'SUELDO LÍQUIDO'], [CON, 'PLAZO FIJO O INDEFINIDO'], [LEY, 'FECHA DE INICIO ACORDADA']];
function scroll(t, cx, top, k, opts = {}) {
  if (k <= 0) return; const w = 760;
  const nOk = SCR.filter(([a]) => t > a).length;
  const rows = [];
  rows.push(t > SCR[0][0] ? ['POR ESCRITO', 1, SCR[0][0]] : ['DE PALABRA', 0, -9]);
  if (t > P1 - .05) rows.push(t > LIQ ? ['SUELDO LÍQUIDO', 1, LIQ] : ['SUELDO: ¿BRUTO O LÍQUIDO?', 0, P1]);
  if (t > P2b - .05) rows.push(t > CON ? ['PLAZO FIJO O INDEFINIDO', 1, CON] : ['CONTRATO: ¿ ? ? ?', 0, P2b]);
  if (t > LEY - .05) rows.push(['FECHA DE INICIO ACORDADA', 1, LEY]);
  const lh = 88, h = (130 + rows.length * lh) * k;
  X.save(); X.translate(cx, top + Math.sin(t * 2.2) * 8); X.rotate(-.02 + Math.sin(t * 1.7) * .012); X.scale(1.12, 1.12);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-w / 2 + 14, 30, w, h);
  const g = X.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFF7E6'); g.addColorStop(1, '#F6E2B8'); X.fillStyle = g; X.fillRect(-w / 2, 16, w, h); X.lineWidth = 6; X.strokeStyle = N.ink; X.strokeRect(-w / 2, 16, w, h);
  for (const yy of [0, h + 24]) { X.fillStyle = N.gold; rr(-w / 2 - 34, yy - 4, w + 68, 40, 20); X.fill(); X.stroke(); }
  X.save(); X.beginPath(); X.rect(-w / 2, 16, w, h); X.clip();
  otext('LA OFERTA', -w / 2 + 34, 82, 54, N.ink, '#000', 0, 'Anton', 'left');
  const pk = 1 + .2 * Math.max(0, 1 - Math.min(...SCR.map(([a]) => Math.abs(t - a) * 4)));
  X.save(); X.translate(w / 2 - 125, 82); X.scale(pk, pk); rr(-108, -28, 216, 56, 28); X.fillStyle = nOk === 4 ? '#2ECC71' : N.ind; X.fill(); X.lineWidth = 5; X.stroke(); otext(`REVISADO ${nOk}/4`, 0, 2, 34, '#fff'); X.restore();
  rows.forEach(([s, ok, born], i) => {
    const y = 172 + i * lh; const fresh = clamp(1 - (t - born) / 1.4); const ap = born < 0 ? 1 : eoBack(prog(t, born, .3));
    X.save(); X.translate(-w / 2 + 40, y); X.scale(ap, ap);
    if (fresh > 0 && born > 0) { X.fillStyle = ok ? `rgba(46,204,113,${.35 * fresh})` : `rgba(209,70,47,${.25 * fresh})`; rr(-16, -34, w - 50, 68, 14); X.fill(); }
    X.fillStyle = ok ? '#2ECC71' : N.red; X.beginPath(); X.arc(10, 0, 22, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = N.ink; X.stroke();
    if (ok) { X.strokeStyle = '#fff'; X.lineWidth = 7; X.beginPath(); X.moveTo(-1, 1); X.lineTo(7, 10); X.lineTo(22, -9); X.stroke(); } else otext('!', 10, 2, 32, '#fff');
    ftextL(s, 50, 2, 50, w - 110, ok ? N.ink : N.red); X.restore();
  });
  X.restore(); X.restore();
}
// "ftext" alineado a la izquierda
function ftextL(s, x, y, px, maxW, fill) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, '#000', 0, 'Anton', 'left'); }
function asterisk(x, y, s, t, k) { if (k <= 0) return; X.save(); X.translate(x, y); X.rotate(t * 3); X.scale(s * eoBack(k), s * eoBack(k)); X.lineWidth = 7; X.strokeStyle = N.ink; X.fillStyle = N.gold; for (let i = 0; i < 6; i++) { X.save(); X.rotate(i * Math.PI / 3); rr(-20, -90, 40, 90, 18); X.fill(); X.stroke(); X.restore(); } X.beginPath(); X.arc(0, 0, 40, 0, 7); X.fill(); X.stroke(); X.rotate(-t * 3); for (const sd of [-1, 1]) { X.fillStyle = '#fff'; X.beginPath(); X.arc(sd * 14, -4, 11, 0, 7); X.fill(); X.stroke(); X.fillStyle = N.ink; X.beginPath(); X.arc(sd * 14 + 3, -2, 5, 0, 7); X.fill(); } X.lineWidth = 5; X.beginPath(); X.moveTo(-12, 18); X.lineTo(-4, 12); X.lineTo(4, 18); X.lineTo(12, 12); X.stroke(); X.restore(); }
function calendar(x, y, s, t, flip) { X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 8; X.strokeStyle = N.ink; X.fillStyle = '#fff'; rr(-170, -200, 340, 380, 24); X.fill(); X.stroke(); X.fillStyle = N.red; rr(-170, -200, 340, 100, 24); X.fill(); X.fillRect(-170, -140, 340, 40); X.strokeRect(-170, -200, 340, 140); for (const sd of [-1, 1]) { X.fillStyle = '#888'; rr(sd * 90 - 12, -230, 24, 60, 10); X.fill(); X.stroke(); }
  const d = Math.floor(flip); otext(d >= 30 ? 'ACORDADA' : (d > 0 ? 'NEGOCIANDO' : 'LUNES'), 0, -146, 58, '#fff'); otext(d >= 30 ? '✓' : (d > 0 ? '?' : '1'), 0, 40, 190, d >= 30 ? '#2ECC71' : N.ink);
  if (flip > 0 && flip < 30) { const q = flip % 1; X.save(); X.translate(0, -100); X.rotate(-q * 2.2); X.fillStyle = '#fff'; X.globalAlpha = 1 - q; X.fillRect(-170, 0, 340, 280); X.strokeRect(-170, 0, 340, 280); X.restore(); }
  X.restore(); }
function wallFrame(x, y, k, s = 1) { if (k <= 0) return; const e = eoBack(k); X.save(); X.translate(x, y); X.rotate(.04 + Math.sin(k * 12) * .08 * (1 - k)); X.scale(s * e, s * e); X.lineWidth = 7; X.strokeStyle = N.ink; X.fillStyle = '#7A4A2A'; rr(-190, -95, 380, 190, 14); X.fill(); X.stroke(); X.fillStyle = '#fff'; rr(-168, -74, 336, 148, 8); X.fill(); const lw = 290, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); X.restore(); }
WORLDS.v11 = function (t, S) {
  vignette(.45);
  E.background(t, N.wall1, N.wall2, 'none', '#fff');
  room(t);
  // ---------- GANCHO: pergamino-título quieto; la lámpara explota en humo y sale el genio con un teléfono; el pingüino salta ----------
  if (t < H11) {
    const pop = .15; const up = eoBack(prog(t, pop, .45));
    const rat = t < pop ? Math.sin(t * 90) * .12 : 0;
    lamp(230, 1800, 1.15, rat);
    if (t > pop) genie(140, lerp(1700, 1360, up), 1.05, 230 + 200, 1700, t, { expr: t > PH ? 'sly' : 'grin', arms: 'phone', talk: t > .7 && t < PH, look: 1, tilt: -.08 });
    if (t > pop && t < pop + .6) burst(420, 1660, prog(t, pop, .6), N.tq, 14, 340);
    // palabras que se hacen humo ("solo de palabra")
    for (let i = 0; i < 4; i++) { const a = .75 + i * .22; const q = prog(t, a, 1.2); if (q > 0 && q < 1) { X.save(); X.globalAlpha = (1 - q) * .9; X.fillStyle = '#D9FFFB'; X.beginPath(); X.arc(330 + q * 240 + i * 30, 1300 - q * 160 - i * 20, 30 + q * 40, 0, 7); X.fill(); X.restore(); } }
    const jk = prog(t, pop, .5); const jy = -Math.sin(jk * Math.PI) * 100; const sq = t > pop + .5 && t < pop + .75 ? .2 : (t > pop - .08 && t < pop ? .2 : 0);
    cshadow(840, 1840, 130);
    animal('penguin', 840, 1840 + jy, 1.5, 'pink', { t, look: -1, surprise: t > pop, open: t > pop && t < 1.0, squash: sq, armUp: jk > 0 && jk < 1 ? 1 : .3, bothArms: true, sweat: t > 1.8 });
    phone(840 - 150, 1840 + jy - 300 - (jk > 0 && jk < 1 ? 140 * Math.sin(jk * Math.PI) : 0), 1.2, true);
    // título (pergamino fijo)
    X.save(); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(104, 420, 880, 700); const g = X.createLinearGradient(0, 400, 0, 1110); g.addColorStop(0, '#FFF7E6'); g.addColorStop(1, '#F3DDB0'); X.fillStyle = g; X.fillRect(90, 405, 900, 700); X.lineWidth = 8; X.strokeStyle = N.ink; X.strokeRect(90, 405, 900, 700); for (const yy of [385, 1090]) { X.fillStyle = N.gold; rr(50, yy, 980, 44, 22); X.fill(); X.stroke(); } X.restore();
    ftext('TE OFRECEN LA PEGA', 540, 530, 100, 820, N.ink);
    ftext('¿ACEPTAS?', 540, 760, 230, 860, N.red, '#111', 18);
    ftext('REVISA ESTO ANTES', 540, 990, 96, 820, N.ind);
    return;
  }
  // ---------- mundo ----------
  sideTable(300, 1560);
  const suck = prog(t, LISTO + .1, .7);
  const gArms = t < E1 ? 'phone' : (t > P2b && t < E3 + .3) ? 'shrug' : (t > P4 && t < E5 + .3) ? 'offer' : 'cross';
  const gExpr = (t > P2b && t < E3 + .4) ? 'whistle' : (t > LISTO) ? 'shock' : (t > P1 && t < LIQ) || (t > P3 && t < E4 + .3) || (t > P4 && t < E5) ? 'sly' : 'grin';
  const glk = t > E1 && t < P1 ? 1 : (t > E5 && t < LISTO ? 1 : 0);
  genie(190, 960 + Math.sin(t * 2) * 14, .9, 380, 1475, t, { expr: gExpr, arms: gArms, look: gExpr === 'whistle' ? -.6 : glk, talk: (t > P1 && t < P1 + .9) || (t > P3 && t < P3 + .9), suck, tilt: gExpr === 'whistle' ? .08 * Math.sin(t * 4) : 0 });
  const lampRot = t > LISTO ? Math.sin(t * 40) * .06 * (1 - prog(t, LISTO + .8, .3)) : 0;
  if (t < LISTO + .9) lamp(300, 1560, .9, lampRot, 0);
  // ---------- pergamino: el título se enrolla y vuela a la mano del genio (empalme de forma), luego crece ----------
  const unroll = prog(t, E1 + .9, .4);
  if (t < E1 + .9) { const k = ease(prog(t, H11, .5)); X.save(); X.translate(lerp(540, 620, k), lerp(760, 300, k)); X.rotate(k * .4); X.fillStyle = N.paper; X.lineWidth = 7; X.strokeStyle = N.ink; rr(-lerp(450, 50, k), -lerp(350, 40, k), lerp(900, 100, k), lerp(700, 80, k), 20); X.fill(); X.stroke(); X.fillStyle = N.gold; rr(-60, -50, 120, 100, 40); if (k > .6) { X.fill(); X.stroke(); } X.restore(); }
  const sTop = t > P3 - .1 && t < LEY - .2 ? 300 : 300;
  scroll(t, 620, 240, unroll);
  // ---------- PINGÜINO ROSADO ----------
  const PXp = 840; let jy = 0, sq = 0; for (const a of [E1, E2, E3, E4, E5]) { const l = lift(t, a + .05); sq += l.sq * .8; jy += l.dy * .6; }
  for (const a of [P1, P2b, P3, P4]) if (t > a && t < a + .25) sq += .12 * Math.sin(prog(t, a, .25) * Math.PI);
  const panic = (t > P3 && t < E4 + .2); const think = t > P4 && t < E5;
  cshadow(PXp, FL2, 110);
  animal('penguin', PXp, FL2 + jy, 1.0, 'pink', { t, look: think ? 0 : -1, surprise: [P1, P2b, P3].some(a => t > a && t < a + .9), sweat: panic, open: panic || (t > LISTO && t < LISTO + .6), headTilt: think ? Math.sin(t * 3) * .15 : 0, armUp: (t > E1 && t < E1 + 1) || (t > E5 && t < E5 + 1.4) ? .6 : (t > LISTO + .5 ? 1 : .35), bothArms: t > LISTO + .5, joy: t > LISTO + .7, proud: t > CON && t < CON + .8 });
  const typing = (t > E1 && t < E1 + 1) || (t > E5 && t < E5 + 1.6);
  if (!(t > E2 && t < LIQ + .3) && t < LISTO) phone(PXp - 120, FL2 + jy - 230 + (typing ? Math.sin(t * 30) * 4 : 0), .9, typing);
  // correo: sobre que vuela del teléfono al genio
  if (t > E1 + .35 && t < E1 + .95) { const k = prog(t, E1 + .35, .6); envelope(lerp(PXp - 120, 420, ease(k)), lerp(FL2 - 260, 560, k) - Math.sin(k * Math.PI) * 200, 1, k * 6); }
  // lupa para el sueldo
  if (t > E2 && t < LIQ + .3) { const k = eoBack(prog(t, E2, .3)); X.save(); X.translate(PXp - 150, FL2 - 320 - 30 * k); X.rotate(-.5); X.scale(k, k); X.lineWidth = 8; X.strokeStyle = N.ink; X.fillStyle = 'rgba(200,240,255,.6)'; X.beginPath(); X.arc(0, 0, 70, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#7A4A2A'; rr(-14, 70, 28, 110, 12); X.fill(); X.stroke(); X.restore(); }
  // asterisco-monstruo de la letra chica
  if (t > P1 && t < LIQ + .2) { const k = prog(t, P1, .3); const shrink = 1 - prog(t, LIQ - .3, .5); const jx = Math.sin(t * 6) * 40, jy2 = -Math.abs(Math.sin(t * 5)) * 60; asterisk(lerp(700, 620, k) + jx, lerp(560, 1260, ease(k)) + jy2, 1.7 * shrink, t, k); if (t > LIQ - .3 && t < LIQ + .2) burst(640, 1250, prog(t, LIQ - .2, .4), N.gold, 10, 200); }
  // calendario LUNES que cae y después pasa 30 hojas
  if (t > P3 - .1 && t < LEY + 1.4) { const k = prog(t, P3 - .1, .35); const out = prog(t, LEY + .9, .5); const fl = t > E4 + .3 ? Math.min(30, (t - E4 - .3) / .85 * 30) : 0; calendar(590 + out * 900, lerp(500, 1380, k * k) - (k >= 1 ? Math.abs(Math.sin(prog(t, P3 + .25, .4) * Math.PI)) * 40 * (1 - prog(t, P3 + .25, .4)) : 0), .9, t, fl); if (t > P3 + .25 && t < P3 + .8) burst(590, 1560, prog(t, P3 + .25, .55), N.red, 12, 280); }
  // sigue postulando: aviones de papel (CV) que salen del teléfono
  if (t > E5 + .4 && t < LISTO) for (let i = 0; i < 4; i++) { const k = prog(t, E5 + .4 + i * .45, 1.1); if (k > 0 && k < 1) plane(lerp(PXp - 120, 1250, ease(k)), lerp(FL2 - 260, 600 + i * 90, k) - Math.sin(k * Math.PI) * 120, .8, -.3); }
  // cuadro con el logo AITalnt: cae a la pared a los 11 s y late en el "Entonces" de AITalnt
  if (t > 11.0) { const pul = 1 + .22 * Math.sin(Math.PI * prog(t, AIT2 - .3, .9)); const yy = lerp(-200, 1240, ease(prog(t, 11.0, .35))); wallFrame(860, yy, prog(t, 11.0, .6), .78 * pul); }
  // ---------- REMATE: el genio vuelve a la lámpara; el pingüino la tapa con el corcho ----------
  if (t > LISTO + .8 && t < CMT11) { const k = prog(t, LISTO + .8, .4); lamp(lerp(300, PXp - 60, ease(k)), lerp(1560, FL2 - 150, ease(k)), .75, Math.sin(t * 5) * .05, prog(t, LISTO + 1.1, .25)); }
  if (t > LISTO && t < CMT11) { const kb = prog(t, LISTO + .05, .35); if (kb > 0) { X.save(); X.translate(540, 1000); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-400, -110, 800, 220, 36); X.fillStyle = N.ind; X.fill(); X.lineWidth = 8; X.strokeStyle = N.gold; X.stroke(); otext('¡LISTO!', 0, -40, 80, '#fff'); otext('DECIDES TÚ', 0, 50, 92, N.gold); X.restore(); } }
  subtitles(t, S.words, 1040, [[0, H11], [LISTO - .02, 99]]);
  commentButtons(t, CMT11, '¿YA LO SABÍAS?', 'CORREO', 'CONTRATO', N.red, N.ind);
  endPanel(t, END11, N.ind, N.gold);
};
WORLDS.v11.sfx = [[0, 'tick'], [.15, 'boom'], [.2, 'launch'], [.6, 'boing'], [PH, 'sad'], [H11, 'whoosh'], [E1 + .35, 'whoosh'], [E1 + .95, 'pop'], [E1 + 1.05, 'ding'], [P1, 'stamp'], [P1 + .1, 'boing'], [E2, 'pop'], [LIQ - .2, 'pop'], [LIQ, 'ding'],
  [P2b, 'stamp'], [P2b + .2, 'choo'], [E3, 'pop'], [CON, 'ding'], [11.0, 'whoosh'], [11.35, 'clank'], [P3, 'whoosh'], [P3 + .25, 'boom'], [E4 + .3, 'scratch'], [E4 + .9, 'scratch'], [LEY, 'ding'], [LEY + .05, 'levelup'], [LEY + .9, 'whoosh'],
  [P4, 'stamp'], [E5 + .4, 'whoosh'], [E5 + .85, 'whoosh'], [E5 + 1.3, 'whoosh'], [AIT2 - .3, 'pop'], [AIT2, 'ding'], [LISTO, 'stamp'], [LISTO + .1, 'sputter'], [LISTO + 1.2, 'pop'], [LISTO + .3, 'levelup'], [CMT11, 'whoosh'], [CMT11 + .3, 'pop'], [CMT11 + 1.0, 'pop'], [END11, 'ding']];
WORLDS.v11c = makeCamWorld({
  base: 'v11', TB: TB11, DB: 1.558, freeze: false, kind: 'penguin', col: 'pink', accent: N.gold, endReal: END11, cardY: 520, trans: 'swipe2', transCol: N.ind, transCol2: N.gold,
  defBg: [N.wall1, N.wall2, 'none', '#ffffff'], punch: [P1, P2b, P3 + .25, P4], bgPunch: [0, .15],
  SH: [
    [0, 540, 960, 1, 0, null, 0, (w, k, c) => w > H11 ? { ...c, z: 1 + .05 * ease(clamp((w - H11) / 1.7)), cy: 960 - 30 * ease(clamp((w - H11) / 1.7)) } : c],
    [P1, 640, 1000, 1.08, -.03, ['#8E2B3A', '#2E0B12', 'none', '#fff'], .06],
    [E2, 600, 1020, 1.04, .02, ['#C86A3D', '#5E2A14', 'none', '#fff'], .04],
    [P2b, 540, 940, 1.08, .03, ['#2B5E73', '#0E2630', 'none', '#fff'], .05],
    [E3, 560, 980, 1.0, 0, ['#B5472F', '#5A2016', 'none', '#fff'], .04],
    [P3, 600, 1000, 1.06, -.04, ['#5B2A6E', '#1E0B26', 'none', '#fff'], .05],
    [E4, 560, 960, 1.0, .02, ['#C86A3D', '#5E2A14', 'none', '#fff'], .04],
    [P4, 680, 1050, 1.12, 0, ['#3D4A7A', '#141A33', 'none', '#fff'], .05],
    [E5, 700, 1080, 1.06, .02, ['#B5472F', '#5A2016', 'none', '#fff'], .04],
    [LISTO, 540, 1000, .95, 0, [N.ind, '#121338', 'none', '#fff'], 0, (w, k, c) => ({ ...c, z: lerp(1.15, .95, ease(clamp(k / .8))) })],
    [CMT11, 540, 960, 1, 0, null, 0]]
});

// =====================================================================
// v14 (7 dic, prueba "contenido menos seco"): el mismo genio, pero con DIÁLOGO (genio = Alex, pingüino = Dora), 3 consejos, pausa antes del chiste y pregunta abierta.
// =====================================================================
const M14 = { H: 2.74, L1: 2.897, L2: 5.178, ENV: 6.3, OK1: 7.2, L3: 7.744, L4: 9.458, PAUSE: 11.96, L5: 12.568, TB: 14.424, L7: 16.074, L8: 19.239, OK23: 19.6, L9: 21.175, Q: 22.857, END: 25.465 };
const TALKG = [[2.897, 5.02], [7.744, 9.3], [12.568, 14.42], [19.239, 20.82]], TALKP = [[.05, 2.74], [5.178, 7.58], [9.458, 11.96], [16.074, 19.08], [21.175, 22.7]];
const inR = (t, R) => R.some(([a, b]) => t > a && t < b);
function scroll14(t, cx, top, k) {
  if (k <= 0) return; const w = 760; const ok = [t > M14.OK1, t > M14.OK23, t > M14.OK23]; const nOk = ok.filter(Boolean).length;
  const rows = [ok[0] ? ['POR ESCRITO', 1, M14.OK1] : ['DE PALABRA', 0, -9]];
  if (t > M14.L3 + .5) rows.push(ok[1] ? ['SUELDO LÍQUIDO', 1, M14.OK23] : (t > M14.L4 + .8 ? ['SUELDO: ¿BRUTO O LÍQUIDO?', 0, M14.L4 + .8] : ['SUELDO: ¡UN MONTÓN!', 0, M14.L3 + .5]));
  if (t > M14.L7 + 1.2) rows.push(ok[2] ? ['PLAZO FIJO O INDEFINIDO', 1, M14.OK23 + .15] : ['CONTRATO: ¿ ? ? ?', 0, M14.L7 + 1.2]);
  const lh = 88, h = (130 + rows.length * lh) * k;
  X.save(); X.translate(cx, top + Math.sin(t * 2.2) * 8); X.rotate(-.02 + Math.sin(t * 1.7) * .012); X.scale(1.12, 1.12);
  X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-w / 2 + 14, 30, w, h);
  const g = X.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFF7E6'); g.addColorStop(1, '#F6E2B8'); X.fillStyle = g; X.fillRect(-w / 2, 16, w, h); X.lineWidth = 6; X.strokeStyle = N.ink; X.strokeRect(-w / 2, 16, w, h);
  for (const yy of [0, h + 24]) { X.fillStyle = N.gold; rr(-w / 2 - 34, yy - 4, w + 68, 40, 20); X.fill(); X.stroke(); }
  X.save(); X.beginPath(); X.rect(-w / 2, 16, w, h); X.clip();
  otext('LA OFERTA', -w / 2 + 34, 82, 54, N.ink, '#000', 0, 'Anton', 'left');
  const pk = 1 + .2 * Math.max(0, 1 - Math.min(Math.abs(t - M14.OK1), Math.abs(t - M14.OK23)) * 4);
  X.save(); X.translate(w / 2 - 125, 82); X.scale(pk, pk); rr(-108, -28, 216, 56, 28); X.fillStyle = nOk === 3 ? '#2ECC71' : N.ind; X.fill(); X.lineWidth = 5; X.stroke(); otext(`REVISADO ${nOk}/3`, 0, 2, 34, '#fff'); X.restore();
  rows.forEach(([s, okr, born], i) => { const y = 172 + i * lh; const fresh = clamp(1 - (t - born) / 1.4); const ap = born < 0 ? 1 : eoBack(prog(t, born, .3)); X.save(); X.translate(-w / 2 + 40, y); X.scale(ap, ap);
    if (fresh > 0 && born > 0) { X.fillStyle = okr ? `rgba(46,204,113,${.35 * fresh})` : `rgba(209,70,47,${.25 * fresh})`; rr(-16, -34, w - 50, 68, 14); X.fill(); }
    X.fillStyle = okr ? '#2ECC71' : N.red; X.beginPath(); X.arc(10, 0, 22, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = N.ink; X.stroke();
    if (okr) { X.strokeStyle = '#fff'; X.lineWidth = 7; X.beginPath(); X.moveTo(-1, 1); X.lineTo(7, 10); X.lineTo(22, -9); X.stroke(); } else otext('!', 10, 2, 32, '#fff');
    ftextL(s, 50, 2, 50, w - 110, okr ? N.ink : N.red); X.restore(); });
  X.restore(); X.restore();
}
function sparkle(x, y, r, a) { X.save(); X.translate(x, y); X.rotate(a); X.fillStyle = N.gold; X.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .35 : r; X.lineTo(Math.cos(i * Math.PI / 4) * q, Math.sin(i * Math.PI / 4) * q); } X.closePath(); X.fill(); X.lineWidth = 4; X.strokeStyle = N.ink; X.stroke(); X.restore(); }
WORLDS.v14 = function (t, S) {
  vignette(.45); E.background(t, N.wall1, N.wall2, 'none', '#fff'); room(t);
  const T = M14;
  if (t < T.H) {
    const pop = .15; const up = eoBack(prog(t, pop, .45)); const rat = t < pop ? Math.sin(t * 90) * .12 : 0;
    lamp(230, 1800, 1.15, rat);
    if (t > pop) genie(140, lerp(1700, 1360, up), 1.05, 430, 1700, t, { expr: 'grin', arms: 'phone', look: 1, tilt: -.08 });
    if (t > pop && t < pop + .6) burst(420, 1660, prog(t, pop, .6), N.tq, 14, 340);
    const jk = prog(t, pop, .5); const jy = -Math.sin(jk * Math.PI) * 100; const sq = t > pop + .5 && t < pop + .75 ? .2 : 0;
    cshadow(840, 1840, 130);
    animal('penguin', 840, 1840 + jy, 1.5, 'pink', { t, look: -1, joy: t > .7 && t < 1.5, surprise: t > 1.5, open: inR(t, TALKP), squash: sq, armUp: jk > 0 && jk < 1 ? 1 : .3, bothArms: true });
    phone(840 - 150, 1840 + jy - 300, 1.2, true);
    X.save(); X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(104, 420, 880, 700); const g = X.createLinearGradient(0, 400, 0, 1110); g.addColorStop(0, '#FFF7E6'); g.addColorStop(1, '#F3DDB0'); X.fillStyle = g; X.fillRect(90, 405, 900, 700); X.lineWidth = 8; X.strokeStyle = N.ink; X.strokeRect(90, 405, 900, 700); for (const yy of [385, 1090]) { X.fillStyle = N.gold; rr(50, yy, 980, 44, 22); X.fill(); X.stroke(); } X.restore();
    ftext('TE OFRECEN LA PEGA', 540, 530, 100, 820, N.ink); ftext('¿ACEPTAS?', 540, 760, 230, 860, N.red, '#111', 18); ftext('REVISA ESTO ANTES', 540, 990, 96, 820, N.ind);
    return;
  }
  sideTable(300, 1560);
  const suck = prog(t, T.L9 + .1, .7);
  const gTalk = inR(t, TALKG);
  const pause = t > T.PAUSE && t < T.L5; // pausa: el genio se congela y solo mueve los ojos
  const gArms = t < T.L2 ? 'up' : (t > T.L3 && t < T.L4) ? 'up' : (t > T.L5 && t < T.L5 + 1.9) ? 'shrug' : (t > T.L7 && t < T.L8) ? 'cross' : (t > T.L8 && t < T.L9) ? 'offer' : 'cross';
  const gExpr = pause ? 'shock' : (t > T.L5 && t < T.L5 + 1.9) ? 'sly' : (t > T.L7 + .3 && t < T.L8) ? 'whistle' : t > T.L9 ? 'shock' : 'grin';
  const glook = pause ? (Math.floor(t * 5) % 2 ? 1 : -1) : (gExpr === 'whistle' ? -.6 : 1);
  genie(190, 860 + (pause ? 0 : Math.sin(t * 2) * 14), .9, 380, 1475, t, { expr: gExpr, arms: gArms, look: glook, talk: gTalk && gExpr === 'grin', suck, tilt: gExpr === 'whistle' ? .08 * Math.sin(t * 4) : 0 });
  if (t > T.L5 + .2 && t < T.L5 + 2.0) for (let i = 0; i < 5; i++) { const q = prog(t, T.L5 + .2 + i * .12, .8); if (q > 0 && q < 1) sparkle(190 + Math.cos(i * 1.3) * (120 + q * 160), 800 - q * 200 + Math.sin(i) * 60, 26 * (1 - q * .5), q * 4); }
  if (t > T.L1 + 1.2 && t < T.L2) for (let i = 0; i < 4; i++) { const q = prog(t, T.L1 + 1.2 + i * .15, 1.1); if (q > 0 && q < 1) { X.save(); X.globalAlpha = (1 - q) * .9; X.fillStyle = '#D9FFFB'; X.beginPath(); X.arc(330 + q * 260 + i * 30, 780 - q * 120 - i * 20, 30 + q * 40, 0, 7); X.fill(); X.restore(); } }
  if (t < T.L9 + .9) lamp(300, 1560, .9, t > T.L9 ? Math.sin(t * 40) * .06 : 0, 0);
  const unroll = prog(t, T.H + .5, .4);
  if (t < T.H + .5) { const k = ease(prog(t, T.H, .5)); X.save(); X.translate(lerp(540, 620, k), lerp(760, 300, k)); X.rotate(k * .4); X.fillStyle = N.paper; X.lineWidth = 7; X.strokeStyle = N.ink; rr(-lerp(450, 50, k), -lerp(350, 40, k), lerp(900, 100, k), lerp(700, 80, k), 20); X.fill(); X.stroke(); X.restore(); }
  scroll14(t, 620, 240, unroll);
  const PXp = 840; let jy = 0, sq = 0; for (const a of [T.OK1, T.OK23, T.L9]) { const l = lift(t, a + .05); sq += l.sq * .8; jy += l.dy * .6; }
  const doubt = t > T.L4 && t < T.L5 + 1.9;
  cshadow(PXp, FL2, 110);
  animal('penguin', PXp, FL2 + jy, 1.0, 'pink', { t, look: -1, open: inR(t, TALKP), surprise: t > T.L3 + .3 && t < T.L4, headTilt: doubt ? Math.sin(t * 3) * .12 : 0, sweat: t > T.L5 && t < T.L5 + 1.9, armUp: (t > T.L2 && t < T.L2 + 1.4) ? .6 : (t > T.L9 ? 1 : .35), bothArms: t > T.L9, joy: t > T.L9 + .2, proud: t > T.OK23 && t < T.L9 });
  const typing = t > T.L2 && t < T.L2 + 1.4;
  if (!(t > T.L4 && t < T.L5 + 1.9) && t < T.L9) phone(PXp - 120, FL2 + jy - 230 + (typing ? Math.sin(t * 30) * 4 : 0), .9, typing);
  if (t > T.ENV && t < T.OK1) { const k = prog(t, T.ENV, T.OK1 - T.ENV); envelope(lerp(PXp - 120, 420, ease(k)), lerp(FL2 - 260, 560, k) - Math.sin(k * Math.PI) * 200, 1, k * 6); }
  if (t > T.L4 && t < T.L5 + 1.9) { const k = eoBack(prog(t, T.L4, .3)); X.save(); X.translate(PXp - 150, FL2 - 320 - 30 * k); X.rotate(-.5); X.scale(k, k); X.lineWidth = 8; X.strokeStyle = N.ink; X.fillStyle = 'rgba(200,240,255,.6)'; X.beginPath(); X.arc(0, 0, 70, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#7A4A2A'; rr(-14, 70, 28, 110, 12); X.fill(); X.stroke(); X.restore(); }
  if (t > T.L3 + .5 && t < T.OK23 + .2) { const k = prog(t, T.L3 + .5, .3); const shrink = 1 - prog(t, T.OK23 - .3, .5); asterisk(lerp(700, 620, k) + Math.sin(t * 6) * 40, lerp(560, 1260, ease(k)) - Math.abs(Math.sin(t * 5)) * 60, 1.7 * shrink, t, k); }
  if (t > T.OK23 && t < T.OK23 + .6) burst(620, 600, prog(t, T.OK23, .6), '#2ECC71', 14, 380);
  if (t > 11.4) { const yy = lerp(-200, 1240, ease(prog(t, 11.4, .35))); wallFrame(860, yy, prog(t, 11.4, .6), .78); }
  if (t > T.L9 + .8 && t < T.Q) { const k = prog(t, T.L9 + .8, .4); lamp(lerp(300, PXp - 60, ease(k)), lerp(1560, FL2 - 150, ease(k)), .75, Math.sin(t * 5) * .05, prog(t, T.L9 + 1.1, .25)); }
  if (t > T.L9 && t < T.Q) { const kb = prog(t, T.L9 + .05, .35); if (kb > 0) { X.save(); X.translate(540, 1000); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-400, -110, 800, 220, 36); X.fillStyle = N.ind; X.fill(); X.lineWidth = 8; X.strokeStyle = N.gold; X.stroke(); otext('¡LISTO!', 0, -40, 80, '#fff'); otext('AHORA DECIDO YO', 0, 50, 84, N.gold); X.restore(); } }
  subtitles(t, S.words, 1040, [[0, T.H], [T.L9 - .02, 99]]);
  // pregunta abierta (experimento: en vez de "comenta X / Y")
  if (t > T.Q) { const k = prog(t, T.Q, .4); window.UIQ && window.UIQ.push(() => { X.save(); X.fillStyle = `rgba(0,0,0,${.45 * clamp(k * 2)})`; X.fillRect(0, 0, 1080, 1920); X.translate(540, 820); X.scale(eoBack(k), eoBack(k)); rr(-470, -260, 940, 520, 46); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 10; X.strokeStyle = N.ink; X.stroke(); otext('¿Y TÚ?', 0, -170, 90, N.red); ftext('¿PREGUNTARÍAS EL SUELDO', 0, -50, 76, 860, N.ink); ftext('EN LA PRIMERA LLAMADA?', 0, 40, 76, 860, N.ink); rr(-330, 120, 660, 100, 50); X.fillStyle = N.gold; X.fill(); X.lineWidth = 6; X.stroke(); otext('TE LEO EN LOS COMENTARIOS', 0, 172, 46, N.ink); X.restore(); }); }
  endPanel(t, T.END, N.ind, N.gold);
};
WORLDS.v14.sfx = [[0, 'tick'], [.15, 'boom'], [.6, 'boing'], [M14.H, 'whoosh'], [M14.L1 + 1.2, 'sad'], [M14.ENV, 'whoosh'], [M14.OK1, 'ding'], [M14.L3 + .5, 'boing'], [M14.L4, 'pop'], [M14.L5 + .2, 'levelup'], [11.4, 'whoosh'], [11.75, 'clank'], [M14.L7 + 1.2, 'pop'], [M14.L8, 'pop'], [M14.OK23, 'ding'], [M14.L9, 'stamp'], [M14.L9 + .1, 'sputter'], [M14.L9 + 1.2, 'pop'], [M14.Q, 'whoosh'], [M14.END, 'ding']];
WORLDS.v14c = makeCamWorld({
  base: 'v14', TB: M14.TB, DB: 1.49, freeze: false, kind: 'penguin', col: 'pink', accent: N.gold, endReal: M14.END, cardY: 520, trans: 'swipe2', transCol: N.ind, transCol2: N.gold,
  defBg: [N.wall1, N.wall2, 'none', '#ffffff'], punch: [M14.L3 + .5, M14.L5, M14.OK23], bgPunch: [0, .15],
  SH: [
    [0, 540, 960, 1, 0, null, 0, (w, k, c) => w > M14.H ? { ...c, z: 1 + .05 * ease(clamp((w - M14.H) / 2)) } : c],
    [M14.L2 - .1, 640, 1020, 1.06, -.02, ['#C86A3D', '#5E2A14', 'none', '#fff'], .04],
    [M14.L3, 540, 960, 1.06, .03, ['#8E2B3A', '#2E0B12', 'none', '#fff'], .05],
    [M14.L4, 660, 1040, 1.08, -.02, ['#3D4A7A', '#141A33', 'none', '#fff'], .04],
    [M14.L5, 380, 1080, 1.25, 0, ['#5B2A6E', '#1E0B26', 'none', '#fff'], .08],
    [M14.L7, 560, 980, 1.0, .02, ['#2B5E73', '#0E2630', 'none', '#fff'], .04],
    [M14.L8, 600, 960, 1.04, -.02, ['#B5472F', '#5A2016', 'none', '#fff'], .04],
    [M14.L9, 540, 1000, .95, 0, [N.ind, '#121338', 'none', '#fff'], 0, (w, k, c) => ({ ...c, z: lerp(1.15, .95, ease(clamp(k / .8))) })],
    [M14.Q, 540, 960, 1, 0, null, 0]]
});
WORLDS.v14c.sfx = WORLDS.v14c.sfx.filter(([t]) => t < 27.5);

// =====================================================================
// v15 (7 dic): "¿Qué harías en tus primeros 30 días?" — osos gris vs NARANJO. Premisa: el gris llega con una BOLA DE DEMOLICIÓN ("cambiaría todo") y al final se demuele solo; el naranjo arma su mes en 3 partes en un calendario de pared.
// =====================================================================
const Q15 = { H: 3.63, G: 3.79, SM1: 5.0, SM2: 6.2, NAR: 7.5, ESC: 9.9, TB: 12.432, TAR: 14.6, FB: 17.6, REM: 20.12, Q: 21.94, END: 23.89 };
const C15 = { w1: '#BFE6FA', w2: '#4C9BD0', yel: '#FFC300', red: '#E4572E', ink: '#1b1b1f', navy: '#13294B', cream: '#FFF6E5' };
const FL3 = 1720, PIV = [300, -150], LEN = 1500;
function ballAng(t) { // ángulo del péndulo
  const T = Q15; if (t < .7) return -.5 + 1.0 * ease(t / .7); if (t < T.G) return .5 * Math.cos((t - .7) * 3) * Math.exp(-(t - .7) * .8);
  if (t < T.SM1) return lerp(.1, -.55, ease(prog(t, T.G, T.SM1 - T.G - .35))) ; if (t < T.SM2) return lerp(-.55, .32, ease(prog(t, T.SM1 - .35, .5))) * (t < T.SM1 + .4 ? 1 : 1) - (t > T.SM1 + .15 ? .32 * ease(prog(t, T.SM1 + .15, .9)) : 0);
  if (t < T.SM2 + 1) return .32 * Math.sin((t - T.SM2) * 5) * Math.exp(-(t - T.SM2));
  if (t < T.REM - .6) return -.6 + .05 * Math.sin(t * 2); // descansa fuera de cuadro, a la izquierda
  if (t < T.REM) return lerp(-.6, .5, ease(prog(t, T.REM - .6, .55)));
  return lerp(.5, -.15, ease(prog(t, T.REM, .9)));
}
function wball(a, t, label) { const x = PIV[0] + Math.sin(a) * LEN, y = PIV[1] + Math.cos(a) * LEN; X.save(); X.strokeStyle = '#333'; X.lineWidth = 10; X.setLineDash([22, 10]); X.beginPath(); X.moveTo(PIV[0], PIV[1]); X.lineTo(x, y - 80); X.stroke(); X.setLineDash([]); X.fillStyle = '#3A3D45'; X.strokeStyle = C15.ink; X.lineWidth = 8; X.beginPath(); X.arc(x, y, 95, 0, 7); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.2)'; X.beginPath(); X.arc(x - 30, y - 30, 30, 0, 7); X.fill(); if (label) { X.save(); X.translate(x, y); pill(0, 0, label, 34, C15.yel, C15.ink, 1, 0); X.restore(); } X.restore(); return [x, y]; }
function plant(x, y, r) { X.save(); X.translate(x, y); X.rotate(r); X.lineWidth = 6; X.strokeStyle = C15.ink; X.fillStyle = '#C8553D'; X.beginPath(); X.moveTo(-50, -80); X.lineTo(50, -80); X.lineTo(36, 0); X.lineTo(-36, 0); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#2ECC71'; for (const [dx, dy, rr2] of [[-30, -130, 40], [20, -150, 45], [0, -190, 35]]) { X.beginPath(); X.arc(dx, dy, rr2, 0, 7); X.fill(); X.stroke(); } X.restore(); }
function deskP(x, k, t) { // escritorio que se rompe en pedazos (k 0..1)
  X.save(); X.lineWidth = 7; X.strokeStyle = C15.ink; const pcs = [[-140, -150, 280, 40], [-120, -110, 30, 110], [90, -110, 30, 110], [-60, -230, 120, 80]];
  pcs.forEach(([dx, dy, w, h], i) => { const fx = k > 0 ? Math.cos(i * 1.9 + 1) * 420 * k : 0, fy = k > 0 ? -Math.sin(k * Math.PI) * 300 + k * k * 200 : 0; X.save(); X.translate(x + dx + w / 2 + fx, FL3 + dy + h / 2 + fy); X.rotate(k * (i + 1) * 3); X.fillStyle = i === 3 ? '#2B2D38' : '#B07A4F'; rr(-w / 2, -h / 2, w, h, 8); X.fill(); X.stroke(); X.restore(); });
  X.restore(); }
function cal15(t, cx, top, k) {
  if (k <= 0) return; const rows = [[Q15.ESC, 'SEMANA 1', 'ESCUCHAR AL EQUIPO'], [Q15.TAR, 'SEMANAS 2-3', '1 TAREA TERMINADA'], [Q15.FB, 'SEMANA 4', 'PEDIR FEEDBACK']];
  const w = 860, h = 150 + 3 * 118; const e = eoBack(k); X.save(); X.translate(cx, top); X.scale(e, e); X.rotate(-.01);
  X.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 12, 14, w, h, 26); X.fill(); X.fillStyle = '#fff'; rr(-w / 2, 0, w, h, 26); X.fill(); X.lineWidth = 8; X.strokeStyle = C15.ink; X.stroke();
  X.fillStyle = C15.red; rr(-w / 2, 0, w, 100, 26); X.fill(); X.fillRect(-w / 2, 60, w, 40); X.strokeRect(-w / 2, 0, w, 100); otext('MI PRIMER MES', 0, 52, 62, '#fff');
  for (const sd of [-1, 1]) { X.fillStyle = '#888'; rr(sd * 300 - 12, -30, 24, 60, 10); X.fill(); X.lineWidth = 6; X.stroke(); }
  rows.forEach(([a, wk, txt], i) => { const y = 160 + i * 118; X.strokeStyle = '#D8DEE8'; X.lineWidth = 3; X.beginPath(); X.moveTo(-w / 2 + 20, y + 55); X.lineTo(w / 2 - 20, y + 55); X.stroke(); otext(wk, -w / 2 + 40, y, 40, '#8A93A1', '#000', 0, 'Anton', 'left'); const q = prog(t, a, .35); if (q > 0) { const fresh = clamp(1 - (t - a) / 1.4); if (fresh > 0) { X.fillStyle = `rgba(255,195,0,${.4 * fresh})`; rr(-w / 2 + 250, y - 40, w - 280, 80, 14); X.fill(); } X.save(); X.translate(-w / 2 + 270, y); X.scale(eoBack(q), eoBack(q)); ftext(txt, 270, 2, 56, 520, C15.navy); X.restore(); X.save(); X.translate(w / 2 - 50, y); X.scale(eoBack(q), eoBack(q)); X.fillStyle = '#2ECC71'; X.beginPath(); X.arc(0, 0, 26, 0, 7); X.fill(); X.lineWidth = 5; X.strokeStyle = C15.ink; X.stroke(); X.strokeStyle = '#fff'; X.lineWidth = 7; X.beginPath(); X.moveTo(-11, 1); X.lineTo(-3, 10); X.lineTo(12, -9); X.stroke(); X.restore(); } });
  X.restore(); }
function office(t) { X.save(); for (const [x, a] of [[250, .16], [830, .16]]) cone(x, -100, FL3, 340, a, t, '255,250,230'); X.restore(); X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-500, FL3 - 170, 2100, 10); const g = X.createLinearGradient(0, FL3, 0, FL3 + 300); g.addColorStop(0, '#D9B98C'); g.addColorStop(1, '#7A5A3A'); X.fillStyle = g; X.fillRect(-500, FL3, 2100, 700); }
WORLDS.v15 = function (t, S) {
  const T = Q15; vignette(.35); E.background(t, C15.w1, C15.w2, 'none', '#fff'); office(t);
  const GX = 260, OX = 820; const a = ballAng(t);
  if (t < T.H) {
    const pk = prog(t, .32, .9); const px = 560 + pk * 520, py = 1830 - Math.sin(pk * Math.PI) * 420; 
    const duck = t > .2 && t < .9 ? Math.sin(prog(t, .2, .7) * Math.PI) : 0;
    cshadow(GX, 1840, 130); cshadow(OX, 1840, 130);
    animal('bear', GX, 1840, 1.45, 'gray', { t, look: 1, proud: t > 1.2, open: t > .4 && t < 1.1, armUp: t > 1.2 ? 1 : .3 });
    animal('bear', OX, 1840, 1.45, 'orange', { t, look: -1, squash: duck * .35, surprise: t > .3, armUp: duck > .2 ? 1 : .2, bothArms: true });
    plant(px, py, pk * 6);
    wball(-.45 + .9 * ease(clamp(t / .7)) - (t > .7 ? .15 * Math.sin((t - .7) * 4) * Math.exp(-(t - .7)) : 0), t);
    // título en una hoja de calendario
    X.save(); X.translate(540, 760); X.rotate(-.02); X.fillStyle = 'rgba(0,0,0,.25)'; rr(-452, -332, 920, 680, 34); X.fill(); X.fillStyle = '#fff'; rr(-460, -340, 920, 680, 34); X.fill(); X.lineWidth = 9; X.strokeStyle = C15.ink; X.stroke(); X.fillStyle = C15.red; rr(-460, -340, 920, 150, 34); X.fill(); X.fillRect(-460, -240, 920, 50); X.strokeRect(-460, -340, 920, 150);
    ftext('¿QUÉ HARÍAS EN TUS', 0, -262, 84, 840, '#fff'); ftext('PRIMEROS', 0, -95, 120, 820, C15.navy); ftext('30 DÍAS?', 0, 120, 236, 860, C15.red, C15.ink, 14); X.restore();
    return;
  }
  cal15(t, 540, 230, prog(t, T.NAR - .2, .4));
  if (t > 11.0 && t < T.REM - .7) { X.save(); X.translate(560, 1330); X.rotate(-.04); logoSign(0, 0, .42, prog(t, 11.0, .4)); X.restore(); }
  // EL GRIS
  const hit = t > T.REM + .25; const hk = prog(t, T.REM + .25, 1.0);
  if (t < T.REM + 1.3) { const gx = hit ? GX - 700 * ease(hk) : GX, gy = hit ? FL3 - Math.sin(hk * Math.PI) * 400 : FL3; cshadow(GX, FL3, 100 * (1 - hk));
    const cmd = (t > T.G && t < T.SM1) || (t > T.SM1 + .3 && t < T.SM2);
    animal('bear', gx, gy, 1.0, 'gray', { t, look: hit ? -1 : 1, proud: t < T.NAR && !cmd, open: (t > T.G && t < 6.8) || hit, angry: cmd, surprise: t > T.REM - .6 && !hit, sweat: t > T.REM - .6, tilt: hit ? -hk * 6 : 0, armUp: cmd ? 1 : .3, tears: hit });
    if (!hit) { X.save(); X.translate(gx + 70, FL3 - 230); X.rotate(-.3); X.fillStyle = '#333'; rr(-24, -40, 48, 80, 10); X.fill(); X.fillStyle = C15.red; X.beginPath(); X.arc(0, -16, 12, 0, 7); X.fill(); X.restore(); } }
  // escritorio y planta que la bola rompe
  if (t < T.NAR + 1) deskP(560, prog(t, T.SM1, 1.0), t);
  if (t > T.SM1 && t < T.SM1 + .6) burst(560, FL3 - 150, prog(t, T.SM1, .6), C15.yel, 12, 300);
  if (t < T.SM2 + 1.2) { const k = prog(t, T.SM2, 1.0); plant(560 + 600 * k, FL3 - Math.sin(k * Math.PI) * 500 + k * 200, k * 8); }
  // EL NARANJO
  if (t > T.NAR - .4) { const k = prog(t, T.NAR - .4, .55); const x = lerp(1300, OX, ease(k)); const jy = k < 1 ? -Math.sin(k * Math.PI) * 200 : 0; let sq = 0, dy = 0; for (const a2 of [T.ESC, T.TAR, T.FB]) { const l = lift(t, a2); sq += l.sq; dy += l.dy; }
    cshadow(x, FL3, 100); animal('bear', x, FL3 + jy + dy * .4, 1.0, 'orange', { t, look: t > T.REM - .6 && t < T.Q ? -1 : -.3, squash: sq, armUp: [T.ESC, T.TAR, T.FB].some(a2 => t > a2 && t < a2 + .8) ? 1.1 : .3, proud: t > T.FB + .8, surprise: t > T.REM + .2 && t < T.Q, joy: t > T.FB + .2 && t < T.REM - .6, headTilt: t > T.ESC && t < T.ESC + 1.6 ? Math.sin(t * 5) * .12 : 0 }); }
  const bp = (t < T.NAR + .2 || t > T.REM - .8) ? wball(a, t, t > T.G && t < T.SM2 + .8 ? 'CAMBIAR TODO' : null) : null;
  if (t > T.REM + .25 && t < T.REM + .85) burst(GX, FL3 - 250, prog(t, T.REM + .25, .6), C15.yel, 12, 300);
  subtitles(t, S.words, 1040, [[0, T.H], [T.Q - .02, 99]]);
  if (t > T.Q) { const k = prog(t, T.Q, .4); window.UIQ && window.UIQ.push(() => { X.save(); X.fillStyle = `rgba(0,0,0,${.45 * clamp(k * 2)})`; X.fillRect(0, 0, 1080, 1920); X.translate(540, 820); X.scale(eoBack(k), eoBack(k)); rr(-470, -230, 940, 460, 46); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 10; X.strokeStyle = C15.ink; X.stroke(); otext('¿Y TÚ?', 0, -140, 90, C15.red); ftext('¿QUÉ HARÍAS EL PRIMER MES?', 0, -20, 76, 860, C15.ink); rr(-330, 70, 660, 100, 50); X.fillStyle = C15.yel; X.fill(); X.lineWidth = 6; X.stroke(); otext('TE LEO EN LOS COMENTARIOS', 0, 122, 46, C15.ink); X.restore(); }); }
  endPanel(t, T.END, C15.navy, C15.yel);
};
WORLDS.v15.sfx = [[0, 'whoosh'], [.32, 'stamp'], [.36, 'boing'], [Q15.SM1 - .4, 'whoosh'], [Q15.SM1, 'boom'], [Q15.SM2, 'pop'], [Q15.NAR - .4, 'whoosh'], [Q15.ESC, 'ding'], [Q15.TAR, 'ding'], [Q15.FB, 'levelup'], [11.0, 'pop'], [Q15.REM - .6, 'whoosh'], [Q15.REM + .25, 'boom'], [Q15.REM + .35, 'boing'], [Q15.Q, 'whoosh'], [Q15.END, 'ding']];
WORLDS.v15c = makeCamWorld({
  base: 'v15', TB: Q15.TB, DB: 1.49, freeze: false, kind: 'bear', col: 'orange', accent: C15.yel, endReal: Q15.END, cardY: 520, trans: 'swipe2', transCol: C15.navy, transCol2: C15.yel,
  defBg: [C15.w1, C15.w2, 'none', '#ffffff'], punch: [Q15.SM1, Q15.REM + .25], bgPunch: [0, .32],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [Q15.H, 420, 1150, 1.12, .02, ['#F7D9A8', '#D9895A', 'none', '#fff'], .05],
    [Q15.NAR - .4, 600, 960, 1.0, -.015, [C15.w1, C15.w2, 'none', '#fff'], .04],
    [Q15.TAR, 600, 900, 1.06, .02, ['#CDEBD5', '#4FA36A', 'none', '#fff'], .04],
    [Q15.FB, 560, 960, 1.02, -.02, ['#E6D9F7', '#8B6BC7', 'none', '#fff'], .04],
    [Q15.REM - .6, 420, 1120, 1.1, 0, ['#F7C9B8', '#C8553D', 'none', '#fff'], .05],
    [Q15.Q, 540, 960, 1, 0, null, 0]]
});
WORLDS.v15c.sfx = WORLDS.v15c.sfx.filter(([t]) => t < 25.8);
})();
