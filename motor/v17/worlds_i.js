// Mundo v16 (5 dic 2026, noche) — prueba "historia más loca + look más pro"
// v9: "¿Cómo manejas las críticas?" — michis gris vs VERDE en un PROGRAMA DE COCINA: cada crítica es un pastel que lanza la jurado.
// El gris se lo devuelve en la cara a la jurado; el verde lo recibe, pregunta y transforma el pastel de 12 pisos en una tajada perfecta de 1 página.
// Look pro: paleta fija (petróleo, crema, coral), fondos lisos con luz de estudio y viñeta, sombras de contacto, expresiones nuevas, transición de barrido.
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, logoSign, burst, pill, commentButtons, endPanel } = E;
const C = { pet: '#0B2A33', cream: '#F6E7C8', coral: '#FF6F59', gold: '#FFC145', grn: '#2ECC71', ink: '#1b1b1f', pink: '#FF8FB1' };
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); return p; }
function bubble(x, y, w, lines, k, tail = [-60, 1]) {
  if (k <= 0) return; const e = eoBack(k), h = 60 + lines.length * 66; X.save(); X.translate(x, y); X.scale(e, e);
  X.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 8, -h / 2 + 10, w, h, 36); X.fill();
  rr(-w / 2, -h / 2, w, h, 36); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 6; X.strokeStyle = C.ink; X.stroke();
  X.beginPath(); X.moveTo(tail[0] - 26, h / 2 - 3); X.lineTo(tail[0] + 26, h / 2 - 3); X.lineTo(tail[0] + tail[1] * 36, h / 2 + 64); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#fff'; X.fillRect(tail[0] - 23, h / 2 - 10, 46, 10);
  lines.forEach(([s, c, px], i) => ftext(s, 0, -h / 2 + 62 + i * 66, px || 54, w - 50, c || C.ink));
  X.restore();
}
const FLOOR = 1760;
function stage(t) {
  // luces de estudio (conos suaves) + piso con reflejo + sombras de contacto en los personajes
  X.save(); for (const [x, a] of [[220, .1], [540, .13], [860, .1]]) { const g = X.createLinearGradient(x, 0, x, FLOOR); g.addColorStop(0, `rgba(255,240,210,${a + .03 * Math.sin(t * 2 + x)})`); g.addColorStop(1, 'rgba(255,240,210,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(x - 40, -200); X.lineTo(x + 40, -200); X.lineTo(x + 330, FLOOR); X.lineTo(x - 330, FLOOR); X.closePath(); X.fill(); } X.restore();
  const g = X.createLinearGradient(0, FLOOR, 0, FLOOR + 400); g.addColorStop(0, '#3A2A22'); g.addColorStop(1, '#1A120E'); X.fillStyle = g; X.fillRect(-500, FLOOR, 2100, 700);
  X.fillStyle = 'rgba(255,220,170,.12)'; X.fillRect(-500, FLOOR, 2100, 10);
}
function shadow(x, w) { X.save(); X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(x, FLOOR + 6, w, w * .16, 0, 0, 7); X.fill(); X.restore(); }
function pie(x, y, s, rot = 0, label, splat = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineWidth = 6; X.strokeStyle = C.ink;
  X.fillStyle = '#C98B4A'; X.beginPath(); X.moveTo(-110, 0); X.lineTo(110, 0); X.lineTo(90, 40); X.lineTo(-90, 40); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#FFF8EE'; X.beginPath(); for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; X.lineTo(Math.cos(a) * 112, Math.sin(a) * 70 + (i % 2 ? 8 : 0)); } X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#E8475F'; X.beginPath(); X.arc(0, -72, 18, 0, 7); X.fill(); X.stroke();
  if (label) { X.save(); X.rotate(-rot); pill(0, 90, label, 30, C.coral, '#fff', 1, 0); X.restore(); }
  X.restore();
}
function splatFx(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; X.save(); X.translate(x, y); X.scale(s, s); X.globalAlpha = 1 - k * .8; X.fillStyle = '#FFF8EE'; X.strokeStyle = C.ink; X.lineWidth = 4; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .3; const d = 60 + eoBack(k) * 150; X.beginPath(); X.arc(Math.cos(a) * d, Math.sin(a) * d * .8 + k * k * 120, 22 * (1 - k * .6), 0, 7); X.fill(); X.stroke(); } X.restore(); }
function judge(x, y, t, o = {}) {
  X.save(); X.translate(x, y); X.lineWidth = 7; X.strokeStyle = C.ink;
  // cuerpo (chaqueta de chef) detrás del mesón
  X.fillStyle = '#fff'; rr(-110, 60, 220, 200, 40); X.fill(); X.stroke();
  const arm = o.throw || 0; X.save(); X.translate(95, 100); X.rotate(-.6 - arm * 1.6); X.fillStyle = '#fff'; rr(-24, -10, 48, 130, 22); X.fill(); X.stroke(); X.restore();
  if (o.card) { X.save(); X.translate(150, -10 + Math.sin(t * 6) * 6); X.rotate(.15); X.fillStyle = '#fff'; rr(-60, -70, 120, 140, 12); X.fill(); X.stroke(); otext(o.card, 0, 2, 90, C.coral, '#111', 8); X.restore(); }
  // cabeza
  X.fillStyle = '#C68642'; X.beginPath(); X.arc(0, 0, 78, 0, 7); X.fill(); X.stroke();
  X.fillStyle = '#2b1a10'; X.beginPath(); X.arc(0, -10, 80, Math.PI * 1.05, Math.PI * 1.95); X.fill();
  X.fillStyle = '#fff'; rr(-70, -150, 140, 90, 30); X.fill(); X.stroke(); X.beginPath(); X.ellipse(-40, -150, 45, 38, 0, 0, 7); X.ellipse(40, -150, 45, 38, 0, 0, 7); X.ellipse(0, -170, 50, 42, 0, 0, 7); X.fill(); X.stroke(); X.fillRect(-66, -140, 132, 60);
  // ojos y boca
  for (const sd of [-1, 1]) { if (o.happy) { X.lineWidth = 6; X.beginPath(); X.arc(sd * 28, 4, 12, Math.PI * 1.1, Math.PI * 1.9); X.stroke(); } else { X.fillStyle = '#111'; X.beginPath(); X.arc(sd * 28, 0, 9, 0, 7); X.fill(); } }
  X.lineWidth = 6; X.beginPath(); if (o.talk) { X.fillStyle = '#7a1f2b'; X.ellipse(0, 36, 16, 10 + Math.abs(Math.sin(t * 14)) * 7, 0, 0, 7); X.fill(); } else if (o.happy) X.arc(0, 26, 22, .2, Math.PI - .2); else { X.moveTo(-18, 38); X.lineTo(18, 38); } X.stroke();
  X.restore();
  if (o.cream > 0) { X.save(); X.translate(x, y); animalCreamOnly(o.cream, t); X.restore(); }
}
function animalCreamOnly(k, t) { X.fillStyle = '#FFF8EE'; X.strokeStyle = C.ink; X.lineWidth = 5; X.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; const r = (i % 2 ? 62 : 86) * Math.min(1, k); X.lineTo(Math.cos(a) * r, 6 + Math.sin(a) * r * .85); } X.closePath(); X.fill(); X.stroke(); for (let i = 0; i < 3; i++) { rr(-40 + i * 40 - 9, 40, 18, 40 + (i % 2) * 40 + Math.min(30, (t % 5) * 8), 9); X.fill(); } }
function desk(x, y) { X.save(); X.lineWidth = 7; X.strokeStyle = C.ink; X.fillStyle = C.coral; rr(x - 220, y, 440, 150, 18); X.fill(); X.stroke(); X.fillStyle = C.cream; rr(x - 240, y - 18, 480, 30, 12); X.fill(); X.stroke(); otext('JURADO', x, y + 78, 54, C.cream, '#111', 0); X.restore(); }
// pastel de 12 pisos (informe largo) que se transforma en tajada de 1 página
function tower(x, base, t, k) { // k: 0 = torre, 1 = tajada
  X.save(); X.lineWidth = 6; X.strokeStyle = C.ink;
  const n = Math.round(lerp(12, 1, ease(k))); const sh = lerp(34, 70, ease(k)); const w0 = lerp(220, 260, ease(k));
  for (let i = 0; i < n; i++) { const wob = Math.sin(t * 5 + i * .7) * i * 2.2 * (1 - k); const y = base - (i + 1) * sh; rr(x - w0 / 2 + wob, y, w0 - i * 3, sh - 4, 10); X.fillStyle = i % 2 ? '#FFE3B3' : '#F2B880'; X.fill(); X.stroke(); }
  if (k > .9) { X.fillStyle = '#E8475F'; X.beginPath(); X.arc(x, base - sh - 14, 16, 0, 7); X.fill(); X.stroke(); }
  X.restore();
  pill(x, base + 50, k > .9 ? '1 PÁGINA' : 'INFORME DE 12 PÁGINAS', 34, k > .9 ? C.grn : C.coral, k > .9 ? '#111' : '#fff', 1, -.03);
}
function cloche(x, y, k, t) { // campana de vidrio que protege el CV
  if (k <= 0) return; const e = eoBack(k); X.save(); X.translate(x, y); X.scale(e, e); X.lineWidth = 7; X.strokeStyle = C.ink;
  X.fillStyle = '#fff'; rr(-120, -160, 240, 300, 14); X.fill(); X.stroke(); otext('CV', -70, -120, 46, '#2D5BFF'); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 5; i++) { rr(-90, -80 + i * 36, 180 - (i % 3) * 40, 14, 7); X.fill(); }
  X.fillStyle = 'rgba(200,235,255,.35)'; X.beginPath(); X.moveTo(-190, 170); X.lineTo(-190, -60); X.quadraticCurveTo(-190, -260, 0, -270); X.quadraticCurveTo(190, -260, 190, -60); X.lineTo(190, 170); X.closePath(); X.fill(); X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 10; X.beginPath(); X.arc(-60, -150, 70, Math.PI * 1.1, Math.PI * 1.45); X.stroke();
  X.fillStyle = '#B9C4CC'; rr(-210, 165, 420, 26, 10); X.fill(); X.lineWidth = 6; X.strokeStyle = C.ink; X.stroke();
  X.restore();
}
const H9 = 2.82, THR = 3.25, HIT = 3.75, BACK = 4.75, JHIT = 5.3, POR9 = 5.842, GV = 8.676, CATCH = 9.25, PREG = 11.376, ANS = 12.45, TB9 = 13.266, CASO = 14.756, MORPH = 16.2, SCORE = 18.0, CVL9 = 18.672, REM9 = 21.777, CMT9 = 23.713, END9 = 26.839;
const JX = 800, JY = 640; // jurado arriba a la derecha
WORLDS.v9 = function (t, S) {
  if (window.UIQ) window.UIQ.unshift(() => { const v = X.createRadialGradient(540, 900, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920); });
  E.background(t, '#155E63', '#0B2A33', 'none', '#fff');
  stage(t);
  // ---------- GANCHO: título grande quieto; un pastel ya en vuelo revienta en la cara del gris en el cuadro 0,35 ----------
  if (t < H9) {
    const gx = 280, vx = 800;
    shadow(gx, 120); shadow(vx, 120);
    const hit = .35; const pk = clamp(t / hit);
    const duck = t < .6 ? Math.sin(clamp(t / .6) * Math.PI) : 0;
    animal('cat', gx, 1880, 1.45, 'gray', { t, look: 1, cream: t > hit ? 1 : 0, tilt: t > hit && t < .7 ? -.18 * Math.sin((t - hit) / .35 * Math.PI) : 0, squash: t > hit && t < .55 ? .15 : 0, open: t > .8 });
    animal('cat', vx, 1880, 1.45, 'green', { t, look: -1, squash: duck * .3, armUp: duck > .2 ? 1 : 0, bothArms: true, joy: t > 1.1 });
    if (t < hit + .02) pie(lerp(-200, gx + 10, ease(pk)), lerp(1250, 1440, pk) - Math.sin(pk * Math.PI) * 160, 1.6, -1.1 + pk * .9);
    splatFx(gx, 1440, (t - hit) / .7, 1.6);
    otext('¿CÓMO MANEJAS', 540, 480, 112, '#fff', '#111', 14);
    ftext('LAS CRÍTICAS?', 540, 700, 210, 960, C.gold, '#111', 18);
    pill(540, 900, 'PREGUNTA DE ENTREVISTA', 48, C.coral, '#fff', 1, -.02);
    return;
  }
  // jurado y mesón
  const jThrow = Math.max(prog(t, THR - .35, .3) * (1 - prog(t, THR, .2)), prog(t, GV + .05, .3) * (1 - prog(t, GV + .35, .2)));
  judge(JX, JY, t, { throw: jThrow, talk: (t > ANS && t < TB9) || (t > SCORE && t < CVL9), cream: t > JHIT && t < GV - .3 ? 1 : 0, happy: t > SCORE, card: t > SCORE && t < REM9 ? '10' : null });
  desk(JX, JY + 190);
  // ---------- EL GRIS ----------
  const grayIn = t < GV - .2; const gx = grayIn ? 280 : lerp(280, -260, ease(prog(t, GV - .2, .5)));
  if (gx > -250) {
    shadow(gx, 100);
    const thrBack = t > BACK - .3 && t < BACK + .2;
    animal('cat', gx, 1880, 1.0, 'gray', { t, look: 1, cream: t > HIT ? 1 : 0, angry: t > HIT && t < POR9 + .4, sad: t > POR9 + .8, tears: t > 6.6, armUp: thrBack ? 1 : 0, tilt: thrBack ? -.2 : 0, squash: t > HIT && t < HIT + .2 ? .15 : 0 });
    // pastel de la jurado al gris
    if (t > THR && t < HIT) { const k = prog(t, THR, HIT - THR); pie(lerp(JX - 60, gx, ease(k)), lerp(JY + 80, 1500, k) - Math.sin(k * Math.PI) * 200, 1.0, k * 3, 'INFORMES MUY LARGOS'); }
    splatFx(gx, 1520, (t - HIT) / .7, 1.1);
    // el gris se lo devuelve en la cara
    if (t > BACK && t < JHIT) { const k = prog(t, BACK, JHIT - BACK); pie(lerp(gx + 60, JX, ease(k)), lerp(1450, JY, k) - Math.sin(k * Math.PI) * 260, 1.0, -k * 4); }
    splatFx(JX, JY, (t - JHIT) / .7, 1.0);
    if (t > HIT + .2 && t < BACK) bubble(gx + 230, 1160, 500, [['«¡TÚ ERES', C.ink, 58], ['LA LARGA!»', C.coral, 66]], prog(t, HIT + .2, .3), [-150, -1]);
    if (t > JHIT && t < POR9 + .2) pill(JX - 20, JY - 280, '¡PLAF!', 90, C.gold, '#111', prog(t, JHIT, .25), .1);
    if (t > POR9 + .5 && t < GV - .2) { const k = prog(t, POR9 + .5, .35); X.save(); X.translate(gx + 260, 1120); X.rotate(-.18); X.scale(eoBack(k) * 1.0, eoBack(k)); rr(-250, -70, 500, 140, 16); X.strokeStyle = C.coral; X.lineWidth = 12; X.stroke(); otext('DIFÍCIL DE DIRIGIR', 0, 2, 54, C.coral); X.restore(); }
  }
  // ---------- EL VERDE ----------
  if (t > GV - .4) {
    const vx = lerp(1300, 320, ease(prog(t, GV - .4, .6)));
    shadow(vx, 100);
    const catchK = t > CATCH; const listen = t > 9.7 && t < PREG;
    const hop = t > SCORE ? Math.abs(Math.sin((t - SCORE) * 7)) * 50 : 0;
    animal('cat', vx, 1880 - hop, 1.0, 'green', { t, look: 1, armUp: catchK && t < CASO ? .9 : (hop ? 1 : .2), bothArms: catchK && t < CASO || hop > 0, headTilt: listen ? Math.sin(t * 5) * .12 : 0, joy: t > SCORE, open: (t > PREG && t < 13.1) || (t > CASO && t < 18.4) });
    if (t > GV + .05 && t < CATCH) { const k = prog(t, GV + .05, CATCH - GV - .05); pie(lerp(JX - 60, vx, ease(k)), lerp(JY + 80, 1470, k) - Math.sin(k * Math.PI) * 200, 1.0, k * 3, 'INFORMES MUY LARGOS'); }
    if (catchK && t < CASO) { pie(vx, 1440 + Math.sin(t * 3) * 6, 1.0, 0, null); if (t < CATCH + .5) burst(vx, 1440, prog(t, CATCH, .5), C.gold, 10, 180); }
    if (listen) { pill(vx, 1330, 'ESCUCHA', 60, C.grn, '#111', prog(t, 9.7, .3), -.05); }
    if (t > PREG && t < TB9 + .3) bubble(vx + 200, 1200, 600, [['«¿QUÉ', C.ink, 58], ['CAMBIARÍAS TÚ?»', C.grn, 62]], prog(t, PREG + .1, .3), [-170, -1]);
    if (t > ANS && t < TB9 + .3) bubble(JX - 160, JY - 300, 440, [['«MÁS CORTOS»', C.coral, 62]], prog(t, ANS, .3), [140, 1]);
    // caso real: el pastel-informe de 12 pisos se transforma en una tajada de 1 página
    if (t > CASO - .2 && t < CVL9 + .3) { const k = prog(t, MORPH, 1.4); tower(720, 1700, t, k); if (t > MORPH + 1.3 && t < MORPH + 2.1) burst(720, 1600, prog(t, MORPH + 1.3, .7), C.gold, 14, 260); }
    if (t > CASO && t < MORPH) bubble(560, 1180, 640, [['«MIS INFORMES', C.ink, 56], ['ERAN LARGOS…»', C.coral, 62]], prog(t, CASO + .1, .3), [-200, -1]);
    else if (t > MORPH && t < CVL9) bubble(560, 1180, 640, [['«…Y AHORA SON', C.ink, 56], ['DE UNA PÁGINA»', C.grn, 62]], prog(t, MORPH + .05, .3), [-200, -1]);
  }
  // ---------- AITalnt: cartel del set desde el 40 % + campana que protege el CV ----------
  if (t > 11.4 && t < REM9) {
    const big = ease(prog(t, CVL9, .5));
    logoSign(lerp(250, 300, big), lerp(560, 760, big), lerp(.5, .8, big), prog(t, 11.4, .45));
    if (t > CVL9 + .2) {
      cloche(760, 1520, prog(t, CVL9 + .2, .45), t);
      for (const [a, dx] of [[CVL9 + 1.0, -1], [CVL9 + 1.6, 1]]) { const k = prog(t, a, .5); if (k > 0 && k < 1) pie(lerp(JX, 760 + dx * 60, k), lerp(JY, 1300, k) - Math.sin(k * Math.PI) * 120, .7, k * 4); const kb = prog(t, a + .5, .6); if (kb > 0 && kb < 1) pie(760 + dx * (60 + kb * 500), 1300 - Math.sin(kb * Math.PI) * 300 + kb * 300, .7, -kb * 6); }
      pill(760, 1760, 'REVISADO ✓', 44, C.grn, '#111', prog(t, CVL9 + .7, .3), -.04);
    }
  }
  // ---------- REMATE ----------
  if (t > REM9 && t < CMT9) {
    const kb = prog(t, REM9 + .05, .35);
    if (kb > 0) { X.save(); X.translate(540, 1240); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-440, -130, 880, 260, 36); X.fillStyle = C.pet; X.fill(); X.lineWidth = 8; X.strokeStyle = C.gold; X.stroke(); otext('MISMA CRÍTICA,', 0, -46, 84, '#fff'); otext('DISTINTO FINAL', 0, 56, 96, C.gold); X.restore(); }
  }
  subtitles(t, S.words, 1040, [[0, H9], [REM9 - .02, 99]]);
  commentButtons(t, CMT9, '¿YA LO SABÍAS?', 'PASTEL', 'CRÍTICA', C.coral, '#155E63');
  endPanel(t, END9, C.pet, C.gold);
};
WORLDS.v9.sfx = [[0, 'whoosh'], [.35, 'stamp'], [.38, 'boing'], [.9, 'pop'], [1.6, 'tick'], [2.2, 'tick'], [THR - .2, 'whoosh'], [HIT, 'stamp'], [HIT + .05, 'boing'], [BACK, 'whoosh'], [JHIT, 'stamp'], [JHIT + .1, 'pop'], [POR9 + .5, 'stamp'], [6.6, 'sad'],
  [GV + .05, 'whoosh'], [CATCH, 'pop'], [CATCH + .05, 'ding'], [9.7, 'pop'], [PREG + .1, 'pop'], [ANS, 'pop'], [CASO + .1, 'pop'], [MORPH, 'scratch'], [MORPH + 1.3, 'levelup'], [SCORE, 'ding'], [CVL9 + .2, 'whoosh'], [CVL9 + .5, 'pop'], [CVL9 + 1.5, 'boing'], [CVL9 + 2.1, 'boing'], [CVL9 + .7, 'ding'],
  [REM9, 'stamp'], [REM9 + .2, 'levelup'], [CMT9, 'whoosh'], [CMT9 + .3, 'pop'], [CMT9 + 1.0, 'pop'], [END9, 'ding']];
