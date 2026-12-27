import { esc, shuffle } from './store.js';
const plain = s => s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC').replace(/ü/g, 'v').replace(/[^a-zv]/gi, '').toLowerCase();
const pick = (a, n) => shuffle(a).slice(0, n);
const uniq = (a, f) => [...new Map(a.map(x => [f(x), x])).values()];
const like = (a, b) => { const A = new Set(a.t.replace(/[^\u4e00-\u9fff]/g, '')), B = new Set(b.t.replace(/[^\u4e00-\u9fff]/g, '')); let n = 0; A.forEach(c => B.has(c) && n++); return n / Math.max(1, Math.min(A.size, B.size)); };
const han = t => t.w.filter(w => w.length > 1);

export function makeExercises(L, topic) {
  const out = [], V = L.vocab, all = topic.lessons.flatMap(l => l.vocab);
  const lines = uniq([...L.dialog, ...L.points.flatMap(p => p.ex)], x => x.t).filter(x => x.a);
  const four = (right, pool, f) => shuffle([right, ...pick(uniq(pool, f).filter(x => f(x) !== f(right)), 3)]);
  if (L.pairs) {
    for (const p of shuffle([...L.pairs, ...L.pairs]).slice(0, 8)) {
      const r = Math.random() < .5 ? p.a : p.b;
      out.push({ k: 'choose', ask: 'Bạn nghe thấy từ nào?', play: r.a, opts: [p.a, p.b].map(x => ({ zh: x, vi: x.vi, ok: x === r })), why: p.note });
    }
    for (const v of pick(V, 3)) out.push({ k: 'choose', ask: 'Từ này nghĩa là gì?', play: v.a, zh: v, opts: four(v, all, x => x.vi).map(x => ({ tx: x.vi, ok: x === v })), why: v.note });
    for (const v of pick(V, 2)) out.push({ k: 'type', ask: 'Gõ pinyin của từ này, không cần dấu', zh: v, vi: v.vi, ans: plain(v.w.map(w => w[1] || '').join('')) });
    return out.map((e, i) => ({ ...e, id: i }));
  }
  const dl = L.dialog.filter(x => han(x).length > 1);
  const adv = topic.id >= 12; // chủ đề nâng cao chưa có âm thanh ghi sẵn: cho đọc câu thay vì nghe
  for (const x of pick(dl, 3)) out.push({ k: 'choose', ask: adv ? 'Đọc câu rồi chọn nghĩa đúng' : 'Nghe rồi chọn nghĩa đúng', ...(adv ? { zh: x } : { play: x.a }), after: x, opts: four(x, [...dl, ...lines].filter(y => like(x, y) < .5), y => y.vi).map(y => ({ tx: y.vi, ok: y.vi === x.vi })) });
  for (const v of pick(V, 2)) out.push({ k: 'choose', ask: `Từ nào nghĩa là "${v.vi}"?`, opts: four(v, all, x => x.t).map(x => ({ zh: x, vi: x.vi, ok: x.t === v.t })), sound: v.a, why: `${v.t} (${v.hv})${v.note ? ': ' + v.note : ''}` });
  const cz = shuffle(V).map(v => ({ v, s: lines.find(x => x.w.some(w => w[0] === v.t) && han(x).length > 2) })).filter(x => x.s).slice(0, 2);
  for (const { v, s } of cz) out.push({ k: 'choose', ask: 'Chọn từ điền vào chỗ trống', gap: { s, w: v.t }, vi: s.vi, after: s, sound: s.a, opts: four(v, V, x => x.t).map(x => ({ zh: x, vi: x.vi, ok: x.t === v.t })) });
  for (const x of pick(lines.filter(x => han(x).length >= 3 && han(x).length <= 8), 2)) out.push({ k: 'build', ask: 'Xếp thành câu', vi: x.vi, after: x, sound: x.a, ans: han(x).map(w => w[0]), tiles: shuffle(han(x)) });
  for (const v of pick(V.filter(v => v.w.every(w => w.length > 1)), 1)) out.push({ k: 'type', ask: 'Gõ pinyin của từ này, không cần dấu', zh: v, vi: v.vi, sound: v.a, ans: plain(v.w.map(w => w[1]).join('')) });
  if (topic.id >= 12) {
    const wl = L.dialog.filter(x => han(x).length >= 3 && han(x).length <= 9);
    for (const x of pick(wl, 2)) out.push({ k: 'write', ask: 'Gõ pinyin cả câu (không cần dấu), dựa vào nghĩa tiếng Việt', vi: x.vi, after: x, sound: x.a, ans: plain(x.w.map(w => w[1] || '').join('')) });
  }
  for (const q of L.quiz) out.push({ k: 'choose', quiz: 1, ask: q.q, opts: shuffle(q.o).map(o => ({ tx: o.x, fb: o.fb, ok: !!o.ok, a: o.a })) });
  return out.map((e, i) => ({ ...e, id: i }));
}

