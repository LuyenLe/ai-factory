import { esc } from './store.js';
// Nội dung bài viết bằng văn bản: "# phần", "## bài", "### Làm cùng / Tự làm", ":::loại … :::" là bài tập.
export function parsePart(src) {
  const L = src.replace(/\r/g, '').split('\n'), P = { lessons: [] }; let les = null, sec = 'show', ex = null, buf = [], fence = false;
  const flush = () => { if (les && buf.join('').trim()) les.show.push({ md: buf.join('\n') }); buf = []; };
  for (const s of L) {
    if (/^```/.test(s)) fence = !fence;
    if (ex) { if (!fence && s.trim() === ':::') { const e = parseEx(ex.type, ex.lines); e.id = les.id + '-' + (les.together.length + les.solo.length + 1); e.sec = sec; (sec === 'together' ? les.together : les.solo).push(e); ex = null; } else ex.lines.push(s); continue; }
    if (fence || /^```/.test(s)) { buf.push(s); continue; }
    let m; if ((m = s.match(/^# (.+)/))) { const [id, name, desc] = m[1].split('|').map(x => x.trim()); Object.assign(P, { id, name, desc }); continue; }
    if ((m = s.match(/^## (.+)/))) { flush(); const [h, goal, min] = m[1].split('|').map(x => x.trim()), k = h.match(/^(\S+)\s+(.+)/); les = { id: k[1], name: k[2], goal, min: +min || 15, show: [], together: [], solo: [], test: /@kiemtra/.test(k[2]) }; les.name = les.name.replace(/\s*@kiemtra/, ''); P.lessons.push(les); sec = 'show'; continue; }
    if (/^### Làm cùng/.test(s)) { flush(); sec = 'together'; continue; } if (/^### Tự làm/.test(s)) { flush(); sec = 'solo'; continue; }
    if ((m = s.match(/^:::(\w+)/))) { flush(); ex = { type: m[1], lines: [] }; continue; }
    if (sec === 'show') buf.push(s);
  }
  flush(); return P;
}
const MANY = new Set(['hint', 'wrong', 'o', 'goal', 'bug', 'rule', 'test', 'line', 'part', 'check', 'must']);
export function parseEx(type, lines) {
  const e = { type, ask: '' }; for (const k of MANY) e[k] = []; let i = 0, last = null; const ask = [];
  while (i < lines.length) {
    const s = lines[i], m = s.match(/^([a-z]+|[+-]):?\s?(.*)$/), known = m && (/^[+-] /.test(s) && type === 'quiz' ? true : /^(hint|wrong|goal|bug|rule|test|line|part|check|must|start|sol|why|flags|order|verify|multi|lang|title|code|view|req):/.test(s));
    if (/^```/.test(s) && last) { const b = []; i++; while (i < lines.length && !/^```/.test(lines[i])) b.push(lines[i++]); i++; const t = b.join('\n'); if (last === 'wrong') e.wrong.at(-1).code = t; else if (MANY.has(last)) e[last].push(t); else e[last] = t; last = null; continue; }
    if (known) { if (/^[+-] /.test(s)) { const [x, fb] = s.slice(2).split(' :: '); e.o.push({ x, fb: fb || '', ok: s[0] === '+' }); last = null; } else { const k = m[1], v = m[2].trim(), sp = () => v.split(' :: ').map(x => x.trim()); if (k === 'wrong') e.wrong.push({ msg: v }); else if (k === 'hint') e.hint.push(v); else if (k === 'goal' || k === 'rule' || k === 'check' || k === 'must') { const [d, x, h] = sp(); e[k].push({ d, x, h }); } else if (k === 'bug') { const [flag, d] = sp(); e.bug.push({ flag, d }); } else if (k === 'test') { const j = v.lastIndexOf(' => '); e.test.push({ call: v.slice(0, j), want: v.slice(j + 4) }); } else if (k === 'line') { const [n, d] = sp(); e.line.push({ n: +n, d }); } else if (k === 'part') { const [d, x, ok] = sp(); e.part.push({ d, x, ok: ok === 'hợp lệ' }); } else if (k === 'flags') e.flags = v.split(/[ ,]+/).filter(Boolean); else e[k] = v; last = k; } i++; continue; }
    if (e.why !== undefined && last === 'why' && s.trim()) { e.why += '\n' + s; i++; continue; } if (!last || last === null) ask.push(s); else if (s.trim() && last === 'why') e.why += '\n' + s; i++;
  }
  e.ask = ask.join('\n').trim(); e.flags = e.flags || []; return e;
}
const KW = { sql: /\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|LIKE|IS|NULL|ORDER|BY|ASC|DESC|LIMIT|OFFSET|JOIN|LEFT|INNER|ON|AS|GROUP|HAVING|COUNT|SUM|AVG|MIN|MAX|DISTINCT|UNION|ALL|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CASE|WHEN|THEN|ELSE|END|WITH|OVER|PARTITION|BETWEEN|EXISTS|BEGIN|COMMIT|ROLLBACK|CREATE|TABLE|COALESCE|ROW_NUMBER|SUBSTR|LOWER|ROUND)\b/gi, js: /\b(const|let|var|function|return|async|await|import|export|from|new|class|extends|constructor|this|if|else|for|of|in|while|try|catch|finally|throw|true|false|null|undefined|typeof|interface|type|public|private|static|void|String|int|driver)\b/g, yaml: /^(\s*-?\s*[\w.-]+)(?=:)/gm };
export function paint(code, lang) {
  const kw = KW[lang === 'sql' ? 'sql' : /ya?ml/.test(lang) ? 'yaml' : /^(js|ts|pw|java)$/.test(lang) ? 'js' : ''], keep = []; const hold = (h, c) => { keep.push(`<i class="${c}">${h}</i>`); return `\uE000${String.fromCharCode(0xE100 + keep.length - 1)}`; };
  let s = code.replace(/(\/\/[^\n]*|(?<![\w'"])--[^\n]*|(?<=^|\s)#[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/g, (m, c, q, at) => c ? (/^\/\//.test(c) && code[at - 1] === ':') || (/^--/.test(c) && lang !== 'sql') || (/^#/.test(c) && !/ya?ml|sh/.test(lang)) ? m : hold(esc(c), 'cm') : hold(esc(q), 'st'));
  s = esc(s); if (kw) s = s.replace(kw, m => `<i class="kw">${m}</i>`); return s.replace(/\uE000([\uE100-\uF8FF])/g, (_, c) => keep[c.charCodeAt(0) - 0xE100]);
}
const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|#[\w-]+)\)/g, (_, t, u) => `<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${t}</a>`);
let rid = 0; export const runnables = new Map();
export function md(src) {
  const L = src.split('\n'), out = []; let i = 0; const para = [];
  const end = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para.length = 0; } };
  while (i < L.length) {
    const s = L[i]; let m;
    if ((m = s.match(/^```(\w*)\s*(.*)$/))) { end(); const b = []; i++; while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]); i++; const code = b.join('\n'), lang = m[1], run = /\brun\b/.test(m[2]); let id = ''; if (run) { id = 'r' + (++rid); runnables.set(id, { lang, code, flags: (m[2].match(/flags=(\S+)/)?.[1] || '').split(',').filter(Boolean) }); } out.push(`<div class="code"><pre tabindex="0"><code>${lang === 'api' ? esc(code) : paint(code, lang)}</code></pre>${run ? `<button type="button" class="run" data-run="${id}">${lang === 'api' ? 'Gửi thử' : 'Chạy thử'}</button><div class="out" id="${id}" aria-live="polite"></div>` : ''}</div>`); continue; }
    if (/^#### /.test(s)) { end(); out.push(`<h3>${inline(s.slice(5))}</h3>`); i++; continue; }
    if (/^> /.test(s)) { end(); const b = []; while (/^> /.test(L[i] || '')) b.push(L[i++].slice(2)); out.push(`<div class="tip"><p>${inline(b.join(' '))}</p></div>`); continue; }
    if (/^\|/.test(s)) { end(); const b = []; while (/^\|/.test(L[i] || '')) b.push(L[i++]); const c = r => r.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(x => inline(x.trim().replace(/\\\|/g, '|'))); out.push(`<div class="scroll"><table><thead><tr>${c(b[0]).map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${b.slice(2).map(r => `<tr>${c(r).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue; }
    if ((m = s.match(/^(-|\d+\.) /))) { end(); const ol = m[1] !== '-', b = []; while (/^(-|\d+\.) |^ {2,}\S/.test(L[i] || '')) { if (/^ {2,}/.test(L[i])) b[b.length - 1] += ' ' + L[i].trim(); else b.push(L[i].replace(/^(-|\d+\.) /, '')); i++; } out.push(`<${ol ? 'ol' : 'ul'}>${b.map(x => `<li>${inline(x)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`); continue; }
    if (!s.trim()) end(); else para.push(s.trim()); i++;
  } end(); return out.join('');
}
export { inline };
// Bộ câu hỏi phỏng vấn
export function parseInterview(src) {
  const out = []; let sec = '', q = null, k = null; for (const s of src.replace(/\r/g, '').split('\n')) {
    let m; if ((m = s.match(/^## (?:[A-Z]\.\s*)?(.+)/))) { sec = m[1].trim(); q = null; continue; } if ((m = s.match(/^### (\d+)\.\s*(.+?)\s*\[(Cơ bản|Nâng cao)\]/))) { q = { n: +m[1], q: m[2], lv: m[3], sec, want: '', ans: '', avoid: '', plus: '' }; out.push(q); k = null; continue; } if (!q) continue;
    if ((m = s.match(/^\*\*(Họ muốn biết|Trả lời mẫu|Tránh|Điểm cộng):\*\*\s*(.*)/))) { k = { 'Họ muốn biết': 'want', 'Trả lời mẫu': 'ans', 'Tránh': 'avoid', 'Điểm cộng': 'plus' }[m[1]]; q[k] = m[2]; continue; } if (k) q[k] += '\n' + s;
  } return out;
}
