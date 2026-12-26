// Mỗi bài có một tệp âm thanh; phát từng câu bằng cách cắt ra đúng đoạn.
const packs = new Map(), urls = new Map();
let index = null, el = null, token = 0;
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
const player = () => el || (el = new Audio());
export function unlock() { const p = player(); if (!p.dataset.ok) { p.dataset.ok = 1; p.src = SILENT; p.play().catch(() => {}); } }
async function getIndex() { return index || (index = fetch('audio/index.json').then(r => r.json())); }
export async function preload(lesson) {
  if (!packs.has(lesson)) packs.set(lesson, (async () => {
    const [ix, res] = await Promise.all([getIndex(), fetch(`audio/${lesson}.mp3`)]);
    if (!res.ok) throw Error('Không tải được âm thanh');
    const buf = await new OfflineAudioContext(1, 1, 24000).decodeAudioData(await res.arrayBuffer());
    return { ix: ix[lesson], data: buf.getChannelData(0), sr: buf.sampleRate };
  })().catch(e => { packs.delete(lesson); throw e; }));
  return packs.get(lesson);
}
function wav(data, sr) {
  const b = new ArrayBuffer(44 + data.length * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + data.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, data.length * 2, true);
  for (let i = 0; i < data.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, data[i])) * 32767, true);
  return new Blob([b], { type: 'audio/wav' });
}
async function urlOf(lesson, key) {
  const k = lesson + key;
  if (!urls.has(k)) {
    const p = await preload(lesson), c = p.ix?.[key]; if (!c) throw Error('Thiếu đoạn âm thanh');
    const a = Math.max(0, Math.floor((c[0] - .1) * p.sr)), z = Math.min(p.data.length, Math.ceil((c[0] + c[1] + .14) * p.sr));
    urls.set(k, URL.createObjectURL(wav(p.data.subarray(a, z), p.sr)));
  }
  return urls.get(k);
}
export function stop() { token++; if (el) el.pause(); }
export function playUrl(url, rate = 1) {
  stop(); const me = token, p = player();
  return new Promise(res => {
    p.src = url; p.preservesPitch = p.webkitPreservesPitch = true; p.playbackRate = p.defaultPlaybackRate = rate;
    const end = ok => { p.onended = p.onerror = p.onpause = null; res(ok && me === token); };
    p.onended = () => end(true); p.onerror = () => end(false); p.onpause = () => { if (!p.ended) end(false); };
    p.play().catch(() => end(false));
  });
}
export async function play(lesson, key, rate = 1) {
  if (!key) return false;
  try { return await playUrl(await urlOf(lesson, key), rate); } catch { return false; }
}
// Ghi âm để tự so với mẫu
let rec = null;
export async function startRec() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream), parts = [];
  mr.ondataavailable = e => parts.push(e.data);
  const done = new Promise(r => { mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); r(URL.createObjectURL(new Blob(parts, { type: mr.mimeType }))); }; });
  mr.start(); rec = { mr, done }; return rec;
}
export async function stopRec() { if (!rec) return null; const r = rec; rec = null; if (r.mr.state !== 'inactive') r.mr.stop(); return r.done; }
export const canRec = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
