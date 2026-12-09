import json,sys,numpy as np,wave
from mix import *
ST={'v1c':dict(bpm=118,key=60,prog='pop'),'v1b':dict(bpm=118,key=60,prog='pop'),'v1':dict(bpm=118,key=60,prog='pop'),'v2':dict(bpm=108,key=57,prog='chill')}
def boing():
    n=int(.28*SR);t=np.arange(n)/SR;f=180+260*np.exp(-t*9)*(1+.3*np.sin(2*np.pi*18*t));return np.sin(2*np.pi*np.cumsum(f)/SR)*env_exp(n,.09)*.6
def stamp():
    n=int(.25*SR);x=lp_fast(rng.standard_normal(n),.15)*env_exp(n,.03);return (x*2+kick()[:n]*.8)*.7
def sad():
    out=np.zeros(int(.9*SR))
    for k,f in enumerate([392,370,349,330]): place(out,tone(f,.3,'tri',.15),k*.18,.35)
    return out
def levelup():
    out=np.zeros(int(.8*SR))
    for k,m in enumerate([72,76,79,84]): place(out,tone(mtof(m),.25,'sq',.08),k*.07,.25)
    return out
def typing():
    out=np.zeros(int(.9*SR))
    for k in range(9): place(out,tick(),k*.09,1.2)
    return out
def scratch():
    n=int(.3*SR);x=hp_fast(rng.standard_normal(n),.3)*np.sin(np.linspace(0,np.pi,n));return x*.35
def clank():
    n=int(.22*SR);t=np.arange(n)/SR;x=(np.sin(2*np.pi*520*t)+.7*np.sin(2*np.pi*1310*t)+.5*np.sin(2*np.pi*2270*t))*env_exp(n,.04)+hp_fast(rng.standard_normal(n),.3)*env_exp(n,.01)
    return x*.5
def choo():
    n=int(.7*SR);t=np.arange(n)/SR;a=np.minimum(1,t/.05)*np.minimum(1,(.7-t)/.15)
    x=sum(np.sin(2*np.pi*f*t) for f in (466,587,698))/3*a+hp_fast(rng.standard_normal(n),.2)*a*.15
    return x*.45
def launch():
    n=int(1.1*SR);t=np.arange(n)/SR;x=lp_fast(rng.standard_normal(n),.08)*np.minimum(1,t/.08)*np.exp(-t*1.2)*1.6+np.sin(2*np.pi*np.cumsum(60+80*t)/SR)*np.exp(-t*2)*.5
    return x*.7
def boom():
    n=int(1.2*SR);t=np.arange(n)/SR;x=lp_fast(rng.standard_normal(n),.05)*np.exp(-t*3)*2.2+np.sin(2*np.pi*np.cumsum(90*np.exp(-t*3)+30)/SR)*np.exp(-t*2.5)
    return x*.8
def sputter():
    out=np.zeros(int(1.0*SR))
    for k in range(7): n=int(.07*SR); place(out,lp_fast(rng.standard_normal(n),.2)*env_exp(n,.02),k*.13+rng.random()*.03,.9)
    return out*.8
def engine():
    n=int(.8*SR);t=np.arange(n)/SR;f=70+50*np.minimum(1,t/.5);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.minimum(1,t/.05)*np.minimum(1,(.8-t)/.2)
    return lp_fast(x,.08)*.5
def screech():
    n=int(.45*SR);t=np.arange(n)/SR;x=np.sin(2*np.pi*np.cumsum(2600-900*t)/SR)*(1+.5*np.sin(2*np.pi*60*t))*np.minimum(1,(.45-t)/.1)
    return (x*.25+hp_fast(rng.standard_normal(n),.4)*.15)*np.minimum(1,t/.02)
def honk():
    n=int(.35*SR);t=np.arange(n)/SR;x=(np.sign(np.sin(2*np.pi*415*t))+np.sign(np.sin(2*np.pi*523*t)))*.5*np.minimum(1,t/.01)*np.minimum(1,(.35-t)/.05)
    return lp_fast(x,.15)*.5
def scan():
    n=int(1.2*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*np.cumsum(600+500*np.sin(2*np.pi*1.5*t))/SR)*np.minimum(1,t/.05)*np.minimum(1,(1.2-t)/.2)*.25
def strike():
    out=np.zeros(int(1.0*SR))
    for k in range(10):
        n=int(.12*SR);t=np.arange(n)/SR;f=900+rng.random()*900
        place(out,(np.sin(2*np.pi*f*t)*env_exp(n,.03)+hp_fast(rng.standard_normal(n),.3)*env_exp(n,.015))*.5,.0+k*.025+rng.random()*.03,.8)
    return out
def roll():
    n=int(1.0*SR);t=np.arange(n)/SR;x=lp_fast(rng.standard_normal(n),.02)*(1+.4*np.sin(2*np.pi*9*t))*np.minimum(1,t/.1)*np.minimum(1,(1-t)/.2)
    return x*2.0
