import { createStore, newer, today, esc, shuffle, streak, grade } from './store.js';
import * as au from './audio.js';
import { makeExercises, runExercises } from './exercises.js';
const app = document.getElementById('app'), pop = document.getElementById('pop');
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const blank = () => ({ v: 1, me: { ho: '阮', t: 0 }, done: {}, step: {}, srs: {}, days: {}, set: { py: 1, vi: 1, rate: 1, t: 0 } });
const store = createStore('chinese-work', blank, (a, b) => ({ ...a, me: (b.me?.t || 0) >= (a.me?.t || 0) ? { ...a.me, ...b.me } : a.me, set: (b.set?.t || 0) >= (a.set?.t || 0) ? { ...a.set, ...b.set } : a.set,
  done: newer(a.done, b.done), step: newer(a.step, b.step), srs: newer(a.srs, b.srs), days: Object.fromEntries([...new Set([...Object.keys(a.days || {}), ...Object.keys(b.days || {})])].map(k => [k, Math.max(a.days?.[k] || 0, b.days?.[k] || 0)])) }));
const S = () => store.s;
const HO = { 阮: ['Ruǎn', 'Nguyễn'], 陈: ['Chén', 'Trần'], 黎: ['Lí', 'Lê'], 范: ['Fàn', 'Phạm'], 黄: ['Huáng', 'Hoàng, Huỳnh'], 武: ['Wǔ', 'Vũ, Võ'], 潘: ['Pān', 'Phan'], 邓: ['Dèng', 'Đặng'], 裴: ['Péi', 'Bùi'], 杜: ['Dù', 'Đỗ'], 吴: ['Wú', 'Ngô'], 胡: ['Hú', 'Hồ'], 杨: ['Yáng', 'Dương'], 李: ['Lǐ', 'Lý'], 段: ['Duàn', 'Đoàn'], 张: ['Zhāng', 'Trương'], 丁: ['Dīng', 'Đinh'], 郑: ['Zhèng', 'Trịnh'] };
const RANK = [[0, '实习生', 'Thực tập sinh'], [4, '试用期员工', 'Nhân viên thử việc'], [10, '正式员工', 'Nhân viên chính thức'], [18, '组长', 'Tổ trưởng'], [27, '主管', 'Trưởng nhóm quản lý'], [37, '经理', 'Giám đốc bộ phận']];
let index = [], topics = new Map(), dict = null;
const topicOf = id => +id.split('.')[0];
// Các chủ đề nâng cao (12 trở lên) chưa có tệp âm thanh ghi sẵn; khi thiếu, app đọc bằng giọng tổng hợp của thiết bị.
const NOAUDIO = id => topicOf(id) >= 12;
const zhText = new Map();
const indexZh = T => { const add = o => { if (o && o.a && o.t) zhText.set(o.a, o.t); }; for (const l of T.lessons) { (l.dialog || []).forEach(add); (l.vocab || []).forEach(add); (l.points || []).forEach(p => (p.ex || []).forEach(add)); (l.pairs || []).forEach(p => { add(p.a); add(p.b); }); if (l.play) l.play.turns.forEach(t => { add(t); (t.o || []).forEach(add); }); } };
async function topic(n) { if (!topics.has(n)) topics.set(n, fetch(`content/t${String(n).padStart(2, '0')}.json`).then(r => r.json()).then(T => { indexZh(T); return T; }).catch(e => { topics.delete(n); throw e; })); return topics.get(n); }
async function allVocab() {
  if (!dict) { dict = new Map(); for (const T of await Promise.all(index.map(t => topic(t.id)))) for (const l of T.lessons) for (const v of l.vocab) if (!dict.has(v.t)) dict.set(v.t, { ...v, l: l.id }); }
  return dict;
}
const ruby = (o, m = '') => `<span class="${m === 'none' ? 'nopy' : ''} ${m}">${o.w.map(w => w.length > 1 ? `<ruby class="w" data-w="${esc(w[0])}">${esc(w[0])}<rt>${esc(w[1])}</rt></ruby>` : `<span class="han">${esc(w[0])}</span>`).join('')}</span>`;
const snd = (key, label = '', cls = '') => `<button type="button" class="snd ${label ? '' : 'icon'} ${cls}" data-snd="${key}" aria-label="${label || 'Nghe'}">${label}</button>`;
// Phát âm thanh ghi sẵn; nếu bài chưa có, đọc câu bằng giọng tổng hợp của thiết bị.
const playOr = (lid, key, r = 0) => au.play(lid, key, r || rate()).then(async ok => { if (!ok) { const t = zhText.get(key); if (t) await speakZh(t, r && r < 1 ? .6 : .9); } return ok; });
const active = () => { const d = today(); S().days[d] = (S().days[d] || 0) + 1; };
const order = () => index.flatMap(t => t.lessons.map(l => ({ ...l, topic: t })));
const rate = () => S().set.rate || 1;
let popT = 0; const say = html => { pop.innerHTML = html; pop.hidden = false; clearTimeout(popT); popT = setTimeout(() => pop.hidden = true, 4500); };
let view = 0, curLesson = null;

