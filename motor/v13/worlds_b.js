(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, prog, rr, otext, tw, animal, subtitles, burst, LOGO } = E;
const TB = 9.336, DB = 2.246;
const wt = t => t < TB ? t : (t < TB + DB ? TB : t - DB);
WORLDS.v1b = function (t, S) {
  if (!S.ws) { S.ws = { words: S.words.map(w => w.line === 3 ? null : ({ ...w, s: w.s >= TB ? w.s - DB : w.s, e: w.e >= TB ? w.e - DB : w.e, e2: w.e2 >= TB ? w.e2 - DB : w.e2 })).filter(Boolean) }; S.bw = S.words.filter(w => w.line === 3); }
  WORLDS.v1(wt(t), S.ws);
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
WORLDS.v1b.sfx = WORLDS.v1.sfx.map(([s, n]) => [s >= TB ? s + DB : s, n]).filter(([s, n]) => !(s > 25.3 && n === 'ding')).concat([[TB, 'stamp'], [TB + .25, 'whoosh'], [TB + .6, 'ding'], [TB + 1.0, 'levelup'], [25.4, 'ding']]);
})();
