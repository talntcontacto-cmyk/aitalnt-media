(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, burst, LOGO } = E;
const TB = 9.336, DB = 2.246;
const wt = t => t < TB ? t : (t < TB + DB ? TB : t - DB);
const SH = [ // [desde (tiempo del mundo), cx, cy, zoom, giro, fondo, deriva]
  [0, 540, 960, 1, 0, null, 0],
  [3.3, 330, 1150, 1.5, .04, ['#646B7A', '#23262E', 'grid', '#ffffff'], .06],
  [5.0, 330, 1000, 1.9, -.03, ['#646B7A', '#23262E', 'grid', '#ffffff'], .04],
  [6.2, 790, 1080, 1.35, -.05, ['#C6F432', '#5A8A00', 'dots', '#14102B'], .12],
  [9.5, 700, 1100, 1.15, .06, ['#FF6FAE', '#5B1A3A', 'stripes', '#ffffff'], .05],
  [11.3, 790, 950, 1.6, -.02, ['#4CC9F0', '#14213D', 'rays', '#ffffff'], .1],
  [13.5, 380, 900, 1.2, 0, ['#FFF4E6', '#FFD3A6', 'dots', '#7B4DFF'], .15],
  [16.6, 780, 1300, 1.7, .03, ['#FF9F1C', '#7A3A00', 'rays', '#ffffff'], .05],
  [18.7, 540, 960, .95, 0, null, .04],
  [20.3, 540, 960, 1, 0, null, 0]];
function shotAt(w) { let i = 0; for (let j = 0; j < SH.length; j++) if (w >= SH[j][0]) i = j; return [SH[i], i]; }
function camWorld(t, S) {
  const w = wt(t); const [s, i] = shotAt(w); let [t0, cx, cy, z, r, bg, dr] = s; const k = w - t0;
  z *= 1 + dr * k * .25; // empuje lento
  if (i === 5) cx += Math.sin(k * 2) * 20;
  if (i === 6) cx = lerp(380, 600, ease(clamp(k / 3)));
  if (i === 7) cy = lerp(1300, 760, ease(clamp((w - 17.3) / .8)));
  if (i === 2) { cx += Math.sin(k * 60) * 8 * Math.max(0, 1 - k * 3); }
  if (i === 8) z = lerp(1.25, .95, ease(clamp(k / .5)));
  if (bg) E.rawBackground(t, bg[0], bg[1], bg[2], bg[3]); else E.rawBackground(t, '#8A5CFF', '#2A1A6B', 'rays', '#C6F432');
  window.CAMBG = true; window.UIQ = [];
  X.save(); X.translate(540, 960); X.rotate(r); X.scale(z, z); X.translate(-cx, -cy);
  WORLDS.v1(w, S.ws);
  X.restore(); const q = window.UIQ; window.UIQ = null; window.CAMBG = false; q.forEach(f => f());
  // destello en cada corte
  const fl = clamp(1 - (w - t0) / .12); if (i > 0 && fl > 0 && !(t >= TB && t < TB + DB)) { X.save(); X.globalAlpha = fl * .7; X.fillStyle = '#fff'; X.fillRect(0, 0, 1080, 1920); X.restore(); }
}
WORLDS.v1c = function (t, S) {
  if (!S.ws) { S.ws = { words: S.words.map(w => w.line === 3 ? null : ({ ...w, s: w.s >= TB ? w.s - DB : w.s, e: w.e >= TB ? w.e - DB : w.e, e2: w.e2 >= TB ? w.e2 - DB : w.e2 })).filter(Boolean) }; S.bw = S.words.filter(w => w.line === 3); }
  camWorld(t, S);
  if (t < TB || t >= TB + DB) return;
  const k = t - TB;
  // QUIEBRE: el mundo se congela
  X.save(); X.fillStyle = 'rgba(10,6,30,.85)'; X.globalAlpha = clamp(k / .12); X.fillRect(0, 0, 1080, 1920); X.restore();
  // icono de pausa
  const pk = clamp(1 - Math.max(0, k - .5) / .3); if (pk > 0) { X.save(); X.globalAlpha = pk; X.fillStyle = '#fff'; rr(70, 150, 40, 120, 10); X.fill(); rr(135, 150, 40, 120, 10); X.fill(); otext('PAUSA', 122, 310, 40, '#fff', '#000', 6); X.restore(); }
  // tarjeta que da vuelta: logo -> SIGUE ESTE PERFIL
  const flip = Math.cos(Math.PI * clamp((k - .25) / .45)); // 1 -> -1
  const ent = eoBack(clamp(k / .3));
  X.save(); X.translate(540, 640); X.scale(Math.abs(flip) * ent, ent); X.rotate(-.03);
  rr(-420, -210, 840, 420, 44); X.fillStyle = flip > 0 ? '#fff' : '#C6F432'; X.fill(); X.lineWidth = 12; X.strokeStyle = '#111'; X.stroke();
  if (flip > 0) { const lw = 680, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); }
  else { const p = 1 + .05 * Math.sin(k * 14); X.scale(p, p); otext('SIGUE', 0, -95, 150, '#111'); otext('ESTE PERFIL', 0, 75, 150, '#111'); }
  X.restore();
  // logo chico arriba cuando la tarjeta ya muestra el CTA
  if (flip <= 0) { const lw = 360, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.save(); rr(540 - lw / 2 - 20, 330 - lh / 2 - 14, lw + 40, lh + 28, 20); X.fillStyle = '#fff'; X.fill(); X.drawImage(LOGO, 540 - lw / 2, 330 - lh / 2, lw, lh); X.restore(); }
  // "ahora viene lo bueno" con flecha que rebota
  if (k > .9) { const b = Math.abs(Math.sin(k * 9)) * 18; otext('AHORA VIENE LO BUENO', 540, 920 + b * .3, 64, '#fff', '#111', 10); otext('▼', 540, 1000 + b, 60, '#C6F432', '#111', 8); }
  burst(540, 640, clamp((k - .7) / .6), '#C6F432', 14, 470);
  // el naranjo mira a cámara y habla
  const up = eoBack(clamp(k / .35));
  animal('rabbit', 540, 1950 - 260 * up, 1.25, 'orange', { t, open: k < 2.0, armUp: 1, bothArms: true, look: 0 });
  subtitles(t, S.bw, 1120);
};
WORLDS.v1c.sfx = WORLDS.v1.sfx.concat([3.3,5.0,6.2,9.5,11.3,13.5,16.6,18.7].map(x => [x, 'whoosh'])).map(([s, n]) => [s >= TB ? s + DB : s, n]).filter(([s, n]) => !(s > 25.3 && n === 'ding')).concat([[TB, 'stamp'], [TB + .25, 'whoosh'], [TB + .6, 'ding'], [TB + 1.0, 'levelup'], [25.4, 'ding']]);
})();
