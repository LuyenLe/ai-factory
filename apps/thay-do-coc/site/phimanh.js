/* Phim dựng từ tranh của chủ app. Mỗi tranh tách hai lớp bằng cong-cu/tach_tranh.py: NN_nen.jpg (nền, cao 3,2 lần tranh vì nối thêm trời) và NN_nguoi.webp (nhân vật).
   Dùng: const P = HOATHINH.BO.phimTranh('hinh/bodua/', { '01': [rộng, cao], ... });
   P(q, { loi, hinh: [{ khi: giây | [câu, tiếng thứ mấy, cộng thêm giây], so: '01', x: giữa khung ở đâu (0..1), z: phóng lúc đầu, z2: phóng lúc cuối, x2, k: số giây đi từ đầu tới cuối, hieu: 'rung' | 'nhay' | 'nay' | '', noi: 'ba', loc: bộ lọc màu, an: 1 để giấu nhân vật }], them(t, o), khiNoi, dien }) */
HOATHINH.BO.phimTranh = (goc, CO) => {
  const { kep, em, tron, r } = NGUOI, sin = Math.sin, DAY = 1330, CAO = 3.2, dai = `<rect x="-20" y="${DAY - 6}" width="1120" height="640" fill="#fbf0d3"/><path d="M-20 ${DAY - 6}H1100" stroke="#231a12" stroke-width="12"/><path d="M-20 ${DAY + 9}H1100" stroke="#f6b91c" stroke-width="16"/>`;
  return (q, C) => { q.sk.classList.add('tranh'); const T = [], ds = [...new Set(C.hinh.map(h => h.so))], noi = {}; C.hinh.forEach(h => { if (h.noi) noi[h.noi] = q.giong(h.noi); });
    const anh = (so, bg, fg, mo, loc, an) => { const [w, h] = CO[so]; return `<g style="display:${mo ? 'inline' : 'none'}"><image href="${goc}${so}_nen.jpg" width="${w}" height="${r(CAO * h)}" preserveAspectRatio="none" transform="${bg}"/><image href="${goc}${so}_nguoi.webp" width="${w}" height="${h}" transform="${fg}" style="filter:${loc || 'none'};display:${an ? 'none' : 'inline'}"/></g>`; };
    return { cat: 1, may: [[0, 0, 0, 1]], loi: C.loi, dien: C.dien, khiNoi: C.khiNoi, nen: `<rect width="1080" height="1920" fill="#bfe3f2"/><g data-d="tr"></g><g data-d="them"></g>${dai}<g data-d="tren"></g>${C.nen || ''}`,
      khung(t, dt) { let c = 0; C.hinh.forEach((h, i) => { if (T[i] === undefined) { const v = typeof h.khi === 'number' ? t - h.khi : q.luc(h.khi[0], h.khi[1]) - (h.khi[2] || 0); if (v >= 0 && (typeof h.khi === 'number' || q.luc(h.khi[0], h.khi[1]) >= 0)) T[i] = t - v; } if (T[i] !== undefined) c = i; });
        const h = C.hinh[c], u = t - (T[c] ?? 0), [w, cao] = CO[h.so], e = h.x2 === undefined ? kep(u / (h.k || 5)) : em(u / (h.k || 5)), z = tron(h.z, h.z2 ?? h.z * 1.07, e), z0 = Math.min(z, 1 + (z - 1) * .93), x = kep(tron(h.x, h.x2 ?? h.x, e), 560 / w / z0, 1 - 560 / w / z0) * w, g = noi[h.noi]?.(), y0 = DAY + (h.y || 0);
        let dx = 0, dy = 0, go = sin(t * 1.5) * .35, sx = 1, sy = 1 + sin(t * 2.3) * .006, bx = 0;
        if (h.hieu === 'rung') { const l = .7 + .3 * sin(t * 3); dx = sin(t * 47) * 4.5 * l; dy = sin(t * 61) * 2.5 * l; go = sin(t * 5) * 1.1; sy = 1 + sin(t * 5) * .014; }
        if (h.hieu === 'nhay') { const v = Math.abs(sin(u * 7.2)) * Math.exp(-u * .5); dy = -v * 46; sy = 1 + (v - .35) * .05; }
        if (u < .5 && h.hieu !== 'rung' && !(c === 0 && h.lang)) { const v = Math.exp(-u * 9) * Math.cos(u * 22); sy *= 1 - v * .07; sx = 1 + v * .045; if (h.hieu === 'nga') { bx = sin(u * 70) * 14 * Math.exp(-u * 8); } }
        if (g) { dy -= g[2] * 9; go += g[2] * .8; sy += g[0] * .012; }
        const zb = 1 + (z - 1) * .93, X = 540 - x * z + bx, Y = y0 - cao * z, Xb = 540 - x * zb + bx, Yb = y0 - CAO * cao * zb, neo = [w / 2, cao], o = { u, c, h, X, Y, z, t, dt, tai: (a, b) => [X + a * w * z, Y + b * cao * z] };
        const fg = `translate(${r(X + dx)} ${r(Y + dy + 6)}) scale(${z.toFixed(4)}) translate(${neo[0]} ${neo[1]}) rotate(${go.toFixed(2)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-neo[0]} ${-neo[1]})`, bg = `translate(${r(Xb)} ${r(Yb)}) scale(${zb.toFixed(4)})`, p = C.them?.(t, o) || '', L = typeof p === 'string' ? { them: p } : p;
        return { tr: ds.map(s => anh(s, bg, fg, s === h.so, h.loc, h.an)).join(''), them: L.them || '', tren: L.tren || '', ...(L.k || {}) }; } }; };
};
