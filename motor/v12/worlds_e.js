// Mundo v3 (2 dic, prueba): "buscar pega sin que el jefe se entere" — cadena Pero→Entonces, zorro naranjo
(() => {
const E = window.ENGINE;
const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, background, animal, meter, tipCard, subtitles, logoSign, burst, pill, arrowTo, commentButtons, endPanel } = E;
const C = { d: '#1B1F3B', a: '#7DE2D1', hl: '#FFD60A', red: '#E53935', grn: '#2ECC71', lk: '#0A66C2' };
function boss(x, y, s, t, o) {
  X.save(); X.translate(x, y); X.scale(s, s); X.lineWidth = 7; X.strokeStyle = '#111';
  // cuerpo con traje
  rr(-120, -330, 240, 330, 70); X.fillStyle = '#2B3A67'; X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-40, -330); X.lineTo(0, -250); X.lineTo(40, -330); X.closePath(); X.fillStyle = '#fff'; X.fill();
  X.beginPath(); X.moveTo(-14, -320); X.lineTo(14, -320); X.lineTo(8, -220); X.lineTo(0, -205); X.lineTo(-8, -220); X.closePath(); X.fillStyle = '#C62828'; X.fill(); X.stroke();
  // cabeza
  X.save(); X.translate(0, -420); X.rotate(o.turn * .25);
  X.beginPath(); X.arc(0, 0, 95, 0, 7); X.fillStyle = '#F2C29B'; X.fill(); X.stroke();
  X.fillStyle = '#4A3426'; X.beginPath(); X.arc(0, -30, 92, Math.PI, 0); X.fill();
  // lentes y ojos
  for (const sd of [-1, 1]) { X.lineWidth = 6; X.beginPath(); X.arc(sd * 36, 5, 26, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke(); X.fillStyle = '#111'; X.beginPath(); X.arc(sd * 36 + o.turn * -12, 7, o.alert ? 12 : 8, 0, 7); X.fill(); }
  X.beginPath(); X.moveTo(-10, 5); X.lineTo(10, 5); X.stroke();
  X.lineWidth = 6; X.beginPath(); if (o.alert) X.arc(0, 55, 14, 0, 7); else X.arc(0, 45, 20, .2, Math.PI - .2); X.stroke();
  X.restore();
  // escritorio + taza
  X.fillStyle = '#8B5E3C'; rr(-220, -110, 440, 130, 14); X.fill(); X.stroke();
  X.fillStyle = '#fff'; rr(110, -175, 56, 66, 10); X.fill(); X.stroke(); X.beginPath(); X.arc(170, -142, 18, -1.4, 1.4); X.stroke();
  for (let i = 0; i < 3; i++) { X.save(); X.globalAlpha = .5; X.strokeStyle = '#fff'; X.lineWidth = 5; X.beginPath(); const yy = -190 - ((t * 40 + i * 20) % 60); X.moveTo(125 + i * 14, yy); X.quadraticCurveTo(135 + i * 14, yy - 15, 125 + i * 14, yy - 30); X.stroke(); X.restore(); }
  if (o.mark) { rr(70, -600, 110, 100, 30); X.fillStyle = o.mark === '!' ? C.red : '#fff'; X.fill(); X.lineWidth = 7; X.strokeStyle = '#111'; X.stroke(); otext(o.mark, 125, -548, 80, o.mark === '!' ? '#fff' : '#111'); }
  X.restore();
}
function watcher(x, y, k, t, i) { if (k <= 0) return; X.save(); X.translate(x, y + (1 - eoBack(k)) * 200); X.lineWidth = 6; X.strokeStyle = '#111';
  X.beginPath(); X.arc(0, 0, 62, 0, 7); X.fillStyle = ['#9AD0F5', '#FFB3C1', '#C3B1E1', '#B5E48C'][i % 4]; X.fill(); X.stroke();
  for (const sd of [-1, 1]) { X.beginPath(); X.ellipse(sd * 24, -6, 18, 22, 0, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke(); X.fillStyle = '#111'; X.beginPath(); X.arc(sd * 24 + Math.sin(t * 3 + i) * 5, -4, 9, 0, 7); X.fill(); }
  X.beginPath(); X.arc(0, 32, 10, 0, 7); X.fillStyle = '#7a1f2b'; X.fill(); X.restore(); }
WORLDS.v3 = function (t, S) {
  background(t, '#2A9D8F', '#1B1F3B', 'grid', '#ffffff');
  const hookEnd = 2.95, listo = 20.2, endA = 25.5;
  // suelo de oficina
  X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(0, 1640, 1080, 280);
  const sc = lerp(1.25, 1.0, ease(prog(t, hookEnd, .6)));
  const alert = (t > 1.42 && t < 3.0) || (t > 5.6 && t < 7.5) || (t > 10.1 && t < 12.5) || (t > 14.91 && t < 16.6);
  const calm = t > listo;
  boss(lerp(820, 830, ease(prog(t, hookEnd, .6))), 1830, sc * .95, t, { turn: alert ? -1 : (calm ? .3 : Math.sin(t * .8) * .3), alert, mark: alert ? (t > 5.6 && t < 7.5 ? '!' : '?') : null });
  // zorro: camina en puntillas
  const tip = Math.abs(Math.sin(t * 5)) * (calm ? 50 : 18);
  animal('fox', lerp(300, 290, ease(prog(t, hookEnd, .6))) + Math.sin(t * 1.3) * 18, 1780 - tip, sc * .95, 'orange', { t, sweat: alert, sad: alert, open: !alert && !calm && t > 3, armUp: calm ? 1 : .4, bothArms: calm, look: 1, headTilt: Math.sin(t * 3) * .06 });
  // reloj de pared (aparece con el horario de oficina)
  const hr = t < 12.59 ? lerp(9, 11, prog(t, 10.1, 1.5)) : 8;
  if (t > 9.9 && t < 12.59) { const k = eoBack(prog(t, 9.95, .35)); X.save(); X.translate(880, 420); X.scale(k, k); X.beginPath(); X.arc(0, 0, 105, 0, 7); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 10; X.strokeStyle = '#111'; X.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; X.lineWidth = 5; X.beginPath(); X.moveTo(Math.cos(a) * 82, Math.sin(a) * 82); X.lineTo(Math.cos(a) * 94, Math.sin(a) * 94); X.stroke(); }
    const ah = (hr % 12) / 12 * 6.283 - Math.PI / 2, am = (t * 3) % 6.283 - Math.PI / 2; X.lineWidth = 10; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(ah) * 50, Math.sin(ah) * 50); X.stroke(); X.lineWidth = 6; X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(am) * 78, Math.sin(am) * 78); X.stroke(); X.restore(); }
  if (false) { const k = 0; X.save(); X.translate(880, 430); X.scale(k, k); X.rotate(.06);
    rr(-110, -120, 220, 240, 20); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 9; X.strokeStyle = '#111'; X.stroke();
    rr(-110, -120, 220, 70, 20); X.fillStyle = C.red; X.fill(); X.stroke(); otext('ENTREVISTA', 0, -85, 34, '#fff');
    otext('LIBRE', 0, 20, 78, C.grn, '#111', 8); otext('✓', 0, 85, 50, C.grn); X.restore(); }
  if (t < hookEnd) {
    otext('QUIERES CAMBIARTE DE PEGA', 540, 470, 82, '#fff', '#111', 14);
    otext('SIN QUE TU JEFE', 540, 610, 130, '#fff', '#111', 16);
    otext('SE ENTERE', 540, 770, 170, C.hl, '#111', 18);
  }
  // PERO / ENTONCES (re-ganchos)
  const PERO = [1.42, 5.6, 10.1, 14.91], ENT = [3.12, 7.54, 12.59, 16.71];
  for (const p of PERO) { const k = prog(t, p, .9); if (k > 0 && k < 1) pill(p < 2 ? 540 : 850, p < 2 ? 1000 : 1150, 'PERO…', 72, C.red, '#fff', Math.min(1, k * 4) * (k > .8 ? (1 - k) * 5 : 1), -.12); }
  for (const p of ENT) { const k = prog(t, p, .9); if (k > 0 && k < 1) pill(230, 1150, 'ENTONCES', 60, C.grn, '#111', Math.min(1, k * 4) * (k > .8 ? (1 - k) * 5 : 1), .1); }
  if (t < hookEnd) return;
  // medidor de riesgo
  const risk = t < 7.54 ? 1 : t < 10.1 ? .55 : t < 12.59 ? .8 : t < 14.91 ? .4 : t < 16.71 ? .6 : t < listo ? .3 : .05;
  meter(1 - risk, risk > .7 ? 'RIESGO DE QUE SE ENTERE: ALTO' : risk > .35 ? 'RIESGO: MEDIO' : 'RIESGO: BAJO ✓', risk > .7 ? C.red : risk > .35 ? '#FFB703' : C.grn);
  if (t < 7.54) tipCard(t, 3.1, 'ENTONCES 1', 'AVISA QUE BUSCAS PEGA', C.grn);
  else if (t < 12.59) tipCard(t, 7.54, 'ENTONCES 2', 'SOLO PARA RECLUTADORES', C.grn);
  else if (t < 16.71) tipCard(t, 12.59, 'ENTONCES 3', 'PIDE EL DÍA LIBRE', C.grn);
  else if (t < listo) tipCard(t, 16.71, 'ENTONCES 4', 'CV AL DÍA, REVISADO', C.grn);
  else if (t < 22.7) tipCard(t, listo, '¡LISTO!', 'BÚSQUEDA SIN RUIDO', '#FF7A00');
  // EL OBJETO: perfil en el celular que crece
  const rows = 1 + (t > 7.7 ? 1 : 0) + (t > 10.3 ? 1 : 0) + (t > 14.9 ? 1 : 0);
  const fly = prog(t, listo + .1, .5);
  if (fly < 1) {
    const top = 400, hgt = lerp(250, 250 + (rows - 1) * 140, 1);
    const ent = eoBack(prog(t, 3.15, .4)); X.save(); X.translate(540, top + hgt / 2); X.scale(ent * (1 - fly * .3), ent * (1 - fly * .3)); X.rotate(Math.sin(t * 1.5) * .012); X.translate(0, -hgt / 2);
    rr(-400, 0, 800, hgt, 44); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 10; X.strokeStyle = '#111'; X.stroke();
    // fila 1: perfil + marco verde
    const green = t > 4.3 && t < 9.0; const gk = prog(t, 4.3, .3);
    X.save(); X.translate(-280, 125);
    if (green) { X.lineWidth = 22; X.strokeStyle = C.grn; X.beginPath(); X.arc(0, 0, 78, -1.6, -1.6 + 6.283 * gk); X.stroke(); }
    X.beginPath(); X.arc(0, 0, 64, 0, 7); X.fillStyle = '#FF8A1F'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#111'; X.stroke();
    for (const sd of [-1, 1]) { X.beginPath(); X.moveTo(sd * 20, -40); X.lineTo(sd * 40, -84); X.lineTo(sd * 52, -30); X.closePath(); X.fillStyle = '#FF8A1F'; X.fill(); X.stroke(); }
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(0, 22, 30, 22, 0, 0, 7); X.fill(); X.fillStyle = '#111'; X.beginPath(); X.arc(-20, -8, 7, 0, 7); X.arc(20, -8, 7, 0, 7); X.fill();
    X.restore();
    otext('TU PERFIL', -150, 95, 52, '#111', '#000', 0, 'Anton', 'left');
    if (green) { rr(-150, 135, 330, 58, 29); X.fillStyle = C.grn; X.fill(); otext('BUSCO PEGA', 15, 165, 40, '#fff'); }
    else if (t > 9.0) { rr(-150, 135, 420, 58, 29); X.fillStyle = '#E8F0FE'; X.fill(); otext('BUSCO PEGA (PRIVADO)', 60, 165, 36, C.lk); }
    // fila 2: visibilidad
    const row = (i, k) => { X.save(); X.translate(0, 250 + i * 140); X.globalAlpha = clamp(k * 2); X.translate((1 - ease(k)) * 300, 0); };
    if (rows >= 2) { row(0, prog(t, 7.7, .4)); rr(-360, 0, 720, 110, 24); X.fillStyle = '#F1F5FF'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke();
      otext('VISIBLE PARA:', -330, 55, 40, '#111', '#000', 0, 'Anton', 'left');
      const on = t > 8.8; rr(-40, 22, 380, 66, 33); X.fillStyle = on ? C.lk : '#ccc'; X.fill(); otext(on ? 'SOLO RECLUTADORES' : 'TODOS', 150, 56, 36, '#fff');
      X.restore(); }
    // fila 3: calendario
    if (rows >= 3) { row(1, prog(t, 10.3, .4)); const ok = t > 13.25; rr(-360, 0, 720, 110, 24); X.fillStyle = ok ? '#E9F9EF' : '#FDECEA'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke();
      otext(ok ? 'ENTREVISTA: DÍA LIBRE' : 'ENTREVISTA 11:00', -330, 55, 46, '#111', '#000', 0, 'Anton', 'left');
      pill(250, 55, ok ? 'PEDISTE EL DÍA ✓' : 'CHOCA CON LA PEGA', 28, ok ? C.grn : C.red, '#fff', 1);
      X.restore(); }
    // fila 4: CV
    if (rows >= 4) { row(2, prog(t, 14.9, .4)); const ok = t > 17.9; rr(-360, 0, 720, 110, 24); X.fillStyle = ok ? '#FFF8E1' : '#D7CCC8'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke();
      otext(ok ? 'CV 2026' : 'CV 2023', -330, 55, 54, ok ? '#111' : '#6D4C41', '#000', 0, 'Anton', 'left');
      if (!ok) { X.save(); X.globalAlpha = .6; X.strokeStyle = '#555'; X.lineWidth = 2; for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(360, 0); X.lineTo(360 - 40 - i * 12, i * 18); X.stroke(); } X.restore(); pill(230, 55, 'DE HACE 3 AÑOS', 30, '#6D4C41', '#fff', 1); }
      else pill(220, 55, 'REVISADO CON AITalnt ✓', 28, C.grn, '#111', 1);
      X.restore(); }
    X.restore();
    // flechas a la pieza nueva
    const lab = (t0, y, txt) => { if (t > t0 && t < t0 + 1.6) { arrowTo(990, y + 140, 900, y + 30, C.hl, ease(prog(t, t0, .3))); pill(900, y + 190, txt, 38, C.hl, '#111', prog(t, t0 + .1, .3), -.05); } };
    lab(4.4, 560, 'MARCO VERDE'); lab(8.8, 650, 'PRIVADO'); lab(13.25, 790, 'DÍA LIBRE'); lab(17.9, 930, 'AL DÍA');
  }
  // todos miran (Pero 2)
  if (t > 5.6 && t < 7.6) { const out = t > 7.3 ? 1 - prog(t, 7.3, .3) : 1; [[90, 1150], [990, 1080], [80, 560], [1000, 300]].forEach(([x, y], i) => watcher(x, y, prog(t, 5.65 + i * .12, .3) * out, t, i)); pill(540, 1150, 'TODOS LO VEN', 56, C.red, '#fff', prog(t, 5.9, .3) * out); }
  // AITalnt: cartel + CV que pasa
  if (t > 16.65 && t < listo) { logoSign(250, 1300, .62, prog(t, 16.75, .45)); burst(250, 1180, prog(t, 17.9, .6), C.hl, 12, 200); }
  if (t > listo && t < 22.7) { pill(540, 760, '¡LISTO!', 130, C.hl, '#111', prog(t, listo, .35), -.05); burst(540, 760, prog(t, listo, .8), C.grn, 16, 320); otext('EL JEFE NI CUENTA', 540, 960, 64, '#fff', '#111', 10); }
  subtitles(t, S.words, 1265, [[0, hookEnd], [22.66, 99]]);
  commentButtons(t, 22.71, '¿YA LO SABÍAS?', 'VERDE', 'CV', C.grn, '#0A66C2');
  endPanel(t, endA, '#1B1F3B', C.hl);
};
WORLDS.v3.sfx = [[0, 'tick'], [0.4, 'tick'], [0.8, 'tick'], [1.42, 'stamp'], [3.12, 'ding'], [3.2, 'whoosh'], [4.3, 'levelup'], [5.6, 'stamp'], [5.7, 'pop'], [5.85, 'pop'], [6.0, 'pop'], [6.1, 'pop'], [7.54, 'ding'], [7.7, 'whoosh'], [8.8, 'pop'], [10.1, 'stamp'], [10.3, 'whoosh'], [10.6, 'tick'], [11.0, 'tick'], [11.4, 'tick'], [12.59, 'ding'], [13.3, 'levelup'], [14.91, 'stamp'], [14.9, 'whoosh'], [15.3, 'sad'], [16.71, 'ding'], [16.75, 'whoosh'], [17.9, 'levelup'], [20.2, 'levelup'], [22.71, 'whoosh'], [23.0, 'pop'], [23.7, 'pop'], [25.5, 'ding']];
WORLDS.v3c = makeCamWorld({
  base: 'v3', TB: 12.389, DB: 2.392, breakLine: 3, kind: 'fox', accent: '#7DE2D1', back: 'FALTA LO MEJOR', endReal: 27.86,
  defBg: ['#2A9D8F', '#1B1F3B', 'grid', '#ffffff'], punch: [1.42, 5.6, 10.1, 14.91],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [3.0, 560, 720, 1.15, .02, ['#B8F2E6', '#2A9D8F', 'dots', '#1B1F3B'], .08],
    [5.6, 700, 1300, 1.4, .05, ['#FF5A5F', '#5A1414', 'stripes', '#ffffff'], .06],
    [7.54, 540, 760, 1.45, -.03, ['#4CC9F0', '#14213D', 'rays', '#ffffff'], .06],
    [10.1, 620, 720, 1.2, .04, ['#8D99AE', '#2B2D42', 'grid', '#ffffff'], .05],
    [12.59, 540, 820, 1.2, -.02, ['#FFD166', '#F77F00', 'rays', '#ffffff'], .08],
    [14.91, 540, 960, 1.6, .03, ['#C9A27E', '#4E342E', 'dots', '#ffffff'], .05],
    [16.71, 380, 1250, 1.3, 0, ['#FFF5EC', '#FFD3A6', 'dots', '#FF7A00'], .04, (w, k, c) => ({ ...c, cx: lerp(380, 540, ease(clamp(k / 2.5))), cy: lerp(1250, 1000, ease(clamp((k - 1.2) / 1.5))) })],
    [20.2, 540, 960, 1.3, 0, ['#C6F432', '#4E7A00', 'rays', '#1B1F3B'], 0, (w, k, c) => ({ ...c, z: lerp(1.35, .97, ease(clamp(k / .7))) })],
    [22.71, 540, 960, 1, 0, null, 0]]
});
})();
