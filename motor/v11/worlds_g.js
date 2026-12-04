// Mundos v11 (4 dic 2026)
// v5: E-30 "¿Tienes otras entrevistas en curso?" — pingüinos gris vs naranjo, COHETE POR ETAPAS (cada parte de la respuesta es una etapa)
// v6: E-31 cadena "licencia clase B en el CV" — perro naranjo en auto frente a un PEAJE que solo se abre cuando el CV calza con el aviso
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, meter, tipCard, subtitles, logoSign, burst, pill, arrowTo, commentButtons, endPanel, LOGO } = E;
const C = { ink: '#14102B', red: '#E53935', grn: '#2ECC71', hl: '#FFD60A', or: '#FF7A00', blue: '#2D5BFF', lila: '#7B4DFF' };
// texto que se achica hasta caber en maxW
function ftext(s, x, y, px, maxW, fill, stroke = '#111', lw = 0) { const w = tw(s, px); const p = w > maxW ? px * maxW / w : px; otext(s, x, y, p, fill, stroke, lw * p / px); return p; }
function bubble(x, y, w, lines, k, col = '#fff', tail = [-60, 1]) {
  if (k <= 0) return; const e = eoBack(k), h = 70 + lines.length * 70; X.save(); X.translate(x, y); X.scale(e, e); X.rotate(-.02);
  rr(-w / 2, -h / 2, w, h, 40); X.fillStyle = col; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke();
  X.beginPath(); X.moveTo(tail[0] - 30, h / 2 - 4); X.lineTo(tail[0] + 30, h / 2 - 4); X.lineTo(tail[0] + tail[1] * 40, h / 2 + 80); X.closePath(); X.fill(); X.stroke(); X.fillStyle = col; X.fillRect(tail[0] - 26, h / 2 - 12, 52, 12);
  lines.forEach(([s, c, px], i) => ftext(s, 0, -h / 2 + 70 + i * 70, px || 58, w - 50, c || '#111'));
  X.restore();
}
function smoke(x, y, t, t0, n = 7, spread = 200, col = '#fff') {
  const k = t - t0; if (k < 0 || k > 2.2) return; X.save(); X.lineWidth = 5; X.strokeStyle = 'rgba(0,0,0,.3)';
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + i; const d = spread * (1 - Math.exp(-k * 2.5)) * (.5 + (i % 3) * .25); const r = 40 + k * 40 + (i % 2) * 20; X.globalAlpha = clamp(1 - k / 2.2) * .95; X.beginPath(); X.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .6 - k * 80, r, 0, 7); X.fillStyle = col; X.fill(); X.stroke(); }
  X.restore();
}
function flame(x, y, t, s) { X.save(); X.translate(x, y); X.scale(s, s * (1 + .25 * Math.sin(t * 40))); X.beginPath(); X.moveTo(-50, 0); X.quadraticCurveTo(0, 260, 50, 0); X.closePath(); X.fillStyle = '#FF7A00'; X.fill(); X.beginPath(); X.moveTo(-28, 0); X.quadraticCurveTo(0, 160, 28, 0); X.closePath(); X.fillStyle = C.hl; X.fill(); X.restore(); }

