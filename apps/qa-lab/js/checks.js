// Chấm từng loại bài. Dùng chung cho giao diện và cho bài kiểm tra tự động toàn bộ đáp án.
import { freshDb, table, sameRows, explainSqlError } from './db.js';
import { Server } from './server.js';
import { gradeTests, runTests, runJs } from './runner.js';
import { load } from '../vendor/js-yaml.js';
import { signJwt } from './server.js';
import { loadTest, parseScenario } from './perf.js';
const fn = (args, x) => new Function(...args, '"use strict";return (' + x + ')');
const CODE = s => s.replace(/--[^\n]*/g, '');
export function checkSql(e, sql) {
  const db = freshDb(1); let r; try { r = table(db, sql); } catch (x) { db.close(); return { ok: false, msg: explainSqlError(x) }; }
  for (const m of e.must) if (!eval(m.d).test(CODE(sql))) { db.close(); return { ok: false, res: r, msg: m.x }; }
  if (e.verify) { const g = freshDb(1); g.run(e.sol); const a = table(db, e.verify), b = table(g, e.verify); g.close(); db.close(); const ok = sameRows(a, b, true); return { ok, res: a, label: 'Dữ liệu sau khi chạy câu lệnh của bạn', msg: ok ? '' : `Sau khi chạy, dữ liệu chưa đúng như đề yêu cầu. Nên có ${b.values.length} dòng, đang có ${a.values.length} dòng${a.values.length === b.values.length ? ' nhưng khác giá trị' : ''}. Kiểm tra điều kiện WHERE trước tiên.` }; }
  const w = table(db, e.sol); db.close(); if (!sql.trim()) return { ok: false, msg: 'Chưa có câu lệnh nào.' };
  if (!r.columns.length && w.columns.length) return { ok: false, res: r, msg: 'Câu lệnh chạy được nhưng không trả về dòng nào. Kiểm tra lại điều kiện lọc: viết đúng dấu, đúng chữ hoa chữ thường chưa?' };
  if (r.columns.length !== w.columns.length) return { ok: false, res: r, msg: `Đề cần ${w.columns.length} cột (${w.columns.join(', ')}), bạn đang lấy ${r.columns.length} cột.` };
  if (!sameRows(r, w, false)) { const d = r.values.length - w.values.length; return { ok: false, res: r, msg: d > 0 ? `Thừa ${d} dòng. Điều kiện lọc còn quá rộng, hoặc phép nối làm nhân dòng.` : d < 0 ? `Thiếu ${-d} dòng. Điều kiện lọc quá chặt, hoặc phép nối làm rơi mất dòng không khớp.` : 'Đủ số dòng nhưng giá trị khác. Xem lại cột bạn chọn, thứ tự cột và phép tính.' }; }
  if (e.order && !sameRows(r, w, true)) return { ok: false, res: r, msg: 'Đúng dữ liệu nhưng sai thứ tự. Xem lại ORDER BY.' };
  const d2 = freshDb(7); let a, b; try { a = table(d2, sql); b = table(d2, e.sol); } catch { } d2.close(); if (a && b && !sameRows(a, b, !!e.order)) return { ok: false, res: r, msg: 'Khớp với dữ liệu này, nhưng khi mình đổi sang bộ dữ liệu khác thì sai. Có lẽ bạn đang viết cứng kết quả hoặc thiếu một điều kiện của đề.' }; return { ok: true, res: r };
}
export class ApiSession {
  constructor(e) { this.e = e; this.sv = new Server(e.flags); this.log = []; this.vars = {}; this.hit = e.goal.map(() => false); this.err = ''; }
  fill(s) { return String(s ?? '').replace(/\{\{(\w+)\}\}/g, (m, k) => this.vars[k] ?? m); }
  parse(q) {
    const headers = {}; for (const l of this.fill(q.headers).split('\n')) { const i = l.indexOf(':'); if (i > 0) headers[l.slice(0, i).trim()] = l.slice(i + 1).trim(); } const body = this.fill(q.body); let path = this.fill(q.path).trim().replace(/^https?:\/\/[^/]+/, ''); if (path && path[0] !== '/') path = '/' + path; return { method: q.method, path, headers, body: body.trim() ? body : undefined };
  }
  send(q, times = 1) {
    const req = this.parse(q), rs = times > 1 ? this.sv.together(Array(times).fill(req)) : [this.sv.handle(req)]; for (const r of rs) { this.log.push({ q: { ...req, body: tryJson(req.body) }, r }); if (/\/login$/.test(req.path) && r.body?.token) { this.vars.token = r.body.token; this.vars['token_' + (r.body.user?.email || '').split('@')[0]] = r.body.token; const u = r.body.user; if (u) { this.vars.forged = signJwt({ sub: u.id, role: 'admin', exp: 9999999999 }, '', { alg: 'none', typ: 'JWT' }); this.vars.hethan = signJwt({ sub: u.id, role: u.role, exp: 1000 }, this.sv.secret); } } }
    const { q: Q, r } = this.log.at(-1); this.e.goal.forEach((g, i) => { if (!this.hit[i]) try { this.hit[i] = !!fn(['q', 'r', 'log', 'rs'], g.x)(Q, r, this.log, rs); } catch { } }); return rs;
  }
  get ok() { return this.hit.every(Boolean); }
}
const tryJson = s => { try { return JSON.parse(s); } catch { return s; } };
export const parseReq = t => { const [h, ...b] = t.split(/\n\s*\n/), l = h.split('\n'), m = l[0].trim().match(/^(\S+)\s+(.+)$/) || [0, 'GET', l[0]]; return { method: m[1], path: m[2], headers: l.slice(1).join('\n'), body: b.join('\n\n') }; };
export function checkYaml(e, src) {
  let d; try { d = load(src); } catch (x) { return { ok: false, msg: `YAML chưa đọc được: ${x.reason || x.message}${x.mark ? `, dòng ${x.mark.line + 1}` : ''}. Thường là thụt lề lệch (chỉ dùng dấu cách, không dùng tab) hoặc thiếu dấu cách sau dấu hai chấm.`, rules: [] }; } if (!d || typeof d !== 'object') return { ok: false, msg: 'Chưa có nội dung.', rules: [] };
  const J = Object.values(d.jobs || {}), steps = j => (j ? [j] : J).flatMap(x => x?.steps || []), h = { d, J, steps, runs: (re, j) => steps(j).some(s => re.test(String(s?.run || ''))), uses: (re, j) => steps(j).find(s => re.test(String(s?.uses || ''))), at: (re, j) => steps(j).findIndex(s => re.test(String(s?.run || s?.uses || ''))), src };
  const rules = e.rule.map(r => { let ok = false; try { ok = !!fn(Object.keys(h), r.x)(...Object.values(h)); } catch { } return { ...r, ok }; }), bad = rules.find(r => !r.ok); return { ok: !bad, rules, doc: d, msg: bad ? bad.h || `Chưa đạt: ${bad.d}.` : '' };
}
export const checkDesign = (e, list) => { const parts = e.part.map(p => { const f = fn(['v', 'n'], p.x); return { ...p, by: list.filter(t => { try { return f(t.v, t.v.trim() === '' ? NaN : Number(t.v)); } catch { return false; } }) }; }); const mis = list.filter(t => { const p = parts.find(p => p.by.includes(t)); return p && p.ok !== t.ok; }); return { parts, mis, ok: parts.every(p => p.by.length) && !mis.length, msg: mis.length ? `Kết quả mong đợi của "${mis[0].v}" chưa đúng: theo quy định, giá trị này ${mis[0].ok ? 'phải bị từ chối' : 'được chấp nhận'}.` : parts.some(p => !p.by.length) ? `Còn ${parts.filter(p => !p.by.length).length} nhóm chưa có ca kiểm thử nào.` : '' }; };
export const checkText = (e, t) => { const c = e.check.map(r => ({ ...r, ok: !!fn(['t'], r.x)(t) })); return { ok: c.every(x => x.ok), checks: c }; };
export function checkPerf(e, text) {
  let s; try { s = parseScenario(text); } catch (x) { return { ok: false, msg: x.message, goals: [] }; }
  const m = loadTest({ ...s, seed: 1 });
  const goals = e.goal.map(g => { let ok = false; try { ok = !!fn(['m'], g.x)(m); } catch { } return { ...g, ok }; });
  const bad = goals.find(g => !g.ok);
  return { ok: !bad && e.goal.length > 0, m, goals, msg: bad ? (bad.h || `Chưa đạt: ${bad.d}.`) : '' };
}
export async function check(e, a, opt = {}) {
  if (e.type === 'sql') return checkSql(e, a); if (e.type === 'js') return runJs(a, e.test); if (e.type === 'pw' || e.type === 'apitest') { for (const m of e.must) if (!eval(m.d).test(a.replace(/\/\/[^\n]*/g, ''))) return { ok: false, msg: m.x }; for (const m of e.check) if (eval(m.d).test(a.replace(/\/\/[^\n]*/g, ''))) return { ok: false, msg: m.x }; return gradeTests(a, e.bug, { flags: e.flags, ...opt }); }
  if (e.type === 'yaml') return checkYaml(e, a); if (e.type === 'perf') return checkPerf(e, a); if (e.type === 'spot') { const w = e.line.filter(l => !/^không/i.test(l.d)).map(l => l.n).sort().join(); return { ok: [...a].sort().join() === w }; } if (e.type === 'design') return checkDesign(e, a); if (e.type === 'write') return checkText(e, a);
}
export { runTests, runJs };