WORLDS.v9c = makeCamWorld({
  base: 'v9', TB: TB9, DB: 1.33, freeze: false, kind: 'cat', col: 'green', accent: C.gold, endReal: END9, cardY: 520, trans: 'swipe', transCol: C.pet, transCol2: C.coral,
  defBg: ['#155E63', '#0B2A33', 'none', '#ffffff'], punch: [HIT, JHIT, POR9 + .5, MORPH + 1.3], bgPunch: [0, .35],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [H9, 520, 1120, 1.0, .02, ['#1E6F75', '#0B2A33', 'none', '#fff'], .06],
    [BACK, 620, 1000, 1.0, -.03, ['#3B2A4D', '#120A1F', 'none', '#fff'], .05],
    [POR9, 380, 1280, 1.2, 0, ['#6B2A3A', '#1F0A12', 'none', '#fff'], .05],
    [GV, 560, 1120, 1.02, .02, ['#E08A3C', '#6B2A0E', 'none', '#fff'], .05],
    [PREG, 600, 960, 1.0, -.02, ['#3D5A80', '#152238', 'none', '#fff'], .04],
    [CASO, 600, 1300, 1.15, 0, ['#F2DDB8', '#C9A46E', 'none', '#fff'], .04],
    [SCORE, 700, 900, 1.08, .03, ['#1E6F75', '#0B2A33', 'none', '#fff'], .04],
    [CVL9, 520, 1080, 1.0, 0, ['#E9EEF2', '#B8C6D1', 'none', '#fff'], .03],
    [REM9, 540, 1050, .95, 0, ['#FF6F59', '#7A1E10', 'none', '#fff'], 0, (w, k, c) => ({ ...c, z: lerp(1.15, .95, ease(clamp(k / .8))) })],
    [CMT9, 540, 960, 1, 0, null, 0]]
});
})();
