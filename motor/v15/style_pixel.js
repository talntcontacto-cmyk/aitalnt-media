// Estilo S3 "videojuego pixel" (5 dic 2026). Código propio, inspirado en el estilo "Pixel Art" de mg-styles-15 (MIT) y "16-bit Pixel RPG" de lemo-opuscar (solo la idea; no se copió su prompt).
// El mundo se reduce a 270x480, se posteriza con tramado ordenado y se agranda x4 sin suavizado. La interfaz queda nítida:
// subtítulos en caja de diálogo con letra pixel que se escribe sola, popups de juego ("STRIKE! +4", "MISS") y transición de mosaico en cada corte.
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, rr } = E;
const SW = 360, SH = 640; const M = document.createElement('canvas'); M.width = SW; M.height = SH; const m = M.getContext('2d', { willReadFrequently: true });
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
window.PIX = {
  compose(t, k, i) {
    // mosaico en los cortes: bloques grandes que se achican
    const blk = i > 0 && k < .32 ? Math.round(lerp(36, 6, ease(k / .32))) : 6;
    const w = Math.round(1080 / blk), h = Math.round(1920 / blk);
    m.imageSmoothingEnabled = true; m.clearRect(0, 0, SW, SH); m.drawImage(X.canvas, 0, 0, w, h);
    const d = m.getImageData(0, 0, w, h); const a = d.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = (y * w + x) * 4; const th = (BAY[(y & 3) * 4 + (x & 3)] / 16 - .5) * 40; for (let c = 0; c < 3; c++) { const v = a[o + c] + th; a[o + c] = Math.max(0, Math.min(255, Math.round(v / 51) * 51)); } }
    m.putImageData(d, 0, 0);
    X.save(); X.imageSmoothingEnabled = false; X.drawImage(M, 0, 0, w, h, 0, 0, 1080, 1920); X.restore();
    // líneas de pantalla suaves
    X.save(); X.globalAlpha = .07; X.fillStyle = '#000'; for (let y = 0; y < 1920; y += 8) X.fillRect(0, y, 1080, 3); X.restore();
  }
};
function ptext(s, x, y, px, fill, o = {}) { X.save(); X.font = `400 ${px}px PressStart`; X.textAlign = o.align || 'center'; X.textBaseline = 'middle'; X.fillStyle = o.shadow || '#111'; X.fillText(s, x + px * .15, y + px * .15); X.fillStyle = fill; X.fillText(s, x, y); X.restore(); }
// subtítulos: caja de diálogo de RPG, el texto se escribe letra a letra
window.SUBSTYLE = function (t, words, y) {
  const i = words.findIndex(w => t >= w.s && t < w.e2); if (i < 0) return;
  const gid = words[i].g; const grp = words.filter(w => w.g === gid);
  const full = grp.map(w => w.w).join(' '); let n = 0, acc = 0; for (const w of grp) { if (t >= w.s) n = acc + Math.ceil(w.w.length * clamp((t - w.s) / .12)); acc += w.w.length + 1; }
  let px = 44; X.font = `400 ${px}px PressStart`; let tw = X.measureText(full).width; if (tw > 900) { px = Math.floor(px * 900 / tw); X.font = `400 ${px}px PressStart`; tw = X.measureText(full).width; }
  const W = 980, H = 150, x0 = 50, y0 = y - 75;
  X.save(); X.fillStyle = '#111'; X.fillRect(x0 - 8, y0 - 8, W + 16, H + 16); X.fillStyle = '#fff'; X.fillRect(x0 - 4, y0 - 4, W + 8, H + 8); X.fillStyle = '#1B1F6B'; X.fillRect(x0, y0, W, H);
  ptext(full.slice(0, n), 540 - tw / 2, y + 4, px, '#fff', { align: 'left' });
  if (n >= full.length && Math.floor(t * 4) % 2) { X.fillStyle = '#FFD60A'; X.beginPath(); X.moveTo(x0 + W - 50, y0 + H - 40); X.lineTo(x0 + W - 22, y0 + H - 40); X.lineTo(x0 + W - 36, y0 + H - 24); X.closePath(); X.fill(); }
  X.restore();
};
const PCUES = {
  v8c: [[4.55, 5.6, 'MISS!', '#FF3D57', 780, 560], [5.0, 5.7, '-1 VIDA', '#fff', 300, 700], [11.15, 12.3, 'STRIKE! +4', '#FFD60A', 640, 880], [14.47, 15.3, 'COMBO! +3', '#22D3EE', 640, 880], [19.05, 19.9, 'PERFECT! +3', '#B8FF3C', 640, 880], [22.9, 24.15, 'NIVEL SUPERADO', '#FFD60A', 540, 1330]],
};
window.withPixel = function (vid) {
  const f = WORLDS[vid]; const cues = PCUES[vid] || [];
  const w = function (t, S) {
    f(t, S);
    for (const [a, b, txt, col, x, y] of cues) { if (t < a || t >= b) continue; const k = (t - a) / .2; const s = k < 1 ? Math.round(eoBack(k) * 4) / 4 : 1; const bob = Math.floor(t * 6) % 2 ? -6 : 0; X.save(); X.translate(x, y + bob); X.scale(s, s); ptext(txt, 0, 0, txt.length > 11 ? 52 : 64, col); X.restore(); }
  };
  w.sfx = f.sfx.concat(cues.map(c => [c[0], 'levelup']));
  return w;
};
})();
