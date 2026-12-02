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
