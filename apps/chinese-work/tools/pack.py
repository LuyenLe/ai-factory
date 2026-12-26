"""Ghép các đoạn wav thành một mp3 cho mỗi bài và ghi mốc thời gian. Dùng: pack.py <thư mục wav>"""
import json,sys,os,subprocess,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
W=sys.argv[1];C=json.load(open('tools/clips.json'));sr=24000;ix={};miss=[]
C['0.1'].update({t:['','',[]] for t in('t1','t2','t3','t4')})
def one(les):
    v=C[les];o={};parts=[np.zeros(int(.3*sr))];n=len(parts[0])
    for k in v:
        p=f'{W}/{k}.wav'
        if not os.path.exists(p): miss.append((les,k));continue
        x=sf.read(p)[0];o[k]=[round(n/sr,3),round(len(x)/sr,3)];parts+=[x,np.zeros(int(.3*sr))];n+=len(x)+int(.3*sr)
    ix[les]=o;y=(np.concatenate(parts)*32000).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k',f'audio/{les}.mp3'],input=y,check=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(one,C))
json.dump(dict(sorted(ix.items())),open('audio/index.json','w'),separators=(',',':'))
print('thiếu',len(miss),'đoạn;',sum(len(v) for v in ix.values()),'đoạn đã ghép;',sum(os.path.getsize('audio/'+f) for f in os.listdir('audio'))//1024,'KB')
