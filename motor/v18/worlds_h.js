// Mundos v12 (5 dic 2026)
// v7: E-31 cadena "prueba para la casa" — oso AMARILLO, RELOJ DE ARENA gigante + correo de ENTREGA que crece fila a fila
// v8: E-30 "¿Qué opinas de tu jefe anterior?" — conejos gris vs AZUL, PISTA DE BOLOS (cada parte de la respuesta bota palitroques)
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, meter, tipCard, subtitles, logoSign, burst, pill, arrowTo, commentButtons, endPanel, star } = E;
const C = { ink: '#1B1033', red: '#E53935', grn: '#2ECC71', hl: '#FFD60A', or: '#FF7A00', blue: '#2D5BFF', pink: '#FF4FA0', mag: '#C2185B', teal: '#12B5A6' };
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); return p; }
function bubble(x, y, w, lines, k, col = '#fff', tail = [-60, 1]) {
  if (k <= 0) return; const e = eoBack(k), h = 70 + lines.length * 70; X.save(); X.translate(x, y); X.scale(e, e); X.rotate(-.02);
  rr(-w / 2, -h / 2, w, h, 40); X.fillStyle = col; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke();
  X.beginPath(); X.moveTo(tail[0] - 30, h / 2 - 4); X.lineTo(tail[0] + 30, h / 2 - 4); X.lineTo(tail[0] + tail[1] * 40, h / 2 + 80); X.closePath(); X.fill(); X.stroke(); X.fillStyle = col; X.fillRect(tail[0] - 26, h / 2 - 12, 52, 12);
  lines.forEach(([s, c, px], i) => ftext(s, 0, -h / 2 + 70 + i * 70, px || 58, w - 50, c || '#111'));
  X.restore();
}
function confetti(t, t0, n = 40) { const k = t - t0; if (k < 0 || k > 2.5) return; X.save(); for (let i = 0; i < n; i++) { const x = (i * 97) % 1080, y = -50 + k * (500 + (i % 7) * 90) + Math.sin(k * 5 + i) * 30; X.save(); X.translate(x, y); X.rotate(k * 6 + i); X.fillStyle = ['#FFD60A', '#FF4FA0', '#2ECC71', '#4CC9F0', '#FF7A00'][i % 5]; X.fillRect(-12, -6, 24, 12); X.restore(); } X.restore(); }

