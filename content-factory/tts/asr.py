import re,json,sys,unicodedata,glob,subprocess
import numpy as np
def load(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,dtype=np.float32)
from faster_whisper import WhisperModel
model=sys.argv[1]
m=WhisperModel(model,device='cpu',compute_type='int8')
lines=[l.strip() for l in open('sentences.txt',encoding='utf8') if l.strip()]
def norm(s):
    s=unicodedata.normalize('NFC',s.lower()); s=re.sub(r'[^\w\s]',' ',s); return re.sub(r'\s+',' ',s).strip().split()
def wer(r,h):
    d=list(range(len(h)+1))
    for i in range(1,len(r)+1):
        p=d[:]; d[0]=i
        for j in range(1,len(h)+1): d[j]=min(p[j]+1,d[j-1]+1,p[j-1]+(r[i-1]!=h[j-1]))
    return d[len(h)]/max(1,len(r))
res={}
for eng,ext in [('piper','wav'),('vieneu','wav'),('edge','mp3')]:
    ws=[];outs=[]
    for i,l in enumerate(lines,1):
        seg,_=m.transcribe(load(f'out/{eng}_{i}.{ext}'),language='vi',beam_size=5)
        h=' '.join(s.text for s in seg); outs.append(h); ws.append(wer(norm(l),norm(h)))
    res[eng]={'wer_per_sentence':[round(x,2) for x in ws],'mean':round(sum(ws)/len(ws),3),'hyp':outs}
json.dump(res,open(f'asr_{model}.json','w'),ensure_ascii=False,indent=1)
for k,v in res.items(): print(k,v['mean'],v['wer_per_sentence'])
