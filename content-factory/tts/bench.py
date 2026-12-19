import sys,time,wave,json,asyncio
out={}
lines=[l.strip() for l in open('sentences.txt',encoding='utf8') if l.strip()]
def dur(p):
    with wave.open(p) as w: return w.getnframes()/w.getframerate()
# Piper
from piper import PiperVoice
t0=time.time(); v=PiperVoice.load('voices/vi_VN-vais1000-medium.onnx'); load=time.time()-t0
res=[]
for i,l in enumerate(lines):
    p=f'out/piper_{i+1}.wav'; t=time.time()
    with wave.open(p,'wb') as w: v.synthesize_wav(l,w)
    e=time.time()-t; d=dur(p); res.append((i+1,round(e,2),round(d,2),round(e/d,3)))
out['piper']={'load_s':round(load,2),'rows(idx,gen_s,audio_s,rtf)':res}
# Edge
import edge_tts
async def run():
    r=[]
    for i,l in enumerate(lines):
        p=f'out/edge_{i+1}.mp3'; t=time.time()
        try:
            await edge_tts.Communicate(l,'vi-VN-HoaiMyNeural').save(p)
            r.append((i+1,round(time.time()-t,2)))
        except Exception as ex: r.append((i+1,'ERR '+type(ex).__name__+': '+str(ex)[:80])); break
    return r
out['edge']=asyncio.run(run())
json.dump(out,open('results.json','w'),ensure_ascii=False,indent=1); print(json.dumps(out,ensure_ascii=False,indent=1))
