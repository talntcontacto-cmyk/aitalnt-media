// Mundo v4 (3 dic 2026, E-30): "¿Cuánto tiempo piensas quedarte?" — michis gris vs naranjo, TREN DE JUGUETE que suma vagones
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, meter, tipCard, subtitles, logoSign, burst, pill, arrowTo, commentButtons, endPanel } = E;
const C = { ink: '#1B1F3B', red: '#E53935', grn: '#2ECC71', hl: '#FFD60A', sky: '#5BC0EB', or: '#FF7A00' };
// tiempos base (sin el quiebre)
const G1 = 2.93, G1b = 5.22, P1 = 6.5, Q = 8.62, N1 = 10.06, N1b = 11.4, N2 = 12.85, N3 = 15.49, CVL = 18.23, REM = 20.55, CMT = 22.40, END = 24.87;
const R = 1780; // nivel del riel
function rails(t, speed) {
  X.save(); X.fillStyle = '#7A5230'; X.fillRect(0, R - 6, 1080, 400);
  X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(0, R + 40, 1080, 360);
  const o = (t * speed) % 90; X.fillStyle = '#4E342E'; for (let x = -90; x < 1170; x += 90) rr(x - o, R + 6, 60, 22, 6), X.fill();
  X.fillStyle = '#B0BEC5'; X.fillRect(0, R - 4, 1080, 12); X.restore();
}
function wheel(x, y, r, a, col) { X.save(); X.translate(x, y); X.rotate(a); X.beginPath(); X.arc(0, 0, r, 0, 7); X.fillStyle = col; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); X.lineWidth = 6; for (let i = 0; i < 3; i++) { X.rotate(Math.PI / 3); X.beginPath(); X.moveTo(-r * .8, 0); X.lineTo(r * .8, 0); X.stroke(); } X.beginPath(); X.arc(0, 0, r * .22, 0, 7); X.fillStyle = '#111'; X.fill(); X.restore(); }
function puffs(x, y, t, n, on) {
  if (!on) return; X.save(); X.lineWidth = 5; X.strokeStyle = 'rgba(0,0,0,.35)';
  for (let i = 0; i < n; i++) { const k = ((t * .9 + i / n) % 1); const r = 26 + k * 70; X.globalAlpha = (1 - k) * .9; X.beginPath(); X.arc(x - k * 260 + Math.sin(i * 3 + t) * 20, y - k * 420, r, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke(); }
  X.restore();
}
// locomotora (x = centro, sobre el riel) con michi en la cabina
function loco(x, t, col, o) {
  const body = col === 'gray' ? '#8D99AE' : '#FF7A00', dark = col === 'gray' ? '#5C677D' : '#C1440E', s = o.s || 1;
  X.save(); X.translate(x, R); X.scale(s, s); X.translate(0, -(o.bob || 0)); X.lineWidth = 7; X.strokeStyle = '#111';
  puffs(165, -360, t, 5, o.puff !== false);
  // chasis
  rr(-235, -120, 480, 50, 12); X.fillStyle = '#333'; X.fill(); X.stroke();
  // caldera
  rr(-40, -270, 250, 160, 60); X.fillStyle = body; X.fill(); X.stroke();
  X.fillStyle = dark; for (const bx of [30, 110]) rr(bx, -272, 22, 164, 8), X.fill();
  // chimenea
  X.beginPath(); X.moveTo(140, -270); X.lineTo(130, -340); X.lineTo(200, -340); X.lineTo(190, -270); X.closePath(); X.fillStyle = '#333'; X.fill(); X.stroke();
  rr(115, -365, 100, 30, 10); X.fillStyle = '#333'; X.fill(); X.stroke();
  // farol
  X.beginPath(); X.arc(215, -200, 24, 0, 7); X.fillStyle = C.hl; X.fill(); X.stroke();
  // michi en la cabina
  animal('cat', -130, -120, .62, col, o.cat || { t });
  // cabina (pared delantera tapa las piernas)
  rr(-230, -260, 210, 150, 16); X.fillStyle = body; X.fill(); X.stroke();
  rr(-205, -238, 70, 60, 10); X.fillStyle = '#BDE0FE'; X.fill(); X.stroke();
  if (o.plate) { rr(-120, -220, 90, 80, 10); X.fillStyle = '#fff'; X.fill(); X.stroke(); otext(o.plate, -75, -180, 44, '#111'); }
  // ruedas
  const a = o.spin || 0;
  for (const wx of [-160, -20, 120]) wheel(wx, -55, 52, a, dark);
  X.lineWidth = 10; X.strokeStyle = '#555'; X.beginPath(); X.moveTo(-160 + Math.cos(a) * 30, -55 + Math.sin(a) * 30); X.lineTo(120 + Math.cos(a) * 30, -55 + Math.sin(a) * 30); X.stroke();
  // enganche trasero
  X.fillStyle = '#333'; X.fillRect(-270, -100, 40, 18);
  X.restore();
}
function wagon(x, t, l1, l2, col, o = {}) {
  const s = o.s || 1; X.save(); X.translate(x, R); X.scale(s, s); X.rotate(o.tilt || 0); X.lineWidth = 7; X.strokeStyle = '#111';
  rr(-118, -270, 236, 175, 18); X.fillStyle = col; X.fill(); X.stroke();
  rr(-104, -256, 208, 147, 12); X.fillStyle = 'rgba(255,255,255,.92)'; X.fill();
  const px = l1.length > 9 ? 40 : 52; otext(l1, 0, -213, px, '#111'); if (l2) otext(l2, 0, -153, l2.length > 10 ? 36 : 44, o.c2 || '#111');
  rr(-125, -100, 250, 26, 8); X.fillStyle = '#333'; X.fill(); X.stroke();
  for (const wx of [-70, 70]) wheel(wx, -46, 42, o.spin || 0, '#555');
  X.fillStyle = '#333'; X.fillRect(118, -95, 32, 14);
  X.restore();
}
// jefa de estación (la reclutadora) con paleta SIGA / ALTO
function chief(x, y, s, t, o) {
  X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 7; X.strokeStyle = '#111';
  rr(-95, -300, 190, 300, 60); X.fillStyle = '#2D5BFF'; X.fill(); X.stroke();
  X.fillStyle = C.hl; rr(-95, -230, 190, 26, 6); X.fill();
  X.save(); X.translate(0, -380); X.rotate(o.tilt || 0);
  X.beginPath(); X.arc(0, 0, 82, 0, 7); X.fillStyle = '#8D5524'; X.fill(); X.stroke();
  X.fillStyle = '#1b1b1f'; X.beginPath(); X.arc(0, -20, 84, Math.PI * .95, Math.PI * 2.05); X.fill();
  rr(-90, -88, 180, 40, 14); X.fillStyle = '#1D3557'; X.fill(); X.stroke(); rr(-40, -120, 80, 40, 10); X.fill(); X.stroke();
  for (const sd of [-1, 1]) { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(sd * 30, 10, 15, 18, 0, 0, 7); X.fill(); X.fillStyle = '#111'; X.beginPath(); X.arc(sd * 30 - 5, 12, 8, 0, 7); X.fill();
    if (o.brow) { X.lineWidth = 6; X.beginPath(); X.moveTo(sd * 18, -14 - (sd > 0 ? 14 : 0)); X.lineTo(sd * 46, -18 - (sd > 0 ? 14 : 0)); X.stroke(); } }
  X.lineWidth = 6; X.beginPath(); if (o.happy) X.arc(0, 38, 18, .2, Math.PI - .2); else { X.moveTo(-16, 46); X.lineTo(16, 46); } X.stroke();
  X.restore();
  // brazo + paleta
  const up = o.paddle ? 1 : 0; X.save(); X.translate(-80, -250); X.rotate(-.5 - up * .6); X.fillStyle = '#2D5BFF'; rr(-20, -160, 40, 170, 20); X.fill(); X.stroke();
  X.fillStyle = '#555'; X.fillRect(-6, -260, 12, 110);
  X.beginPath(); X.arc(0, -300, 78, 0, 7); X.fillStyle = o.paddle === 'SIGA' ? C.grn : C.red; X.fill(); X.lineWidth = 8; X.stroke();
  otext(o.paddle || 'ALTO', 0, -300, o.paddle === 'SIGA' ? 44 : 50, '#fff', '#111', 6); X.restore();
  if (o.mark) { rr(60, -560, 100, 96, 30); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.stroke(); otext(o.mark, 110, -510, 76, '#111'); }
  X.restore();
}
function bubble(x, y, w, lines, k, col = '#fff', tail = [-60, 1]) {
  if (k <= 0) return; const e = eoBack(k), h = 80 + lines.length * 72; X.save(); X.translate(x, y); X.scale(e, e); X.rotate(-.02);
  rr(-w / 2, -h / 2, w, h, 40); X.fillStyle = col; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke();
  X.beginPath(); X.moveTo(tail[0] - 30, h / 2 - 4); X.lineTo(tail[0] + 30, h / 2 - 4); X.lineTo(tail[0] - 40, h / 2 + 90); X.closePath(); X.fill(); X.stroke(); X.fillStyle = col; X.fillRect(tail[0] - 26, h / 2 - 12, 52, 12);
  lines.forEach(([s, c, px], i) => otext(s, 0, -h / 2 + 76 + i * 72, px || 60, c || '#111'));
  X.restore();
}
WORLDS.v4 = function (t, S) {
  E.background(t, '#5BC0EB', '#1D3557', 'dots', '#ffffff');
  // ---------- GANCHO: título grande y centrado, quieto ----------
  if (t < G1) {
    // tren que pasa detrás (movimiento desde el cuadro 0)
    rails(t, 260);
    const px = lerp(-300, 1500, (t / 2.9));
    X.save(); X.globalAlpha = .9; loco(px, t, 'orange', { s: .55, spin: t * 9, puff: true, cat: { t, look: 1 } }); X.restore();
    animal('cat', 290, 1890, 1.12, 'gray', { t, look: 1, headTilt: Math.sin(t * 2) * .05 });
    animal('cat', 790, 1890 - Math.abs(Math.sin(t * 4)) * 22, 1.12, 'orange', { t, look: -1, armUp: .3 });
    otext('TE PREGUNTAN:', 540, 430, 92, '#fff', '#111', 14);
    otext('¿CUÁNTO TIEMPO', 540, 585, 132, '#fff', '#111', 16);
    otext('PIENSAS', 540, 735, 132, '#fff', '#111', 16);
    otext('QUEDARTE?', 540, 950, 218, C.hl, '#111', 20);
    return;
  }
  const leaving = prog(t, REM + .3, 1.6); // el tren naranjo parte
  rails(t, t > REM + .3 ? 260 * leaving + 40 : 0);
  // ---------- MEDIDOR ----------
  const mv = t < N1b ? .05 : t < N2 ? .35 : t < N3 ? .65 : t < REM ? .9 : 1;
  meter(mv, mv >= 1 ? 'RESPUESTA COMPLETA ✓' : 'TU RESPUESTA ' + Math.round(mv * 100) + '%', mv >= 1 ? C.grn : C.hl);
  // ---------- jefa de estación ----------
  const paddle = t < G1b ? 'SIGA' : (t < 17.8 ? 'ALTO' : 'SIGA');
  const chiefMark = (t > G1b && t < 6.3) ? '!' : (t > 7.2 && t < 9.9) ? '?' : null;
  if (t < N1) chief(880, 1000, .55, t, { paddle: t < 3.3 ? null : paddle, mark: chiefMark, brow: t > 7.2 && t < 9.9, happy: t > 17.8, tilt: Math.sin(t * 1.4) * .04 });
  // ---------- EL GRIS ----------
  if (t < N1) {
    const out = ease(prog(t, Q + .1, 1.3)); // retrocede triste
    const gx = lerp(560, -700, out);
    const many = t > P1 ? Math.min(6, Math.floor((t - P1) / .2) + 1) : 0;
    for (let i = many; i >= 1; i--) wagon(gx - 300 - 250 * i, t, 'AÑO ' + (i + 1), i === many ? '…' : '', '#B0BEC5', { s: .9 });
    wagon(gx - 300, t, '1 AÑO', 'Y ME VOY', '#8D99AE', { s: .9, c2: C.red });
    loco(gx, t, 'gray', { s: .9, puff: t < G1b, spin: -out * 12, cat: { t, look: 1, sad: t > G1b, sweat: t > P1, open: (t > 3.2 && t < 5.1) || (t > 6.6 && t < 7.6) } });
    if (t < G1b + .15) bubble(380, 930, 620, [['«UN AÑO,', '#111', 62], ['MIENTRAS ENCUENTRO', '#111', 48], ['ALGO MEJOR»', C.red, 62]], prog(t, 3.2, .35));
    else if (t > P1 && t < Q) bubble(380, 930, 560, [['«¡TODA', '#111', 70], ['LA VIDA!»', C.red, 84]], prog(t, P1 + .15, .3));
    if (t > G1b + .1 && t < P1) pill(470, 1000, 'SU TREN NO SALE', 64, C.red, '#fff', prog(t, G1b + .2, .3), -.08);
    if (t > 7.75 && t < Q + .3) pill(430, 715, 'NADIE LE CREE', 70, C.red, '#fff', prog(t, 7.75, .3), .07);
    if (t > Q) { const k = prog(t, Q, .35); otext('¿Y ENTONCES?', 540, 820, 130, '#fff', '#111', 16 * clamp(k * 3)); if (k > 0) { X.save(); X.globalAlpha = clamp(k * 2); for (let i = 0; i < 3; i++) otext('?', 200 + i * 340, 960 + Math.sin(t * 6 + i) * 30, 150, C.hl, '#111', 14); X.restore(); } }
    // tarjetas
    if (t < P1) tipCard(t, G1 + .1, 'EL GRIS', '«UN AÑO, MIENTRAS…»', '#6E757E');
    else if (t < Q) tipCard(t, P1, 'EL GRIS', '«¡TODA LA VIDA!»', '#6E757E');
    else tipCard(t, Q, 'NI CORTO NI ETERNO', '¿QUÉ RESPONDES?', C.or);
  }
  // ---------- EL NARANJO ----------
  if (t > Q + .6) {
    const arrive = ease(prog(t, Q + .6, 1.1));
    const ox = lerp(1500, 860, arrive) + leaving * leaving * 1500;
    const spin = (1 - arrive) * 10 + leaving * leaving * 40 + (t > REM + .3 ? (t - REM) * 6 : 0);
    const cars = [[N1b, 'VARIOS AÑOS', 'Y CRECER', '#FFD166'], [N2, 'POR QUÉ', 'ESTE PUESTO', '#7DE2D1'], [N3, 'META AÑO 1', 'DEL AVISO', '#FF6FAE']];
    cars.forEach(([tc, a, b, c], i) => {
      if (t < tc) return; const k = ease(prog(t, tc, .55)); const tx = ox - 270 - 240 * i; const x = lerp(-300, tx, k);
      wagon(x, t, a, b, c, { s: .92, spin: spin + (1 - k) * 8 });
      if (k >= 1) burst(tx + 120, R - 90, prog(t, tc + .55, .5), C.hl, 10, 90);
    });
    loco(ox, t, 'orange', { s: .88, spin, puff: true, bob: t > REM ? Math.abs(Math.sin(t * 9)) * 6 : 0, cat: { t, look: 1, open: (t > N1 && t < 12.7) || (t > N2 && t < 15.3) || (t > N3 && t < 18.0), armUp: t > REM ? 1 : (t > N1b ? .5 : 0), bothArms: t > REM } });
    // globo de diálogo + flechas a la pieza nueva
    if (t > N1 && t < CVL) {
      if (t < N2) bubble(370, 930, 640, [['«QUIERO QUEDARME', '#111', 56], ['VARIOS AÑOS', C.or, 74], ['Y CRECER AQUÍ»', '#111', 56]], prog(t, N1 + .1, .35), '#fff', [180, 1]);
      else if (t < N3) bubble(370, 930, 640, [['«ESTE PUESTO', '#111', 58], ['ME ENSEÑA JUSTO', '#111', 58], ['LO QUE BUSCO»', C.or, 66]], prog(t, N2 + .05, .35), '#fff', [180, 1]);
      else bubble(370, 930, 640, [['«EN MI PRIMER AÑO', '#111', 54], ['QUIERO LOGRAR…»', C.or, 68], ['(UNA META DEL AVISO)', '#555', 42]], prog(t, N3 + .05, .35), '#fff', [180, 1]);
    }
    const lab = (t0, i, txt) => { if (t > t0 + .5 && t < t0 + 2.3) { const wx = ox - 270 - 240 * i; pill(wx, 1470 + Math.abs(Math.sin(t * 7)) * -14, txt, 44, C.hl, '#111', prog(t, t0 + .55, .3), -.05); } };
    lab(N1b, 0, 'PARTE 1'); lab(N2, 1, 'PARTE 2'); lab(N3, 2, 'PARTE 3');
    if (t < N1b) tipCard(t, N1, 'EL NARANJO', '«VARIOS AÑOS Y CRECER»', C.or);
    else if (t < N2) tipCard(t, N1b, 'PARTE 1', 'QUEDARTE Y CRECER', C.or);
    else if (t < N3) tipCard(t, N2, 'PARTE 2', 'POR QUÉ ESTE PUESTO', C.or);
    else if (t < CVL) tipCard(t, N3, 'PARTE 3', 'UNA META DEL AVISO', C.or);
    else if (t < REM) tipCard(t, CVL, 'ANTES DE POSTULAR', 'CV ORDENADO', '#2D5BFF');
  }
  // ---------- AITalnt en el andén ----------
  if (t > N1 && t < REM) {
    const big = ease(prog(t, CVL, .5));
    logoSign(lerp(770, 330, big), lerp(760, 900, big), lerp(.5, .78, big), prog(t, N1 + .2, .45));
    if (t > CVL + .4) {
      const k = eoBack(prog(t, CVL + .4, .4)); X.save(); X.translate(780, 880); X.rotate(.06); X.scale(k, k);
      rr(-150, -190, 300, 380, 16); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke();
      otext('CV', -90, -140, 52, '#2D5BFF'); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 6; i++) { rr(-120, -90 + i * 40, 240 - (i % 3) * 50, 18, 9); X.fill(); }
      const ck = prog(t, CVL + 1.1, .35); if (ck > 0) pill(0, 170, 'ORDENADO ✓', 40, C.grn, '#111', ck, -.06);
      X.restore();
    }
  }
  // ---------- REMATE ----------
  if (t > REM && t < CMT) {
    const kb = prog(t, REM + .1, .35);
    if (kb > 0) { X.save(); X.translate(540, 760); X.rotate(-.04); X.scale(eoBack(kb), eoBack(kb)); rr(-450, -140, 900, 280, 40); X.fillStyle = '#111'; X.fill(); X.lineWidth = 8; X.strokeStyle = C.hl; X.stroke(); otext('MISMA PREGUNTA,', 0, -50, 86, '#fff'); otext('DISTINTO FINAL', 0, 62, 100, C.hl); X.restore(); }
    burst(540, 760, prog(t, REM + .2, .8), C.hl, 16, 420);
  }
  subtitles(t, S.words, 1080, [[0, G1], [CMT - .05, 99]]);
  commentButtons(t, CMT, '¿YA LO SABÍAS?', 'META', 'AÑOS', C.or, '#2D5BFF');
  endPanel(t, END, '#1D3557', C.hl);
};
WORLDS.v4.sfx = [[0, 'choo'], [0.5, 'tick'], [1.0, 'tick'], [1.5, 'tick'], [2.0, 'tick'], [3.25, 'pop'], [G1b, 'stamp'], [5.4, 'sad'], [P1, 'stamp'], [6.7, 'clank'], [6.9, 'clank'], [7.1, 'clank'], [7.75, 'stamp'], [Q, 'stamp'], [Q + .2, 'sad'], [Q + .6, 'choo'],
  [N1 + .1, 'pop'], [N1b, 'whoosh'], [N1b + .5, 'clank'], [N1b + .55, 'levelup'], [N2, 'whoosh'], [N2 + .5, 'clank'], [N2 + .55, 'levelup'], [N3, 'whoosh'], [N3 + .5, 'clank'], [N3 + .55, 'levelup'],
  [CVL + .2, 'whoosh'], [CVL + .4, 'pop'], [CVL + 1.1, 'ding'], [REM, 'choo'], [REM + .1, 'stamp'], [REM + .3, 'levelup'], [CMT, 'whoosh'], [CMT + .3, 'pop'], [CMT + 1.0, 'pop'], [END, 'ding']];