// ===================== v5: COHETE POR ETAPAS =====================
const G1 = 3.30, L2 = 5.82, BOOM = 7.35, Q = 8.093, N1 = 9.509, N2 = 12.26, TB5 = 14.552, N3 = 16.042, CVL = 18.826, REM = 21.88, CMT = 23.912, END = 26.731;
const GR = 1760; // suelo
function ground5(t) { X.save(); X.fillStyle = '#3A3F58'; X.fillRect(-400, GR, 1880, 600); X.fillStyle = C.hl; for (let x = -400; x < 1480; x += 160) rr(x + ((t * 30) % 160) * 0, GR + 30, 90, 16, 8), X.fill(); X.restore(); }
// cohete: stages = [[texto, color, k]] de abajo hacia arriba; nose = [texto|null, k]
function rocket(x, base, t, stages, o = {}) {
  X.save(); X.translate(x + (o.shake ? Math.sin(t * 60) * 6 * o.shake : 0), base - (o.lift || 0)); X.rotate(o.tilt || 0); X.scale(o.s || 1, o.s || 1); X.lineWidth = 8; X.strokeStyle = '#111';
  if (o.fire) flame(0, -10, t, o.fire);
  // aletas y tobera
  X.fillStyle = o.fin || C.red; for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 130, -60); X.lineTo(sd * 200, 0); X.lineTo(sd * 130, -10); X.closePath(); X.fill(); X.stroke(); }
  rr(-80, -60, 160, 60, 10); X.fillStyle = '#555'; X.fill(); X.stroke();
  let y = -60; const SH = 120;
  for (const [txt, col, k] of stages) {
    if (k <= 0) continue; const drop = (1 - ease(k)) * -700; X.save(); X.translate(0, drop);
    rr(-150, y - SH, 300, SH, 14); X.fillStyle = col; X.fill(); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.9)'; rr(-130, y - SH + 18, 260, SH - 36, 10); X.fill();
    ftext(txt, 0, y - SH / 2 + 2, 50, 240, '#111'); X.restore(); y -= SH;
  }
  const nk = o.nose === undefined ? 1 : o.nose; if (nk > 0) {
    const drop = (1 - ease(nk)) * -700; X.save(); X.translate(0, drop);
    X.beginPath(); X.moveTo(-150, y); X.quadraticCurveTo(-120, y - 150, 0, y - 230); X.quadraticCurveTo(120, y - 150, 150, y); X.closePath(); X.fillStyle = o.noseCol || '#fff'; X.fill(); X.stroke();
    X.beginPath(); X.arc(0, y - 95, 42, 0, 7); X.fillStyle = '#BDE0FE'; X.fill(); X.stroke();
    if (o.noseTxt) pill(0, y - 30, o.noseTxt, 34, C.hl, '#111', 1);
    X.restore();
  }
  X.restore();
}
function tower(x, t) { X.save(); X.strokeStyle = '#B23A48'; X.lineWidth = 14; X.beginPath(); X.moveTo(x - 50, GR); X.lineTo(x - 50, 1080); X.moveTo(x + 50, GR); X.lineTo(x + 50, 1080); X.stroke(); X.lineWidth = 8; for (let y = GR; y > 1100; y -= 110) { X.beginPath(); X.moveTo(x - 50, y); X.lineTo(x + 50, y - 110); X.moveTo(x + 50, y); X.lineTo(x - 50, y - 110); X.stroke(); } X.restore(); }
WORLDS.v5 = function (t, S) {
  E.background(t, '#7B4DFF', '#14102B', 'dots', '#ffffff');
  // ---------- GANCHO: título grande centrado y quieto; acción fuerte debajo desde el cuadro 0 ----------
  if (t < G1) {
    ground5(t);
    for (let i = 0; i < 9; i++) { const tx = -60 + i * 150; const t0 = (tx + 120) / 1720; const k = t - t0; if (k > 0 && k < .9) { X.save(); X.globalAlpha = .75 * (1 - k / .9); X.fillStyle = '#fff'; X.beginPath(); X.arc(tx, 1600 + Math.sin(i) * 20 - k * 60, 26 + k * 30, 0, 7); X.fill(); X.restore(); } }
    // pingüino gris entra deslizándose de guata desde la izquierda
    const sl = clamp(t / .75); const gx = lerp(-160, 290, ease(sl)); const stand = clamp((t - .75) / .25);
    if (stand < 1) animal('penguin', gx, 1835 - 120 * (1 - stand), 1.0, 'gray', { t, tilt: -1.45 * (1 - stand), look: 1 });
    else animal('penguin', 290, 1880, 1.05, 'gray', { t, look: 1, sweat: t > 1.6, headTilt: Math.sin(t * 2) * .05 });
    // pingüino naranjo salta desde abajo
    const jy = t < .55 ? lerp(2260, 1500, Math.sin(clamp(t / .55) * Math.PI / 2)) : t < .95 ? lerp(1500, 1880, Math.pow(clamp((t - .55) / .4), 2)) : 1880;
    const sq = t > .95 && t < 1.25 ? .22 * Math.sin((t - .95) / .3 * Math.PI) : 0;
    animal('penguin', 790, jy - (t > 1.3 ? Math.abs(Math.sin(t * 4)) * 18 : 0), 1.05, 'orange', { t, look: -1, armUp: t < .95 ? 1 : .35, bothArms: t < .95, squash: sq, scarf: true });
    // cohete grande cruza por delante de los personajes
    const rx = lerp(-120, 1600, clamp(t / 1.0));
    if (t < 1.05) { X.save(); X.translate(rx, 1600); X.rotate(Math.PI / 2 - .12); rocket(0, 0, t, [['', '#FF6FAE', 1]], { fire: 1.1, nose: 1, noseCol: '#fff', fin: C.hl }); X.restore(); }
    otext('TE PREGUNTAN:', 540, 430, 84, '#fff', '#111', 14);
    otext('¿TIENES OTRAS', 540, 570, 128, '#fff', '#111', 16);
    ftext('ENTREVISTAS', 540, 760, 230, 930, C.hl, '#111', 22);
    otext('EN CURSO?', 540, 965, 150, '#fff', '#111', 18);
    return;
  }
  ground5(t);
  // medidor de despegue
  const mv = t < N1 ? .04 : t < N2 ? .33 : t < N3 ? .62 : t < REM ? .9 : 1;
  meter(mv, mv >= 1 ? '¡DESPEGÓ! RESPUESTA COMPLETA' : 'DESPEGUE ' + Math.round(mv * 100) + '%', mv >= 1 ? C.grn : C.hl);
  // ---------- EL GRIS ----------
  if (t < N1 + .3) {
    const gone = ease(prog(t, Q + .3, 1.0)); const off = -900 * gone;
    X.save(); X.translate(off, 0);
    const boomK = t - BOOM;
    if (boomK < 0) {
      const st = [['NO, NINGUNA', '#8D99AE', 1]]; if (t > L2 + .2) st.push(['EMPRESA X  $$$', '#B0BEC5', prog(t, L2 + .2, .45)]);
      if (t > 4.4 && t < 5.8) smoke(430, GR + 30, t, 4.4, 6, 150, '#ddd');
      rocket(430, GR, t, st, { s: .75, shake: t > 4.2 ? 1 : 0, fire: t > 4.2 && t < 5.4 ? .35 + .15 * Math.sin(t * 25) : 0, fin: '#6E757E', noseCol: '#D5D9DE', lift: t > 4.2 && t < 5.4 ? Math.abs(Math.sin(t * 9)) * 14 : 0 });
    } else {
      // explosión
      burst(430, 1500, clamp(boomK / .7), '#FF7A00', 16, 380); burst(430, 1500, clamp((boomK - .1) / .7), C.hl, 12, 260);
      smoke(430, 1520, t, BOOM, 9, 300, '#9aa');
      for (let i = 0; i < 5; i++) { const a = -1.2 - i * .3; const d = boomK * 900; X.save(); X.translate(430 + Math.cos(a) * d * (i % 2 ? 1 : -1), 1500 - Math.sin(-a) * d + boomK * boomK * 900); X.rotate(boomK * (4 + i)); rr(-50, -30, 100, 60, 10); X.fillStyle = i % 2 ? '#8D99AE' : '#B0BEC5'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); X.restore(); }
      X.save(); X.globalAlpha = .55; X.fillStyle = '#333'; X.beginPath(); X.ellipse(430, GR + 10, 220, 40, 0, 0, 7); X.fill(); X.restore();
    }
    animal('penguin', 150, 1880, .78, 'gray', { t, look: 1, sad: t > 4.6, sweat: t > L2, open: (t > 3.4 && t < 4.3) || (t > 5.9 && t < 7.2), tilt: boomK > 0 && boomK < .4 ? -.3 : 0, squash: boomK > 0 && boomK < .3 ? .2 : 0 });
    if (boomK > 0) { X.save(); X.globalAlpha = .35; X.fillStyle = '#222'; X.beginPath(); X.ellipse(150, 1700, 80, 70, 0, 0, 7); X.fill(); X.restore(); }
    if (t < L2) bubble(330, 880, 560, [['«NO, NINGUNA»', '#111', 72]], prog(t, 3.4, .3), '#fff', [-150, -1]);
    else if (t < BOOM + .2) bubble(400, 860, 700, [['«EN EMPRESA X Y EN Y…', '#111', 52], ['¡ME PAGAN MÁS!»', C.red, 70]], prog(t, L2 + .1, .3), '#fff', [-220, -1]);
    if (t > 4.15 && t < L2) pill(560, 1120, 'NO DESPEGA', 70, C.red, '#fff', prog(t, 4.15, .3), -.07);
    if (t > 3.9 && t < L2) pill(640, 740, 'MENTIRA', 60, '#111', C.hl, prog(t, 3.9, .3), .12);
    if (boomK > .1 && t < Q) pill(560, 1110, '¡BUM!', 110, C.or, '#fff', prog(t, BOOM + .1, .3), .06);
    X.restore();
    if (t < L2) tipCard(t, G1 + .05, 'EL GRIS', 'MIENTE', '#6E757E');
    else if (t < Q) tipCard(t, L2, 'EL GRIS CUENTA TODO', 'EMPRESAS Y SUELDOS', '#6E757E');
    else if (t < N1) tipCard(t, Q, 'NI MENTIR NI CONTAR TODO', '¿QUÉ RESPONDES?', C.lila);
    if (t > Q && t < N1) { const k = prog(t, Q, .3); X.save(); X.globalAlpha = clamp(k * 2) * (1 - prog(t, N1 - .15, .15)); otext('¿Y ENTONCES?', 540, 820, 130, '#fff', '#111', 16); for (let i = 0; i < 3; i++) otext('?', 200 + i * 340, 960 + Math.sin(t * 6 + i) * 30, 140, C.hl, '#111', 14); X.restore(); }
  }
  // ---------- EL NARANJO ----------
  if (t > Q + .5) {
    const arrive = ease(prog(t, Q + .5, .9));
    const px = lerp(1400, 0, arrive); X.save(); X.translate(px, 0);
    tower(930, t);
    const launch = t > REM + .2 ? Math.pow(t - REM - .2, 2) * 900 : 0;
    const shake = t > REM - .3 && t < REM + .4 ? 1 : 0;
    rocket(680, GR, t, [['LA VERDAD', '#FFD166', prog(t, N1 + .25, .5)], ['SIN NOMBRES', '#7DE2D1', prog(t, N2 + .4, .5)]],
      { s: .75, nose: prog(t, N3 + .3, .5), noseTxt: t > N3 + .8 ? 'POR QUÉ AQUÍ' : null, noseCol: '#FF8A1F', fin: C.lila, fire: t > REM - .3 ? 1.2 : 0, lift: launch, shake });
    if (t > REM - .3) smoke(680, GR - 10, t, REM - .2, 10, 380, '#fff');
    [[N1 + .75, GR - 90], [N2 + .9, GR - 180], [N3 + .8, GR - 296]].forEach(([t0, y]) => { if (t > t0 && t < t0 + .7) burst(680, y, prog(t, t0, .6), C.hl, 10, 170); });
    const jump = t > REM ? Math.abs(Math.sin((t - REM) * 7)) * 50 : 0;
    animal('penguin', 300, 1880 - jump, .82, 'orange', { t, look: 1, scarf: true, open: (t > N1 && t < 12.0) || (t > N2 && t < 14.3) || (t > N3 && t < 18.6), armUp: t > REM ? 1 : (t > N1 ? .45 : 0), bothArms: t > REM });
    X.restore();
    // globos + flechas a la etapa nueva
    if (t > N1 && t < TB5) {
      if (t < N2) bubble(420, 900, 720, [['«SÍ, ESTOY EN', '#111', 62], ['OTROS PROCESOS»', C.or, 72]], prog(t, N1 + .1, .3), '#fff', [-140, -1]);
      else bubble(420, 900, 720, [['«PREFIERO NO', '#111', 62], ['DAR NOMBRES»', C.or, 76]], prog(t, N2 + .1, .3), '#fff', [-140, -1]);
    }
    if (t > N3 && t < CVL) bubble(420, 860, 760, [['«ESTE ES EL QUE', '#111', 58], ['MÁS ME INTERESA,', C.or, 66], ['PORQUE…»', '#111', 58]], prog(t, N3 + .1, .3), '#fff', [-140, -1]);
    const lab = (t0, y, txt) => { if (t > t0 + .6 && t < t0 + 2.6) { const k = prog(t, t0 + .6, .3); pill(450, y + Math.sin(t * 8) * 6, txt, 44, C.hl, '#111', k, -.05); arrowTo(530, y, 575, y, C.hl, k); } };
    lab(N1, GR - 90, 'ETAPA 1'); lab(N2, GR - 180, 'ETAPA 2'); lab(N3, GR - 296, 'ETAPA 3');
    if (t < N2) tipCard(t, N1, 'ETAPA 1', 'LA VERDAD, SIN DRAMA', C.or);
    else if (t < N3) tipCard(t, N2, 'ETAPA 2', 'SIN NOMBRES DE EMPRESAS', C.or);
    else if (t < CVL) tipCard(t, N3, 'ETAPA 3', 'POR QUÉ ESTE PUESTO', C.or);
    else if (t < REM) tipCard(t, CVL, 'PARA LLEGAR A MÁS ENTREVISTAS', 'CV ORDENADO', C.blue);
  }
  // ---------- AITalnt en la torre de lanzamiento ----------
  if (t > N2 - .2 && t < REM) {
    const big = ease(prog(t, CVL, .5));
    logoSign(lerp(880, 330, big), lerp(1000, 860, big), lerp(.48, .78, big), prog(t, N2, .45));
    if (t > CVL + .4) {
      const k = eoBack(prog(t, CVL + .4, .4)); X.save(); X.translate(800, 820); X.rotate(.06); X.scale(k, k);
      rr(-150, -190, 300, 380, 16); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke();
      otext('CV', -90, -140, 52, C.blue); X.fillStyle = '#C9D3E6'; for (let i = 0; i < 6; i++) { rr(-120, -90 + i * 40, 240 - (i % 3) * 50, 18, 9); X.fill(); }
      const ck = prog(t, CVL + 1.1, .35); if (ck > 0) pill(0, 170, 'ORDENADO ✓', 40, C.grn, '#111', ck, -.06);
      X.restore();
    }
  }
  // ---------- REMATE ----------
  if (t > REM && t < CMT) {
    const kb = prog(t, REM + .05, .35);
    if (kb > 0) { X.save(); X.translate(540, 700); X.rotate(-.04); X.scale(eoBack(kb), eoBack(kb)); rr(-450, -140, 900, 280, 40); X.fillStyle = '#111'; X.fill(); X.lineWidth = 8; X.strokeStyle = C.hl; X.stroke(); otext('MISMA PREGUNTA,', 0, -50, 86, '#fff'); otext('DISTINTO FINAL', 0, 62, 100, C.hl); X.restore(); }
    burst(540, 700, prog(t, REM + .15, .8), C.hl, 16, 420);
  }
  subtitles(t, S.words, 1040, [[0, G1], [REM - .02, 99]]);
  commentButtons(t, CMT, '¿YA LO SABÍAS?', 'VERDAD', 'PROCESOS', C.or, C.lila);
  endPanel(t, END, '#14102B', C.hl);
};
WORLDS.v5.sfx = [[0, 'launch'], [0.02, 'whoosh'], [0.5, 'boing'], [0.95, 'pop'], [1.5, 'tick'], [2.0, 'tick'], [2.5, 'tick'], [3.45, 'pop'], [3.9, 'stamp'], [4.2, 'sputter'], [4.6, 'sad'], [L2, 'stamp'], [L2 + .25, 'clank'], [BOOM, 'boom'], [Q, 'stamp'], [Q + .5, 'whoosh'],
  [N1 + .1, 'pop'], [N1 + .7, 'clank'], [N1 + .75, 'levelup'], [N2 + .85, 'clank'], [N2 + .9, 'levelup'], [N3 + .75, 'clank'], [N3 + .8, 'levelup'],
  [N2, 'pop'], [CVL + .2, 'whoosh'], [CVL + .4, 'pop'], [CVL + 1.1, 'ding'], [REM - .3, 'launch'], [REM + .1, 'stamp'], [REM + .3, 'levelup'], [CMT, 'whoosh'], [CMT + .3, 'pop'], [CMT + 1.0, 'pop'], [END, 'ding']];
