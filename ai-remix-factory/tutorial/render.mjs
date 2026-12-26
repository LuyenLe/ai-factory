// node render.mjs sheet OUT_DIR | node render.mjs video N OUT.mp4 [âm thanh.wav]
import {createRequire} from 'module';import {spawn} from 'child_process';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const {chromium}=createRequire('/usr/')('playwright');const D=path.dirname(fileURLToPath(import.meta.url)),[mode,a,b,c]=process.argv.slice(2);
const br=await chromium.launch(),pg=await br.newPage();pg.on('pageerror',e=>console.error('LỖI',e.message));
await pg.setContent('<canvas id=c width=1080 height=1920></canvas>');await pg.addScriptTag({path:path.join(D,'hair.js')});await pg.evaluate(()=>document.fonts.ready);
if(mode==='sheet'){fs.mkdirSync(a,{recursive:true});const fr=(b||'.2,.5,.85').split(',').map(Number);for(let v=0;v<3;v++)for(let i=0;i<3;i++){if(c&&!c.split(',').includes(`${v}${i}`))continue;for(let s=0;s<4;s++)for(const[j,f]of fr.entries()){const d=await pg.evaluate(([v,i,s,f])=>shot(v,stepT(i,s,f),.85),[v,i,s,f]);fs.writeFileSync(`${a}/${v}${i}_${s}${j}.jpg`,Buffer.from(d,'base64'))}}}
else{const v=+a-1,n=Math.round(await pg.evaluate(()=>total)*30),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-',...(c?['-i',c,'-c:a','aac','-b:a','160k','-shortest']:[]),'-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',b],{stdio:['pipe','inherit','inherit']});
 for(let k=0;k<n;k++){const d=await pg.evaluate(([v,t])=>shot(v,t),[v,k/30]);if(!ff.stdin.write(Buffer.from(d,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(b,n,'khung')}
await br.close();
