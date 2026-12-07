import json,sys,wave,numpy as np
from faster_whisper import WhisperModel
M=WhisperModel("small",device="cpu",compute_type="int8")
for vid in sys.argv[1:]:
    w=wave.open(f"out/{vid}/voice.wav");sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    a=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32)
    segs,_=M.transcribe(a,language="es",word_timestamps=True)
    words=[]
    for s in segs:
        for x in s.words: words.append([x.word.strip(),round(x.start,3),round(x.end,3)])
    json.dump(words,open(f"out/{vid}/words.json","w"),ensure_ascii=False)
    print(vid," ".join(x[0] for x in words))
