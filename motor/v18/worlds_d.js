// v17 (6 dic): cfg.trans = 'swipe2' → la cortina entra 0,14 s ANTES del corte y sale 0,22 s después (sin cuadro tapado entero al empezar el plano). Fábrica v11 (4 dic): cfg.freeze=false -> quiebre corto sin congelar (tarjeta chica arriba + protagonista asomado); cfg.bgPunch -> golpe de zoom solo del fondo (gancho). Base v9: quiebre "SIGUE ESTE PERFIL" + cambios de plano/escenario sobre cualquier mundo base
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, prog, rr, otext, animal, subtitles, burst, LOGO } = E;
window.makeCamWorld = function (cfg) {
  // cfg: base (id del mundo), TB, DB, breakLine, SH [[desde,cx,cy,z,giro,fondo|null,deriva,(fn opcional)]], defBg, kind, accent, back
  const { TB } = cfg; const NF = cfg.freeze === false; const DB = NF ? 0 : cfg.DB; const DBv = cfg.DB; const wt = t => t < TB ? t : (t < TB + DB ? TB : t - DB);
  function shotAt(w) { let i = 0; for (let j = 0; j < cfg.SH.length; j++) if (w >= cfg.SH[j][0]) i = j; return [cfg.SH[i], i]; }
  const f = function (t, S) {
    if (!S.ws && NF) { S.ws = { words: S.words }; S.bw = []; }
    if (!S.ws) { S.ws = { words: S.words.map(w => w.line === cfg.breakLine ? null : ({ ...w, s: w.s >= TB ? w.s - DB : w.s, e: w.e >= TB ? w.e - DB : w.e, e2: w.e2 >= TB ? w.e2 - DB : w.e2 })).filter(Boolean) }; S.bw = S.words.filter(w => w.line === cfg.breakLine); }
    const w = wt(t); const [s, i] = shotAt(w); let [t0, cx, cy, z, r, bg, dr, fn] = s; const k = w - t0;
    z *= 1 + dr * k * .25; for (const p of (cfg.punch || [])) { const q = w - p; if (q >= 0 && q < .45) { z *= 1 + .16 * Math.exp(-q * 7); cx += Math.sin(q * 70) * 14 * (1 - q / .45); } } if (fn) ({ cx, cy, z, r } = fn(w, k, { cx, cy, z, r }));
    const B = bg || cfg.defBg; let bz = 1; for (const p of (cfg.bgPunch || [])) { const q = t - p; if (q >= 0 && q < .6) bz *= 1 + .28 * Math.exp(-q * 9); }
    if (window.STK) X.clearRect(0, 0, 1080, 1920); else { X.save(); X.translate(540, 960); X.scale(bz, bz); X.rotate((bz - 1) * .25); X.translate(-540, -960); E.rawBackground(t, B[0], B[1], B[2], B[3]); X.restore(); }
    window.CAMBG = true; window.UIQ = [];
    X.save(); X.translate(540, 960); X.rotate(r); X.scale(z, z); X.translate(-cx, -cy);
    WORLDS[cfg.base](w, S.ws);
    X.restore(); if (window.STK) window.STK.compose(t, B, bz, i); if (window.PIX) window.PIX.compose(t, k, i); const q = window.UIQ; window.UIQ = null; window.CAMBG = false; q.forEach(g => g());
    if (window.STK && i > 0) window.STK.cut(k, i); if (cfg.trans === 'swipe2') { const sw = x => { X.save(); X.translate(x, 0); X.rotate(-.05); X.fillStyle = cfg.transCol || '#111'; X.fillRect(-100, -200, 1300, 2400); X.fillStyle = cfg.transCol2 || '#FF6F59'; X.fillRect(-170, -200, 70, 2400); X.fillRect(1200, -200, 70, 2400); X.fillRect(1300, -200, 26, 2400); X.restore(); }; let q = -1; for (let j = 1; j < cfg.SH.length; j++) { const d = cfg.SH[j][0] - w; if (d > 0 && d < .14) q = 1 - d / .14; } if (q >= 0) sw(1350 * (1 - ease(q))); else if (i > 0 && k < .22) sw(-1350 * ease(k / .22)); }
    if (cfg.trans === 'swipe' && i > 0 && k < .3) { const q = ease(k / .3); X.save(); X.translate(-1250 * q, 0); X.rotate(-.05); X.fillStyle = cfg.transCol || '#111'; X.fillRect(-100, -200, 1300, 2400); X.fillStyle = cfg.transCol2 || '#FF6F59'; X.fillRect(1200, -200, 70, 2400); X.fillRect(1300, -200, 26, 2400); X.restore(); } const fl = (window.STK || window.PIX || cfg.trans) ? 0 : clamp(1 - k / .12); if (i > 0 && fl > 0 && (NF || !(t >= TB && t < TB + DB))) { X.save(); X.globalAlpha = fl * .7; X.fillStyle = '#fff'; X.fillRect(0, 0, 1080, 1920); X.restore(); }
    if (NF) { breakNF(t - TB); return; }
    if (t < TB || t >= TB + DB) return;
    const kb = t - TB;
    X.save(); X.fillStyle = 'rgba(8,8,24,.85)'; X.globalAlpha = clamp(kb / .12); X.fillRect(0, 0, 1080, 1920); X.restore();
    const pk = clamp(1 - Math.max(0, kb - .5) / .3); if (pk > 0) { X.save(); X.globalAlpha = pk; X.fillStyle = '#fff'; rr(70, 150, 40, 120, 10); X.fill(); rr(135, 150, 40, 120, 10); X.fill(); otext('PAUSA', 122, 310, 40, '#fff', '#000', 6); X.restore(); }
    const flip = Math.cos(Math.PI * clamp((kb - .25) / .45)); const ent = eoBack(clamp(kb / .3));
    X.save(); X.translate(540, 640); X.scale(Math.abs(flip) * ent, ent); X.rotate(-.03);
    rr(-420, -210, 840, 420, 44); X.fillStyle = flip > 0 ? '#fff' : cfg.accent; X.fill(); X.lineWidth = 12; X.strokeStyle = '#111'; X.stroke();
    if (flip > 0) { const lw = 680, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); }
    else { const p = 1 + .05 * Math.sin(kb * 14); X.scale(p, p); otext('SIGUE', 0, -95, 150, '#111'); otext('ESTE PERFIL', 0, 75, 150, '#111'); }
    X.restore();
    if (flip <= 0) { const lw = 360, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.save(); rr(540 - lw / 2 - 20, 330 - lh / 2 - 14, lw + 40, lh + 28, 20); X.fillStyle = '#fff'; X.fill(); X.drawImage(LOGO, 540 - lw / 2, 330 - lh / 2, lw, lh); X.restore(); }
    if (kb > .9) { const b = Math.abs(Math.sin(kb * 9)) * 18; otext(cfg.back, 540, 920 + b * .3, 64, '#fff', '#111', 10); otext('▼', 540, 1000 + b, 60, cfg.accent, '#111', 8); }
    burst(540, 640, clamp((kb - .7) / .6), cfg.accent, 14, 470);
    const up = eoBack(clamp(kb / .35));
    animal(cfg.kind, 540, 1950 - 260 * up, 1.25, 'orange', { t, open: kb < 2.1, armUp: 1, bothArms: true, look: 0 });
    subtitles(t, S.bw, 1120);
  };
  function breakNF(kb) {
    const L = DBv + .3; if (kb < 0 || kb > L) return;
    const out = clamp((kb - DBv) / .3); const ent = eoBack(clamp(kb / .22)) * (1 - ease(out));
    const flip = Math.cos(Math.PI * clamp((kb - .18) / .32));
    X.save(); X.translate(540, cfg.cardY || 560); X.scale(Math.abs(flip) * ent * .66, ent * .66); X.rotate(-.035);
    rr(-420, -210, 840, 420, 44); X.fillStyle = flip > 0 ? '#fff' : cfg.accent; X.fill(); X.lineWidth = 14; X.strokeStyle = '#111'; X.stroke();
    if (flip > 0) { const lw = 680, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); }
    else { const p = 1 + .05 * Math.sin(kb * 14); X.scale(p, p); otext('SIGUE', 0, -95, 150, '#111'); otext('ESTE PERFIL', 0, 75, 150, '#111'); const lw = 220, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.save(); rr(-lw / 2 - 14, -300 - lh / 2, lw + 28, lh + 20, 14); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 6; X.stroke(); X.drawImage(LOGO, -lw / 2, -300 - lh / 2 + 10, lw, lh); X.restore(); }
    X.restore();
    burst(540, cfg.cardY || 560, clamp((kb - .4) / .6), cfg.accent, 12, 330);
    const up = eoBack(clamp(kb / .3)) * (1 - ease(out));
    if (up > 0) animal(cfg.kind, 930 + 40 * (1 - up), 2080 - 330 * up, .95, cfg.col || 'orange', { t: kb + TB, open: true, armUp: 1, bothArms: true, look: -1, tilt: -.32, scarf: cfg.scarf });
  }
  f.sfx = NF ? WORLDS[cfg.base].sfx.concat(cfg.SH.slice(1).map(x => [x[0], 'whoosh'])).concat([[TB, 'stamp'], [TB + .18, 'whoosh'], [TB + .45, 'ding']]) : WORLDS[cfg.base].sfx.map(([s, n]) => [s >= TB ? s + DB : s, n]).filter(([s, n]) => !(s > cfg.endReal - .3 && n === 'ding'))
    .concat(cfg.SH.slice(1).map(x => [x[0] >= TB ? x[0] + DB : x[0], 'whoosh'])).concat([[TB, 'stamp'], [TB + .25, 'whoosh'], [TB + .6, 'ding'], [TB + 1.0, 'levelup'], [cfg.endReal, 'ding']]);
  return f;
};
WORLDS.v2c = makeCamWorld({
  base: 'v2', TB: 11.399, DB: 2.457, breakLine: 3, kind: 'bear', accent: '#FFC145', back: 'AHORA VIENE LA SOLUCIÓN', endReal: 23.55,
  defBg: ['#14C2B1', '#0B2F3A', 'grid', '#ffffff'],
  SH: [
    [0, 540, 960, 1, 0, null, 0],
    [2.3, 540, 820, 1.1, .03, ['#FFD166', '#B07A00', 'dots', '#0B2F3A'], .08],
    [4.82, 540, 860, 1.6, -.04, ['#5E6B73', '#22292E', 'grid', '#ffffff'], .06],
    [6.4, 560, 1100, 1.25, -.05, ['#C6F432', '#4E7A00', 'rays', '#0B2F3A'], .1],
    [9.42, 540, 520, 1.5, .03, ['#FF6B6B', '#5A1414', 'stripes', '#ffffff'], .06],
    [11.56, 380, 1450, 1.3, 0, ['#FFF5EC', '#FFD3A6', 'dots', '#FF7A00'], .05, (w, k, c) => ({ ...c, cx: lerp(380, 540, ease(clamp(k / 2.5))), cy: lerp(1450, 1050, ease(clamp((k - 1) / 1.5))) })],
    [15.0, 540, 960, 1.3, 0, ['#14C2B1', '#0B2F3A', 'rays', '#FFC145'], 0, (w, k, c) => ({ ...c, z: lerp(1.35, .97, ease(clamp(k / .7))) })],
    [18.2, 540, 960, 1, 0, null, 0]]
});
})();
