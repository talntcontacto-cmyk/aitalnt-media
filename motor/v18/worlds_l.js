// v13 (6 dic): "Presentando AITalnt" — video de marca de ~14 s. Un CV con patitas choca contra el filtro; AITalnt lo ordena y pasa.
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, logoSign, burst, pill, subtitles, endPanel } = E;
const B = { navy: '#0D1E38', blue: '#3B7BFA', gold: '#C9A03C', gold2: '#F2C14E', ink: '#14161c', red: '#E5484D', grn: '#2ECC71' };
const FLb = 1720, H13 = 1.9, FIL = 2.92, AFU = 5.0, AIT = 6.0, ORD = 6.9, PASE = 9.0, EXP = 10.13, END13 = 12.18;
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); }
function stage(t) { for (const [x, a] of [[300, .11], [780, .13]]) { const g = X.createLinearGradient(x, 0, x, FLb); g.addColorStop(0, `rgba(190,215,255,${a})`); g.addColorStop(1, 'rgba(190,215,255,0)'); X.fillStyle = g; X.beginPath(); X.moveTo(x - 40, -100); X.lineTo(x + 40, -100); X.lineTo(x + 330, FLb); X.lineTo(x - 330, FLb); X.closePath(); X.fill(); } const g = X.createLinearGradient(0, FLb, 0, FLb + 300); g.addColorStop(0, '#1B2D4D'); g.addColorStop(1, '#070D18'); X.fillStyle = g; X.fillRect(-500, FLb, 2100, 700); X.fillStyle = 'rgba(59,123,250,.5)'; X.fillRect(-500, FLb, 2100, 6); }
function gate(x, t, open, ok) { X.save(); X.lineWidth = 8; X.strokeStyle = B.ink; X.fillStyle = '#2A3B5C'; const ph = t < H13 ? 560 : 800; rr(x - 30, FLb - ph, 60, ph, 14); X.fill(); X.stroke(); rr(x + 260, FLb - ph, 60, ph, 14); X.fill(); X.stroke(); if (t >= H13) { rr(x - 60, FLb - 880, 410, 110, 20); X.fill(); X.stroke(); otext('FILTRO', x + 145, FLb - 825, 64, '#fff'); }
  const lc = ok ? B.grn : B.red; if (t >= H13) { X.fillStyle = lc; X.beginPath(); X.arc(x + 330, FLb - 920, 34, 0, 7); X.fill(); X.stroke(); X.globalAlpha = .25 + .15 * Math.sin(t * 10); X.beginPath(); X.arc(x + 330, FLb - 920, 60, 0, 7); X.fill(); X.globalAlpha = 1; }
  X.save(); X.translate(x + 20, FLb - 300); X.rotate(-open * 1.45); X.fillStyle = '#fff'; rr(0, -22, 270, 44, 18); X.fill(); X.stroke(); for (let i = 0; i < 4; i++) { X.fillStyle = lc; X.fillRect(20 + i * 65, -22, 30, 44); } X.restore(); X.restore(); }