// ===================== v7: RELOJ DE ARENA + CORREO DE ENTREGA =====================
const P1 = 1.8, H1 = 3.0, P2 = 5.2, E2 = 6.66, P3 = 9.2, E3 = 10.66, TB7 = 13.664, P4 = 15.18, E4 = 16.48, P5 = 18.8, E5 = 20.04, LIS = 22.38, CMT7 = 24.362, END7 = 27.377;
const DK = 1650; // tapa del escritorio
function hourglass(x, base, t, sand, o = {}) {
  // sand: fracción que queda arriba (1 lleno, 0 vacío)
  const h = 470, w = 250; X.save(); X.translate(x, base); X.rotate(o.tilt || 0); X.scale(o.s || 1, o.s || 1); X.lineWidth = 9; X.strokeStyle = '#111';
  rr(-w / 2 - 20, -h - 30, w + 40, 36, 12); X.fillStyle = '#8D5A2B'; X.fill(); X.stroke();
  rr(-w / 2 - 20, -10, w + 40, 36, 12); X.fill(); X.stroke();
  const top = -h + 6, mid = -h / 2, bot = -10;
  const glass = () => { X.beginPath(); X.moveTo(-w / 2, top); X.lineTo(w / 2, top); X.quadraticCurveTo(w / 2, mid - 60, 16, mid); X.quadraticCurveTo(w / 2, mid + 60, w / 2, bot); X.lineTo(-w / 2, bot); X.quadraticCurveTo(-w / 2, mid + 60, -16, mid); X.quadraticCurveTo(-w / 2, mid - 60, -w / 2, top); X.closePath(); };
  glass(); X.fillStyle = 'rgba(220,240,255,.55)'; X.fill();
  X.save(); glass(); X.clip(); X.fillStyle = o.sandCol || '#F4B942';
  const s = clamp(sand); const yt = lerp(mid - 6, top + 30, s); X.fillRect(-w / 2, yt, w, mid - yt);
  const yb = lerp(bot, mid + 40, 1 - s); X.beginPath(); X.moveTo(-w / 2, bot); X.lineTo(w / 2, bot); X.lineTo(w / 2, yb + 40); X.quadraticCurveTo(0, yb - 30, -w / 2, yb + 40); X.closePath(); X.fill();
  if (s > 0.02 && s < 1) { X.fillRect(-5, mid, 10, bot - mid); }
  X.restore(); glass(); X.stroke();
  for (const sd of [-1, 1]) { X.fillStyle = '#8D5A2B'; rr(sd * (w / 2 + 6) - 10, -h - 2, 20, h - 6, 8); X.fill(); X.stroke(); }
  X.restore();
}
function desk(t) { X.save(); X.lineWidth = 9; X.strokeStyle = '#111'; rr(-60, DK, 1200, 60, 14); X.fillStyle = '#B5733A'; X.fill(); X.stroke(); X.fillStyle = '#8A5226'; X.fillRect(-60, DK + 60, 1200, 400); X.strokeRect(-60, DK + 60, 1200, 400); X.restore(); }
function laptop(x, t, o = {}) {
  X.save(); X.translate(x, DK); X.lineWidth = 8; X.strokeStyle = '#111';
  rr(-200, -20, 400, 26, 10); X.fillStyle = '#C9CED6'; X.fill(); X.stroke();
  rr(-180, -250, 360, 230, 16); X.fillStyle = '#2B2D42'; X.fill(); X.stroke();
  rr(-160, -232, 320, 194, 8); X.fillStyle = o.scr || '#E8F1FF'; X.fill();
  if (o.txt) ftext(o.txt, 0, -135, 40, 290, o.txtCol || '#111');
  X.restore();
}
// el correo de entrega (objeto que crece)
const ROWS = [[H1 + .4, 'PLAZO CONFIRMADO: JUEVES 18:00'], [E2 + .4, 'DUDAS: TODAS EN 1 CORREO'], [E3 + .4, 'VERSIÓN SIMPLE → DESPUÉS MEJORAS'], [E4 + .5, '5 LÍNEAS: QUÉ HICE Y POR QUÉ']];
function mailCard(t, o) {
  const k = eoBack(prog(t, H1, .45)); if (k <= 0) return; const n = ROWS.filter(r => t > r[0]).length;
  const hh = 150 + 4 * 78 + (o.file ? 90 : 0); X.save(); X.translate(540 + (o.fly ? o.fly * 900 : 0), 330 - (o.fly ? o.fly * 500 : 0)); X.rotate(-.015 + Math.sin(t * 1.4) * .008 + (o.fly || 0) * .5); X.scale(k * (o.sc || 1), k * (o.sc || 1)); X.lineWidth = 8; X.strokeStyle = '#111';
  rr(-420, 0, 840, hh, 26); X.fillStyle = '#fff'; X.fill(); X.stroke();
  rr(-420, 0, 840, 96, 26); X.fillStyle = C.blue; X.fill(); X.stroke();
  otext('CORREO DE ENTREGA', -10, 48, 54, '#fff', '#111', 8);
  otext('Asunto: prueba técnica', 0, 128, 30, '#556', '#000', 0, 'Inter');
  for (let i = 0; i < 4; i++) {
    const y = 190 + i * 78; const kk = i < n ? eoBack(prog(t, ROWS[i][0], .35)) : 0;
    if (kk <= 0) { X.fillStyle = '#EEF1F6'; rr(-380, y - 28, 760, 56, 14); X.fill(); continue; }
    X.save(); X.translate(0, y); X.scale(kk, kk); rr(-380, -30, 760, 60, 14); X.fillStyle = '#D4F8E0'; X.fill(); X.lineWidth = 5; X.stroke();
    otext('✓', -345, 2, 40, C.grn, '#111', 5); ftext(ROWS[i][1], 20, 2, 38, 660, '#0B4B2A'); X.restore();
  }
  if (o.file) { const y = 190 + 4 * 78 + 10; rr(-380, y - 32, 300, 64, 14); X.fillStyle = '#FFF3C4'; X.fill(); X.lineWidth = 5; X.stroke(); otext('prueba.xlsx', -230, y, 30, '#111', '#000', 0, 'Inter'); }
  if (o.sent > 0) { const kk = eoBack(o.sent); X.save(); X.translate(160, 260); X.rotate(-.2); X.scale(kk, kk); rr(-290, -70, 580, 140, 20); X.fillStyle = C.grn; X.fill(); X.lineWidth = 10; X.strokeStyle = '#111'; X.stroke(); otext('ENVIADO A TIEMPO', 0, 2, 58, '#fff', '#111', 8); X.restore(); }
  X.restore();
}
WORLDS.v7 = function (t, S) {
  E.background(t, '#FF5FA2', '#A3155C', 'stripes', '#ffffff');
  // arena: 1 → .25; cae rápido en "perfecta"
  let sand = 1 - .12 * clamp(t / 3) - .1 * prog(t, P1, .8) - .08 * prog(t, H1, 6) - .3 * prog(t, P3, 1.4) - .05 * prog(t, E3, 10);
  const fast = t > P3 && t < P3 + 1.4;
  // ---------- reloj de arena: cae desde arriba en el cuadro 0 ----------
  const hk = clamp(t / .42); const hy = t < .42 ? lerp(-200, DK, hk * hk) : DK - (t < .8 ? Math.abs(Math.sin((t - .42) / .38 * Math.PI)) * 60 * (1 - (t - .42) / .38) : 0);
  desk(t);
  hourglass(200, hy, t, sand, { s: t < H1 ? 1.2 : 1, tilt: t < .42 ? (1 - hk) * .8 : (t < .7 ? Math.sin((t - .42) * 30) * .06 : 0) + (fast ? Math.sin(t * 40) * .03 : 0) });
  if (t > .42 && t < 1.1) burst(200, DK, prog(t, .42, .6), '#fff', 10, 220);
  // pill de plazo sobre el reloj
  const plazo = t < H1 ? 'SOLO 2 DÍAS' : (t < P3 ? 'JUEVES 18:00' : (t < E3 ? '¡SE TE VA!' : 'JUEVES 18:00'));
  if (t > .6) pill(200, (t < H1 ? 1040 : 1150) + Math.sin(t * 5) * 6, plazo, 44, (t < H1 || fast || (t > P3 && t < E3)) ? C.red : C.hl, (t < H1 || (t > P3 && t < E3)) ? '#fff' : '#111', prog(t, .6, .3), -.05);
  // laptop
  const scr = t < H1 ? ['PRUEBA', C.red] : (t > P2 && t < E2) ? ['???', C.red] : (t > P3 && t < E3) ? ['PULIENDO…', C.or] : (t > LIS ? ['ENVIADO ✓', '#0B6B35'] : ['EN PROGRESO', '#111']);
  laptop(560, t, { txt: scr[0], txtCol: scr[1], scr: t > LIS ? '#D4F8E0' : '#E8F1FF' });
  // oso amarillo detrás del escritorio
  const jy = t < .55 ? lerp(2350, 1480, Math.sin(clamp(t / .55) * Math.PI / 2)) : t < .9 ? lerp(1480, 1880, Math.pow(clamp((t - .55) / .35), 2)) : 1880;
  const sq = t > .9 && t < 1.2 ? .2 * Math.sin((t - .9) / .3 * Math.PI) : 0;
  const isPero = [[P1, H1], [P2, E2], [P3, E3], [P4, E4], [P5, E5]].some(([a, b]) => t >= a && t < b);
  const hop = t > LIS ? Math.abs(Math.sin((t - LIS) * 7)) * 60 : (fast ? Math.abs(Math.sin(t * 16)) * 20 : 0);
  const hookB = t < H1; const bs = hookB ? 1.45 : 1.05; const bfy = hookB ? (t < .55 ? lerp(2500, 1700, Math.sin(clamp(t / .55) * Math.PI / 2)) : t < .9 ? lerp(1700, 1960, Math.pow(clamp((t - .55) / .35), 2)) : 1960) : jy;
  X.save(); if (!hookB) { X.beginPath(); X.rect(-200, -400, 1500, DK + 400); X.clip(); }
  animal('bear', hookB ? 820 : 850, bfy - hop, bs, 'yellow', { t, look: -1, squash: sq, sweat: isPero, sad: isPero && t > 2.2, open: t < .9 || (t > H1 && t < 3.9) || (t > E2 && t < 7.6) || (t > E3 && t < 12) || (t > E4 && t < 17.5) || t > LIS, armUp: t < .9 ? 1 : (t > LIS ? 1 : (fast ? .5 + .5 * Math.sin(t * 20) : .2)), bothArms: t < .9 || t > LIS });
  X.restore(); if (!hookB) desk2();
  function desk2() { X.save(); X.lineWidth = 9; X.strokeStyle = '#111'; X.fillStyle = '#8A5226'; X.fillRect(380, DK + 60, 900, 400); X.strokeRect(380, DK + 60, 900, 400); X.restore(); }
  // papeles que vuelan en el cuadro 0
  if (t < 1.2) for (let i = 0; i < 6; i++) { const k = clamp((t - i * .05) / 1.1); if (k <= 0 || k >= 1) continue; X.save(); X.translate(560 + Math.cos(i * 1.3) * 520 * k, 1500 - 700 * k + 900 * k * k); X.rotate(k * (3 + i)); rr(-60, -80, 120, 160, 8); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke(); X.fillStyle = '#C9D3E6'; for (let j = 0; j < 4; j++) X.fillRect(-40, -50 + j * 28, 80, 10); X.restore(); }
  // ---------- GANCHO: título en una franja (formato B, mediano) ----------
  if (t < H1) {
    pill(540, 430, 'TE MANDAN UNA', 54, '#111', '#fff', 1, -.03);
    X.save(); X.translate(540, 640); X.rotate(-.04); rr(-500, -150, 1000, 300, 30); X.fillStyle = C.ink; X.fill(); X.lineWidth = 10; X.strokeStyle = '#fff'; X.stroke();
    otext('PRUEBA PARA', 0, -62, 120, '#fff', '#111', 12); otext('LA CASA', 0, 72, 150, C.hl, '#111', 14); X.restore();
    pill(540, 880, '¿Y SOLO 2 DÍAS?', 76, C.red, '#fff', 1, .03);
    meter(.05, 'ENTREGA LISTA: 0%', C.red);
    return;
  }
  const mv = t < E2 ? .25 : t < E3 ? .45 : t < E4 ? .65 : t < E5 ? .82 : t < LIS ? .92 : 1;
  meter(mv, mv >= 1 ? 'ENTREGA LISTA: ¡100%!' : 'ENTREGA LISTA: ' + Math.round(mv * 100) + '%', mv >= 1 ? C.grn : (isPero ? C.red : C.hl));
  // ---------- el correo crece ----------
  const hid = [[P2, E2], [P3, E3], [P5, E5]].reduce((m, [a, b]) => Math.max(m, ease(prog(t, a, .3)) * (1 - ease(prog(t, b, .35)))), 0);
  X.save(); X.translate(0, -760 * hid);
  mailCard(t, { file: t > P4, sent: prog(t, LIS + .1, .4), fly: t > LIS + 1.0 ? ease(prog(t, LIS + 1.0, .8)) : 0, sc: t > E5 && t < LIS ? .86 : 1 });
  X.restore();
  // flechas a la fila nueva
  ROWS.forEach(([a], i) => { if (t > a + .2 && t < a + 2.0) { const y = 330 + 190 + i * 78; const k = prog(t, a + .2, .3); pill(910, y + 120 + Math.sin(t * 8) * 6, 'NUEVO', 42, C.hl, '#111', k, .06); arrowTo(900, y + 85, 860, y + 30, C.hl, k); } });
  // PERO 2: enunciado que no se entiende
  if (t > P2 && t < E2 + .3) { const k = eoBack(prog(t, P2, .35)) * (1 - ease(prog(t, E2, .3))); X.save(); X.translate(560, 640); X.rotate(.08 + Math.sin(t * 9) * .03); X.scale(1.35, 1.35); X.scale(k, k); rr(-230, -150, 460, 300, 18); X.fillStyle = '#FFF3C4'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke(); otext('ENUNCIADO', 0, -100, 46, '#111'); X.strokeStyle = '#999'; X.lineWidth = 6; for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(-180, -40 + i * 40); for (let x = -180; x < 180; x += 20) X.lineTo(x, -40 + i * 40 + Math.sin(x * .2 + i) * 8); X.stroke(); } otext('???', 0, 110, 90, C.red, '#111', 10); X.restore(); }
  // PERO 3: perfeccionismo
  if (t > P3 && t < E3) { for (let i = 0; i < 4; i++) star(560 + Math.cos(t * 3 + i * 1.6) * 300, 700 + Math.sin(t * 3 + i * 1.6) * 160, 34, C.hl, t * 4); pill(540, 700, 'QUIERES HACERLA PERFECTA', 62, C.red, '#fff', prog(t, P3 + .1, .3), -.03); }
  // PERO 4: solo el archivo
  if (t > P4 && t < E4 + .2) { const k = prog(t, P4 + .1, .3); pill(380, 1180, 'SIN EXPLICAR NADA', 56, C.red, '#fff', k, -.05); arrowTo(380, 1130, 300, 950, C.red, k); }
  // PERO 5 / ENTONCES 5: postulaciones
  if (t > P5 && t < LIS + 1.5) {
    const ok = t > E5 + .8; pill(540, ok ? 885 : 700, ok ? 'POSTULACIONES: SIGUES ✓' : 'POSTULACIONES: 0', ok ? 54 : 70, ok ? C.grn : C.red, ok ? '#111' : '#fff', prog(t, P5 + .05, .3), .03);
  }
  // ---------- AITalnt: cartel en la pared desde E3 ----------
  if (t > E3 - .2 && t < LIS + 1.2) {
    const big = ease(prog(t, E5, .5)) * (1 - ease(prog(t, LIS, .4)));
    logoSign(lerp(860, 540, big), lerp(1330, 1420, big), lerp(.42, .72, big), prog(t, E3, .45));
    if (t > E5 + .4 && t < LIS + .2) { const k = eoBack(prog(t, E5 + .4, .4)); X.save(); X.translate(880, 1300); X.rotate(.08); X.scale(k * .8, k * .8); rr(-130, -170, 260, 340, 16); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); otext('CV', -70, -125, 50, C.blue); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 6; i++) { rr(-100, -80 + i * 38, 200 - (i % 3) * 40, 16, 8); X.fill(); } const ck = prog(t, E5 + 1.0, .3); if (ck > 0) pill(0, 150, 'ORDENADO ✓', 36, C.grn, '#111', ck, -.06); X.restore(); }
  }
  // tarjetas de etapa
  if (t < P2) tipCard(t, H1, 'ENTONCES', 'CONFIRMAS EL PLAZO POR CORREO', C.teal);
  else if (t < E2) tipCard(t, P2, 'PERO', 'EL ENUNCIADO NO SE ENTIENDE', C.red);
  else if (t < P3) tipCard(t, E2, 'ENTONCES', 'TODAS TUS DUDAS EN 1 CORREO', C.teal);
  else if (t < E3) tipCard(t, P3, 'PERO', 'QUIERES HACERLA PERFECTA', C.red);
  else if (t < P4) tipCard(t, E3, 'ENTONCES', 'PRIMERO, UNA VERSIÓN SIMPLE', C.teal);
  else if (t < E4) tipCard(t, P4, 'PERO', 'MANDAS SOLO EL ARCHIVO', C.red);
  else if (t < P5) tipCard(t, E4, 'ENTONCES', '5 LÍNEAS: QUÉ HICISTE Y POR QUÉ', C.teal);
  else if (t < E5) tipCard(t, P5, 'PERO', 'DEJASTE DE POSTULAR', C.red);
  else if (t < LIS) tipCard(t, E5, 'ENTONCES', 'CV ORDENADO CON AITALNT', C.blue);
  if (t > LIS && t < CMT7) { confetti(t, LIS); pill(540, 1290, '¡LISTO! A TIEMPO', 80, C.grn, '#111', prog(t, LIS + .15, .3), -.04); }
  subtitles(t, S.words, 1040, [[0, H1], [CMT7 - .05, 99]]);
  commentButtons(t, CMT7, '¿YA LO SABÍAS?', 'PLAZO', 'PRUEBA', C.teal, C.mag);
  endPanel(t, END7, '#1B1033', C.hl);
};
WORLDS.v7.sfx = [[0, 'whoosh'], [0.42, 'boom'], [0.5, 'boing'], [0.9, 'stamp'], [1.0, 'sand'], [P1, 'stamp'], [2.2, 'tick'], [2.6, 'tick'], [H1 + .4, 'levelup'], [P2, 'stamp'], [P2 + .2, 'sad'], [E2 + .4, 'levelup'], [P3, 'stamp'], [P3 + .1, 'sand'], [P3 + .3, 'tick'], [P3 + .6, 'tick'], [P3 + .9, 'tick'], [E3 + .4, 'levelup'], [E3, 'pop'],
  [P4, 'stamp'], [E4 + .5, 'levelup'], [P5, 'stamp'], [P5 + .2, 'sad'], [E5 + .2, 'pop'], [E5 + 1.0, 'ding'], [E5 + .8, 'levelup'], [LIS, 'ding'], [LIS + .1, 'stamp'], [LIS + 1.0, 'whoosh'], [CMT7, 'whoosh'], [CMT7 + .3, 'pop'], [CMT7 + 1.0, 'pop'], [END7, 'ding']];
