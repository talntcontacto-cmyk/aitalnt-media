// Estilo "subtítulos de programa de variedades" (5 dic, prueba): letras gordas redondeadas en capas (relleno saturado,
// borde blanco grueso, borde de color y sombra), entrada con rebote 0 → 1,15 → 1 en ~8 cuadros, palabras con 2 cuadros de desfase,
// leve vaivén mientras están en pantalla y stickers de emoción (explosión con líneas radiales, ???, gotas de sudor, destellos y sello).
// Inspirado en el estilo 15 de mg-styles-15 (MIT). Código propio.
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, tw } = E;
const PALS = [['#FF4FA0', '#7A0A45'], ['#FFD60A', '#8A4B00'], ['#22D3EE', '#0B3A6B'], ['#B8FF3C', '#2F5E00']];
const over = k => k <= 0 ? 0 : k < .6 ? lerp(0, 1.15, ease(k / .6)) : k < 1 ? lerp(1.15, 1, ease((k - .6) / .4)) : 1; // 0 → 1,15 → 1
function htext(s, x, y, px, fill, dark, o = {}) {
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(o.sc ?? 1, o.sc ?? 1);
  X.font = `700 ${px}px Fredoka`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
  X.fillStyle = 'rgba(0,0,0,.35)'; X.fillText(s, px * .07, px * .1); // sombra
  X.lineWidth = px * .27; X.strokeStyle = dark; X.strokeText(s, 0, 0); // borde de color exterior
  X.lineWidth = px * .15; X.strokeStyle = '#fff'; X.strokeText(s, 0, 0); // borde blanco grueso
  if (o.grad) { const g = X.createLinearGradient(0, -px / 2, 0, px / 2); g.addColorStop(0, '#fff'); g.addColorStop(.35, fill); g.addColorStop(1, fill); X.fillStyle = g; } else X.fillStyle = fill;
  X.fillText(s, 0, 0); X.restore();
}
window.SUBSTYLE = function (t, words, y) {
  const i = words.findIndex(w => t >= w.s && t < w.e2); if (i < 0) return;
  const gid = words[i].g; const grp = words.filter(w => w.g === gid); const [fill, dark] = PALS[gid % PALS.length];
  let px = 106; X.font = `700 ${px}px Fredoka`; const gap = X.measureText(' ').width;
  let total = grp.reduce((s, w) => s + X.measureText(w.w).width, 0) + gap * (grp.length - 1); if (total > 940) { px *= 940 / total; X.font = `700 ${px}px Fredoka`; total = 940; }
  let x = 540 - total / 2; const t0 = grp[0].s;
  grp.forEach((w, j) => {
    X.font = `700 ${px}px Fredoka`; const ww = X.measureText(w.w).width;
    const k = (t - t0 - j * 1 / 30) / (6 / 30); const on = t >= w.s;
    const sc = (k <= 0 ? 0.55 : .55 + .45 * over(clamp(k))) * (on && t < w.e2 && w === words[i] ? 1.08 : 1);
    if (sc > 0) htext(w.w, x + ww / 2, y + 20 + Math.sin(t * 7 + j) * 4, px, fill, dark, { sc, rot: Math.sin(t * 5 + j * 1.7) * .035 });
    x += ww + gap;
  });
};
function explosion(x, y, r, k, txt, fill, dark, t) {
  const s = over(clamp(k)); if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(-.08 + Math.sin(t * 6) * .03); X.scale(s, s);
  X.lineWidth = 10; X.strokeStyle = '#111'; X.fillStyle = '#fff';
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + t * .5; X.beginPath(); X.moveTo(Math.cos(a) * r * 1.15, Math.sin(a) * r * .8); X.lineTo(Math.cos(a) * r * 1.6, Math.sin(a) * r * 1.1); X.lineWidth = 8; X.strokeStyle = dark; X.stroke(); }
  X.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, rr = i % 2 ? r * .78 : r * 1.08; X.lineTo(Math.cos(a) * rr * 1.25, Math.sin(a) * rr * .85); } X.closePath(); X.fillStyle = PALS[1][0]; X.fill(); X.lineWidth = 9; X.strokeStyle = '#111'; X.stroke();
  X.font = `700 100px Fredoka`; const tp = Math.min(r * .62, 100 * r * 2.0 / X.measureText(txt).width); htext(txt, 0, 4, tp, fill, dark, {}); X.restore();
}
function sparkle(x, y, r, t, c = '#fff') { const k = .6 + .4 * Math.sin(t * 12 + x); X.save(); X.translate(x, y); X.scale(k, k); X.rotate(t * 2); X.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .22 : r; X.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } X.closePath(); X.fillStyle = c; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke(); X.restore(); }
function sweat(x, y, k, t) { if (k <= 0) return; for (let i = 0; i < 3; i++) { const q = ((t * 1.4 + i * .33) % 1); X.save(); X.globalAlpha = 1 - q; X.translate(x + i * 34, y + q * 70); X.beginPath(); X.moveTo(0, -24); X.quadraticCurveTo(16, 4, 0, 14); X.quadraticCurveTo(-16, 4, 0, -24); X.fillStyle = '#7FD3FF'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#111'; X.stroke(); X.restore(); } }
function stamp(x, y, k, t, l1, l2) { const s = k <= 0 ? 0 : k < .25 ? lerp(2.2, .92, ease(k / .25)) : lerp(.92, 1, ease(clamp((k - .25) / .2))); if (s <= 0) return; X.save(); X.translate(x, y); X.rotate(-.2); X.scale(s, s); X.globalAlpha = clamp(k * 6); X.lineWidth = 12; X.strokeStyle = '#E0157A'; X.beginPath(); X.arc(0, 0, 150, 0, 7); X.stroke(); X.lineWidth = 5; X.beginPath(); X.arc(0, 0, 124, 0, 7); X.stroke(); htext(l1, 0, -26, 56, '#FF4FA0', '#7A0A45'); htext(l2, 0, 40, 40, '#FFD60A', '#8A4B00'); X.restore(); }
// cues por video: [desde, hasta, tipo, ...]
const CUES = {
  v8c: [
    [3.75, 5.0, 'boom', 790, 450, 190, '¿¡PÉSIMO!?'],
    [4.6, 5.7, 'sweat', 330, 1250],
    [5.0, 5.7, 'aside', 700, 860, '(silencio incómodo)'],
    [5.85, 8.3, 'qqq', 300, 440],
    [11.15, 12.2, 'yay', 800, 860, '¡BIEN!'],
    [14.47, 15.2, 'yay', 800, 860, '¡ELEGANTE!'],
    [19.05, 19.75, 'boom', 760, 860, 180, '¡STRIKE!'],
    [22.9, 24.15, 'stamp', 800, 1330, 'APROBADO', 'POR RRHH'],
  ],
};
window.withHanazi = function (vid) {
  const f = WORLDS[vid]; const cues = (window.HZCUES || {})[vid] || CUES[vid] || [];
  const w = function (t, S) {
    f(t, S);
    for (const c of cues) {
      const [a, b, ty] = c; if (t < a || t >= b) continue; const k = (t - a) / (8 / 30), out = clamp((b - t) / .15);
      X.save(); X.globalAlpha = out;
      if (ty === 'boom') explosion(c[3], c[4], c[5], k, c[6], '#FF2E88', '#2A0018', t);
      if (ty === 'sweat') sweat(c[3], c[4], 1, t);
      if (ty === 'aside') htext(c[5], c[3], c[4], 64, '#fff', '#111', { sc: over(clamp(k)), rot: -.08 + Math.sin(t * 4) * .02 });
      if (ty === 'qqq') for (let i = 0; i < 3; i++) { const kk = clamp((t - a - i * .12) / (8 / 30)); htext('?', c[3] + i * 120, c[4] - Math.abs(Math.sin((t - a) * 7 + i)) * 40, 150, PALS[2][0], PALS[2][1], { sc: over(kk), rot: (i - 1) * .2 }); }
      if (ty === 'yay') { htext(c[5], c[3], c[4], 110, '#FFD60A', '#8A4B00', { sc: over(clamp(k)), rot: -.1 + Math.sin(t * 6) * .03, grad: true }); for (let i = 0; i < 5; i++) sparkle(c[3] + Math.cos(i * 1.3) * 260, c[4] + Math.sin(i * 1.9) * 110, 30 + (i % 2) * 14, t + i); }
      if (ty === 'stamp') stamp(c[3], c[4], (t - a) / 1.2, t, c[5], c[6]);
      X.restore();
    }
  };
  w.sfx = f.sfx.concat(cues.map(c => [c[0] + .07, { boom: 'stamp', sweat: 'pop', aside: 'pop', qqq: 'scratch', yay: 'ding', stamp: 'stamp' }[c[2]]])).concat(cues.filter(c => c[2] === 'qqq' || c[2] === 'yay').map(c => [c[0] + .2, 'boing']));
  return w;
};
})();
