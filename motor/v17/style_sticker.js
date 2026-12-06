// Estilo S2 "stickers recortados" (5 dic 2026). Código propio, inspirado en el estilo "Sticker Explainer" de mg-styles-15 (MIT).
// Todo el mundo (personajes, objetos, títulos) se recorta como sticker: borde blanco grueso + sombra dura, sobre papel de color liso.
// Subtítulos como etiquetas adhesivas; transición en cada corte = sticker gigante que barre la pantalla. Se activa con STK=1 en render.mjs.
(() => {
const E = window.ENGINE; const { X, clamp, lerp, ease, eoBack, rr } = E;
const L = document.createElement('canvas'); L.width = 1080; L.height = 1920; const l = L.getContext('2d');
const S = document.createElement('canvas'); S.width = 1080; S.height = 1920; const s = S.getContext('2d');
const P = document.createElement('canvas'); P.width = 270; P.height = 480; const p = P.getContext('2d'); const id = p.createImageData(270, 480);
let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < id.data.length; i += 4) { const v = 235 + rnd() * 20; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } p.putImageData(id, 0, 0);
const CUTCOL = ['#FF4FA0', '#FFD60A', '#22D3EE', '#B8FF3C', '#FF7A00', '#9B6BFF'];
function silhouette(col) { s.globalCompositeOperation = 'source-over'; s.clearRect(0, 0, 1080, 1920); s.drawImage(L, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = col; s.fillRect(0, 0, 1080, 1920); s.globalCompositeOperation = 'source-over'; }
window.STK = {
  compose(t, B, bz) {
    l.clearRect(0, 0, 1080, 1920); l.drawImage(X.canvas, 0, 0);
    // papel liso del color del plano + textura
    X.clearRect(0, 0, 1080, 1920); X.fillStyle = B[0]; X.fillRect(0, 0, 1080, 1920);
    X.save(); X.globalCompositeOperation = 'multiply'; X.drawImage(P, 0, 0, 1080, 1920); X.restore();
    // puntitos de papel picado para que el fondo no quede muerto
    X.save(); X.globalAlpha = .18; X.fillStyle = B[1]; for (let i = 0; i < 26; i++) { const x = (i * 211 + t * 30) % 1180 - 50, y = (i * 137) % 1920; X.save(); X.translate(x, y); X.rotate(i + t * .5); rr(-18, -9, 36, 18, 6); X.fill(); X.restore(); } X.restore();
    // sombra dura
    silhouette('rgba(20,10,30,.38)'); X.drawImage(S, 12, 16);
    // borde blanco grueso (8 direcciones)
    silhouette('#fff'); const R = 9; for (let a = 0; a < 8; a++) X.drawImage(S, Math.cos(a * Math.PI / 4) * R, Math.sin(a * Math.PI / 4) * R);
    X.drawImage(L, 0, 0);
  },
  cut(k, i) {
    // sticker gigante que cruza en diagonal y destapa el plano nuevo
    const d = .34; if (k > d) return; const q = k / d; const x = lerp(-900, 1900, ease(q)); const c = CUTCOL[i % CUTCOL.length];
    X.save(); X.translate(x, 960); X.rotate(-.35); X.fillStyle = 'rgba(20,10,30,.35)'; rr(-560 + 14, -1500 + 18, 1120, 3000, 90); X.fill();
    X.fillStyle = '#fff'; rr(-560, -1500, 1120, 3000, 90); X.fill(); X.fillStyle = c; rr(-530, -1470, 1060, 2940, 70); X.fill();
    X.restore();
  }
};
window.SUBSTYLE = function (t, words, y) {
  const i = words.findIndex(w => t >= w.s && t < w.e2); if (i < 0) return;
  const gid = words[i].g; const grp = words.filter(w => w.g === gid); const c = CUTCOL[gid % CUTCOL.length];
  const px = 70; X.font = `400 ${px}px Anton`; const txt = grp.map(w => w.w).join(' '); let W = X.measureText(txt).width + 70; const sc0 = W > 980 ? 980 / W : 1;
  const k = (t - grp[0].s) / .22; const e = k <= 0 ? 0 : eoBack(clamp(k)); const rot = (gid % 2 ? .035 : -.035) * (1 + (1 - clamp(k)) * 2);
  X.save(); X.translate(540, y + 10); X.rotate(rot); X.scale(e * sc0, e * sc0);
  X.fillStyle = 'rgba(20,10,30,.38)'; rr(-W / 2 + 10, -62 + 12, W, 124, 26); X.fill();
  X.fillStyle = '#fff'; rr(-W / 2 - 10, -72, W + 20, 144, 32); X.fill(); X.fillStyle = c; rr(-W / 2, -62, W, 124, 24); X.fill();
  // esquina despegada
  X.fillStyle = '#E8E8E8'; X.beginPath(); X.moveTo(W / 2 - 34, 62); X.lineTo(W / 2, 28); X.lineTo(W / 2, 62); X.closePath(); X.fill();
  let x = -W / 2 + 35; X.textAlign = 'left'; X.textBaseline = 'middle';
  for (const w of grp) { const on = t >= w.s; const cur = on && w === words[i]; X.fillStyle = cur ? '#fff' : (on ? '#111' : 'rgba(17,17,17,.45)'); if (cur) { X.lineWidth = 8; X.strokeStyle = '#111'; X.lineJoin = 'round'; X.strokeText(w.w, x, 4); } X.fillText(w.w, x, 4); x += X.measureText(w.w + ' ').width; }
  X.restore();
};
})();