WORLDS.v7c = makeCamWorld({
  base: 'v7', TB: TB7, DB: 1.33, freeze: false, kind: 'bear', col: 'yellow', accent: C.hl, endReal: END7,
  defBg: ['#FF5FA2', '#A3155C', 'stripes', '#ffffff'], punch: [P2, P3, P4, P5], bgPunch: [0, .42],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [H1, 540, 900, 1.06, .02, ['#FFF5EC', '#FFD3A6', 'grid', '#FF7A00'], .05],
    [P2, 560, 900, 1.1, -.05, ['#3A3F58', '#14102B', 'stripes', '#FF4FA0'], .06],
    [E2, 540, 880, 1.05, .03, ['#C6F432', '#4E7A00', 'grid', '#1B1033'], .05],
    [P3, 420, 1100, 1.12, -.04, ['#FF7A00', '#7A2E00', 'stripes', '#ffffff'], .08],
    [E3, 600, 960, 1.0, .03, ['#4CC9F0', '#14213D', 'grid', '#ffffff'], .04],
    [P4, 520, 900, 1.06, -.03, ['#5E6B73', '#22292E', 'stripes', '#ffffff'], .06],
    [E4, 540, 880, 1.04, .02, ['#FFFFFF', '#DDE6F5', 'grid', '#2D5BFF'], .03],
    [P5, 560, 1000, 1.05, .04, ['#FF3D57', '#5A0014', 'stripes', '#ffffff'], .05],
    [E5, 600, 1000, 1.0, 0, ['#12B5A6', '#0B2F3A', 'grid', '#ffffff'], .03],
    [LIS, 540, 960, .95, 0, ['#FFD60A', '#FF7A00', 'stripes', '#ffffff'], 0, (w, k, c) => ({ ...c, z: lerp(1.12, .95, ease(clamp(k / .7))) })],
    [CMT7, 540, 960, 1, 0, null, 0]]
});

