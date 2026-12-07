// v12 (6 dic, prueba para Facebook): "¿Cómo te enteraste de este puesto?" — perritos gris vs AZUL. Corto (12,8 s), sin quiebre.
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, burst, pill, endPanel } = E;
const K = { bg1: '#2F6690', bg2: '#0E2233', gold: '#FFC857', ink: '#1b1b1f', red: '#E4572E', cream: '#FFF4E0' };
const FLk = 1720, H12 = 2.98, GR12 = 3.14, TODO = 4.6, AZ = 6.03, GUS = 7.3, REM12 = 8.705, END12 = 10.63;
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); }
function bubble(x, y, w, lines, k, tx) { if (k <= 0) return; const e = eoBack(k), h = 60 + lines.length * 70; X.save(); X.translate(x, y); X.scale(e, e); X.fillStyle = 'rgba(0,0,0,.25)'; rr(-w / 2 + 8, -h / 2 + 10, w, h, 36); X.fill(); rr(-w / 2, -h / 2, w, h, 36); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 6; X.strokeStyle = K.ink; X.stroke(); X.beginPath(); X.moveTo(tx - 26, h / 2 - 3); X.lineTo(tx + 26, h / 2 - 3); X.lineTo(tx, h / 2 + 60); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#fff'; X.fillRect(tx - 23, h / 2 - 10, 46, 10); lines.forEach(([s, c], i) => ftext(s, 0, -h / 2 + 64 + i * 70, 56, w - 50, c)); X.restore(); }
function stage(t) { for (const [x, a] of [[270, .12], [810, .12]]) { const g = X.createLinearGradient(x, 0, x, FLk); g.addColorStop(0, `rgba(255,240,200,${a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(x - 40, -100); X.lineTo(x + 40, -100); X.lineTo(x + 330, FLk); X.lineTo(x - 330, FLk); X.closePath(); X.fill(); } const g = X.createLinearGradient(0, FLk, 0, FLk + 300); g.addColorStop(0, '#24384A'); g.addColorStop(1, '#0B141C'); X.fillStyle = g; X.fillRect(-500, FLk, 2100, 700); }
function sh(x, w) { X.save(); X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(x, FLk + 6, w, w * .16, 0, 0, 7); X.fill(); X.restore(); }
function aviso(x, y, s, r) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); X.lineWidth = 7; X.strokeStyle = K.ink; X.fillStyle = K.cream; rr(-150, -190, 300, 380, 18); X.fill(); X.stroke(); otext('AVISO', 0, -130, 64, K.red); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 5; i++) { rr(-110, -70 + i * 50, 220 - (i % 2) * 60, 18, 9); X.fill(); } X.restore(); }
function tumble(x, y, s, r) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); X.strokeStyle = '#9C6B3F'; X.lineWidth = 8; for (let i = 0; i < 7; i++) { X.beginPath(); X.ellipse(0, 0, 70, 30 + i * 6, i * .45, 0, 7); X.stroke(); } X.restore(); }
WORLDS.v12 = function (t, S) {
  if (window.UIQ) window.UIQ.unshift(() => { const v = X.createRadialGradient(540, 900, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920); });
  E.background(t, K.bg1, K.bg2, 'none', '#fff'); stage(t);
  const GX = 290, BX = 790;
  if (t < H12) {
    const k = prog(t, 0, .7); if (k < 1) aviso(lerp(-250, 1350, ease(k)), 1450 - Math.sin(k * Math.PI) * 200, 1.1, k * 5);
    const jump = t < .8 ? -Math.sin(prog(t, .1, .6) * Math.PI) * 120 : 0;
    sh(GX, 130); sh(BX, 130);
    animal('dog', GX, 1830 + jump * .6, 1.5, 'gray', { t, look: 1, surprise: t > .2, open: t > .2 && t < 1.2, squash: t > .7 && t < .85 ? .15 : 0 });
    animal('dog', BX, 1830 + jump, 1.5, 'blue', { t, look: -1, armUp: t > .2 && t < 1.2 ? 1 : .2, bothArms: true, joy: t > 1.3, squash: t > .75 && t < .9 ? .18 : 0 });
    otext('¿CÓMO TE', 540, 480, 120, '#fff', '#111', 14);
    ftext('ENTERASTE', 540, 690, 230, 940, K.gold, '#111', 20);
    otext('DE ESTE PUESTO?', 540, 900, 110, '#fff', '#111', 14);
    return;
  }
  sh(GX, 100); sh(BX, 100);
  const gk = t > GR12 && t < REM12;
  animal('dog', GX, FLk, 1.0, 'gray', { t, look: 1, open: t > GR12 && t < 4.2, sad: t > TODO + .3, sweat: t > TODO, armUp: t > GR12 && t < 4.4 ? .7 : 0, bothArms: true, tilt: t > TODO && t < TODO + .2 ? -.1 : 0 });
  const hop = t > GUS ? Math.abs(Math.sin((t - GUS) * 7)) * 40 : 0;
  animal('dog', BX, FLk - hop, 1.0, 'blue', { t, look: -1, open: t > AZ && t < 8.5, joy: t > GUS + .2, armUp: t > AZ ? .8 : .2, bothArms: t > GUS, proud: t > AZ && t < GUS });
  if (t > GR12 && t < AZ - .1) bubble(GX + 160, 800, 560, [['"LO VI', K.ink], ['POR AHÍ…"', K.red]], prog(t, GR12, .3), -150);
  if (t > 3.8 && t < 6) { const k = prog(t, 3.8, 1.6); tumble(lerp(-150, 1250, k), FLk - 60 - Math.abs(Math.sin(k * 12)) * 60, 1, k * 14); }
  if (t > TODO && t < AZ) { for (let i = 0; i < 8; i++) { const k = prog(t, TODO + i * .06, .9); if (k > 0 && k < 1) { X.save(); X.translate(GX + Math.cos(i) * 300 * k, FLk - 300 - Math.sin(k * Math.PI) * 260 - i * 10); X.rotate(k * 6 + i); X.fillStyle = '#fff'; X.strokeStyle = K.ink; X.lineWidth = 4; rr(-36, -46, 72, 92, 6); X.fill(); X.stroke(); otext('CV', 0, -20, 26, '#2D5BFF'); X.restore(); } } pill(GX + 40, 1260, 'POSTULA A TODO', 52, K.red, '#fff', prog(t, TODO + .1, .3), -.06); }
  if (t > AZ && t < REM12) bubble(BX - 220, 740, 660, [['"LO VI EN SU PÁGINA', K.ink], ['DE EMPLEOS Y ME GUSTÓ', K.ink], ['EL PROYECTO"', '#1E88E5']], prog(t, AZ, .3), 200);
  if (t > GUS && t < GUS + .6) burst(BX, FLk - 250, prog(t, GUS, .6), K.gold, 12, 280);
  if (t > REM12) { const kb = prog(t, REM12 + .05, .35); if (kb > 0) { X.save(); X.translate(540, 1250); X.rotate(-.03); X.scale(eoBack(kb), eoBack(kb)); rr(-440, -125, 880, 250, 36); X.fillStyle = K.bg2; X.fill(); X.lineWidth = 8; X.strokeStyle = K.gold; X.stroke(); otext('MISMA PREGUNTA,', 0, -46, 84, '#fff'); otext('DISTINTO FINAL', 0, 56, 96, K.gold); X.restore(); } }
  subtitles(t, S.words, 1040, [[0, H12], [REM12 - .02, 99]]);
  endPanel(t, END12, K.bg2, K.gold);
};
WORLDS.v12.sfx = [[0, 'whoosh'], [.2, 'boing'], [.75, 'stamp'], [GR12, 'pop'], [3.8, 'roll'], [TODO, 'whoosh'], [TODO + .1, 'stamp'], [TODO + .4, 'sad'], [AZ, 'pop'], [GUS, 'ding'], [GUS + .05, 'levelup'], [REM12, 'stamp'], [END12, 'ding']];
WORLDS.v12c = makeCamWorld({ base: 'v12', TB: 99, DB: 1, freeze: false, kind: 'dog', col: 'blue', accent: K.gold, endReal: END12, trans: 'swipe2', transCol: K.bg2, transCol2: K.gold,
  defBg: [K.bg1, K.bg2, 'none', '#fff'], punch: [TODO + .1, GUS], bgPunch: [0, .75],
  SH: [[0, 540, 960, 1, 0, null, 0], [H12, 420, 1100, 1.12, .02, ['#5C6B7A', '#1A222B', 'none', '#fff'], .05], [AZ, 660, 1080, 1.1, -.02, ['#2F80C0', '#0B2A44', 'none', '#fff'], .05], [REM12, 540, 1050, .95, 0, ['#C9902A', '#3A2600', 'none', '#fff'], 0], [END12, 540, 960, 1, 0, null, 0]] });
WORLDS.v12c.sfx = WORLDS.v12c.sfx.filter(([t]) => t < 12.5);
})();