WORLDS.v5c = makeCamWorld({
  base: 'v5', TB: TB5, DB: 1.33, freeze: false, kind: 'penguin', scarf: true, accent: C.hl, endReal: END,
  defBg: ['#7B4DFF', '#14102B', 'dots', '#ffffff'], punch: [L2, BOOM, Q, N2], bgPunch: [0, BOOM],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [G1, 420, 1200, 1.15, .03, ['#8D99AE', '#2B2D42', 'grid', '#ffffff'], .06],
    [L2, 470, 1180, 1.12, -.05, ['#FF5A5F', '#5A1414', 'stripes', '#ffffff'], .06],
    [Q, 540, 1150, 1.05, .03, ['#FFD166', '#F77F00', 'rays', '#ffffff'], .05],
    [N1, 560, 1200, 1.12, -.03, ['#C6F432', '#4E7A00', 'dots', '#14102B'], .05],
    [N2, 600, 1180, 1.06, .04, ['#4CC9F0', '#14213D', 'grid', '#ffffff'], .05],
    [N3, 540, 1150, 1.08, -.02, ['#FFF3E6', '#FFD3A6', 'dots', '#FF7A00'], .04],
    [CVL, 540, 1050, 1.1, 0, ['#FFFFFF', '#DDE6F5', 'dots', '#2D5BFF'], .03, (w, k, c) => ({ ...c, cx: lerp(480, 600, ease(clamp(k / 2.5))) })],
    [REM, 600, 1150, 1.0, 0, ['#FF6FAE', '#7B4DFF', 'rays', '#ffffff'], 0, (w, k, c) => ({ ...c, cy: lerp(1150, 700, ease(clamp(k / 1.6))), z: lerp(1.2, .95, ease(clamp(k / .8))) })],
    [CMT, 540, 960, 1, 0, null, 0]]
});