// ===================== v8: PISTA DE BOLOS =====================
const G1 = 2.969, POR = 5.725, AZ1 = 8.551, AZ2 = 12.068, TB8 = 15.213, AZ3 = 16.746, CVL = 19.772, REM = 22.613, CMT8 = 24.178, END8 = 27.168;
const LY = 1740; // línea de la pista
const PX = [[900, 0], [930, 1], [960, 2], [990, 3], [935, 1.5], [965, 2.5], [995, 3.5], [970, 3], [1000, 4], [1005, 4.6]];
function lane(t) { X.save(); X.lineWidth = 8; X.strokeStyle = '#111'; X.fillStyle = '#E9B872'; X.fillRect(-300, LY - 10, 1700, 90); X.strokeRect(-300, LY - 10, 1700, 90); X.fillStyle = '#C98F45'; for (let x = -300; x < 1400; x += 70) X.fillRect(x, LY - 10, 6, 90); X.fillStyle = '#2B2D42'; X.fillRect(-300, LY + 80, 1700, 50); X.fillStyle = '#3A3F58'; X.fillRect(-300, LY + 130, 1700, 400); X.restore(); }
function pin(x, y, a, s = 1) { X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = '#111'; X.beginPath(); X.moveTo(-12, 0); X.quadraticCurveTo(-34, -60, -16, -100); X.quadraticCurveTo(-6, -118, -14, -140); X.arc(0, -150, 16, Math.PI, 0); X.quadraticCurveTo(6, -118, 16, -100); X.quadraticCurveTo(34, -60, 12, 0); X.closePath(); X.fillStyle = '#fff'; X.fill(); X.stroke(); X.fillStyle = C.red; X.fillRect(-15, -112, 30, 10); X.restore(); }
// pins: estado por pin [tCaída]
function pins(t, downAt, ox = 0) { const order = PX.map((p, i) => i).sort((a, b) => PX[a][1] - PX[b][1]); for (const i of order) { const [x, d] = PX[i]; const ta = downAt[i]; const y = LY + 10 - d * 4; if (ta === undefined || t < ta) pin(x + ox, y, 0, .9); else { const k = t - ta; const fl = Math.min(k, .8); pin(x + ox + fl * 260 * (i % 2 ? 1 : .6), y - Math.sin(Math.min(k / .8, 1) * Math.PI) * 220 * (1 - (i % 3) * .2) + (k > .8 ? 0 : 0), Math.min(k * 9, 1.57) * (i % 2 ? 1 : -1) + (k > .8 ? 0 : 0), .9); } } }
function ball(x, y, t, col = '#2D5BFF') { X.save(); X.translate(x, y); X.rotate(x / 45); X.beginPath(); X.arc(0, 0, 48, 0, 7); X.fillStyle = col; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); X.fillStyle = '#111'; for (const [a, b] of [[-14, -14], [8, -18], [-4, 6]]) { X.beginPath(); X.arc(a, b, 7, 0, 7); X.fill(); } X.restore(); }
function scoreboard(t, rows, o = {}) {
  const k = eoBack(prog(t, o.a || 0, .45)); if (k <= 0) return; X.save(); X.translate(540, 360); X.rotate(-.01); X.scale(k, k); X.lineWidth = 8; X.strokeStyle = '#111';
  rr(-440, 0, 880, 140 + rows.length * 80, 26); X.fillStyle = '#14102B'; X.fill(); X.stroke();
  otext(o.title || 'MARCADOR', 0, 52, 52, C.hl, '#111', 0);
  rows.forEach(([txt, pts, col, ka], i) => { const kk = eoBack(clamp(ka)); if (kk <= 0) return; X.save(); X.translate(0, 130 + i * 80); X.scale(kk, kk); rr(-400, -32, 800, 64, 14); X.fillStyle = col; X.fill(); X.lineWidth = 5; X.stroke(); ftext(txt, -70, 2, 38, 600, '#111'); rr(270, -26, 110, 52, 12); X.fillStyle = '#111'; X.fill(); otext(pts, 325, 2, 38, '#fff'); X.restore(); });
  X.restore();
}
WORLDS.v8 = function (t, S) {
  E.background(t, '#C6F432', '#5B8C00', 'grid', '#1B1033');
  // ---------- GANCHO: título grande centrado con la palabra clave en una franja diagonal; acción fuerte debajo ----------
  if (t < G1) {
    lane(t);
    // bola gigante cruza por delante y revienta palitroques
    const bx = lerp(-150, 1250, clamp(t / .75));
    pins(t, Object.fromEntries(PX.map((p, i) => [i, .52 + i * .012])), -40);
    if (t < .85) { X.save(); X.translate(bx, LY - 90); X.scale(1.9, 1.9); ball(0, 0, t, C.pink); X.restore(); }
    if (t > .5 && t < 1.2) burst(900, LY - 100, prog(t, .5, .7), C.hl, 14, 300);
    // conejo azul grande al frente (izquierda), conejo gris asomado por el borde derecho
    const up = eoBack(clamp(t / .45));
    animal('rabbit', 300, 2150 - 270 * up, 1.35, 'blue', { t, look: 1, armUp: t > .5 && t < 1.4 ? 1 : .3, bothArms: t > .5 && t < 1.4, open: t < 1.4 });
    const peek = ease(clamp((t - .7) / .4));
    animal('rabbit', 1180 - 230 * peek, 1890, 1.0, 'gray', { t, look: -1, tilt: -.35 * peek, sweat: t > 1.2, open: t > 1.2 });
    otext('¿QUÉ OPINAS DE TU', 540, 455, 98, '#fff', '#111', 14);
    X.save(); X.translate(540, 720); X.rotate(-.05); rr(-520, -170, 1040, 340, 26); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 12; X.strokeStyle = '#111'; X.stroke();
    ftext('JEFE ANTERIOR?', 0, -10, 210, 940, '#E0157A', '#111', 16); X.restore();
    pill(540, 1000, '¿QUIÉN RESPONDE BIEN?', 58, C.hl, '#111', 1, .03);
    return;
  }
  lane(t);
  // medidor
  const RL = 1.0, mv = t < AZ1 + 1.6 + RL ? .05 : t < AZ2 + 1.4 + RL ? .4 : t < AZ3 + 1.3 + RL ? .7 : 1;
  meter(mv, t < AZ1 ? 'PALITROQUES: 0 / 10' : (mv >= 1 ? '¡10 / 10! RESPUESTA COMPLETA' : 'PALITROQUES: ' + Math.round(mv * 10) + ' / 10'), mv >= 1 ? C.grn : C.hl);
  // ---------- EL GRIS: bola a la canaleta ----------
  if (t < AZ1 + .4) {
    const off = -1200 * ease(prog(t, AZ1 - .2, .6));
    X.save(); X.translate(off, 0);
    pins(t, {});
    const thr = 3.9; const bk = clamp((t - thr) / 1.1);
    let bx = t < thr ? 260 : lerp(260, 1150, bk), by = LY - 40 + (bk > .35 ? Math.min(1, (bk - .35) * 5) * 100 : 0);
    if (t < thr + 1.2) ball(bx, by, t, '#6E757E');
    if (t > thr + .5 && t < POR + .5) pill(640, 1600, 'CANALETA', 72, C.red, '#fff', prog(t, thr + .5, .3), -.05);
    animal('rabbit', 190, 1880, 1.0, 'gray', { t, look: 1, open: (t > G1 && t < 4.3), sad: t > 4.8, sweat: t > 4.8, armUp: t > 3.6 && t < 4.2 ? 1 : 0, tilt: t > 3.6 && t < 4.3 ? .15 : 0 });
    if (t < POR) bubble(430, 960, 600, [['«ERA PÉSIMO,', '#111', 70], ['NADIE LO AGUANTABA»', C.red, 56]], prog(t, G1 + .1, .3), '#fff', [-150, -1]);
    else { // la reclutadora piensa
      const k = eoBack(prog(t, POR, .4)); X.save(); X.translate(720, 800); X.scale(k, k); X.lineWidth = 8; X.strokeStyle = '#111';
      for (const [dx, dy, r] of [[-170, 230, 18], [-130, 180, 28]]) { X.beginPath(); X.arc(dx, dy, r, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke(); }
      rr(-260, -120, 520, 240, 60); X.fillStyle = '#fff'; X.fill(); X.stroke();
      otext('RECLUTADORA:', 0, -60, 40, '#556', '#000', 0, 'Inter'); otext('«¿Y DE NOSOTROS', 0, 0, 58, '#111'); otext('QUÉ DIRÁ?»', 0, 64, 58, C.red); X.restore();
    }
    X.restore();
    if (t < POR) tipCard(t, G1 + .05, 'EL GRIS', 'HABLA MAL DE SU JEFE', '#6E757E');
    else tipCard(t, POR, 'POR QUÉ NO SIRVE', 'PIENSAN QUE HARÁS LO MISMO', C.red);
  }
  // ---------- EL AZUL ----------
  if (t > AZ1 - .3) {
    const arrive = ease(prog(t, AZ1 - .3, .6)); const px = lerp(1300, 0, arrive);
    X.save(); X.translate(px, 0);
    // tiros: 4 + 3 + 3 palitroques
    const T1 = AZ1 + 1.6, T2 = AZ2 + 1.4, T3 = AZ3 + 1.3; const roll = 1.0;
    const down = {}; [0, 1, 4, 2].forEach((i, j) => down[i] = T1 + roll + j * .03); [5, 3, 7].forEach((i, j) => down[i] = T2 + roll + j * .03); [6, 8, 9].forEach((i, j) => down[i] = T3 + roll + j * .03);
    pins(t, down);
    for (const T of [T1, T2, T3]) { if (t > T && t < T + roll + .2) ball(lerp(260, 960, clamp((t - T) / roll)), LY - 40, t, C.blue); if (t > T + roll && t < T + roll + .8) burst(950, LY - 120, prog(t, T + roll, .7), C.hl, 12, 230); }
    const thr = [T1, T2, T3].some(T => t > T - .4 && t < T + .1);
    const jump = t > AZ3 + 2.4 && t < CMT8 ? Math.abs(Math.sin((t - AZ3) * 7)) * 50 : 0;
    animal('rabbit', 190, 1880 - jump, 1.0, 'blue', { t, look: 1, open: (t > AZ1 && t < 11.8) || (t > AZ2 && t < 15) || (t > AZ3 && t < 19.5), armUp: thr ? 1 : (jump ? 1 : .2), bothArms: !!jump, tilt: thr ? .15 : 0 });
    X.restore();
    if (t > AZ1 && t < TB8) {
      if (t < AZ2) bubble(450, 1250, 720, [['«APRENDÍ A', '#111', 60], ['ORDENAR MIS TIEMPOS»', C.blue, 62]], prog(t, AZ1 + .1, .3), '#fff', [-180, -1]);
      else bubble(450, 1250, 720, [['«TENÍAMOS', '#111', 60], ['ESTILOS DISTINTOS»', C.blue, 66]], prog(t, AZ2 + .1, .3), '#fff', [-180, -1]);
    }
    if (t > AZ3 && t < CVL) bubble(450, 1250, 760, [['«BUSCO MÁS AUTONOMÍA,', '#111', 54], ['COMO EN ESTE PUESTO»', C.blue, 60]], prog(t, AZ3 + .1, .3), '#fff', [-180, -1]);
    // marcador que crece
    const rows = [['1. ALGO BUENO Y VERDADERO', '4', '#D6F4FD', prog(t, T1 + roll, .35)], ['2. ROCES: 1 FRASE NEUTRA', '3', '#D6F4FD', prog(t, T2 + roll, .35)], ['3. LO QUE BUSCAS AHORA', '3', '#D6F4FD', prog(t, T3 + roll, .35)]];
    if (t < CVL + .3) scoreboard(t, rows, { a: AZ1 - .1, title: 'MARCADOR DEL AZUL' });
    rows.forEach(([, , , ka], i) => { const a = [T1, T2, T3][i] + roll; if (t > a + .2 && t < a + 1.8) { const k = prog(t, a + .2, .3); const y = 360 + 130 + i * 80; pill(130, y + 50 + Math.sin(t * 8) * 6, '+' + rows[i][1], 50, C.hl, '#111', k, -.08); } });
    if (t < AZ2) tipCard(t, AZ1, 'TIRO 1', 'ALGO BUENO Y VERDADERO', C.blue);
    else if (t < AZ3) tipCard(t, AZ2, 'TIRO 2', 'SI HUBO ROCES: 1 FRASE NEUTRA', C.blue);
    else if (t < CVL) tipCard(t, AZ3, 'TIRO 3', 'LO QUE BUSCAS AHORA', C.blue);
    else if (t < REM) tipCard(t, CVL, 'ANTES DE LA ENTREVISTA', 'REVISA TU CV', C.or);
  }
  // ---------- AITalnt: cartel de la bolera ----------
  if (t > 12.2 && t < REM) {
    const big = ease(prog(t, CVL, .5));
    logoSign(lerp(870, 400, big), lerp(1500, 900, big), lerp(.42, .8, big), prog(t, 12.2, .45));
    if (t > CVL + .4) { const k = eoBack(prog(t, CVL + .4, .4)); X.save(); X.translate(820, 640); X.rotate(.07); X.scale(k, k); rr(-150, -190, 300, 380, 16); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); otext('CV', -90, -140, 52, C.blue); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 6; i++) { rr(-120, -90 + i * 40, 240 - (i % 3) * 50, 18, 9); X.fill(); } const ck = prog(t, CVL + 1.1, .35); if (ck > 0) pill(0, 170, 'REVISADO ✓', 40, C.grn, '#111', ck, -.06); X.restore(); }
  }
  // ---------- REMATE ----------
  if (t > REM && t < CMT8) {
    confetti(t, REM);
    const kb = prog(t, REM + .05, .35);
    if (kb > 0) { X.save(); X.translate(540, 700); X.rotate(-.04); X.scale(eoBack(kb), eoBack(kb)); rr(-450, -140, 900, 280, 40); X.fillStyle = '#111'; X.fill(); X.lineWidth = 8; X.strokeStyle = C.hl; X.stroke(); otext('MISMO JEFE,', 0, -50, 92, '#fff'); otext('DISTINTO FINAL', 0, 62, 100, C.hl); X.restore(); }
  }
  subtitles(t, S.words, 1040, [[0, G1], [REM - .02, 99]]);
  commentButtons(t, CMT8, '¿YA LO SABÍAS?', 'NEUTRO', 'JEFE', C.blue, C.pink);
  endPanel(t, END8, '#14213D', C.hl);
};
WORLDS.v8.sfx = [[0, 'roll'], [0.02, 'whoosh'], [0.45, 'boing'], [0.52, 'strike'], [0.9, 'pop'], [1.5, 'tick'], [2.0, 'tick'], [2.5, 'tick'], [G1 + .1, 'pop'], [3.9, 'roll'], [4.45, 'gutter'], [4.5, 'sad'], [POR, 'stamp'], [POR + .1, 'pop'],
  [AZ1 - .3, 'whoosh'], [AZ1 + 1.6, 'roll'], [AZ1 + 2.6, 'strike'], [AZ1 + 2.75, 'levelup'], [AZ2 + 1.4, 'roll'], [AZ2 + 2.4, 'strike'], [AZ2 + 2.55, 'levelup'], [AZ3 + 1.3, 'roll'], [AZ3 + 2.3, 'strike'], [AZ3 + 2.45, 'levelup'],
  [12.2, 'pop'], [CVL + .2, 'whoosh'], [CVL + .4, 'pop'], [CVL + 1.1, 'ding'], [REM, 'stamp'], [REM + .2, 'levelup'], [CMT8, 'whoosh'], [CMT8 + .3, 'pop'], [CMT8 + 1.0, 'pop'], [END8, 'ding']];