/* ---------- trang chính ---------- */
function home() {
  const all = order(), done = all.filter(l => S().done[l.id]).length, nxt = all.find(l => !S().done[l.id]), due = dueCards().length;
  const r = RANK.filter(x => done >= x[0]).pop(), up = RANK.find(x => x[0] > done), ho = S().me.ho in HO ? S().me.ho : '阮', st = streak(S().days);
  app.innerHTML = `<section class="band hero"><svg class="wave" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[0, 1, 2, 3].map(r => Array.from({ length: 13 }, (_, i) => { const x = i * 100 + (r % 2) * 50, y = 120 + r * 55; return [48, 34, 20, 7].map(q => `<circle cx="${x}" cy="${y}" r="${q}" fill="${q === 48 ? '#1f3f9f' : 'none'}" stroke="#fff" stroke-width="4"/>`).join(''); }).join('')).join('')}</svg>
  <div class="in"><div class="txt"><h1>${nxt ? (done ? 'Học tiếp bài hôm nay' : 'Bắt đầu ngày làm việc đầu tiên') : 'Bạn đã học hết 37 bài'}</h1>
  ${nxt ? `<p><b>${esc(nxt.name)}</b><br>${esc(nxt.goal)}</p>` : '<p>Giữ phong độ bằng ôn từ và trò chuyện mỗi ngày.</p>'}
  <div class="row"><a class="btn" href="#${nxt ? 'l-' + nxt.id.replace('.', '-') : 'review'}"><button class="go" type="button" tabindex="-1">${nxt ? 'Vào bài ' + nxt.id : 'Ôn từ'}</button></a>${due ? `<a href="#review"><button class="quiet" type="button" tabindex="-1">Ôn ${due} từ đến hạn</button></a>` : ''}</div>
  <div class="stats"><div><b>${done}/${all.length}</b>bài đã xong</div><div><b>${Object.keys(S().srs).length}</b>từ đã gặp</div><div><b>${st}</b>ngày liên tiếp</div></div></div>
  <div class="badge"><div class="strap"></div><div class="clip"></div><div class="card"><div class="co"><b>工作证</b><span>Thẻ nhân viên</span></div>
  <div class="who"><svg class="face" viewBox="0 0 92 112" aria-hidden="true"><path d="M10 112c2-26 18-36 36-36s34 10 36 36z" fill="#1f3f9f"/><path d="M36 74h20v12L46 98 36 86z" fill="#f1c7a5"/><path d="M34 84l12 14 12-14 6 4-14 24h-8L28 88z" fill="#fff"/><path d="M43 98h6l3 14H40z" fill="#c8281f"/><ellipse cx="46" cy="50" rx="21" ry="25" fill="#f6d3b3"/><path d="M23 50c-3-24 8-36 24-36s26 12 22 36c-3-10-6-16-12-19-10 4-22 4-29 2-3 4-4 10-5 17z" fill="#1a1f38"/><path d="M37 60c5 5 13 5 18 0" stroke="#a5482f" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="38" cy="49" r="2.4"/><circle cx="54" cy="49" r="2.4"/></svg>
  <div><div class="nm">小${ho}</div><div class="py">Xiǎo ${HO[ho][0]}</div><div class="rank">${r[1]}<span>${r[2]}</span></div></div></div>
  <div class="code" role="img" aria-label="Đã xong ${done} trên ${all.length} bài">${all.map(l => `<i class="${S().done[l.id] ? 'd' : ''}"></i>`).join('')}</div>
  <small>${up ? `Còn ${up[0] - done} bài để lên ${up[2].toLowerCase()}` : 'Đã lên vị trí cao nhất'}</small></div></div></div></section>
  <section class="band"><div class="in"><h2>Lộ trình</h2><p>Mới bắt đầu thì học lần lượt. Đã biết một ít thì vào thẳng chủ đề bạn cần, bài nào cũng mở sẵn.</p>${list(true)}</div></section>`;
}
function list() {
  return index.map(t => `<div class="topic"><div><h2>${esc(t.name)}</h2><p class="hint">${esc(t.desc)}</p></div><div class="bai">${t.lessons.map(l => { const d = S().done[l.id]; return `<a class="${d ? 'done' : ''}" href="#l-${l.id.replace('.', '-')}"><span class="tick">${d ? '✓' : ''}</span><span><b>${esc(l.name)}</b><small>${esc(l.goal)}</small></span><span class="pct">${d ? d.sc + '%' : ''}</span></a>`; }).join('')}</div></div>`).join('');
}
function lessons() { app.innerHTML = `<section class="band"><div class="in"><h1>Bài học</h1><p>Mỗi bài khoảng 15–20 phút: nghe mẫu, hiểu, nói theo, luyện, rồi đóng vai.</p>${list()}</div></section>`; }