// ===================== v6: PEAJE DEL AVISO (cadena Pero → Entonces) =====================
const H1 = 2.96, P1 = 4.94, E2 = 6.38, P2 = 10.06, E3 = 12.74, TB6 = 14.961, P3 = 16.48, E4 = 17.86, LIS = 19.78, CMT6 = 22.128, END6 = 25.218;
const RD = 1760;
function road(t, sp) { X.save(); X.fillStyle = '#2F3542'; X.fillRect(-400, RD - 40, 1880, 700); X.fillStyle = '#fff'; const o = (t * sp) % 220; for (let x = -400; x < 1500; x += 220) rr(x - o, RD + 60, 120, 18, 9), X.fill(); X.fillStyle = '#7BC67E'; X.fillRect(-400, RD - 70, 1880, 32); X.restore(); }
function car(x, t, o = {}) {
  X.save(); X.translate(x, RD + 20 - (o.bump || 0)); X.rotate(o.tilt || 0); X.lineWidth = 8; X.strokeStyle = '#111';
  animal('dog', 10, -150, .62, 'cream', { t, look: 1, open: o.open, sad: o.sad, armUp: o.arm || 0, bothArms: !!o.arm });
  X.beginPath(); X.moveTo(-200, -60); X.lineTo(-190, -190); X.lineTo(150, -190); X.lineTo(230, -100); X.lineTo(230, -60); X.closePath(); X.fillStyle = '#12B5A6'; X.fill(); X.stroke();
  rr(-215, -110, 460, 70, 24); X.fillStyle = '#12B5A6'; X.fill(); X.stroke();
  X.beginPath(); X.arc(215, -85, 16, 0, 7); X.fillStyle = C.hl; X.fill(); X.stroke();
  for (const wx of [-120, 140]) { X.save(); X.translate(wx, -40); X.rotate(o.spin || 0); X.beginPath(); X.arc(0, 0, 46, 0, 7); X.fillStyle = '#222'; X.fill(); X.stroke(); X.fillStyle = '#bbb'; X.beginPath(); X.arc(0, 0, 18, 0, 7); X.fill(); X.fillRect(-4, -40, 8, 30); X.restore(); }
  X.restore();
}
function booth(t, o) {
  const bx = 860; X.save(); X.lineWidth = 8; X.strokeStyle = '#111';
  rr(bx - 110, RD - 380, 220, 330, 16); X.fillStyle = '#2D5BFF'; X.fill(); X.stroke();
  rr(bx - 85, RD - 350, 170, 130, 10); X.fillStyle = '#BDE0FE'; X.fill(); X.stroke();
  // reclutadora en la ventana
  X.save(); X.beginPath(); X.rect(bx - 85, RD - 350, 170, 130); X.clip(); X.beginPath(); X.arc(bx, RD - 250, 58, 0, 7); X.fillStyle = '#C68642'; X.fill(); X.stroke(); X.fillStyle = '#3b2412'; X.beginPath(); X.arc(bx, RD - 268, 60, Math.PI, 0); X.fill();
  for (const sd of [-1, 1]) { X.fillStyle = '#111'; X.beginPath(); X.arc(bx + sd * 20, RD - 250, 7, 0, 7); X.fill(); }
  X.lineWidth = 5; X.beginPath(); if (o.happy) X.arc(bx, RD - 232, 14, .2, Math.PI - .2); else { X.moveTo(bx - 14, RD - 222); X.lineTo(bx + 14, RD - 222); } X.stroke(); X.restore();
  rr(bx - 130, RD - 430, 260, 60, 12); X.fillStyle = '#111'; X.fill(); otext('PEAJE DEL AVISO', bx, RD - 400, 32, C.hl);
  // semáforo
  rr(bx - 160, RD - 330, 46, 110, 12); X.fillStyle = '#222'; X.fill(); X.stroke();
  X.beginPath(); X.arc(bx - 137, RD - 302, 15, 0, 7); X.fillStyle = o.light === 'r' ? C.red : '#552'; X.fill(); X.beginPath(); X.arc(bx - 137, RD - 248, 15, 0, 7); X.fillStyle = o.light === 'g' ? C.grn : '#252'; X.fill();
  // barrera
  X.save(); X.translate(bx - 120, RD - 140); X.rotate(-o.up * 1.45 - (o.twitch || 0)); rr(-560, -16, 560, 32, 14); X.fillStyle = '#fff'; X.fill(); X.stroke(); X.fillStyle = C.red; for (let i = 0; i < 5; i++) rr(-540 + i * 110, -16, 55, 32, 4), X.fill(); X.restore();
  X.restore();
}
// el CV que crece frente a la cámara
function cvCard(t, st) {
  const m = ease(prog(t, H1, .5)); X.save(); X.translate(540, lerp(980, 520, m) + (st.dy || 0)); X.rotate(-.02 + Math.sin(t * 1.3) * .01 + (t < 1 ? (1 - t) * .3 : 0)); const k0 = t < .45 ? eoBack(t / .45) : 1; X.scale(k0 * lerp(.5, st.sc, m), k0 * lerp(.5, st.sc, m)); X.lineWidth = 8; X.strokeStyle = '#111';
  if (st.page2 > 0) { X.save(); X.translate(40 * st.page2, 30 * st.page2); rr(-330, -300, 660, 620, 26); X.fillStyle = '#E9EEF8'; X.fill(); X.stroke(); otext('PÁGINA 2', 190, 270, 34, '#667', '#000', 0, 'Inter'); X.restore(); }
  rr(-340, -320, 680, 620, 26); X.fillStyle = '#fff'; X.fill(); X.stroke();
  otext('CV', -270, -270, 54, C.blue); ftext('NOMBRE APELLIDO', 40, -268, 46, 440, '#111');
  otext('nombre.apellido@correo.cl  ·  celular', 0, -215, 28, '#556', '#000', 0, 'Inter');
  X.fillStyle = '#C9D3E6';
  let y = -165;
  // fila PERFIL (y la licencia sube aquí)
  otext('PERFIL', -250, y, 34, C.blue); rr(-170, y - 10, 470, 20, 10); X.fill(); y += 40;
  if (st.top > 0) { const kk = eoBack(st.top); X.save(); X.translate(0, y + 4); X.scale(kk, kk); rr(-310, -30, 620, 60, 16); X.fillStyle = '#D4F8E0'; X.fill(); X.lineWidth = 6; X.stroke(); ftext('LICENCIA DE CONDUCIR CLASE B', 0, 2, 40, 590, '#0B6B35'); X.restore(); y += 70; }
  X.fillStyle = '#C9D3E6';
  otext('EXPERIENCIA', -205, y + 6, 34, C.blue); y += 46; for (let i = 0; i < 4; i++) { rr(-300, y - 9, 600 - (i % 2) * 120, 18, 9); X.fill(); y += 34; }
  otext('EDUCACIÓN', -215, y + 6, 34, C.blue); y += 46; for (let i = 0; i < 2; i++) { rr(-300, y - 9, 520 - i * 140, 18, 9); X.fill(); y += 34; }
  // fila de licencia al final (antes de subirla)
  if (st.row > 0 && st.top <= 0) {
    const kk = eoBack(st.row); const ry = st.page2 > 0 ? lerp(y + 20, 255, st.page2) : y + 20; X.save(); X.translate(0, ry); X.scale(kk, kk);
    rr(-310, -30, 620, 60, 16); X.fillStyle = st.full ? '#D4F8E0' : '#FFE3E3'; X.fill(); X.lineWidth = 6; X.stroke();
    ftext(st.full ? 'LICENCIA DE CONDUCIR CLASE B' : 'LICENCIA', 0, 2, 40, 590, st.full ? '#0B6B35' : C.red); X.restore();
  }
  if (st.checks > 0) { for (let i = 0; i < 4; i++) { const kk = prog(st.checks, i * .2, .25); if (kk > 0) pill(300, -165 + i * 110, '✓', 40, C.grn, '#111', kk); } }
  if (st.miss > 0) { const kk = eoBack(st.miss); X.save(); X.translate(0, 200); X.rotate(.08); X.scale(kk * 1.3, kk * 1.3); rr(-250, -60, 500, 120, 20); X.fillStyle = C.red; X.fill(); X.lineWidth = 8; X.strokeStyle = '#111'; X.stroke(); otext('¿LICENCIA? NADA', 0, 2, 58, '#fff'); X.restore(); }
  if (st.stamp > 0) { const kk = eoBack(st.stamp); X.save(); X.translate(120, 130); X.rotate(-.18); X.scale(kk, kk); rr(-260, -70, 520, 140, 20); X.strokeStyle = C.grn; X.lineWidth = 12; X.stroke(); otext('CALZA CON EL AVISO', 0, 0, 52, C.grn); X.restore(); }
  X.restore();
}
WORLDS.v6 = function (t, S) {
  E.background(t, '#00B894', '#0F2E2A', 'grid', '#ffffff');
  const drive = t < .7 ? lerp(-420, 330, 1 - Math.pow(1 - t / .7, 3)) : (t > LIS + .3 ? 330 + Math.pow(t - LIS - .3, 2) * 900 : 330);
  const isPero = [[1.66, 2.96], [P1, E2], [P2, E3], [P3, E4]].some(([a, b]) => t >= a && t < b);
  const up = t > LIS ? ease(prog(t, LIS, .45)) : 0;
  const twitch = [3.2, E2, E3, E4].reduce((s, a) => s + (t > a && t < a + .6 ? .18 * Math.sin((t - a) / .6 * Math.PI) : 0), 0);
  road(t, t < .7 || t > LIS + .3 ? 900 : 0);
  booth(t, { up, twitch, light: t > LIS ? 'g' : (isPero || t < H1) ? 'r' : null, happy: t > LIS });
  const bump = (a) => t > a && t < a + .35 ? Math.sin((t - a) / .35 * Math.PI) * 30 : 0;
  car(drive, t, { spin: drive / 46, bump: bump(.7) + bump(1.66) + bump(P1) + bump(P2) + bump(P3), tilt: t > .6 && t < .95 ? -.06 : 0, open: t > 3.1 && t < 4.9 || t > 6.4 && t < 9.8 || t > 12.7 && t < 14.8 || t > E4, sad: isPero && t > H1, arm: t > LIS ? 1 : 0 });
  if (t > .62 && t < 1.2) { smoke(drive - 260, RD - 20, t, .62, 6, 120, '#ddd'); }
  if (t > .7 && t < 1.4) pill(560, RD - 560, '¡ALTO!', 90, C.red, '#fff', prog(t, .72, .25), -.08);
  // ---------- GANCHO (formato anterior al 29 nov: título arriba, mediano) ----------
  if (t < H1) {
    cvCard(t, { sc: .8, row: 0, page2: 0, top: 0, checks: 0, stamp: 0, miss: prog(t, 1.66, .3) });
    pill(540, 330, 'EL AVISO PIDE:', 50, '#111', C.hl, 1, -.03);
    otext('LICENCIA CLASE B', 540, 470, 118, '#fff', '#111', 16);
    otext('¿Y TU CV?', 540, 610, 110, C.hl, '#111', 16);
    // el aviso volando hacia la caseta
    const k = clamp(t / .5); X.save(); X.translate(lerp(1250, 860, ease(k)), lerp(800, 1180, ease(k))); X.rotate(lerp(.8, -.05, k)); rr(-150, -100, 300, 200, 18); X.fillStyle = '#FFF3C4'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); otext('AVISO', 0, -55, 42, '#111'); otext('LICENCIA', 0, 5, 36, C.red); otext('CLASE B', 0, 55, 36, C.red); X.restore();
    meter(.1, 'TU CV vs. EL AVISO: NO CALZA', C.red);
    return;
  }
  // ---------- medidor ----------
  const mv = t < E2 ? .2 : t < P2 ? .45 : t < E3 ? .35 : t < E4 ? .7 : t < LIS ? .85 : 1;
  meter(mv, mv >= 1 ? 'TU CV vs. EL AVISO: ¡CALZA!' : 'TU CV vs. EL AVISO ' + Math.round(mv * 100) + '%', mv >= 1 ? C.grn : (isPero ? C.red : C.hl));
  // aviso pegado en la caseta
  if (t < LIS) { X.save(); X.translate(860, 1180); X.rotate(-.05); rr(-150, -100, 300, 200, 18); X.fillStyle = '#FFF3C4'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); otext('AVISO', 0, -55, 42, '#111'); otext('LICENCIA', 0, 5, 36, C.red); otext('CLASE B', 0, 55, 36, C.red); X.restore(); }
  // ---------- el CV ----------
  const st = { sc: .8, row: prog(t, 3.5, .4), full: t > 8.3, page2: t > P2 && t < E3 + .6 ? ease(prog(t, P2 + .1, .5)) * (1 - ease(prog(t, E3, .5))) : 0, top: prog(t, E3 + .5, .45), checks: t > E4 ? (t - E4 - .6) : 0, stamp: prog(t, LIS + .1, .4) };
  if (t > P2 && t < E3 + .6) st.sc = lerp(.8, .7, ease(prog(t, P2, .4)) * (1 - ease(prog(t, E3, .5))));
  if (t > P3 - .3 && t < LIS + 1.2) logoSign(830, 255, .45, prog(t, P3 - .2, .45));
  cvCard(t, st);
  // etiquetas y flechas a la pieza nueva
  const lab = (a, b, x, y, txt, col, ax, ay) => { if (t > a && t < b) { const k = prog(t, a, .3); pill(x, y + Math.sin(t * 7) * 8, txt, 46, col, col === C.hl ? '#111' : '#fff', k, -.05); arrowTo(x, y + 40, ax, ay, col, k); } };
  lab(3.6, P1, 640, 1040, 'NUEVO', C.hl, 520, 790);
  lab(P1 + .2, E2, 620, 1040, '¿CUÁL CLASE?', C.red, 520, 790);
  lab(8.4, P2, 560, 1040, 'IGUAL QUE EL AVISO', C.grn, 480, 790);
  lab(P2 + .4, E3, 600, 1040, 'PERDIDA AL FINAL', C.red, 540, 760);
  lab(E3 + .6, TB6, 840, 190, 'ARRIBA', C.grn, 660, 340);
  if (t > P3 && t < E4) { const k = prog(t, P3, .3); pill(540, 1040, '¿Y EL RESTO DEL CV?', 60, C.red, '#fff', k, .04); }
  // ---------- AITalnt: cartel con logo al lado del peaje que revisa el CV ----------
  if (t > P3 - .3 && t < LIS + 1.2) {
    if (t > E4) { const k = prog(t, E4 + .2, 1.3); X.save(); X.globalAlpha = .55 * (1 - clamp((k - .9) * 10)); X.fillStyle = '#00E5FF'; X.fillRect(260, lerp(280, 770, k), 560, 22); X.restore(); }
  }
  // tarjetas de etapa
  if (t < P1) tipCard(t, H1, 'ENTONCES', 'LA AGREGAS (SI LA TIENES)', '#00A57E');
  else if (t < E2) tipCard(t, P1, 'PERO', 'SOLO DICE «LICENCIA»', C.red);
  else if (t < P2) tipCard(t, E2, 'ENTONCES', 'LA CLASE, IGUAL QUE EL AVISO', '#00A57E');
  else if (t < E3) tipCard(t, P2, 'PERO', 'PERDIDA EN LA PÁGINA 2', C.red);
  else if (t < P3) tipCard(t, E3, 'ENTONCES', 'ARRIBA, EN TU PERFIL', '#00A57E');
  else if (t < E4) tipCard(t, P3, 'PERO', '¿Y EL RESTO DEL CV?', C.red);
  else if (t < LIS) tipCard(t, E4, 'ENTONCES', 'LO REVISAS CON AITALNT', C.blue);
  if (t > LIS && t < CMT6) { burst(540, 600, prog(t, LIS + .1, .8), C.hl, 16, 460); pill(540, 900, '¡LISTO! PASA', 76, C.grn, '#111', prog(t, LIS + .2, .3), -.04); }
  subtitles(t, S.words, 1040, [[0, H1], [CMT6 - .05, 99]]);
  commentButtons(t, CMT6, '¿YA LO SABÍAS?', 'LICENCIA', 'CV', '#00A57E', C.blue);
  endPanel(t, END6, '#3A0010', C.hl);
};
WORLDS.v6.sfx = [[0, 'engine'], [0.62, 'screech'], [0.72, 'stamp'], [0.75, 'honk'], [1.66, 'stamp'], [2.2, 'tick'], [H1, 'whoosh'], [3.5, 'pop'], [P1, 'stamp'], [P1 + .2, 'sad'], [E2, 'whoosh'], [8.3, 'levelup'], [P2, 'stamp'], [P2 + .2, 'whoosh'], [E3, 'whoosh'], [E3 + .5, 'levelup'],
  [P3, 'stamp'], [P3 - .2, 'pop'], [E4, 'whoosh'], [E4 + .2, 'scan'], [E4 + .6, 'pop'], [E4 + .8, 'pop'], [E4 + 1.0, 'pop'], [E4 + 1.2, 'pop'], [LIS, 'ding'], [LIS + .1, 'stamp'], [LIS + .3, 'engine'], [LIS + .35, 'levelup'], [CMT6, 'whoosh'], [CMT6 + .3, 'pop'], [CMT6 + 1.0, 'pop'], [END6, 'ding']];
