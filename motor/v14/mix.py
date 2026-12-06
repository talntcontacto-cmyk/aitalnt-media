"""Música de fondo original (sintetizada) + efectos + voz. Sin material con derechos."""
import json, wave, sys, numpy as np
SR = 44100
rng = np.random.default_rng(7)

def env_exp(n, tau):
    return np.exp(-np.arange(n) / (tau * SR))

def lowpass(x, a):
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)):  # simple one-pole
        acc += a * (x[i] - acc); y[i] = acc
    return y

def lp_fast(x, a):
    from scipy.signal import lfilter
    return lfilter([a], [1, -(1 - a)], x)

def hp_fast(x, a):
    return x - lp_fast(x, a)

def mtof(m): return 440 * 2 ** ((m - 69) / 12)

def kick():
    n = int(.32 * SR); t = np.arange(n) / SR
    f = 45 + 110 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env_exp(n, .11) * 1.0

def clap():
    n = int(.22 * SR); x = rng.standard_normal(n)
    x = hp_fast(lp_fast(x, .35), .08)
    e = env_exp(n, .05)
    for d in (0.0, 0.012, 0.024):
        k = int(d * SR); e[k:k + 300] += np.linspace(.6, 0, min(300, n - k))
    return x * e * .5

def hat(open_=False):
    n = int((.16 if open_ else .05) * SR); x = rng.standard_normal(n)
    x = hp_fast(x, .5)
    return x * env_exp(n, .05 if open_ else .012) * .22

