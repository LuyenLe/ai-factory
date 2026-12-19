import time,subprocess,os
exec(open('/tmp/claude-0/s/415344542584/scratchpad/mk.py').read())
from vieneu import Vieneu
tts=Vieneu(); rows=[l.rstrip('\n').split('|') for l in open('scenes.txt',encoding='utf8') if l.strip()]
parts=[]
for i,(speech,title) in enumerate(rows,1):
    a=tts.infer(text=speech); tts.save(a,f'a{i}.wav')
    slide(f's{i}.png',title,[speech],"#1b2a41",size=(1080,1920),foot="Nguồn: Sleep Foundation | Bản nháp, chờ CEO duyệt")
    subprocess.run(['ffmpeg','-y','-loglevel','error','-loop','1','-i',f's{i}.png','-i',f'a{i}.wav','-shortest','-pix_fmt','yuv420p','-c:v','libx264','-c:a','aac','-r','30',f'p{i}.mp4'],check=True)
    parts.append(f"file 'p{i}.mp4'")
open('list.txt','w').write('\n'.join(parts))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','list.txt','-c','copy','N05-001.mp4'],check=True)