def gutter():
    n=int(.6*SR);t=np.arange(n)/SR;return (lp_fast(rng.standard_normal(n),.03)*2+np.sin(2*np.pi*np.cumsum(220-120*t)/SR)*.3)*np.exp(-t*3)*.7
def sand():
    n=int(1.0*SR);t=np.arange(n)/SR;return hp_fast(rng.standard_normal(n),.5)*np.sin(np.pi*t)*.18

def spring():
    n=int(.5*SR);t=np.arange(n)/SR;f=120+900*t*np.exp(-t*3)+60*np.sin(2*np.pi*22*t);return np.sin(2*np.pi*np.cumsum(f)/SR)*env_exp(n,.25)*.5
def chime():
    out=np.zeros(int(.9*SR))
    for k,m in enumerate([84,88,91,96]): place(out,tone(mtof(m),.5,'tri',.2),k*.06,.18)
    return out
# ---- v18 (7 dic): audio más limpio (comentario de un usuario: "sonido muy bruto, voz muy baja") ----
SFXG=.3  # efectos ~10 dB más bajos que en v17 (nunca por encima de la voz)
def compress(x, thr=.18, ratio=3.0, makeup=1.6):
    env=lp_fast(np.abs(x),.002); g=np.ones_like(x); over=env>thr
    g[over]=(thr+(env[over]-thr)/ratio)/env[over]; g=lp_fast(g,.003)
    y=x*g*makeup; return y/max(1.,np.abs(y).max()/.98)
def loudnorm(path, I=-14, TP=-1.5, LRA=9):
    """Normaliza a -14 LUFS integrados con picos verdaderos bajo -1,5 dBTP (dos pasadas de ffmpeg loudnorm)."""
    import subprocess, json as _j, os
    pre='alimiter=limit=0.5:attack=3:release=60:level=false,'
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',path,'-af',pre+f'loudnorm=I={I}:TP={TP}:LRA={LRA}:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    m=_j.loads(r[r.rfind('{'):r.rfind('}')+1]); tmp=path+'.ln.wav'
    af=pre+f"loudnorm=I={I}:TP={TP}:LRA={LRA}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',path,'-af',af,'-ar',str(SR),'-ac','1',tmp],check=True); os.replace(tmp,path)
SFX={'spring':spring,'chime':chime,'strike':strike,'roll':roll,'gutter':gutter,'sand':sand,'launch':launch,'boom':boom,'sputter':sputter,'engine':engine,'screech':screech,'honk':honk,'scan':scan,'clank':clank,'choo':choo,'boing':boing,'stamp':stamp,'sad':sad,'levelup':levelup,'type':typing,'scratch':scratch,'pop':pop,'ding':ding,'whoosh':whoosh,'tick':tick}
for vid in sys.argv[1:]:
    T=json.load(open(f'out/{vid}/timing.json'));total=T['total'];N=int(total*SR)
    voice=read_wav(f'out/{vid}/voice.wav');voice=np.pad(voice,(0,max(0,N-len(voice))))[:N]
    import music2
    st=ST.get(vid,{})
    if vid=='v1c': mus=music2.dembow(total)
    elif vid=='v2c': mus=music2.lofi(total)
    elif vid=='v3c': mus=music2.funk(total)
    elif vid=='v4c': mus=music2.cumbia(total)
    elif vid=='v5c': mus=music2.synthwave(total)
    elif vid=='v6c': mus=music2.bossa(total)
    elif vid=='v7c': mus=music2.house(total)
    elif vid=='v8c': mus=music2.ska(total)
    elif vid=='v9c': mus=music2.swing(total)
    elif vid=='v10c': mus=music2.boombap(total)
    elif vid=='v11c': mus=music2.tango(total)
    elif vid=='v12c': mus=music2.bossa(total)
    elif vid=='v13c': mus=music2.synthwave(total)
    elif vid=='v15c': mus=music2.funk(total)
    elif vid=='v14c': mus=music2.tango(total)
    elif vid=='v16c': mus=music2.chacha(total)
    else: mus=music(total,st['bpm'],st['key'],st['prog'],int(vid[1])%3);mus=np.pad(mus,(0,N-len(mus)))[:N]
    envv=lp_fast(np.abs(voice),.0015);envv=envv/(envv.max()+1e-9);duck=lp_fast(np.where(envv>.04,1.,0.),.0006)
    mg=.26*(1-duck)+.11*duck;fo=np.minimum(1,(N-np.arange(N))/(.6*SR))
    sfx=np.zeros(N)
    for t,k in json.load(open(f'out/{vid}/sfx.json')):
        g={'ding':.4,'whoosh':.3,'tick':.6,'type':.5}.get(k,.45); place(sfx,SFX[k](),t,g)
    # v18 (7 dic, KD): voz comprimida y siempre arriba, efectos -6 dB, música un poco más baja bajo la voz
    voice=compress(voice)
    out=voice+mus*mg*fo*.85+sfx*SFXG; out=out/max(1.,np.abs(out).max()/.95)
    w=wave.open(f'out/{vid}/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();loudnorm(f'out/{vid}/mix.wav');print(vid,'mix',total)
