(() => {
// Mundos del 2 dic 2026: v1 = trampolines (E-30), v2 = mensaje que crece (E-31 cadena)
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, background, animal, meter, tipCard, subtitles, logoSign, burst, star, pill, arrowTo, commentButtons, endPanel } = E;
const WORLDS = {};

// ---------------- v1: TRAMPOLINES ----------------
WORLDS.v1 = function (t, S) {
  const C = { d: '#14102B', p: '#7B4DFF', a: '#C6F432', pink: '#FF6FAE' };
  background(t, '#8A5CFF', '#2A1A6B', 'rays', '#C6F432');
  const hookEnd = 3.3, endA = 23.2;
  // escala de personajes: grande en el gancho, luego un poco menor
  const sc = lerp(1.05, .9, ease(prog(t, hookEnd, .6)));
  const GY = 1712; // superficie de los trampolines
  // trampolines
  function tramp(x, comp) {
    X.save(); X.fillStyle = '#111'; for (const sx of [-130, 130]) { X.fillRect(x + sx - 8, GY, 16, 120); }
    X.lineWidth = 16; X.strokeStyle = C.a; X.beginPath(); X.moveTo(x - 150, GY); X.quadraticCurveTo(x, GY + comp * 60, x + 150, GY); X.stroke();
    X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); X.restore();
  }
  // salto chico continuo y saltos grandes programados (max = continuo)
  const small = (tt, per, h, ph = 0) => h * Math.abs(Math.sin(Math.PI * (tt + ph) / per));
  const bigJ = (tt, apex, h, half = .5) => { const k = (tt - apex) / half; return Math.abs(k) < 1 ? h * (1 - k * k) : 0; };
  const JUMPS = [[8.95, 760, .55], [10.15, 560, .45], [10.95, 720, .45], [12.45, 900, .55], [18.0, 1080, .6], [6.9, 360, .45]];
  let hn = small(t, .62, t < hookEnd ? 70 : 110, .1);
  for (const [a, h, hf] of JUMPS) hn = Math.max(hn, bigJ(t, a, h, hf));
  const grisDown = t > 5.15; // tras "no es un logro"
  let hg = grisDown ? 0 : small(t, .7, t < hookEnd ? 60 : 90, .45);
  const compN = hn < 25 ? (1 - hn / 25) : 0, compG = hg < 25 ? (1 - hg / 25) : 0;
  tramp(300, grisDown ? .3 : compG); tramp(780, compN);
  // gris
  animal('rabbit', 300, GY - hg, sc, 'gray', { t, squash: (grisDown ? .05 : compG * .12), sad: t > 5.1, droop: t > 5.3, sweat: t > 5.3 && t < endA, look: 1, open: t > 3.4 && t < 4.9 });
  // naranjo
  const inBig = JUMPS.some(([a, h, hf]) => Math.abs(t - a) < hf);
  animal('rabbit', 780, GY - hn, sc, 'orange', { t, squash: compN * .12, armUp: inBig ? 1 : 0, bothArms: t > 17.5 && t < 20.2, look: -1, open: (t > 16.6 && t < 17.9) });

  if (t < hookEnd) {
    // TÍTULO GRANDE Y CENTRADO, quieto (portada)
    otext('TE PREGUNTAN:', 540, 425, 96, '#fff', '#111', 14);
    otext('¿CUÁL HA SIDO', 540, 578, 138, '#fff', '#111', 16);
    otext('TU MAYOR', 540, 738, 150, '#fff', '#111', 16);
    otext('LOGRO?', 540, 955, 260, C.a, '#111', 20);
    return;
  }
  // medidor
  const mv = t < 6.2 ? .05 : t < 9.4 ? .25 : t < 13.5 ? lerp(.3, .62, prog(t, 9.5, 3.5)) : t < 17.9 ? lerp(.65, .85, prog(t, 13.6, 4)) : 1;
  meter(mv, mv >= 1 ? 'RESPUESTA COMPLETA ✓' : 'TU RESPUESTA', C.a, '#000');
  // L1: el gris
  if (t >= 3.3 && t < 6.25) {
    tipCard(t, 3.4, 'EL GRIS', '«SOY RESPONSABLE»', '#6E757E');
    const k = eoBack(prog(t, 3.9, .35)); X.save(); X.translate(330, 800); X.scale(k, k);
    rr(-230, -90, 460, 180, 60); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke();
    X.beginPath(); X.arc(-60, 130, 22, 0, 7); X.fill(); X.stroke(); X.beginPath(); X.arc(-30, 190, 12, 0, 7); X.fill(); X.stroke();
    otext('SOY', 0, -32, 56, '#333'); otext('RESPONSABLE', 0, 32, 64, '#333'); X.restore();
    pill(340, 800, 'NO ES UN LOGRO', 62, '#E53935', '#fff', prog(t, 5.05, .25), -.12);
  }
  // L2: elegir uno
  const starsX = [600, 700, 820, 930, 980], starsY = [720, 600, 640, 560, 760];
  if (t >= 6.2 && t < 9.0) {
    tipCard(t, 6.2, 'PASO 1', 'ELIGE 1 LOGRO', '#FF6FAE');
    for (let i = 0; i < 5; i++) {
      const pick = i === 2; const drop = (!pick) ? ease(prog(t, 7.05 + i * .05, .5)) : 0;
      const y = starsY[i] + drop * 900 + Math.sin(t * 3 + i) * 10; const r = pick ? lerp(46, 80, ease(prog(t, 7.0, .4))) : 40;
      if (!pick && drop >= 1) continue;
      star(starsX[i], y, r, pick && t > 7.0 ? '#FFD60A' : '#B9B4D6', Math.sin(t * 2 + i) * .2);
    }
    pill(820, 500, 'RECIENTE', 46, '#fff', '#111', prog(t, 7.6, .3), .05);
    pill(800, 420, 'SIRVE AL PUESTO', 46, C.a, '#111', prog(t, 8.25, .3), -.04);
  }
  // logros recogidos (fila) -> vuelan al CV en L4
  const items = [['1 LOGRO', 8.95, '#FFD60A'], ['QUÉ PASABA', 10.15, '#fff'], ['QUÉ HICE YO', 10.95, '#fff'], ['−50% ATRASOS', 12.45, C.a]];
  const itemPos = [[820, 640], [820, 1000], [820, 860], [800, 700]];
  if (t >= 9.0 && t < 13.55) tipCard(t, 9.45, 'PASO 2', 'QUÉ PASABA · QUÉ HICE · RESULTADO', '#FF6FAE');
  items.forEach(([lab, tc, col], i) => {
    if (i > 0 && t < 9.45 + i * .15) return; if (i === 0 && t < tc) return; if (t > 14.6) return;
    const [ix, iy] = itemPos[i];
    let x, y, s = 1;
    if (t < tc) { x = ix; y = iy + Math.sin(t * 3 + i) * 12; s = i === 0 ? 1 : eoBack(prog(t, 9.5 + i * .15, .3)); }
    else if (t < 14.0) { const k = ease(prog(t, tc, .45)); x = lerp(ix, 300 + (i % 2) * 300 + (i > 1 ? 0 : 0), k); y = lerp(iy, 360 + Math.floor(i / 2) * 82, k); s = lerp(1, .72, k); x = lerp(ix, i % 2 ? 760 : 320, k); }
    else { const k = ease(prog(t, 14.0, .55)); x = lerp(i % 2 ? 760 : 320, 540, k); y = lerp(360 + Math.floor(i / 2) * 82, 600, k); s = lerp(.72, .2, k); }
    pill(x, y, lab, 50, col, '#111', s > 0 ? 1 : 0, 0); if (s !== 1 && false) { }
    burst(ix, iy, prog(t, tc, .5), col, 12, 120);
  });
  // L4: CV + logo
  if (t >= 13.55 && t < 16.6) {
    tipCard(t, 13.6, 'EN TU CV', 'EL MISMO LOGRO, ESCRITO', '#2D5BFF');
    logoSign(300, 930, .82, prog(t, 13.65, .45));
    const k = eoBack(prog(t, 13.8, .4)); X.save(); X.translate(560, 560); X.scale(k, k); X.rotate(.03);
    rr(-250, -150, 500, 300, 18); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke();
    otext('CV', -190, -105, 44, '#2D5BFF'); X.fillStyle = '#ccc'; for (let i = 0; i < 3; i++) rr(-210, -60 + i * 34, 300 - i * 50, 16, 8), X.fill();
    const kk = prog(t, 14.4, .9); rr(-225, 50, 450 * ease(kk), 70, 12); X.fillStyle = C.a; X.fill();
    if (kk > .3) otext('ORDENÉ LA BODEGA:', 0, 70, 30, '#111', '#000', 0, 'Inter'), otext('−50% ATRASOS', 0, 104, 34, '#111');
    X.restore();
  }
  // L5: cierre y trofeo
  if (t >= 16.6 && t < 20.3) {
    tipCard(t, 16.6, 'PASO 3', '«ESO LO PUEDO HACER AQUÍ»', '#FF6FAE');
    const ty = 560 + Math.sin(t * 3) * 10; if (t < 18.0) { star(780, ty, 90, '#FFD60A', t); }
    burst(780, 640, prog(t, 18.0, .7), C.a, 16, 220); burst(780, 640, prog(t, 18.1, .8), '#FFD60A', 12, 300);
    if (t > 18.0) { star(780, GY - hn - 520 * .9, 60, '#FFD60A', t * 2); }
    const kb = prog(t, 18.75, .35);
    if (kb > 0) { X.save(); X.translate(540, 700); X.rotate(-.04); X.scale(eoBack(kb), eoBack(kb)); rr(-430, -130, 860, 260, 40); X.fillStyle = '#111'; X.fill(); X.lineWidth = 8; X.strokeStyle = C.a; X.stroke(); otext('MISMA PREGUNTA,', 0, -45, 84, '#fff'); otext('DISTINTO FINAL', 0, 60, 96, C.a); X.restore(); }
  }
  // subtítulos
  subtitles(t, S.words, 1070, [[0, hookEnd], [20.25, 99]]);
  commentButtons(t, 20.3, '¿YA LO SABÍAS?', 'LOGRO', 'CV', '#FF6FAE', '#2D5BFF');
  if (t > 22.95) X.save(), X.globalAlpha = 1 - prog(t, 23.0, .3), X.restore();
  endPanel(t, endA, '#14102B', C.a);
};
WORLDS.v1.sfx = [[0, 'boing'], [0.62, 'boing'], [1.24, 'boing'], [3.95, 'pop'], [5.05, 'stamp'], [5.3, 'sad'], [7.0, 'whoosh'], [7.6, 'pop'], [8.25, 'pop'], [8.5, 'boing'], [8.95, 'ding'], [9.8, 'boing'], [10.15, 'ding'], [10.6, 'boing'], [10.95, 'ding'], [12.0, 'boing'], [12.45, 'ding'], [13.65, 'whoosh'], [14.0, 'whoosh'], [14.4, 'type'], [16.7, 'pop'], [17.5, 'boing'], [18.0, 'levelup'], [18.75, 'stamp'], [20.3, 'whoosh'], [20.6, 'pop'], [21.3, 'pop'], [23.2, 'ding']];

