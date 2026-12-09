import { createRequire } from 'module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
import fs from 'fs'; import { spawn } from 'child_process';
const [,, vid, mode, arg] = process.argv;
const T = JSON.parse(fs.readFileSync(`out/${vid}/timing.json`)); const WH = JSON.parse(fs.readFileSync(`out/${vid}/words.json`));
const REPL = [['ce ve', 'CV'], ['Ai Tálent', 'AITalnt'], ['pe de efe', 'PDF'], ['logro.', 'LOGRO.'], ['red.', 'RED.'], ['clase be', 'clase B']];
const logo = 'data:image/png;base64,' + fs.readFileSync('logo/logo.png').toString('base64');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/engine.html');
await p.evaluate(async ({ logo }) => { window.LOGO_URL = logo; }, { logo });
await p.addScriptTag({ path: 'core.js' }); await p.addScriptTag({ path: 'worlds.js' }); await p.addScriptTag({ path: 'worlds_b.js' }); await p.addScriptTag({ path: 'worlds_c.js' }); await p.addScriptTag({ path: 'worlds_d.js' }); await p.addScriptTag({ path: 'worlds_e.js' }); await p.addScriptTag({ path: 'worlds_f.js' }); await p.addScriptTag({ path: 'worlds_g.js' }); await p.addScriptTag({ path: 'worlds_h.js' }); await p.addScriptTag({ path: 'worlds_i.js' }); await p.addScriptTag({ path: 'worlds_j.js' }); await p.addScriptTag({ path: 'worlds_k.js' }); await p.addScriptTag({ path: 'worlds_l.js' }); await p.addScriptTag({ path: 'worlds_m.js' }); if (process.env.HZ) await p.addScriptTag({ path: 'hanazi.js' }); if (process.env.STK) await p.addScriptTag({ path: 'style_sticker.js' }); if (process.env.PIX) await p.addScriptTag({ path: 'style_pixel.js' });
await p.evaluate(async () => { await document.fonts.load('400 50px Anton'); await document.fonts.load('900 50px Inter'); await document.fonts.load('400 50px Inter'); await document.fonts.load('700 50px Fredoka'); await document.fonts.load('400 30px PressStart'); await new Promise(r => { if (ENGINE.LOGO.complete) r(); else ENGINE.LOGO.onload = r; }); });
await p.evaluate(({ T, WH, REPL, vid, process_LOOK, process_HZ }) => { window.S = { words: ENGINE.buildWords(T.lines, T.tm, WH, REPL) }; const LK = process_LOOK; const fw = window.withPixel ? withPixel(vid) : (process_HZ && window.withHanazi) ? withHanazi(vid) : (LK ? withLook(vid) : WORLDS[vid]); window.draw = t => { fw(t, window.S); }; window.SFXL = fw.sfx; }, { T, WH, REPL, vid, process_LOOK: !!process.env.LOOK, process_HZ: !!process.env.HZ });
fs.writeFileSync(`out/${vid}/sfx.json`, JSON.stringify(await p.evaluate(() => window.SFXL)));
const total = T.total;
if (mode === 'stills') {
  for (const s of arg.split(',')) { const d = await p.evaluate(t => { draw(t); return document.getElementById('c').toDataURL('image/jpeg', .85); }, +s); fs.writeFileSync(`out/${vid}/st_${s}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
} else {
  const fps = 30, N = Math.ceil(total * fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '' + fps, '-c:v', 'mjpeg', '-i', '-', '-i', `out/${vid}/mix.wav`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', `out/${vid}.mp4`]);
  for (let i = 0; i < N; i++) {
    const d = await p.evaluate(t => { draw(t); return document.getElementById('c').toDataURL('image/jpeg', .9); }, i / fps);
    if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('ok', vid, N);
}
await b.close();
