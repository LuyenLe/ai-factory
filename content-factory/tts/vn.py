import time,json
from vieneu import Vieneu
t=time.time(); tts=Vieneu(); print('load',round(time.time()-t,1))
lines=[l.strip() for l in open('sentences.txt',encoding='utf8') if l.strip()]
import soundfile as sf
for i,l in enumerate(lines):
    t=time.time(); a=tts.infer(text=l); e=time.time()-t
    tts.save(a,f'out/vieneu_{i+1}.wav'); 
    import os; print(i+1,round(e,2),os.path.getsize(f'out/vieneu_{i+1}.wav'))