// CV con patitas: neat 0 = desordenado, 1 = ordenado
function cvGuy(x, y, s, t, o = {}) { const nt = o.neat || 0; X.save(); X.translate(x, y); X.rotate(o.rot || 0); const sq = o.sq || 0; X.scale(s * (1 + sq * .5), s * (1 - sq)); X.lineWidth = 7; X.strokeStyle = B.ink;
  const step = o.walk ? Math.sin(t * 16) : 0; X.fillStyle = B.ink; for (const sd of [-1, 1]) { X.save(); X.translate(sd * 45, -20); X.rotate(sd * step * .4); rr(-12, 0, 24, 60, 12); X.fill(); X.restore(); }
  X.fillStyle = '#fff'; rr(-120, -330, 240, 310, 18); X.fill(); X.stroke();
  X.fillStyle = lerp(0, 1, nt) > .5 ? B.blue : '#B8C0CC'; rr(-95, -300, 120, 26, 8); X.fill(); otext('CV', 70, -287, 40, nt > .5 ? B.blue : '#8A93A1');
  for (let i = 0; i < 5; i++) { const mx = (1 - nt) * Math.sin(i * 2.3 + 1) * 30, rot = (1 - nt) * Math.sin(i * 1.7) * .25; X.save(); X.translate(-95 + mx, -180 + i * 34); X.rotate(rot); X.fillStyle = nt > .5 && i === 0 ? B.gold : '#C9D3E6'; rr(0, -8, 190 - (i % 2) * 50, 16, 8); X.fill(); X.restore(); }
  // cara
  for (const sd of [-1, 1]) { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(sd * 34, -228, 18, o.dizzy ? 8 : 20, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = B.ink; if (o.dizzy) { X.lineWidth = 5; X.beginPath(); X.moveTo(sd * 34 - 10, -236); X.lineTo(sd * 34 + 10, -220); X.moveTo(sd * 34 + 10, -236); X.lineTo(sd * 34 - 10, -220); X.stroke(); } else { X.beginPath(); X.arc(sd * 34 + (o.look || 0) * 6, -226, 8, 0, 7); X.fill(); } }
  X.lineWidth = 6; X.beginPath(); if (o.happy) X.arc(0, -205, 20, .2, Math.PI - .2); else if (o.sad) X.arc(0, -180, 16, Math.PI * 1.15, Math.PI * 1.85); else X.arc(0, -200, 12, 0, 7); X.stroke();
  if (nt > .9) { X.fillStyle = B.gold2; X.beginPath(); X.moveTo(0, -150); X.lineTo(-34, -168); X.lineTo(-34, -132); X.closePath(); X.moveTo(0, -150); X.lineTo(34, -168); X.lineTo(34, -132); X.closePath(); X.fill(); X.lineWidth = 4; X.stroke(); }
  X.restore(); }
function shadow(x, w) { X.save(); X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(x, FLb + 6, w, w * .16, 0, 0, 7); X.fill(); X.restore(); }
WORLDS.v13 = function (t, S) {
  if (window.UIQ) window.UIQ.unshift(() => { const v = X.createRadialGradient(540, 900, 600, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920); });
  E.background(t, '#16305A', B.navy, 'none', '#fff'); stage(t);
  const GX = 560;
  const open = ease(prog(t, PASE - .3, .4)); const ok = t > PASE - .3;
  // ---------- CV ----------
  let x, y = FLb, o = { walk: false };
  if (t < 1.0) { const k = prog(t, 0, .3); if (t < .3) { x = lerp(150, 470, k); o = { walk: true, look: 1 }; } else { const b = prog(t, .3, .7); x = lerp(470, 220, ease(b)); y = FLb - Math.sin(b * Math.PI) * 220; o = { rot: -b * 6.28, dizzy: true, sq: t < .4 ? .2 : 0 }; } }
  else if (t < FIL) { x = 220; o = { dizzy: t < 1.6, sad: t > 1.6, look: 1, sq: t < 1.15 ? .2 * (1 - prog(t, 1.0, .15)) : 0 }; }
  else if (t < AFU) { const k = prog(t, FIL, .9); x = lerp(220, 440, ease(k)); o = { walk: k < 1, look: 1 }; if (t > 4.2) { const b = prog(t, 4.2, .8); x = lerp(440, -300, ease(b)); y = FLb - Math.sin(b * Math.PI) * 400; o = { rot: -b * 8, dizzy: true }; } }
  else if (t < AIT) { x = -400; }
  else if (t < PASE - .1) { const k = prog(t, AIT, .5); x = lerp(-200, 300, ease(k)); y = FLb - (k < 1 ? Math.sin(k * Math.PI) * 120 : 0); o = { walk: k < 1, look: 1, neat: ease(prog(t, ORD, 1.2)), happy: t > ORD + 1.2, sq: t > ORD + 1.2 && t < ORD + 1.4 ? .15 : 0 }; }
  else { const k = prog(t, PASE - .1, 1.2); x = lerp(300, 1000, ease(k)); o = { walk: k < 1, look: 1, neat: 1, happy: true }; y = FLb - Math.abs(Math.sin(k * 9)) * 30; }
  // filtro (detrás del CV cuando pasa)
  gate(GX, t, open, ok);
  if (x > -350) { shadow(x, 110); cvGuy(x, y, t < H13 ? 1.35 : 1.3, t, o); }
  if (t > .3 && t < .9) burst(470, FLb - 200, prog(t, .3, .6), B.red, 10, 220);
  // escáner rojo + sello X
  if (t > 3.4 && t < 4.3) { const k = prog(t, 3.4, .8); X.save(); X.fillStyle = 'rgba(229,72,77,.25)'; X.fillRect(GX - 40, FLb - 480 + k * 440, 380, 26); X.restore(); }
  if (t > 4.0 && t < 4.9) pill(GX + 140, FLb - 1010, '✕ NO PASA', 60, B.red, '#fff', prog(t, 4.0, .25), -.06);
  // AITalnt: cartel con el logo cae y ordena el CV con destellos dorados
  if (t > AIT - .2 && t < EXP) { logoSign(300, lerp(-300, 760, ease(prog(t, AIT - .2, .45))), .75, 1); }
  if (t > ORD && t < ORD + 1.3) for (let i = 0; i < 6; i++) { const k = prog(t, ORD + i * .15, .5); if (k > 0 && k < 1) { X.save(); X.globalAlpha = 1 - k; X.strokeStyle = B.gold2; X.lineWidth = 8; X.beginPath(); X.moveTo(300 + Math.cos(i) * 60 * k, 900 + k * 500); X.lineTo(300 + Math.cos(i) * 60 * k, 960 + k * 500); X.stroke(); X.restore(); } }
  if (t > ORD + 1.2 && t < ORD + 1.8) burst(300, FLb - 180, prog(t, ORD + 1.2, .6), B.gold2, 12, 260);
  if (t > PASE && t < EXP) pill(GX + 145, FLb - 1010, '✓ PASA', 64, B.grn, '#111', prog(t, PASE, .25), .05);
  // ---------- GANCHO: título quieto ----------
  if (t < H13) { otext('¿POSTULAS', 540, 470, 140, '#fff', '#111', 16); ftext('Y NO TE', 540, 640, 120, 900, '#fff', '#111', 14); ftext('LLAMAN?', 540, 850, 240, 940, B.gold2, '#111', 22); }
  // ---------- eslogan ----------
  if (t > EXP) { const kb = prog(t, EXP, .35); X.save(); X.translate(540, 760); X.rotate(-.02); X.scale(eoBack(kb), eoBack(kb)); rr(-460, -150, 920, 300, 40); X.fillStyle = B.navy; X.fill(); X.lineWidth = 8; X.strokeStyle = B.gold2; X.stroke(); otext('TU EXPERIENCIA,', 0, -50, 88, '#fff'); otext('MEJOR ORGANIZADA', 0, 60, 92, B.gold2); X.restore(); }
  subtitles(t, S.words, 1040, [[0, H13], [EXP - .02, 99]]);
  endPanel(t, END13, B.navy, B.gold2);
};
WORLDS.v13.sfx = [[0, 'whoosh'], [.3, 'stamp'], [.33, 'boing'], [1.0, 'pop'], [FIL, 'whoosh'], [3.4, 'scan'], [4.0, 'stamp'], [4.2, 'boing'], [AIT - .2, 'whoosh'], [AIT + .25, 'clank'], [ORD, 'scratch'], [ORD + 1.2, 'levelup'], [PASE - .3, 'ding'], [PASE, 'pop'], [EXP, 'stamp'], [END13, 'ding']];
WORLDS.v13c = makeCamWorld({ base: 'v13', TB: 99, DB: 1, freeze: false, kind: 'penguin', col: 'blue', accent: B.gold2, endReal: END13, trans: 'swipe2', transCol: B.navy, transCol2: B.gold2,
  defBg: ['#16305A', B.navy, 'none', '#fff'], punch: [4.0, ORD + 1.2], bgPunch: [0, .3],
  SH: [[0, 540, 960, 1, 0, null, 0], [H13, 560, 1180, 1.12, .02, ['#3A2440', '#120A16', 'none', '#fff'], .05], [AIT - .2, 480, 1080, 1.05, -.02, ['#16305A', B.navy, 'none', '#fff'], .04], [PASE - .4, 640, 1150, 1.1, .02, ['#1E5A4A', '#08201A', 'none', '#fff'], .05], [EXP, 540, 960, 1, 0, ['#16305A', B.navy, 'none', '#fff'], 0], [END13, 540, 960, 1, 0, null, 0]] });
WORLDS.v13c.sfx = WORLDS.v13c.sfx.filter(([t]) => t < 14);
})();