WORLDS.v8c = makeCamWorld({
  base: 'v8', TB: TB8, DB: 1.37, freeze: false, kind: 'rabbit', col: 'blue', accent: C.hl, endReal: END8, cardY: 520,
  defBg: ['#C6F432', '#5B8C00', 'grid', '#1B1033'], punch: [3.9 + .55, POR, AZ1 + 2.6, AZ2 + 2.4], bgPunch: [0, .52],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [G1, 470, 1180, 1.12, .03, ['#8D99AE', '#2B2D42', 'stripes', '#ffffff'], .06],
    [POR, 600, 1100, 1.08, -.05, ['#FF3D57', '#5A0014', 'grid', '#ffffff'], .06],
    [AZ1 - .3, 540, 960, 1.0, .02, ['#4CC9F0', '#14213D', 'stripes', '#ffffff'], .04],
    [AZ2, 560, 980, 1.02, .03, ['#FF9F1C', '#7A3E00', 'stripes', '#ffffff'], .04],
    [AZ2 + 1.4, 760, 1450, 1.25, .04, ['#9B6BFF', '#2A1066', 'grid', '#ffffff'], .04, (w, k, c) => ({ ...c, cx: lerp(400, 820, ease(clamp(k / 1.1))) })],
    [AZ2 + 2.35, 540, 940, 1.0, -.02, ['#FFF3E6', '#FFD3A6', 'grid', '#2D5BFF'], .03],
    [AZ3, 520, 960, 1.03, -.03, ['#00B894', '#0F2E2A', 'stripes', '#ffffff'], .05],
    [CVL, 600, 900, 1.05, 0, ['#FFFFFF', '#DDE6F5', 'grid', '#2D5BFF'], .03],
    [REM, 540, 960, 1.0, 0, ['#FF4FA0', '#7B1FA2', 'stripes', '#ffffff'], 0, (w, k, c) => ({ ...c, z: lerp(1.2, .97, ease(clamp(k / .8))) })],
    [CMT8, 540, 960, 1, 0, null, 0]]
});
})();
