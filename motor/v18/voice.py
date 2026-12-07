import json,sys,wave,numpy as np,os
from kokoro_onnx import Kokoro
K=Kokoro("kok/kokoro-v1.0.onnx","kok/voices-v1.0.bin"); SR=24000
S=json.load(open("script.json"))
for vid in sys.argv[1:]:
    v=S[vid]; os.makedirs(f"out/{vid}",exist_ok=True); segs=[]; tm=[]; t=0.0
    for i,l in enumerate(v["lines"]):
        a,sr=K.create(l,voice=v.get("voices",{}).get(str(i),v["voice"]),speed=v.get("speeds",{}).get(str(i),v["speed"]),lang="es")
        nz=np.where(np.abs(a)>0.01*np.abs(a).max())[0]; a=a[max(0,nz[0]-int(.02*sr)):nz[-1]+int(.05*sr)]
        lead=0.05 if i==0 else 0.16+v.get("gaps",{}).get(str(i),0); tail=0.6 if i==len(v["lines"])-1 else 0
        seg=np.concatenate([np.zeros(int(lead*sr)),a,np.zeros(int(tail*sr))])
        tm.append({"start":round(t,3),"aStart":round(t+lead,3),"aDur":round(len(a)/sr,3)}); t+=len(seg)/sr; segs.append(seg)
    x=np.concatenate(segs); x=x/np.abs(x).max()*0.9
    w=wave.open(f"out/{vid}/voice.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
    json.dump({"lines":v["lines"],"tm":tm,"total":round(t,3)},open(f"out/{vid}/timing.json","w"))
    print(vid,round(t,2),[round(q["aDur"],2) for q in tm])