/* ---------- bài học ---------- */
async function lesson(id, step) {
  const T = await topic(topicOf(id)), L = T.lessons.find(l => l.id === id); if (!L) return home();
  const me = ++view; curLesson = id; if (!NOAUDIO(id)) au.preload(id).catch(() => say('Chưa tải được âm thanh. Kiểm tra mạng rồi mở lại bài.')); allVocab();
  const steps = L.pairs ? [['hieu', 'Hiểu'], ['noi', 'Nói theo'], ['luyen', 'Luyện']] : [['nghe', 'Nghe mẫu'], ['hieu', 'Hiểu'], ['noi', 'Nói theo'], ['luyen', 'Luyện'], ['vai', 'Đóng vai']];
  const names = steps.map(s => s[0]); let cur = names.includes(step) ? step : S().step[id]?.s && names.includes(S().step[id].s) && !S().done[id] ? S().step[id].s : names[0];
  const passed = new Set(S().step[id]?.ok || []); let score = S().done[id]?.sc ?? 100;
  app.innerHTML = `<section class="band blue head"><div class="in"><p style="margin:0"><a href="#lessons">${esc(T.name)}</a></p><h1 style="margin:.1em 0 .2em;font-size:clamp(26px,4vw,36px)">${esc(L.name)}</h1><p>Học xong bạn làm được: ${esc(L.goal.toLowerCase().replace(/^./, c => c))}.</p><div class="steps" role="tablist"></div></div></section><section class="band" style="padding-top:24px"><div class="in" id="step"></div></section>`;
  const box = $('#step');
  const tabs = () => { $('.steps').innerHTML = steps.map(([k, n]) => `<button type="button" role="tab" aria-selected="${k === cur}" class="${k === cur ? 'on' : ''} ${passed.has(k) ? 'ok' : ''}" data-k="${k}">${n}</button>`).join(''); $$('.steps button').forEach(b => b.onclick = () => go(b.dataset.k)); $('.steps .on')?.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  const remember = () => { S().step[id] = { s: cur, ok: [...passed], t: Date.now() }; store.save(); };
  const go = k => { au.stop(); cur = k; remember(); tabs(); draw(); scrollTo({ top: 0 }); };
  const pass = () => { passed.add(cur); active(); const i = names.indexOf(cur); if (i + 1 < names.length) go(names[i + 1]); else finish(); };
  const finish = () => {
    const first = !S().done[id]; S().done[id] = { sc: Math.max(score, S().done[id]?.sc || 0), t: Date.now() };
    for (const v of L.vocab) if (!S().srs[v.t]) S().srs[v.t] = { b: 0, due: today(), l: id, t: Date.now() };
    active(); remember(); const all = order(), nx = all[all.findIndex(l => l.id === id) + 1]; tabs();
    box.innerHTML = `<h2>${first ? 'Xong bài' : 'Đã học lại bài'} ${id}</h2><p>Bây giờ bạn có thể: <b>${esc(L.goal.toLowerCase())}</b>. ${L.vocab.length} từ của bài đã vào danh sách ôn.</p>
      ${L.dialog.length ? `<p>Thử ngay hôm nay: nói một mình trước gương câu này.</p><div class="dl on"><div class="av">小阮</div>${lineBody(L.dialog.filter(d => d.who === '小阮').sort((a, b) => b.t.length - a.t.length)[0])}</div>` : ''}
      <div class="next">${nx ? `<button class="go" type="button" id="nx">Bài tiếp: ${esc(nx.name)}</button>` : ''}<button type="button" id="rv">Ôn từ của bài</button></div>`;
    $('#nx')?.addEventListener('click', () => location.hash = 'l-' + nx.id.replace('.', '-')); $('#rv').onclick = () => location.hash = 'review'; scrollTo({ top: 0 });
  };
  const nextBtn = (t = 'Tiếp tục') => `<div class="next"><button class="go" type="button" id="pass">${t}</button></div>`;
  const lineBody = d => `<div><div class="zh-line">${ruby(d)}</div><p class="vi">${esc(d.vi)}</p></div>${snd(d.a)}`;
  const tools = extra => `<div class="tools">${extra || ''}<button type="button" data-set="py" aria-pressed="${!!S().set.py}">Pinyin</button><button type="button" data-set="vi" aria-pressed="${!!S().set.vi}">Nghĩa</button><button type="button" data-set="rate" aria-pressed="${rate() < 1}">Đọc chậm</button></div>`;
  function draw() {
    app.classList.toggle('nopy', !S().set.py && cur !== 'luyen'); app.classList.toggle('novi', !S().set.vi && cur !== 'luyen');
    if (cur === 'nghe') {
      box.innerHTML = tools('<button type="button" class="go" id="all">Nghe cả đoạn</button>') + `<p>${esc(L.scene)}</p>${L.dialog.map((d, i) => `<div class="dl ${d.who === '小阮' ? 'me' : ''}" data-n="${i}"><div class="av">${esc(d.who)}</div>${lineBody(d)}</div>`).join('')}
      <p class="hint" style="margin-top:14px">Nghe cả đoạn hai lần: lần đầu nhìn nghĩa, lần sau tắt nghĩa và thử đoán. Bấm vào từ để xem nghĩa.</p>${nextBtn('Đã nghe, xem cách dùng')}`;
      let run = false; const b = $('#all');
      b.onclick = async () => { if (run) { run = false; au.stop(); return; } run = true; b.textContent = 'Dừng'; for (const [i, d] of L.dialog.entries()) { if (!run || me !== view || cur !== 'nghe') break; $$('.dl').forEach(x => x.classList.toggle('on', +x.dataset.n === i)); await playOr(id, d.a); await new Promise(r => setTimeout(r, 350)); } run = false; if (b.isConnected) { b.textContent = 'Nghe cả đoạn'; $$('.dl').forEach(x => x.classList.remove('on')); } };
    }
    if (cur === 'hieu') {
      box.innerHTML = tools() + (L.text ? (id === '0.1' ? toneChart() : '') + L.text.map(t => `<p>${esc(t)}</p>`).join('') : '') + `<h2>Từ cần nhớ</h2><ul class="vocab">${L.vocab.map(v => `<li><span class="han">${ruby(v)}</span><div><p class="vi">${esc(v.vi)}</p><small>${v.hv.startsWith('(') ? '' : 'Hán Việt: ' + esc(v.hv)}${v.note ? `${v.hv.startsWith('(') ? '' : '. '}${esc(v.note.replace(/^./, c => c.toUpperCase()))}` : ''}</small></div>${snd(v.a)}</li>`).join('')}</ul>
      ${L.points.length ? '<h2>Cách dùng</h2>' + L.points.map(p => `<div class="pt"><h3>${esc(p.h)}</h3><p>${esc(p.x)}</p>${p.ex.map(e => `<div class="ex1">${snd(e.a)}<div><span class="zh-line">${ruby(e)}</span><p class="vi">${esc(e.vi)}</p></div></div>`).join('')}</div>`).join('') : ''}
      ${L.pairs ? `<h2>Cặp dễ nhầm</h2>${L.pairs.map(p => `<div class="pt"><div class="row">${[p.a, p.b].map(x => `<span class="row">${snd(x.a)}<span><span class="zh-line">${ruby(x)}</span> <span class="vi">${esc(x.vi)}</span></span></span>`).join('')}</div><p class="hint" style="margin:6px 0 0">${esc(p.note.replace(/^./, c => c.toUpperCase()))}</p></div>`).join('')}` : ''}
      <div class="tip"><p>${esc(L.tip)}</p></div>${nextBtn('Sang phần nói theo')}`;
    }
    if (cur === 'noi') speak();
    if (cur === 'luyen') { box.innerHTML = ''; runExercises(box, makeExercises(L, T), { ruby, play: (k, r) => playOr(id, k, r), done: ({ right, total }) => { score = Math.round(100 * right / total); box.innerHTML = `<h2>Đúng ngay lần đầu ${right}/${total} câu</h2><p>${score >= 80 ? 'Bạn nắm bài chắc rồi.' : score >= 50 ? 'Khá ổn. Những câu sai đã được làm lại, nên ôn từ vào ngày mai để nhớ lâu.' : 'Bài này còn mới với bạn. Nên nghe lại đoạn mẫu một lần rồi luyện lại.'}</p><div class="next"><button class="go" type="button" id="pass">${L.pairs ? 'Hoàn thành bài' : 'Sang đóng vai'}</button><button type="button" id="again">Luyện lại</button></div>`; $('#pass').onclick = pass; $('#again').onclick = draw; } }); }
    if (cur === 'vai') L.play ? scenario() : roleplay();
    const p = $('#pass'); if (p && cur !== 'luyen') p.onclick = pass;
  }
  function speak() {
    const items = L.pairs ? [...L.vocab, ...L.pairs.flatMap(p => [p.a, p.b])] : L.dialog; let i = 0;
    const one = () => {
      const d = items[i]; let mine = null, on = false;
      box.innerHTML = tools() + `<p class="hint">Câu ${i + 1}/${items.length}. Nghe mẫu, nói to theo, rồi nghe lại giọng mình và so chỗ lên xuống của thanh.</p><div class="ex"><div class="focus">${ruby(d)}</div><p class="vi">${esc(d.vi)}</p>
      <div class="row">${snd(d.a, 'Nghe mẫu', 'big')}<button type="button" data-snd="${d.a}" data-r=".65" class="snd">Chậm</button></div>
      <div class="row" id="recrow" style="margin-top:10px">${au.canRec() ? '<button type="button" id="rec">Ghi âm giọng tôi</button><button type="button" id="mine" disabled>Nghe giọng tôi</button><button type="button" id="cmp" disabled>So liền nhau</button>' : ''}${SR ? '<button type="button" id="sr">Thử xem máy nghe ra gì</button>' : ''}</div><p id="msg" class="hint" aria-live="polite" style="margin-top:10px"></p>
      <div class="next">${i ? '<button type="button" id="pv">Câu trước</button>' : ''}<button class="go" type="button" id="nx">${i + 1 < items.length ? 'Câu tiếp' : 'Sang phần luyện'}</button></div></div>`;
      const msg = $('#msg');
      $('#nx').onclick = () => { au.stopRec(); if (++i < items.length) one(); else pass(); }; $('#pv')?.addEventListener('click', () => { i--; one(); });
      $('#rec')?.addEventListener('click', async ev => {
        const b = ev.currentTarget;
        if (on) { on = false; b.classList.remove('live'); b.textContent = 'Ghi lại'; mine = await au.stopRec(); $('#mine').disabled = $('#cmp').disabled = false; msg.textContent = 'Đã ghi. Bấm "So liền nhau" để nghe mẫu rồi đến giọng bạn.'; return; }
        au.stop(); try { await au.startRec(); on = true; b.classList.add('live'); b.textContent = 'Đang ghi, bấm để dừng'; msg.textContent = ''; } catch (e) { noMic = true; msg.textContent = e.name === 'NotFoundError' ? 'Máy này không có micro. Bạn vẫn có thể nói to theo mẫu.' : 'Trang chưa được phép dùng micro ở đây. Nếu vừa bấm cho phép, trang sẽ tải lại; nếu không, hãy nói to theo mẫu, phần ghi âm có thể bỏ qua.'; }
      });
      $('#mine')?.addEventListener('click', () => mine && au.playUrl(mine)); $('#cmp')?.addEventListener('click', async () => { if (await playOr(id, d.a)) await au.playUrl(mine); });
      $('#sr')?.addEventListener('click', () => listen(d, msg));
      playOr(id, d.a);
    }; one();
  }
  function roleplay() {
    const turns = L.dialog; let i = 0, lvl = 0, ok = 0, n = 0;
    box.innerHTML = tools() + `<p>${esc(L.scene)} Bạn là <b>小阮</b> (Tiểu Nguyễn). Khi đến lượt, hãy nói thành tiếng trước rồi mới xem câu mẫu.</p><div class="talk"></div>`;
    const talk = $('.talk'), add = h => { talk.insertAdjacentHTML('beforeend', h); talk.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const step = async () => {
      if (me !== view || cur !== 'vai' || !talk.isConnected) return;
      if (i >= turns.length) { add(`<div class="next"><button class="go" type="button" id="pass">Hoàn thành bài</button><button type="button" id="again">Đóng vai lại</button></div>`); if (n && ok < n) add(`<p class="hint">Nói trôi ${ok}/${n} lượt. Đóng vai lại một lần nữa sẽ thấy khác hẳn.</p>`); $('#pass').onclick = pass; $('#again').onclick = roleplay; return; }
      const d = turns[i++];
      if (d.who !== '小阮') { add(`<div class="b"><b class="han">${esc(d.who)}</b><div class="zh-line">${ruby(d)}</div><p class="vi">${esc(d.vi)}</p></div>`); await playOr(id, d.a); return step(); }
      n++; add(`<div class="note"><b>Đến lượt bạn:</b> ${esc(d.vi)}<div class="row" style="margin-top:8px"><button type="button" class="h">Gợi ý</button><button type="button" class="go v">Tôi nói rồi, xem mẫu</button></div><p class="hh" style="margin:8px 0 0"></p></div>`);
      const box2 = talk.lastElementChild; let k = 0; const ws = d.w.filter(w => w.length > 1);
      box2.querySelector('.h').onclick = () => { k = Math.min(ws.length, k + Math.max(1, Math.ceil(ws.length / 3))); box2.querySelector('.hh').innerHTML = ws.slice(0, k).map(w => `<ruby style="font-size:20px">${esc(w[0])}<rt style="visibility:visible">${esc(w[1])}</rt></ruby>`).join('') + (k < ws.length ? ' …' : ''); };
      box2.querySelector('.v').onclick = () => { box2.remove(); add(`<div class="b me"><div class="zh-line">${ruby(d)}</div><p class="vi">${esc(d.vi)}</p></div>`); playOr(id, d.a); add(`<div class="row" style="justify-content:flex-end"><button type="button" data-g="0">Chưa nói được</button><button type="button" class="go" data-g="1">Tôi nói giống vậy</button></div>`); const r = talk.lastElementChild; r.querySelectorAll('button').forEach(b => b.onclick = () => { ok += +b.dataset.g; r.remove(); step(); }); };
    }; step();
  }
  function scenario() {
    const P = L.play; let i = 0, miss = 0;
    box.innerHTML = tools() + `<h2>${esc(P.name)}</h2><p>${esc(P.goal)}. Chọn câu bạn sẽ nói, tốt nhất là nói thành tiếng trước khi chọn.</p><div class="talk"></div>`;
    const talk = $('.talk'), add = h => { talk.insertAdjacentHTML('beforeend', h); talk.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const step = () => {
      if (!talk.isConnected) return;
      if (i >= P.turns.length) { add(`<div class="note"><b>Xong tình huống.</b> ${miss ? `Có ${miss} lần bạn chọn câu dễ gây hiểu lầm. Xem lại lý do ở trên rồi thử lần nữa.` : 'Bạn chọn câu phù hợp ở mọi lượt.'}</div>`); add(`<div class="next"><button class="go" type="button" id="pass">Hoàn thành bài</button><button type="button" id="again">Làm lại</button><button type="button" id="self">Đóng vai theo hội thoại của bài</button></div>`); $('#pass').onclick = pass; $('#again').onclick = scenario; $('#self').onclick = roleplay; return; }
      const t = P.turns[i]; add(`<div class="b"><b class="han">${esc(t.who)}</b><div class="zh-line">${ruby(t)}</div><p class="vi">${esc(t.vi)}</p></div>`); playOr(id, t.a);
      const ops = shuffle(t.o); add(`<div class="opts">${ops.map((o, k) => `<button type="button" data-k="${k}"><span class="zh-line">${ruby(o)}</span></button>`).join('')}</div>`); const el = talk.lastElementChild;
      el.querySelectorAll('button').forEach(b => b.onclick = () => {
        const o = ops[b.dataset.k]; if (o.g === 'x') { miss++; b.disabled = true; b.classList.add('no'); b.insertAdjacentHTML('beforeend', `<span class="hint" style="display:block">${esc(o.vi)} ${esc(o.fb)}</span>`); return; }
        el.remove(); add(`<div class="b me"><div class="zh-line">${ruby(o)}</div><p class="vi">${esc(o.vi)}</p></div>`); if (o.a) playOr(id, o.a);
        const best = t.o.find(x => x.g === '*'); add(`<div class="note ${o.g === '~' ? 'x' : ''}"><b>${o.g === '*' ? 'Rất tốt.' : 'Tạm được.'}</b> ${esc(o.fb)}${o.g === '~' ? `<br>Hay hơn: <span class="han">${esc(best.t)}</span> (${esc(best.vi)}) ${snd(best.a)}` : ''}</div>`);
        add(`<div class="row"><button class="go" type="button">Tiếp</button></div>`); const nx = talk.lastElementChild; nx.querySelector('button').onclick = () => { nx.remove(); i++; step(); };
      });
    }; step();
  }
  tabs(); draw(); store.save();
}
let noMic = false;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(d, msg) {
  let r; try { r = new SR(); } catch { return; } au.stop(); r.lang = 'zh-CN'; r.maxAlternatives = 3; msg.textContent = 'Đang nghe, hãy nói…';
  r.onresult = e => { const alts = [...e.results[0]].map(a => a.transcript), clean = s => s.replace(/[^\u4e00-\u9fff]/g, ''), want = clean(d.t), hit = alts.map(clean).sort((a, b) => same(b, want) - same(a, want))[0]; const p = Math.round(100 * same(hit, want) / want.length); msg.textContent = `Máy nghe ra: ${hit || '(không rõ)'}. Khớp ${p}% số chữ. ${p >= 90 ? 'Người nghe nhiều khả năng sẽ hiểu bạn.' : 'Nghe lại mẫu ở những chữ bị lệch.'} Đây là máy nhận chữ, không phải chấm phát âm.`; };
  r.onerror = e => { msg.textContent = e.error === 'no-speech' ? 'Chưa nghe thấy gì, thử lại nhé.' : 'Tính năng này không dùng được ở đây. Hãy dùng ghi âm để tự so.'; }; r.start();
}
const same = (a, b) => { let n = 0; const m = [...b]; for (const c of a) { const i = m.indexOf(c); if (i >= 0) { n++; m.splice(i, 1); } } return n; };
function toneChart() {
  const T = [['妈', 'mā', 'M10 16H110', 'Thanh 1: cao, đều', 't1'], ['麻', 'má', 'M10 48C45 46 80 32 110 14', 'Thanh 2: đi lên', 't2'], ['马', 'mǎ', 'M10 54C30 74 55 78 70 72S100 48 110 40', 'Thanh 3: thấp, trầm', 't3'], ['骂', 'mà', 'M10 14C45 20 80 46 110 74', 'Thanh 4: rơi nhanh', 't4']];
  return `<p>Bấm để nghe từng thanh. Đường đỏ là cao độ của giọng.</p><div class="tones">${T.map(t => `<button type="button" data-snd="${t[4]}"><svg viewBox="0 0 120 88" aria-hidden="true"><path class="g" d="M0 14H120M0 44H120M0 74H120"/><path d="${t[2]}"/></svg><span class="han">${t[0]} <span style="font:500 18px 'Noto Sans'">${t[1]}</span></span>${t[3]}</button>`).join('')}</div>`;
}

/* ---------- ôn từ ---------- */
const dueCards = () => Object.entries(S().srs).filter(([, c]) => c.due <= today()).sort((a, b) => a[1].due < b[1].due ? -1 : 1).map(x => x[0]);
async function review() {
  const D = await allVocab(); ++view; app.className = ''; let q = dueCards().filter(w => D.has(w)).slice(0, 25), n = 0; const total = q.length;
  const show = () => {
    if (!q.length) { app.innerHTML = `<section class="band"><div class="in"><h1>${total ? `Ôn xong ${n} lượt` : 'Chưa có từ nào đến hạn'}</h1><p>${Object.keys(S().srs).length ? 'Từ nhớ tốt sẽ quay lại sau vài ngày, từ quên sẽ quay lại sớm. Mai mở lại là có lượt mới.' : 'Học xong một bài, từ của bài đó sẽ tự vào đây.'}</p><div class="next"><button class="go" type="button" id="h">Về trang chính</button>${dueCards().length ? '<button type="button" id="m">Ôn tiếp</button>' : ''}</div></div></section>`; $('#h').onclick = () => location.hash = 'home'; $('#m')?.addEventListener('click', review); return; }
    const v = D.get(q[0]), c = S().srs[q[0]], back = (c.b || 0) >= 3 && Math.random() < .5; au.preload(v.l).catch(() => {});
    app.innerHTML = `<section class="band"><div class="in"><p class="hint" style="text-align:center;margin-inline:auto">Còn ${q.length} từ. Nói thành tiếng trước khi lật.</p><div class="flip">${back ? `<p>Nghe và nói nghĩa</p>${snd2(v, 'Nghe')}` : `<p class="hint" style="margin-inline:auto">Nói bằng tiếng Trung</p><p class="q" style="margin-inline:auto">${esc(v.vi)}</p>`}<div class="row"><button class="go" type="button" id="f">Lật thẻ</button></div></div></div></section>`;
    if (back) playOr(v.l, v.a);
    $('#f').onclick = () => {
      $('.flip').innerHTML = `<div class="han">${ruby(v)}</div><p class="q" style="margin-inline:auto">${esc(v.vi)}</p><p class="hint" style="margin-inline:auto">${v.hv.startsWith('(') ? '' : 'Hán Việt: ' + esc(v.hv)}${v.note ? '. ' + esc(v.note) : ''}</p>${snd2(v, 'Nghe lại')}<div class="row"><button type="button" data-g="0">Quên</button><button type="button" data-g="1">Hơi khó</button><button type="button" class="go" data-g="2">Nhớ</button></div>`; playOr(v.l, v.a);
      $$('[data-g]').forEach(b => b.onclick = () => { const w = q.shift(), g = +b.dataset.g; S().srs[w] = grade(c, g); if (!g) q.splice(Math.min(4, q.length), 0, w); n++; active(); store.save(); show(); });
    };
  }; show();
}
const snd2 = (v, t) => `<button type="button" class="snd" data-snd="${v.a}" data-l="${v.l}">${t}</button>`;

/* ---------- trò chuyện với Claude ---------- */
const ROLES = [
  ['pv', 'Phỏng vấn với giám đốc Vương', '王经理, giám đốc bộ phận ở một công ty Trung Quốc tại Việt Nam, đang phỏng vấn ứng viên người Việt. Hỏi từng câu một về bản thân, kinh nghiệm, điểm mạnh, lương.'],
  ['dn', 'Nói chuyện với đồng nghiệp Lâm', '小林, đồng nghiệp thân thiện. Nói chuyện giờ nghỉ trưa: ăn uống, công việc, cuối tuần.'],
  ['bc', 'Báo tiến độ cho sếp', '王经理, muốn biết tiến độ dự án, vấn đề và thời hạn. Hỏi cụ thể, ngắn gọn.'],
  ['kh', 'Trả lời khách hàng', '张女士, khách hàng ở Thượng Hải, hỏi về đơn hàng, giao hàng và chất lượng. Lịch sự nhưng muốn câu trả lời rõ.']];
async function chat() {
  ++view; app.className = ''; app.innerHTML = `<section class="band"><div class="in"><h1>Trò chuyện tự do</h1><p>Claude đóng vai người Trung Quốc ở công ty, trả lời theo trình độ của bạn và sửa câu cho bạn. Bạn gõ chữ Hán, pinyin hoặc trộn tiếng Việt đều được. Phần này dùng hạn mức Claude của chính bạn.</p><div id="c"><p class="hint">Đang kiểm tra…</p></div></div></section>`;
  const c = $('#c'); let sample = null; try { sample = await Promise.race([window.claude?.use?.('sample'), new Promise(r => setTimeout(r, 12000, null))]); } catch {}
  if (!c.isConnected) return;
  if (!sample) { c.innerHTML = `<p>Tính năng này chỉ chạy khi mở app trong Claude và đã đăng nhập. Trong lúc đó, hãy luyện các tình huống có sẵn:</p><div class="bai">${index.filter(t => t.lessons.some(l => l.play)).map(t => { const l = t.lessons.find(l => l.play); return `<a href="#l-${l.id.replace('.', '-')}-vai"><span class="tick"></span><span><b>${esc(t.name)}</b><small>Tình huống tổng hợp cuối chủ đề</small></span><span></span></a>`; }).join('')}</div>`; return; }
  c.innerHTML = `<div class="opts">${ROLES.map((r, i) => `<button type="button" data-i="${i}">${esc(r[1])}</button>`).join('')}</div>`;
  $$('#c button').forEach(b => b.onclick = () => start(ROLES[b.dataset.i]));
  function start(R) {
    const done = Object.keys(S().done).length, level = done < 8 ? 'mới bắt đầu, dùng từ HSK 1–2, câu dưới 12 chữ' : done < 22 ? 'sơ cấp, dùng từ HSK 2–3, câu ngắn' : 'trung cấp thấp, từ HSK 3–4', log = [];
    c.innerHTML = `<div class="talk"></div><form style="margin-top:18px"><label for="say">Câu của bạn</label><input id="say" style="flex:1 1 240px" autocomplete="off"><button class="go">Gửi</button><button type="button" id="help">Gợi ý cho tôi</button></form>`;
    const talk = $('.talk'), f = $('form'), inp = $('#say');
    const ask = async (text, hint) => {
      if (text) { log.push({ role: 'user', content: text }); talk.insertAdjacentHTML('beforeend', `<div class="b me"></div>`); talk.lastElementChild.textContent = text; }
      const w = document.createElement('p'); w.className = 'hint'; w.textContent = hint ? 'Đang nghĩ gợi ý…' : 'Đang trả lời…'; talk.append(w); w.scrollIntoView({ block: 'nearest' }); $$('button', f).forEach(b => b.disabled = true);
      const sys = `Bạn giúp một người Việt luyện tiếng Trung công sở. Đóng vai: ${R[2]} Người học họ ${S().me.ho}, gọi là 小${S().me.ho}. Trình độ: ${level}. ${hint ? 'Lần này KHÔNG đóng vai tiếp. Hãy gợi ý hai câu người học có thể nói tiếp.' : 'Trả lời một đến hai câu đúng vai rồi hỏi tiếp một câu.'} Chỉ trả về JSON: ${hint ? '{"goi_y":[{"zh":"","pinyin":"","vi":""}]}' : '{"zh":"câu của nhân vật, chữ giản thể","pinyin":"","vi":"nghĩa tiếng Việt","sua":"nếu câu gần nhất của người học sai hoặc chưa tự nhiên: viết câu đúng bằng chữ Hán kèm pinyin và giải thích ngắn bằng tiếng Việt; nếu ổn thì để rỗng"}'}`;
      try {
        const msgs = log.length ? log.map(m => ({ ...m })) : [{ role: 'user', content: '(bắt đầu cuộc nói chuyện)' }]; if (msgs.at(-1).role !== 'user') msgs.push({ role: 'user', content: '(tôi cần gợi ý)' }); msgs[0].content = sys + '\n\n' + msgs[0].content; msgs.at(-1).content += '\n\n(Nhớ: chỉ trả về JSON đúng mẫu.)';
        const r = await sample.json(msgs, { cache: false }); w.remove();
        if (hint) talk.insertAdjacentHTML('beforeend', `<div class="note"><b>Bạn có thể nói:</b>${(r.goi_y || []).slice(0, 3).map(g => `<p style="margin:.4em 0"><span class="han">${esc(g.zh)}</span><br>${esc(g.pinyin)}<br><span class="hint">${esc(g.vi)}</span></p>`).join('')}</div>`);
        else { if (r.sua) talk.insertAdjacentHTML('beforeend', `<p class="note x">${esc(r.sua)}</p>`); talk.insertAdjacentHTML('beforeend', `<div class="b"><div class="han" style="font-size:21px">${esc(r.zh)}</div><div>${esc(r.pinyin)}</div><p class="vi">${esc(r.vi)}</p></div>`); log.push({ role: 'assistant', content: JSON.stringify({ zh: r.zh }) }); speakZh(r.zh); active(); store.save(); }
      } catch (e) { w.textContent = e?.code === 'rate_limited' ? 'Bạn đã dùng nhiều trong lúc này. Đợi vài phút rồi thử lại.' : e?.code === 'not_granted' ? 'Bạn chưa cho phép trang dùng Claude, nên phần này chưa chạy.' : 'Chưa nhận được câu trả lời. Bấm Gửi để thử lại.'; if (text) { log.pop(); inp.value = text; } }
      $$('button', f).forEach(b => b.disabled = false); talk.lastElementChild?.scrollIntoView({ block: 'nearest' });
    };
    f.onsubmit = e => { e.preventDefault(); const t = inp.value.trim(); if (t) { inp.value = ''; ask(t); } }; $('#help').onclick = () => ask('', true); ask('');
  }
}
function speakZh(t, rate = .9) { return new Promise(res => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); const v = speechSynthesis.getVoices().find(v => /^zh[-_]CN/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^zh/i.test(v.lang)); if (v) u.voice = v; u.lang = 'zh-CN'; u.rate = rate; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 6000); } catch { res(); } }); }