// ---------------- v2: EL MENSAJE QUE CRECE (cadena) ----------------
WORLDS.v2 = function (t, S) {
  const C = { d: '#0B2F3A', p: '#FF7A00', a: '#12B5A6', hl: '#FFC145', red: '#E53935', grn: '#2ECC71' };
  background(t, '#14C2B1', '#0B2F3A', 'grid', '#ffffff');
  const hookEnd = 2.2, endA = 21.08;
  const listo = 15.0;
  // oso protagonista
  const happy = t > listo; const hop = happy ? Math.abs(Math.sin(t * 6)) * 60 : Math.abs(Math.sin(t * 3)) * 10;
  animal('bear', 540, 1765 - hop, lerp(1.3, 1.0, ease(prog(t, 2.2, .6))), 'orange', { t, sad: t < 2.3 || (t > 4.8 && t < 6.4) || (t > 9.4 && t < 11.6), sweat: t > 9.6 && t < 11.6, open: !happy && ((t > 2.3 && t < 4.6) || (t > 6.4 && t < 9.2)), armUp: happy ? 1 : (t > 2.6 && t < 4.4 ? .6 : 0), bothArms: happy, headTilt: Math.sin(t * 2) * .05, look: t < 2.3 ? 1 : 0 });
  // celular en la mano (gancho)
  if (t < 6.3) {
    const sh = t < 2.2 ? Math.sin(t * 40) * 3 : 0; X.save(); X.translate(lerp(790, 720, ease(prog(t, 2.2, .6))) + sh, 1480); X.rotate(.15);
    rr(-70, -120, 140, 240, 22); X.fillStyle = '#111'; X.fill(); rr(-58, -100, 116, 190, 12); X.fillStyle = '#e9f7f6'; X.fill();
    otext('0', 0, -40, 90, C.red); otext('LLAMADAS', 0, 40, 21, '#111', '#000', 0, 'Inter'); X.restore();
  }
  // contador (reloj)
  const day = Math.min(30, 1 + Math.floor(prog(t, 0, .9) * 29));
  const ctr = t < listo ? `DÍA ${day} BUSCANDO PEGA` : 'TU CV, LISTO PARA REENVIAR';
  pill(540, 1150, ctr, 38, t < listo ? '#fff' : C.grn, '#111', 1);
  if (t < hookEnd) {
    // título del gancho (formato anterior: arriba, tamaño normal) — quieto
    otext('BUSCAS PEGA HACE 1 MES', 540, 470, 92, '#fff', '#111', 14);
    otext('Y NADIE', 540, 610, 150, '#fff', '#111', 16);
    otext('TE LLAMA', 540, 770, 170, C.hl, '#111', 18);
  }
  // PERO / ENTONCES (re-ganchos)
  const PERO = [1.3, 4.82, 9.42], ENT = [2.28, 6.40, 11.56];
  for (const p of PERO) { const k = prog(t, p, .9); if (k > 0 && k < 1) pill(t < 2.2 ? 540 : 860, t < 2.2 ? 1000 : 680, 'PERO…', 70, C.red, '#fff', Math.min(1, k * 4) * (k > .8 ? (1 - k) * 5 : 1), -.12); }
  for (const p of ENT) { const k = prog(t, p, .9); if (k > 0 && k < 1) pill(230, 680, 'ENTONCES', 60, C.grn, '#111', Math.min(1, k * 4) * (k > .8 ? (1 - k) * 5 : 1), .1); }
  if (t < hookEnd) { subtitles(t, S.words, 1290, [[0, 99]]); return; }
  // medidor
  const mv = t < 6.4 ? .2 : t < 11.56 ? .45 : t < listo ? lerp(.6, .85, prog(t, 11.6, 3)) : 1;
  meter(mv, mv >= 1 ? '¡LISTO! ✓' : 'TU MENSAJE', C.hl);
  // tarjeta de tip
  if (t < 6.4) tipCard(t, 2.3, 'ENTONCES 1', 'CUÉNTALE A TU GENTE', C.grn);
  else if (t < 11.56) tipCard(t, 6.4, 'ENTONCES 2', 'DI EL PUESTO EXACTO', C.grn);
  else if (t < listo) tipCard(t, 11.56, 'ENTONCES 3', 'CV REVISADO, EN PDF', C.grn);
  else if (t < 18.2) tipCard(t, listo, '¡LISTO!', 'SABEN QUÉ BUSCAS', C.p);
  // contactos
  const CX = [150, 345, 540, 735, 930], CY = 500, CC = ['#FFD166', '#FF6FAE', '#7B4DFF', '#4CC9F0', '#C6F432'];
  CX.forEach((x, i) => {
    const k = eoBack(prog(t, 2.7 + i * .12, .35)); if (k <= 0) return;
    const y = CY + Math.sin(t * 3 + i) * 8; X.save(); X.translate(x, y); X.scale(k, k);
    X.beginPath(); X.arc(0, 0, 78, 0, 7); X.fillStyle = CC[i]; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke();
    X.fillStyle = '#1b1b1f'; X.beginPath(); X.arc(0, -16, 24, 0, 7); X.fill(); X.beginPath(); X.ellipse(0, 38, 40, 24, 0, Math.PI, 0); X.fill();
    // estado sobre cada contacto
    let mark = null, mc = '#fff';
    if (t > 5.4 + i * .08 && t < 8.6 + i * .08) mark = '?', mc = '#fff';
    else if (t > 8.6 + i * .08 && t < 9.7) mark = '!', mc = C.hl;
    else if (t > 9.7 + i * .08 && t < 15.3) mark = 'SIN CV', mc = C.red;
    else if (t > 15.6 + i * .1) mark = '✓', mc = C.grn;
    if (mark) { const w = mark.length > 2 ? 130 : 66; rr(-w / 2, -150, w, 62, 26); X.fillStyle = mc; X.fill(); X.lineWidth = 5; X.stroke(); otext(mark, 0, -118, mark.length > 2 ? 34 : 46, '#111', '#000', 0, mark.length > 2 ? 'Inter' : 'Anton'); }
    X.restore();
    // reenvío
    if (t > 16.4 + i * .15) { const kk = prog(t, 16.4 + i * .15, .8); arrowTo(x, y + 90, x + (i - 2) * 30, y + 90 + 0, CC[i], 0); const ex = x + (i < 2 ? -1 : 1) * 260 * kk, ey = y - 200 * kk; if (kk < 1) { X.save(); X.globalAlpha = 1 - kk * .6; X.translate(ex, ey); rr(-28, -36, 56, 72, 6); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#111'; X.stroke(); otext('CV', 0, 0, 24, C.p); X.restore(); } }
  });
  // flechas del mensaje a los contactos
  if (t > 3.95 && t < 4.9) CX.forEach((x, i) => arrowTo(540, 760, x, CY + 95, CC[i], ease(prog(t, 4.0 + i * .06, .35))));
  // EL OBJETO: mensaje que crece
  if (t < 15.3 || t < 15.9) {
    const fly = prog(t, 15.2, .6);
    const by = 900 - fly * 380, bs = 1 - fly * .5;
    X.save(); X.translate(540, by); X.scale(bs * eoBack(prog(t, 2.4, .4)), bs * eoBack(prog(t, 2.4, .4))); X.globalAlpha = 1 - fly;
    const hgt = t > 13.6 ? 300 : 230;
    rr(-430, -hgt / 2, 860, hgt, 40); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 9; X.strokeStyle = '#111'; X.stroke();
    X.beginPath(); X.moveTo(-40, hgt / 2 - 4); X.lineTo(0, hgt / 2 + 60); X.lineTo(40, hgt / 2 - 4); X.fill(); X.stroke(); X.fillStyle = '#fff'; X.fillRect(-36, hgt / 2 - 12, 72, 14);
    const oy = t > 13.6 ? -40 : 0;
    if (t < 3.9) { for (let i = 0; i < 3; i++) { X.fillStyle = '#999'; X.beginPath(); X.arc(-40 + i * 40, oy, 14 + 4 * Math.sin(t * 8 + i), 0, 7); X.fill(); } }
    else {
      otext('BUSCO PEGA', 0, oy - 52, 72, '#111');
      if (t < 6.9) { const k = prog(t, 5.35, .3); if (k > 0) otext('DE LO QUE SALGA', 0, oy + 40, 62, '#888'); }
      else {
        const k = prog(t, 6.9, .3); otext('DE LO QUE SALGA', 0 - k * 0, oy + 40, 62, '#bbb');
        X.save(); X.strokeStyle = C.red; X.lineWidth = 10; X.beginPath(); X.moveTo(-250, oy + 40); X.lineTo(-250 + 500 * ease(k), oy + 40); X.stroke(); X.restore();
        const k2 = prog(t, 7.3, .5); if (k2 > 0) { X.save(); X.globalAlpha *= clamp(k2 * 2); X.translate(0, oy + 40); X.rotate(-.03); rr(-330, -48, 660, 96, 20); X.fillStyle = C.hl; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); otext('ASISTENTE CONTABLE', 0, 3, 66, '#111'); X.restore(); }
      }
      if (t > 13.6) { const k3 = eoBack(prog(t, 13.6, .4)); X.save(); X.translate(0, 95); X.scale(k3, k3); rr(-200, -36, 400, 72, 20); X.fillStyle = C.p; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke(); otext('CV.PDF ✓', 0, 2, 44, '#fff', '#000', 0, 'Anton'); X.restore(); }
    }
    X.restore();
    // etiquetas que apuntan a la pieza nueva
    if (t > 7.6 && t < 9.4) { arrowTo(880, 1130, 760, 960, C.hl, ease(prog(t, 7.6, .3))); pill(880, 1180, 'PUESTO EXACTO', 44, C.hl, '#111', prog(t, 7.7, .3), -.05); }
  }
  // paso con AITalnt: el CV pasa por el cartel
  if (t > 11.5 && t < 15.1) {
    logoSign(250, 1590, .62, prog(t, 11.6, .45));
    const k = prog(t, 12.1, 1.3); if (k > 0 && t < 13.75) {
      const x = lerp(120, 540, ease(k)), y = lerp(1470, 960, ease(k)) - Math.sin(k * Math.PI) * 220;
      X.save(); X.translate(x, y); X.rotate(Math.sin(t * 6) * .1); rr(-60, -78, 120, 156, 10); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke(); otext('CV', 0, -20, 46, C.p);
      if (k > .45) { X.beginPath(); X.arc(36, 46, 34, 0, 7); X.fillStyle = C.grn; X.fill(); X.stroke(); otext('✓', 36, 48, 40, '#fff'); }
      X.restore();
    }
    pill(250, 1690, 'REVISADO', 40, C.grn, '#111', prog(t, 12.7, .3), .06);
  }
  // ¡LISTO!
  if (t > listo && t < 18.2) {
    pill(540, 900, '¡LISTO!', 120, C.hl, '#111', prog(t, listo, .35), -.05);
    burst(540, 900, prog(t, listo, .8), C.hl, 16, 300); burst(540, 900, prog(t, listo + .15, .9), C.grn, 12, 380);
  }
  subtitles(t, S.words, 1265, [[0, hookEnd], [18.15, 99]]);
  commentButtons(t, 18.2, '¿YA LO SABÍAS?', 'RED', 'CV', C.grn, C.p);
  endPanel(t, endA, '#0B2F3A', C.hl);
};
WORLDS.v2.sfx = [[0, 'tick'], [0.3, 'tick'], [0.6, 'tick'], [1.3, 'stamp'], [2.28, 'ding'], [2.7, 'pop'], [2.82, 'pop'], [2.94, 'pop'], [3.06, 'pop'], [3.18, 'pop'], [3.9, 'pop'], [4.0, 'whoosh'], [4.82, 'stamp'], [5.4, 'sad'], [6.4, 'ding'], [6.9, 'scratch'], [7.3, 'levelup'], [8.6, 'pop'], [9.42, 'stamp'], [9.7, 'sad'], [11.56, 'ding'], [11.6, 'whoosh'], [12.1, 'whoosh'], [12.7, 'ding'], [13.6, 'levelup'], [15.0, 'levelup'], [15.2, 'whoosh'], [15.6, 'pop'], [16.4, 'whoosh'], [18.2, 'whoosh'], [18.5, 'pop'], [19.2, 'pop'], [21.08, 'ding']];
window.WORLDS = WORLDS;
})();