const TB = 9.901, DB = 2.843;
WORLDS.v4c = makeCamWorld({
  base: 'v4', TB, DB, breakLine: 4, kind: 'cat', accent: C.hl, back: 'AHORA VIENE LA RESPUESTA', endReal: END + DB,
  defBg: ['#5BC0EB', '#1D3557', 'dots', '#ffffff'], punch: [G1b, P1, Q],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [G1, 520, 1200, 1.15, .02, ['#8D99AE', '#2B2D42', 'grid', '#ffffff'], .06],
    [G1b, 620, 1250, 1.2, -.04, ['#5E6B73', '#22292E', 'stripes', '#ffffff'], .05],
    [P1, 470, 1180, 1.1, .05, ['#FF5A5F', '#5A1414', 'stripes', '#ffffff'], .07],
    [Q, 540, 1100, 1.2, -.03, ['#FFD166', '#F77F00', 'rays', '#ffffff'], .06],
    [N1, 560, 1180, 1.12, 0, ['#B8F2E6', '#2A9D8F', 'dots', '#1B1F3B'], .06],
    [N1b, 470, 1300, 1.22, .03, ['#FFF5EC', '#FFD3A6', 'dots', '#FF7A00'], .05],
    [N2, 540, 1180, 1.05, -.03, ['#C6F432', '#4E7A00', 'rays', '#1B1F3B'], .06],
    [N3, 480, 1280, 1.18, .02, ['#4CC9F0', '#14213D', 'grid', '#ffffff'], .05],
    [CVL, 520, 1150, 1.12, 0, ['#FFFFFF', '#DDE6F5', 'dots', '#2D5BFF'], .03, (w, k, c) => ({ ...c, cx: lerp(470, 600, ease(clamp(k / 2))) })],
    [REM, 540, 960, 1.3, 0, ['#FFC145', '#FF7A00', 'rays', '#ffffff'], 0, (w, k, c) => ({ ...c, z: lerp(1.35, .97, ease(clamp(k / .7))) })],
    [CMT, 540, 960, 1, 0, null, 0]]
});
})();