/* ---------- sổ tay ---------- */
const SOS = ['不好意思，我没听懂。', '您能再说一遍吗？'];
async function book() {
  const D = await allVocab(); ++view; app.className = '';
  app.innerHTML = `<section class="band"><div class="in"><h1>Sổ tay</h1><p>${D.size} từ của cả khóa. Tìm bằng tiếng Việt, âm Hán Việt, pinyin không dấu hoặc chữ Hán.</p><label for="find">Tìm từ<input id="find" type="search" style="width:min(100%,420px)" autocomplete="off"></label><ul class="vocab" id="res" style="margin-top:14px"></ul>
  <h2>Cài đặt</h2><div class="row" style="align-items:end"><label for="ho">Họ của bạn trên thẻ<select id="ho">${Object.entries(HO).map(([k, v]) => `<option value="${k}" ${k === S().me.ho ? 'selected' : ''}>${v[1]} · ${k} ${v[0]}</option>`).join('')}</select></label><label for="rt">Tốc độ đọc<select id="rt">${[[.7, 'Rất chậm'], [.85, 'Chậm'], [1, 'Bình thường'], [1.15, 'Nhanh hơn']].map(([v, n]) => `<option value="${v}" ${v === rate() ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
  <h3 style="margin-top:26px">Tiến độ</h3><p>${store.synced() ? 'Tiến độ đang được lưu riêng cho tài khoản của bạn, mở máy khác vẫn còn.' : 'Tiến độ đang lưu trong trình duyệt này. Sao chép ra để giữ hoặc chuyển sang máy khác.'}</p><div class="row"><button type="button" id="exp">Sao chép tiến độ</button><button type="button" id="imp">Nhập tiến độ</button><button type="button" id="rst">Xóa tiến độ</button></div><div id="io"></div>
  <h3 style="margin-top:26px">Về âm thanh</h3><p class="hint">Giọng đọc do máy tạo bằng mô hình mã nguồn mở Kokoro-82M v1.1-zh (giấy phép Apache 2.0). Mỗi đoạn được máy nhận dạng nghe lại để đối chiếu với pinyin. Bốn thanh mẫu của chữ "ma" được dựng theo đường cao độ chuẩn.</p></div></section>`;
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(), all = [...D.values()].map(v => ({ v, k: strip(v.vi + '|' + v.hv + '|' + v.w.map(w => w[1] || '').join('').replace(/ /g, '')) + v.t }));
  const draw = q => { const r = all.filter(x => !q || x.k.includes(strip(q))); $('#res').innerHTML = r.slice(0, q ? 60 : 12).map(({ v }) => `<li><span class="han">${ruby(v)}</span><div><p>${esc(v.vi)}</p><small>${v.hv.startsWith('(') ? '' : esc(v.hv) + ' · '}<a href="#l-${v.l.replace('.', '-')}">bài ${v.l}</a></small></div>${snd2(v, '')}</li>`).join('') || '<li>Không có từ này trong khóa.</li>'; $$('#res .snd').forEach(b => { b.classList.add('icon'); b.setAttribute('aria-label', 'Nghe'); }); };
  draw(''); $('#find').oninput = e => draw(e.target.value.trim());
  $('#ho').onchange = e => { S().me = { ho: e.target.value, t: Date.now() }; store.save(); }; $('#rt').onchange = e => { S().set.rate = +e.target.value; S().set.t = Date.now(); store.save(); };
  const io = $('#io');
  $('#exp').onclick = async () => { const t = JSON.stringify(S()); try { await navigator.clipboard.writeText(t); io.innerHTML = '<p>Đã sao chép. Dán vào ghi chú của bạn để giữ.</p>'; } catch { io.innerHTML = '<label for="ta">Chép đoạn này<textarea id="ta" rows="5" readonly></textarea></label>'; $('#ta').value = t; $('#ta').select(); } };
  $('#imp').onclick = () => { io.innerHTML = '<label for="ta">Dán tiến độ đã sao chép<textarea id="ta" rows="5"></textarea></label><div class="next"><button class="go" type="button" id="ok">Nhập</button></div>'; $('#ok').onclick = () => { try { const v = JSON.parse($('#ta').value); if (v.v !== 1 || !v.done) throw 0; store.replace(v); io.innerHTML = '<p>Đã nhập tiến độ.</p>'; } catch { io.insertAdjacentHTML('beforeend', '<p>Đoạn này không phải tiến độ của app. Hãy dán nguyên văn đoạn đã sao chép.</p>'); } }; };
  $('#rst').onclick = () => { io.innerHTML = '<p>Xóa toàn bộ bài đã học và từ đang ôn?</p><div class="row"><button class="go" type="button" id="yes">Xóa tiến độ</button><button type="button" id="no">Giữ lại</button></div>'; $('#yes').onclick = () => { store.reset(); io.innerHTML = '<p>Đã xóa.</p>'; }; $('#no').onclick = () => io.innerHTML = ''; };
}

/* ---------- điều hướng ---------- */
async function route() {
  au.stop(); try { speechSynthesis.cancel(); } catch {}
  const h = location.hash.slice(1), m = h.match(/^l-(\d+)-(\d+)(?:-(\w+))?$/); const v = m ? 'lessons' : ['home', 'lessons', 'review', 'chat', 'book'].includes(h) ? h : 'home';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + v)); app.className = ''; curLesson = null; pop.hidden = true;
  try { if (m) await lesson(`${m[1]}.${m[2]}`, m[3]); else { view++; await { home, lessons, review, chat, book }[v](); } } catch (e) { console.error(e); app.innerHTML = '<section class="band"><h1>Chưa mở được trang này</h1><p>Có thể mạng vừa chập chờn. Tải lại trang để thử lại, tiến độ của bạn vẫn còn.</p></section>'; }
  scrollTo({ top: 0 });
}
document.addEventListener('pointerdown', au.unlock, { once: true });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-snd]'); if (b) { playOr(b.dataset.l || curLesson, b.dataset.snd, +b.dataset.r || 0); return; }
  const s = e.target.closest('[data-set]'); if (s) { const k = s.dataset.set, st = S().set; if (k === 'rate') st.rate = rate() < 1 ? 1 : .75; else st[k] = st[k] ? 0 : 1; st.t = Date.now(); store.save(); s.setAttribute('aria-pressed', k === 'rate' ? st.rate < 1 : !!st[k]); app.classList.toggle('nopy', !st.py); app.classList.toggle('novi', !st.vi); return; }
  const vi = e.target.closest('.novi .vi'); if (vi) { vi.classList.toggle('show'); return; }
  const w = e.target.closest('.w'); if (w && !w.closest('button')) { if (!e.target.closest('.nopy')) {} const v = (await allVocab()).get(w.dataset.w); say(v ? `<span class="han">${esc(v.t)}</span> ${esc(v.w.map(x => x[1]).join(' '))}<br>${esc(v.vi)}${v.hv.startsWith('(') ? '' : ` · Hán Việt: ${esc(v.hv)}`}` : `<span class="han">${esc(w.dataset.w)}</span> ${esc(w.querySelector('rt')?.textContent)}<br>Từ này chưa có trong danh sách từ của khóa. Xem nghĩa cả câu ở dòng dưới.`); }
});
addEventListener('hashchange', route);
store.onChange((s, remote) => { if (remote && (!location.hash || location.hash === '#home')) home(); });
index = await fetch('content/index.json').then(r => r.json()); route();