WORLDS.v6c = makeCamWorld({
  base: 'v6', TB: TB6, DB: 1.4, freeze: false, kind: 'dog', col: 'cream', accent: C.hl, endReal: END6,
  defBg: ['#FF3D57', '#7A0019', 'rays', '#ffffff'], punch: [P1, P2, P3], bgPunch: [0],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [H1, 540, 820, 1.05, .02, ['#FFF3E6', '#FFD3A6', 'dots', '#FF7A00'], .05],
    [P1, 560, 1200, 1.15, -.05, ['#2B2D42', '#0D0D1A', 'stripes', '#FF3D57'], .06],
    [E2, 540, 820, 1.05, .03, ['#C6F432', '#4E7A00', 'rays', '#0F2E2A'], .05],
    [P2, 540, 840, 1.0, -.04, ['#5E6B73', '#22292E', 'grid', '#ffffff'], .07],
    [E3, 540, 780, 1.03, .02, ['#4CC9F0', '#14213D', 'dots', '#ffffff'], .05],
    [P3, 540, 800, 1.0, .04, ['#FF6FAE', '#5A1440', 'stripes', '#ffffff'], .05],
    [E4, 540, 760, 1.02, 0, ['#FFFFFF', '#DDE6F5', 'dots', '#2D5BFF'], .03],
    [LIS, 600, 960, .92, 0, ['#FFC145', '#FF7A00', 'rays', '#ffffff'], 0, (w, k, c) => ({ ...c, cx: lerp(560, 640, ease(clamp(k / 1.5))), z: lerp(1.08, .92, ease(clamp(k / .7))) })],
    [CMT6, 540, 960, 1, 0, null, 0]]
});
})();