export function runExercises(root, list, ctx) {   // ctx: {ruby, play, done}
  let queue = [...list], n = 0, right = 0, first = new Set();
  const total = list.length;
  const show = () => {
    if (!queue.length) return ctx.done({ right, total });
    const e = queue[0], retry = first.has(e.id); let chosen = [], locked = false;
    const pct = Math.round(100 * (total - new Set(queue.map(q => q.id)).size) / total);
    root.innerHTML = `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <div class="ex"><p class="ask">${esc(e.ask)}${retry ? ' <em>làm lại câu này</em>' : ''}</p>
      ${e.play ? `<button class="snd big" data-p="${e.play}" type="button">Nghe</button> <button class="snd slow" data-p="${e.play}" data-r=".7" type="button">Chậm</button>` : ''}
      ${e.zh ? `<div class="focus">${ctx.ruby(e.zh, e.k === 'type' ? 'none' : '')}</div>` : ''}
      ${e.gap ? `<div class="focus">${e.gap.s.w.map(w => w[0] === e.gap.w ? '<span class="gap">____</span>' : w.length > 1 ? `<ruby>${esc(w[0])}<rt>${esc(w[1])}</rt></ruby>` : esc(w[0])).join('')}</div>` : ''}
      ${e.vi && !e.quiz ? `<p class="hint">${esc(e.vi)}</p>` : ''}
      <div class="work"></div><div class="fb" aria-live="polite"></div></div>`;
    const work = root.querySelector('.work'), fb = root.querySelector('.fb');
    root.querySelectorAll('.snd').forEach(b => b.onclick = () => ctx.play(b.dataset.p, +b.dataset.r || 0));
    const finish = (ok, html) => {
      if (locked) return; locked = true;
      if (ok && !first.has(e.id)) right++;
      first.add(e.id); queue.shift(); if (!ok) queue.splice(Math.min(3, queue.length), 0, e);
      const snd = e.sound || e.after?.a;
      fb.innerHTML = `<div class="${ok ? 'good' : 'bad'}"><b>${ok ? 'Đúng' : 'Chưa đúng'}</b>${html || ''}${e.after ? `<div class="line">${ctx.ruby(e.after)}<p>${esc(e.after.vi)}</p></div>` : ''}${e.why ? `<p>${esc(e.why)}</p>` : ''}${ok ? '' : '<p>Câu này sẽ quay lại sau ít phút.</p>'}</div><button class="go" type="button">Tiếp tục</button>`;
      if (snd) ctx.play(snd);
      const go = fb.querySelector('.go'); go.onclick = show; go.focus({ preventScroll: true }); go.scrollIntoView({ block: 'nearest' });
    };
    if (e.k === 'choose') {
      work.className = 'work opts' + (e.opts.some(o => o.zh) ? ' zh' : '');
      work.innerHTML = e.opts.map((o, i) => `<button type="button" data-i="${i}">${o.zh ? ctx.ruby(o.zh) : esc(o.tx)}</button>`).join('');
      work.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (locked) return; const o = e.opts[b.dataset.i];
        work.querySelectorAll('button').forEach((x, i) => { x.disabled = true; if (e.opts[i].ok) x.classList.add('ok'); }); if (!o.ok) b.classList.add('no');
        const best = e.opts.find(x => x.ok);
        let h = o.fb ? `<p>${esc(o.fb)}</p>` : ''; if (!o.ok && best.fb) h += `<p><b>${esc(best.tx)}</b>: ${esc(best.fb)}</p>`;
        if (e.opts[0].zh && !e.gap) h += `<p>${e.opts.map(x => `${esc(x.zh.t)}: ${esc(x.vi)}`).join(' · ')}</p>`;
        if (e.quiz && best.a && !e.sound) ctx.play(best.a);
        finish(!!o.ok, h);
      });
    }
    if (e.k === 'build') {
      const draw = () => {
        work.innerHTML = `<div class="slot">${chosen.map((i, j) => `<button type="button" data-u="${j}"><ruby>${esc(e.tiles[i][0])}<rt>${esc(e.tiles[i][1])}</rt></ruby></button>`).join('') || '<span class="hint">Bấm các từ theo thứ tự</span>'}</div>
          <div class="tiles">${e.tiles.map((w, i) => `<button type="button" data-i="${i}" ${chosen.includes(i) ? 'disabled' : ''}><ruby>${esc(w[0])}<rt>${esc(w[1])}</rt></ruby></button>`).join('')}</div>
          <button class="go" type="button" ${chosen.length < e.tiles.length ? 'disabled' : ''}>Kiểm tra</button>`;
        work.querySelectorAll('.tiles button').forEach(b => b.onclick = () => { if (!locked) { chosen.push(+b.dataset.i); draw(); } });
        work.querySelectorAll('.slot button').forEach(b => b.onclick = () => { if (!locked) { chosen.splice(+b.dataset.u, 1); draw(); } });
        work.querySelector('.go').onclick = () => { const ok = chosen.map(i => e.tiles[i][0]).join('') === e.ans.join(''); work.querySelector('.go').remove(); finish(ok, ok ? '' : '<p>Trật tự đúng là:</p>'); };
      }; draw();
    }
    if (e.k === 'type') {
      work.innerHTML = `<form><label for="py-in">Pinyin</label><input id="py-in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh-Latn"><button class="go">Kiểm tra</button></form>`;
      const inp = work.querySelector('input');
      work.querySelector('form').onsubmit = ev => { ev.preventDefault(); const v = plain(inp.value); if (!v) return; inp.disabled = true; work.querySelector('.go').remove(); const ok = v === e.ans; finish(ok, `<p>${esc(e.zh.t)} là <b>${esc(e.zh.w.map(w => w[1]).join(' '))}</b>${ok ? '' : `, gõ "${esc(e.ans)}"`}${/v/.test(e.ans) ? '. Chữ ü gõ bằng v' : ''}</p>`); };
    }
    if (e.k === 'write') {
      work.innerHTML = `<form><label for="py-in">Pinyin cả câu</label><textarea id="py-in" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh-Latn"></textarea><button class="go">Kiểm tra</button></form>`;
      const inp = work.querySelector('textarea');
      work.querySelector('form').onsubmit = ev => { ev.preventDefault(); const v = plain(inp.value); if (!v) return; inp.disabled = true; work.querySelector('.go').remove(); const ok = v === e.ans; finish(ok, ok ? '' : `<p>Gõ liền: <b>${esc(e.after.w.map(w => w[1] || '').filter(Boolean).join(' '))}</b></p>`); };
    }
  };
  show();
}
