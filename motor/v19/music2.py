"""Músicas originales nuevas (2 dic): dembow-marimba y lofi-rhodes. Sintetizadas, sin material ajeno."""
import numpy as np
from mix import SR, rng, env_exp, lp_fast, hp_fast, mtof, kick, tone, place
def marimba(f, d=.35):
    n=int(d*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*4*t)*env_exp(n,.02))*env_exp(n,.12)
def rim():
    n=int(.06*SR); x=hp_fast(rng.standard_normal(n),.4)*env_exp(n,.01); t=np.arange(n)/SR
    return (x*.6+np.sin(2*np.pi*1700*t)*env_exp(n,.008))*.5
def shaker():
    n=int(.05*SR); return hp_fast(rng.standard_normal(n),.6)*np.sin(np.linspace(0,np.pi,n))*.12
def dembow(total, bpm=96, key=62):
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); ld=dr.copy(); pd=dr.copy()
    K=kick(); R=rim(); prog=[0,-4,3,-2]
    mel=[0,3,5,7,10,7,5,3, 0,5,7,12,10,7,5,7]
    for b in range(int(total/beat)+2):
        t=b*beat; place(dr,K,t,.85)
        for off in (.75,1.5):
            if (b%2==0 and off==.75) or (b%2==1 and off==1.5) or off==.75: pass
        place(dr,R,t+.75*beat,.8)
        if b%2==1: place(dr,R,t+.5*beat,.8)
        for q in range(4): place(dr,shaker(),t+q*beat/4,1)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; root=key+prog[br%4]
        for p in (0,1.5,2,3.5): place(ba,np.sin(2*np.pi*mtof(root-24)*np.arange(int(beat*.9*SR))/SR)*env_exp(int(beat*.9*SR),.25),t0+p*beat,.55)
        for e in range(8):
            if (e+br)%3==2: continue
            m=root+12+[0,3,7,10,12,15][ (mel[(e+br*8)%16]//2)%6 ]
            place(ld,marimba(mtof(m)),t0+e*beat/2,.22)
        for iv in (0,3,7):
            n=int(4*beat*SR); x=tone(mtof(root+iv),4*beat,'saw',2.5,5); place(pd,x,t0,.025)
    pd=lp_fast(pd,.06)
    m=dr*.6+ba+ld+pd; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def rhodes(f,d):
    n=int(d*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*2*f*t)*env_exp(n,.3))*env_exp(n,1.2)*(1+.15*np.sin(2*np.pi*5*t))
def lofi(total, bpm=84, key=57):
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ky=dr.copy(); ba=dr.copy()
    K=kick()*.8; sn=lp_fast(rng.standard_normal(int(.2*SR)),.25)*env_exp(int(.2*SR),.06)*.6
    ch=[[0,4,7,11,14],[-3,0,4,7,11],[2,5,9,12,16],[-5,-1,2,5,9]]
    for b in range(int(total/beat)+2):
        t=b*beat
        if b%4 in (0,): place(dr,K,t,.8)
        if b%4==2: place(dr,K,t+.5*beat,.7)
        if b%2==1: place(dr,sn,t,.8)
        for q,sw in ((0,0),(1,.62)): place(dr,hp_fast(rng.standard_normal(int(.04*SR)),.55)*env_exp(int(.04*SR),.01)*.18,t+sw*beat,1)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=ch[br%4]
        for i,iv in enumerate(c): place(ky,rhodes(mtof(key+iv),4*beat),t0+i*.03,.09)
        place(ky,rhodes(mtof(key+c[2]+12),beat),t0+2.5*beat,.05)
        place(ba,np.sin(2*np.pi*mtof(key+c[0]-24)*np.arange(int(3*beat*SR))/SR)*env_exp(int(3*beat*SR),.8),t0,.5)
    crack=np.zeros(N); idx=rng.integers(0,N,int(total*40)); crack[idx]=rng.standard_normal(len(idx))*.5; crack=lp_fast(crack,.5)+lp_fast(rng.standard_normal(N),.02)*.05
    m=lp_fast(dr*.7+ky+ba,.35)+crack*.6; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def funk(total, bpm=106, key=55):
    beat=60/bpm; s16=beat/4; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); cl=dr.copy(); br=dr.copy()
    K=kick(); sn=(hp_fast(rng.standard_normal(int(.18*SR)),.2)*env_exp(int(.18*SR),.045)*.7)
    hh=lambda g: hp_fast(rng.standard_normal(int(.03*SR)),.7)*env_exp(int(.03*SR),.008)*g
    prog=[0,0,5,7]
    for b in range(int(total/beat)+2):
        t=b*beat
        if b%2==0: place(dr,K,t,.9)
        if b%4==2: place(dr,K,t+3*s16,.6)
        if b%2==1: place(dr,sn,t,.9)
        for q in range(4): place(dr,hh(.25 if q%2 else .12),t+q*s16,1)
    pat=[1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,1]; octv=[0,0,0,12, 0,0,12,0, 0,0,10,0, 0,12,0,7]
    for bar in range(int(total/(4*beat))+2):
        t0=bar*4*beat; r=key+prog[bar%4]
        for i,p in enumerate(pat):
            if p:
                f=mtof(r-24+octv[i]); n=int(s16*1.6*SR); x=np.tanh(4*np.sin(2*np.pi*f*np.arange(n)/SR))*env_exp(n,.06)
                place(ba,x,t0+i*s16,.5)
        for i in (2,6,10,14):
            for iv in (4,7,10):
                n=int(.07*SR); x=np.sign(np.sin(2*np.pi*mtof(r+iv)*np.arange(n)/SR))*env_exp(n,.02); place(cl,x,t0+i*s16,.05)
        if bar%2==0:
            for iv in (0,4,7,12):
                place(br,tone(mtof(r+12+iv),.22,'saw',.08,6),t0,.06)
    m=dr*.6+lp_fast(ba,.3)+hp_fast(cl,.1)+lp_fast(br,.4); m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def guiro():
    n=int(.12*SR); t=np.arange(n)/SR; x=hp_fast(rng.standard_normal(n),.5)*(0.5+0.5*np.sign(np.sin(2*np.pi*70*t)))*env_exp(n,.05)
    return x*.22
