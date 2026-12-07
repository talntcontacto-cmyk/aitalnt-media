import sys,numpy as np,json
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
K=Kokoro("kok/kokoro-v1.0.onnx","kok/voices-v1.0.bin");M=WhisperModel("small",device="cpu",compute_type="int8")
voice=sys.argv[1];sp=float(sys.argv[2])
for l in sys.argv[3:]:
    a,sr=K.create(l,voice=voice,speed=sp,lang="es");a=a.astype(np.float32)
    a16=np.interp(np.arange(0,len(a),sr/16000),np.arange(len(a)),a).astype(np.float32)
    s,_=M.transcribe(a16,language="es");print(round(len(a)/sr,2),'|',l,'=>',' '.join(x.text for x in s))