def tone(freq, dur, kind='saw', tau=.25, harm=7):
    n = int(dur * SR); t = np.arange(n) / SR
    if kind == 'saw':
        x = sum(np.sin(2 * np.pi * freq * h * t) / h for h in range(1, harm + 1))
    elif kind == 'tri':
        x = sum(((-1) ** ((h - 1) // 2)) * np.sin(2 * np.pi * freq * h * t) / h ** 2 for h in range(1, 9, 2))
    elif kind == 'sq':
        x = np.tanh(3 * np.sin(2 * np.pi * freq * t))
    else:
        x = np.sin(2 * np.pi * freq * t)
    a = np.minimum(1, np.arange(n) / (0.004 * SR))
    return x * a * env_exp(n, tau)

def place(buf, x, t0, g=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g

PROG = {
    'pop': [(0, 'M'), (7, 'M'), (9, 'm'), (5, 'M')],
    'minor': [(0, 'm'), (8, 'M'), (3, 'M'), (10, 'M')],
    'chill': [(0, 'M7'), (9, 'm7'), (5, 'M7'), (7, 'M')],
}
CH = {'M': [0, 4, 7], 'm': [0, 3, 7], 'M7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10]}

def music(total, bpm, key, prog, variant):
    beat = 60 / bpm; bar = 4 * beat
    drums = np.zeros(int(total * SR) + SR); bass = drums.copy(); keys = drums.copy(); arp = drums.copy()
    K, C, H, HO = kick(), clap(), hat(), hat(True)
    nb = int(total / beat) + 2
    for b in range(nb):
        t = b * beat
        place(drums, K, t, .9)
        if b % 2 == 1: place(drums, C, t, .8)
        place(drums, H, t + beat / 2, 1)
        if variant % 2 == 0: place(drums, H, t + beat * .25, .5); place(drums, H, t + beat * .75, .5)
        if b % 4 == 3: place(drums, HO, t + beat / 2, .8)
    pg = PROG[prog]; nbar = int(total / bar) + 2
    for br in range(nbar):
        root, q = pg[br % 4]; t0 = br * bar
        for e in range(8):  # bass 8ths
            m = key - 24 + root + (12 if (e % 4 == 3 and variant == 1) else 0)
            place(bass, tone(mtof(m), beat / 2, 'sq', .12), t0 + e * beat / 2, .35)
        notes = [key + root + iv for iv in CH[q]]
        stabs = [0, 1.5, 2.5, 3.5] if variant != 2 else [0, 2]
        for s in stabs:
            for nn in notes:
                place(keys, tone(mtof(nn), beat * 1.2, 'saw', .18 if variant != 2 else .5), t0 + s * beat, .07)
        seq = notes + [notes[1] + 12]
        for e in range(16):  # arp 16ths
            nn = seq[(e * (1 if variant != 1 else 3)) % len(seq)] + 12
            place(arp, tone(mtof(nn), beat / 4, 'tri', .07), t0 + e * beat / 4, .09)
    keys = lp_fast(keys, .25); bass = lp_fast(bass, .2)
    mix = drums * .55 + bass + keys + arp * .8
    mix = mix[:int(total * SR)]
    return mix / (np.abs(mix).max() + 1e-9)

def whoosh(d=.38):
    n = int(d * SR); x = rng.standard_normal(n); t = np.arange(n) / n
    # sweep: band moves up
    out = np.zeros(n); seg = 512
    for i in range(0, n, seg):
        a = .02 + .5 * (t[i] ** 1.5)
        out[i:i + seg] = hp_fast(lp_fast(x[i:i + seg], min(.9, a + .05)), a * .4)
    e = np.sin(np.pi * t) ** 1.5
    return out * e * .9

def pop():
    n = int(.09 * SR); t = np.arange(n) / SR
    f = 500 + 900 * np.exp(-t * 60)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(n, .025) * .5

def ding():
    out = np.zeros(int(1.2 * SR))
    for k, (f, d) in enumerate([(1318.5, 0), (1975.5, .09), (2637, .18)]):
        place(out, tone(f, 1.0, 'sine', .35), d, .35)
    return out

def tick():
    n = int(.03 * SR); return hp_fast(rng.standard_normal(n), .6) * env_exp(n, .006) * .4

def read_wav(f):
    w = wave.open(f); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    if sr != SR:
        a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    return a

def main(vid):
    V = {v['id']: v for v in json.load(open('videos.json'))}; v = V[vid]; st = v['style']
    tm = json.load(open(f'out/{vid}/timing.json')); total = tm[-1]['start'] + tm[-1]['dur']
    voice = read_wav(f'out/{vid}/voice.wav'); N = int(total * SR)
    voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
    variant = int(vid[1:]) % 3
    mus = music(total, st['bpm'], st['key'], st['prog'], variant)
    mus = np.pad(mus, (0, N - len(mus)))[:N]
    # ducking from voice envelope
    envv = lp_fast(np.abs(voice), .0015); envv = envv / (envv.max() + 1e-9)
    duck = np.where(envv > .04, 1.0, 0.0); duck = lp_fast(duck, .0006)
    mg = 0.30 * (1 - duck) + 0.13 * duck
    # fade in/out of music
    fi = np.minimum(1, np.arange(N) / (.15 * SR)); fo = np.minimum(1, (N - np.arange(N)) / (.6 * SR))
    music_tr = mus * mg * fi * fo
    sfx = np.zeros(N)
    for i, x in enumerate(tm):
        s = v['scenes'][i]
        if i > 0: place(sfx, whoosh(), x['start'] - 0.05, .35)
        place(sfx, pop(), x['start'] + 0.18, .5)
        place(sfx, pop(), x['start'] + 0.45, .35)
        if s['type'] in ('brand', 'end') or s.get('overlay'):
            place(sfx, ding(), x['start'] + (0.55 if s.get('overlay') else 0.2), .5)
        if s.get('prop') == 'timer' or s.get('type') == 'stat':
            beat = .25
            for k in range(int(x['dur'] / beat)): place(sfx, tick(), x['start'] + k * beat, .5)
    out = voice * 1.0 + music_tr + sfx
    out = out / max(1.0, np.abs(out).max() / 0.95)
    pcm = (out * 32767).astype(np.int16)
    w = wave.open(f'out/{vid}/mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
    print(vid, 'mix ok', round(total, 2))

if __name__ == '__main__':
    for vid in sys.argv[1:]: main(vid)