def accordion(f,d):
    n=int(d*SR); t=np.arange(n)/SR; vib=1+.004*np.sin(2*np.pi*5.5*t)
    x=sum(np.sign(np.sin(2*np.pi*f*h*vib*t))/h for h in (1,2,3))*.5 + np.sin(2*np.pi*f*1.006*t)*.4
    a=np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05+0); return lp_fast(x*np.clip(a,0,1),.25)
def cumbia(total, bpm=98, key=57):
    """Cumbia chill original (3 dic): güiro en corcheas, bajo de cumbia (tónica-quinta), tumbadora, acordeón sintetizado. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); ac=dr.copy(); pd=dr.copy()
    K=kick()*.7; conga=lambda f: np.sin(2*np.pi*f*np.arange(int(.15*SR))/SR*(1+.3*np.exp(-np.arange(int(.15*SR))/SR*30)))*env_exp(int(.15*SR),.05)
    prog=[0,5,7,5]; mel=[7,9,7,4, 2,4,0,None, 7,9,12,9, 7,4,2,None]
    for b in range(int(total/beat)+2):
        t=b*beat; place(dr,K,t,.8)
        for q in range(2): place(dr,guiro(),t+q*beat/2,1)
        place(dr,conga(200),t+.5*beat,.35); place(dr,conga(300),t+.75*beat,.25)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; r=key+prog[br%4]
        for i,(p,iv) in enumerate(((0,0),(1,7),(2,0),(3,7))):
            n=int(beat*.8*SR); place(ba,np.sin(2*np.pi*mtof(r-24+iv)*np.arange(n)/SR)*env_exp(n,.3),t0+p*beat,.6)
        for e,m in enumerate(mel[(br%2)*8:(br%2)*8+8]):
            if m is None: continue
            place(ac,accordion(mtof(r+12+m),beat*.45),t0+e*beat/2,.10)
        for iv in (0,4,7):
            place(pd,tone(mtof(r+iv),4*beat,'saw',2.5,5),t0,.02)
    pd=lp_fast(pd,.05)
    m=dr*.65+ba+ac+pd; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def synthwave(total, bpm=100, key=52):
    """Synthwave original (4 dic): bajo en corcheas con sierra filtrada, pads anchos, arpegio, caja con reverb corta y tom. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); pd=dr.copy(); ar=dr.copy()
    K=kick(); n=int(.35*SR); sn=(hp_fast(rng.standard_normal(n),.15)*env_exp(n,.12)*.5)
    prog=[0,-4,-2,3]
    for b in range(int(total/beat)+2):
        t=b*beat; place(dr,K,t,.9)
        if b%2==1: place(dr,sn,t,.8)
        for q in range(2): place(dr,hp_fast(rng.standard_normal(int(.03*SR)),.7)*env_exp(int(.03*SR),.01)*.15,t+q*beat/2,1)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; r=key+prog[br%4]
        for e in range(8):
            m=int(beat/2*.9*SR); x=tone(mtof(r-12),beat/2*.9,'saw',.05,0) if False else np.sign(np.sin(2*np.pi*mtof(r-12)*np.arange(m)/SR))*env_exp(m,.15)
            place(ba,x,t0+e*beat/2,.35)
        for iv in (0,3,7,10):
            place(pd,tone(mtof(r+12+iv),4*beat,'saw',2.0,6),t0,.03)
        arp=[0,7,12,15,12,7,3,7]
        for e,iv in enumerate(arp*2):
            m=int(beat/4*SR); x=np.sin(2*np.pi*mtof(r+24+iv)*np.arange(m)/SR)*env_exp(m,.06); place(ar,x,t0+e*beat/4,.12)
    m=dr*.6+lp_fast(ba,.12)+lp_fast(pd,.08)+ar; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def nylon(f,d):
    n=int(d*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2*f*t)*env_exp(n,.08)+.2*np.sin(2*np.pi*3*f*t)*env_exp(n,.04))*env_exp(n,.5)
