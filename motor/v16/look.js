// Capa de "look" (5 dic, prueba de inspiración de estilo): dibujo animado de mediados de siglo / impresión.
// Ideas generales (colores planos de imprenta, tinta fuera de registro, grano de papel, transiciones de iris). Código propio, sin copiar prompts ni archivos de terceros.
(() => {
const E = window.ENGINE; const { X, clamp } = E;
const N = document.createElement('canvas'); N.width = 270; N.height = 480; const n = N.getContext('2d'); const id = n.createImageData(270, 480);
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < id.data.length; i += 4) { const v = 120 + r() * 135; id.data[i] = v; id.data[i + 1] = v * .97; id.data[i + 2] = v * .9; id.data[i + 3] = 255; }
n.putImageData(id, 0, 0);
const G = document.createElement('canvas'); G.width = 1080; G.height = 1920; const g = G.getContext('2d');
window.withLook = function (vid) {
  const f = WORLDS[vid]; const cuts = (f.sfx || []).filter(x => x[1] === 'whoosh').map(x => x[0]);
  const w = function (t, S) {
    f(t, S);
    // tinta fuera de registro: copia corrida 5 px, en multiply suave
    g.clearRect(0, 0, 1080, 1920); g.drawImage(X.canvas, 0, 0);
    X.save(); X.globalCompositeOperation = 'multiply'; X.globalAlpha = .3; X.drawImage(G, 7, 5); X.restore();
    // tinte de papel crema + grano
    X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = 'rgba(255,240,214,.35)'; X.fillRect(0, 0, 1080, 1920); X.restore();
    X.save(); X.globalCompositeOperation = 'overlay'; X.globalAlpha = .35; const fr = Math.floor(t * 12) % 4; X.drawImage(N, (fr % 2) * -8, (fr >> 1) * -8, 1096, 1936); X.restore();
    // viñeta
    const v = X.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(60,30,0,0)'); v.addColorStop(1, 'rgba(60,30,0,.35)'); X.fillStyle = v; X.fillRect(0, 0, 1080, 1920);
    // iris en los cortes
    for (const c of cuts) { const k = t - c + .14; if (k >= 0 && k < .32) { const a = k < .14 ? 1 - k / .14 : (k - .14) / .18; const R = 80 + a * 1200; X.save(); X.beginPath(); X.rect(0, 0, 1080, 1920); X.arc(540, 900, R, 0, 7, true); X.fillStyle = '#2A1A10'; X.fill('evenodd'); X.restore(); } }
  };
  w.sfx = f.sfx; return w;
};
})();