def bossa(total, bpm=124, key=55):
    """Bossa original (4 dic): guitarra de nailon sintetizada con acordes maj7/m7 en patrón sincopado, bajo tónica-quinta, rimshot y shaker. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); gt=dr.copy(); ba=dr.copy()
    ch=[[0,4,7,11],[2,5,9,12],[-1,2,5,9],[-3,0,4,7]]; rims=[0,1.5,3,4.5,6,7.5]  # en corcheas sobre 2 compases (clave bossa aprox.)
    rimk=lambda: (hp_fast(rng.standard_normal(int(.05*SR)),.4)*env_exp(int(.05*SR),.01)*.5)
    for b in range(int(total/beat)+2):
        t=b*beat
        for q in range(2): place(dr,hp_fast(rng.standard_normal(int(.04*SR)),.6)*np.sin(np.linspace(0,np.pi,int(.04*SR)))*.12,t+q*beat/2,1)
        if b%2==0: place(dr,kick()*.5,t,.7)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=ch[br%4]; r=key+c[0]
        for p in (0,1.5,2,3.5):
            n=int(beat*.9*SR); iv=0 if p in (0,2) else 7
            place(ba,np.sin(2*np.pi*mtof(key+c[0]-24+iv)*np.arange(n)/SR)*env_exp(n,.35),t0+p*beat,.5)
        for p in (0,.75,1.5,2.5,3.25):
            for j,iv in enumerate(c): place(gt,nylon(mtof(key+iv),beat*1.2),t0+p*beat+j*.012,.07)
        if br%2==0:
            for e in rims: place(dr,rimk(),t0+e*beat/2,.9)
    m=dr*.6+lp_fast(gt,.3)+ba; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def house(total, bpm=122, key=58):
    """House suave original (5 dic): bombo en negras, palmas en 2 y 4, hi-hat abierto a contratiempo, acordes de piano m9 a contratiempo y bajo sincopado. Sin material ajeno."""
    from mix import clap, hat
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); pn=dr.copy(); ba=dr.copy()
    K=kick(); C=clap(); prog=[[0,3,7,10,14],[-4,0,3,7,10],[-2,2,5,9,12],[-7,-3,0,3,7]]
    for b in range(int(total/beat)+2):
        t=b*beat; place(dr,K,t,.85); place(dr,hat(True),t+beat/2,.9); place(dr,hat(),t+beat/4,.6); place(dr,hat(),t+3*beat/4,.6)
        if b%2==1: place(dr,C,t,.8)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=prog[br%4]
        for p in (.5,1.5,2.75,3.5):
            for j,iv in enumerate(c):
                n=int(beat*.45*SR); tt=np.arange(n)/SR; f=mtof(key+iv)
                place(pn,(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*2*f*tt)*env_exp(n,.05)+.15*np.sin(2*np.pi*3*f*tt))*env_exp(n,.18),t0+p*beat,.06)
        for p,iv in ((0,0),(.75,0),(1.5,12),(2.5,0),(3,7),(3.5,10)):
            n=int(beat*.4*SR); place(ba,np.sin(2*np.pi*mtof(key+c[0]-24+iv)*np.arange(n)/SR)*env_exp(n,.12),t0+p*beat,.55)
    m=dr*.55+pn+lp_fast(ba,.2); m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def ska(total, bpm=152, key=60):
    """Ska original (5 dic): guitarra/órgano en contratiempo (skank), bajo caminante, batería con caja en 2 y 4 y metales sintetizados en frases cortas. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); sk=dr.copy(); ba=dr.copy(); br_=dr.copy()
    K=kick(); n=int(.18*SR); sn=hp_fast(rng.standard_normal(n),.2)*env_exp(n,.05)*.6
    prog=[0,5,7,5]; walk=[0,4,7,9,12,9,7,4]
    for b in range(int(total/beat)+2):
        t=b*beat
        if b%2==0: place(dr,K,t,.8)
        else: place(dr,sn,t,.8)
        for q in range(2): place(dr,hp_fast(rng.standard_normal(int(.03*SR)),.7)*env_exp(int(.03*SR),.008)*.18,t+q*beat/2,1)
    for bar in range(int(total/(4*beat))+2):
        t0=bar*4*beat; r=key+prog[bar%4]
        for e in range(4):
            for iv in (0,4,7):
                m=int(beat*.22*SR); tt=np.arange(m)/SR; place(sk,np.tanh(2.5*np.sin(2*np.pi*mtof(r+iv)*tt))*env_exp(m,.05),t0+e*beat+beat/2,.06)
        for e,iv in enumerate(walk):
            m=int(beat/2*.9*SR); place(ba,np.sin(2*np.pi*mtof(r-24+iv)*np.arange(m)/SR)*env_exp(m,.2),t0+e*beat/2,.5)
        if bar%2==1:
            for k,(p,iv) in enumerate(((2,12),(2.5,16),(3,19),(3.5,16))):
                place(br_,tone(mtof(r+iv),beat*.45,'saw',.25,6),t0+p*beat,.05)
    m=dr*.6+sk+lp_fast(ba,.15)+lp_fast(br_,.15); m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def swing(total, bpm=132, key=55):
    """Swing de cocina/variedades original (5 dic): contrabajo caminante, escobillas con swing, piano stride y vientos con sordina. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); pn=dr.copy(); hr=dr.copy()
    prog=[[0,4,7,10],[5,9,12,15],[2,5,9,12],[7,11,14,17]]; sw=.66
    for b in range(int(total/beat)+2):
        t=b*beat
        for off in (0,sw):
            n=int(.09*SR); place(dr,lp_fast(rng.standard_normal(n),.5)*env_exp(n,.03)*.18,t+off*beat,1)
        if b%2==1: n=int(.12*SR); place(dr,hp_fast(rng.standard_normal(n),.2)*env_exp(n,.04)*.35,t,1)
        if b%2==0: place(dr,kick()*.4,t,.6)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=prog[br%4]; r=key+c[0]
        for q,iv in enumerate((0,4,7,9)):
            n=int(beat*.85*SR); place(ba,np.sin(2*np.pi*mtof(r-24+iv)*np.arange(n)/SR)*env_exp(n,.3),t0+q*beat,.55)
        for q in range(4):
            if q%2==0: place(pn,tone(mtof(r-12),beat*.4,'tri',.15),t0+q*beat,.12)
            else:
                for iv in c[1:]: place(pn,tone(mtof(key+iv),beat*.4,'tri',.12),t0+q*beat,.07)
        if br%2==1:
            for k,(p,iv) in enumerate(((2,12),(2+sw,14),(3,16),(3+sw,19))):
                place(hr,tone(mtof(r+iv),beat*.4,'saw',.15,4),t0+p*beat,.035)
    m=dr*.7+lp_fast(ba,.15)+pn+lp_fast(hr,.12); m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def boombap(total, bpm=88, key=53):
    """Boom bap de gimnasio original (6 dic, v17): bombo pesado, caja seca con swing leve, vinilo, bajo sub, stabs de piano menor y un riff de metales para cada 'nivel'. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); pn=dr.copy()
    prog=[[0,3,7,10],[-4,0,3,7],[-2,2,5,9],[-5,-1,2,5]]
    for b in range(int(total/beat)+2):
        t=b*beat; br=b//4; q=b%4
        if q in (0,2): place(dr,kick()*1.0,t,.9)
        if q==2: place(dr,kick()*.6,t+.5*beat*1.12,.5)
        if q in (1,3): n=int(.16*SR); place(dr,(hp_fast(rng.standard_normal(n),.15)*env_exp(n,.05)*.9+np.sin(2*np.pi*190*np.arange(n)/SR)*env_exp(n,.03)*.6),t,.7)
        for h in (0,.56): n=int(.04*SR); place(dr,hp_fast(rng.standard_normal(n),.7)*env_exp(n,.012)*.25,t+h*beat,1)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=prog[br%4]; r=key+c[0]
        for p,d in ((0,1.4),(1.75,.5),(2.5,1.2)):
            n=int(d*beat*SR); x=np.sin(2*np.pi*mtof(r-24)*np.arange(n)/SR); place(ba,x*env_exp(n,.5)*np.minimum(1,np.arange(n)/200),t0+p*beat,.8)
        for p in (0,1.5,3):
            for iv in c: place(pn,tone(mtof(key+12+iv),beat*.5,'tri',.18),t0+p*beat,.06)
    vin=lp_fast(hp_fast(rng.standard_normal(N),.3),.5)*.03
    m=dr*.75+lp_fast(ba,.08)+lp_fast(pn,.25)+vin; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def tango(total, bpm=116, key=57):
    """Tango de salón original (6 dic, v17): marcato en 4 con bajo staccato, bandoneón sintetizado (lengüetas desafinadas con trémolo), arrastre al compás y violín pizzicato. Sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; ba=np.zeros(N); bd=ba.copy(); pz=ba.copy(); dr=ba.copy()
    prog=[[0,3,7],[0,3,7],[-5,-1,2],[-5,-1,2],[5,8,12],[0,3,7],[-5,-1,2],[0,3,7]]
    def band(f,d):
        n=int(d*SR); t=np.arange(n)/SR; x=sum(np.sign(np.sin(2*np.pi*f*m*t))*.5/m for m in (1,1.004,.997)); a=np.minimum(1,t/.04)*np.minimum(1,(d-t)/.06)*(1+.18*np.sin(2*np.pi*6*t))
        return lp_fast(x*a,.12)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; c=prog[br%8]; r=key+c[0]
        for q in range(4):
            g=.9 if q in (0,2) else .6
            n=int(.18*SR); place(ba,np.sin(2*np.pi*mtof(r-24+(7 if q%2 else 0))*np.arange(n)/SR)*env_exp(n,.07),t0+q*beat,g)
            for iv in c: place(bd,band(mtof(key+iv),beat*.32),t0+q*beat,.09 if q in (0,2) else .06)
            n=int(.05*SR); place(dr,hp_fast(rng.standard_normal(n),.4)*env_exp(n,.015)*.3,t0+q*beat,1)
        # arrastre (glissando de bandoneón) al final de cada 2 compases
        if br%2==1:
            for k in range(4): place(bd,band(mtof(key+12+c[k%3]+(k//3)*12),beat*.22),t0+3*beat+k*beat*.2,.07)
        for p,iv in ((.5,12),(1.5,c[1]+12),(2.5,c[2]+12),(3.5,24)):
            n=int(.12*SR); place(pz,np.sin(2*np.pi*mtof(key+iv)*np.arange(n)/SR)*env_exp(n,.05),t0+p*beat,.25)
    m=lp_fast(ba,.1)+bd+pz+dr; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
def cowbell():
    n=int(.18*SR); t=np.arange(n)/SR; return (np.sign(np.sin(2*np.pi*562*t))*.5+np.sign(np.sin(2*np.pi*845*t))*.5)*env_exp(n,.05)*.12
def epiano(f,d):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t)*env_exp(n,.05)+.12*np.sin(2*np.pi*3*f*t))*env_exp(n,.25)
def chacha(total, bpm=118, key=55):
    """Chachachá original (9 dic): cencerro en negras, güiro, bajo tumbao, congas, montuno de piano y el 'cha-cha-chá' en el 4. Sintetizado, sin material ajeno."""
    beat=60/bpm; N=int(total*SR)+SR; dr=np.zeros(N); ba=dr.copy(); pn=dr.copy(); pd=dr.copy()
    conga=lambda f: np.sin(2*np.pi*f*np.arange(int(.14*SR))/SR*(1+.25*np.exp(-np.arange(int(.14*SR))/SR*30)))*env_exp(int(.14*SR),.05)
    prog=[0,7,9,5]; mont=[0,7,12,7,4,7,12,16]
    for b in range(int(total/beat)+2):
        t=b*beat; place(dr,cowbell(),t,1)
        if b%4==0: place(dr,kick()*.6,t,.7)
        if b%4==3: [place(dr,guiro(),t+o*beat,1.1) for o in (0,.5)]
        place(dr,conga(230),t+.5*beat,.3)
        if b%2: place(dr,conga(330),t+.75*beat,.22)
    for br in range(int(total/(4*beat))+2):
        t0=br*4*beat; r=key+prog[br%4]; minor= prog[br%4]==9
        for p,iv in ((1.5,0),(3,7),(3.5,0)):
            n=int(beat*.7*SR); place(ba,np.sin(2*np.pi*mtof(r-24+iv)*np.arange(n)/SR)*env_exp(n,.3),t0+p*beat,.6)
        for e,m in enumerate(mont):
            mm=m+(-1 if minor and m in (4,16) else 0)
            place(pn,epiano(mtof(r+12+mm),beat*.45),t0+e*beat/2,.09)
        for iv in ((0,3,7) if minor else (0,4,7)):
            place(pd,tone(mtof(r+iv),4*beat,'saw',2.5,5),t0,.018)
    pd=lp_fast(pd,.05)
    m=dr*.7+ba+pn+pd; m=m[:int(total*SR)]; return m/(np.abs(m).max()+1e-9)
