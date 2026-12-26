// Giao diện cửa hàng ShopLab để luyện test giao diện. Nói chuyện với Server trong trang.
import { esc } from './store.js';
const vnd = n => Number(n).toLocaleString('vi-VN') + ' ₫';
export class Shop {
  constructor(root, server) { this.root = root; this.sv = server; this.f = server.f; this.routes = []; this.cart = []; this.token = null; this.user = null; this.path = 'about:blank'; this.gone = false; this.xss = false; this.net = []; }
  async api(method, path, body) {
    const req = { method, path: '/api' + path, body, headers: this.token ? { authorization: 'Bearer ' + this.token } : {} }; let res;
    await new Promise(r => setTimeout(r, this.f.has('slow') ? 900 : 60 + Math.random() * 90));
    const rt = [...this.routes].reverse().find(r => r.match(req.path)); if (rt) { res = await rt.run(req); if (res === 'abort') { this.net.push({ method, path, status: 0 }); throw Error('mất mạng'); } }
    res = res || this.sv.handle(req); this.net.push({ method, path, status: res.status }); return res;
  }
  async goto(path) { this.path = path.replace(/^https?:\/\/[^/]+/, '') || '/'; await this.render(); }
  go(path) { this.path = path; this.render(); }
  $(s) { return this.root.querySelector(s); }
  frame(html, title) {
    if (this.gone) return; const n = this.cart.reduce((a, c) => a + c.qty, 0); this.title = title + ' | ShopLab';
    this.root.innerHTML = `<div class="shop"><nav aria-label="Cửa hàng"><a href="/" data-to="/">ShopLab</a><a href="/cart" data-to="/cart">Giỏ hàng <span data-testid="cart-count">${this.f.has('cart_count') ? 0 : n}</span></a>${this.user ? `<a href="/orders" data-to="/orders">Đơn của tôi</a><span data-testid="user-name">${this.f.has('no_name') ? '' : esc(this.user.name)}</span><button type="button" data-do="logout">Đăng xuất</button>` : '<a href="/login" data-to="/login">Đăng nhập</a>'}</nav><div class="shop-in">${html}</div></div>`;
    this.root.onclick = e => { const a = e.target.closest('[data-to]'); if (a) { e.preventDefault(); this.go(a.dataset.to); return; } if (e.target.closest('a')) e.preventDefault(); if (e.target.closest('[data-do=logout]')) { this.token = this.user = null; this.go('/login'); } };
  }
  async render() {
    const me = this.tick = (this.tick || 0) + 1, live = () => me === this.tick && !this.gone, p = this.path.split('?')[0];
    if (p === '/login') {
      this.frame(`<h1>Đăng nhập</h1><form novalidate><label for="s-em">Email</label><input id="s-em" name="email" type="email" placeholder="ban@congty.vn" autocomplete="off"><label for="s-pw">Mật khẩu</label><input id="s-pw" name="password" type="password" autocomplete="off"><label class="ck"><input type="checkbox" name="keep"> Nhớ đăng nhập</label><button type="submit">Đăng nhập</button><p data-testid="login-error" role="alert" hidden></p></form>`, 'Đăng nhập');
      this.$('form').onsubmit = async e => {
        e.preventDefault(); const em = this.$('#s-em').value.trim(), pw = this.$('#s-pw').value, er = this.$('[role=alert]'), bt = this.$('button[type=submit]'), show = t => { if (!this.f.has('login_silent')) { er.textContent = t; er.hidden = false; } }; er.hidden = true;
        if (!em || !pw) return show('Vui lòng nhập email và mật khẩu'); if (!/^\S+@\S+\.\S+$/.test(em)) return show('Email không đúng định dạng'); bt.disabled = true; bt.textContent = 'Đang đăng nhập…';
        try { const r = await this.api('POST', '/login', { email: em, password: pw }); if (!live()) return; if (r.status === 200) { this.token = r.body.token; this.user = r.body.user; return this.go('/'); } show(r.body?.error || 'Có lỗi, thử lại sau'); } catch { if (live()) show('Không kết nối được máy chủ. Thử lại sau.'); } if (live()) { bt.disabled = false; bt.textContent = 'Đăng nhập'; }
      }; return;
    }
    if (p === '/' || p === '/products') {
      const q = new URLSearchParams(this.path.split('?')[1] || '').get('q') || '';
      this.frame(`<h1>Sản phẩm</h1><form role="search"><label for="s-q">Tìm sản phẩm</label><input id="s-q" type="search" value="${esc(q)}" placeholder="Ví dụ: bàn phím"><button type="submit">Tìm</button></form><p data-testid="status" role="status">Đang tải…</p><ul class="cards"></ul>`, 'Sản phẩm'); this.$('form').onsubmit = e => { e.preventDefault(); this.go('/?q=' + encodeURIComponent(this.$('#s-q').value.trim())); };
      try {
        const r = await this.api('GET', '/products?q=' + encodeURIComponent(q)); if (!live()) return; const st = this.$('[role=status]'); if (r.status !== 200) { st.textContent = 'Không tải được danh sách. Thử lại sau.'; return; }
        st.textContent = r.body.items.length ? `Có ${r.body.items.length} sản phẩm` : this.f.has('empty_msg') ? '' : 'Không tìm thấy sản phẩm phù hợp';
        this.$('.cards').innerHTML = r.body.items.map(z => `<li data-testid="product"><h2><a href="/product/${z.id}" data-to="/product/${z.id}">${esc(z.name)}</a></h2><p class="price">${vnd(z.price)}</p>${z.stock ? '' : '<p>Hết hàng</p>'}<button type="button" data-id="${z.id}" ${z.stock || this.f.has('btn_soldout') ? '' : 'disabled'}>Thêm vào giỏ</button></li>`).join('');
        this.root.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { const z = r.body.items.find(i => i.id === +b.dataset.id); this.add(z); });
      } catch { if (live()) this.$('[role=status]').textContent = 'Không tải được danh sách. Thử lại sau.'; } return;
    }
    let m; if ((m = p.match(/^\/product\/(\d+)$/))) {
      this.frame('<p role="status">Đang tải…</p>', 'Sản phẩm'); const [a, b] = await Promise.all([this.api('GET', '/products/' + m[1]), this.api('GET', `/products/${m[1]}/reviews`)]).catch(() => [{}, {}]); if (!live()) return; if (a.status !== 200 || !a.body) return this.frame('<h1>Không có sản phẩm này</h1>', 'Không tìm thấy');
      this.frame(`<h1>${esc(a.body.name)}</h1><p class="price">${vnd(a.body.price)}</p><p>Còn <span data-testid="stock">${a.body.stock}</span> cái</p><button type="button" id="s-add" ${a.body.stock ? '' : 'disabled'}>Thêm vào giỏ</button><h2>Đánh giá</h2><ul class="rv" aria-label="Đánh giá">${b.body.items.map(z => `<li><b>${esc(z.author)}</b>: ${this.review(z.content)}</li>`).join('') || '<li>Chưa có đánh giá</li>'}</ul>${this.user ? '<form><label for="s-rv">Viết đánh giá</label><textarea id="s-rv" maxlength="500"></textarea><button type="submit">Gửi đánh giá</button><p role="alert" hidden></p></form>' : '<p>Đăng nhập để viết đánh giá.</p>'}${this.xss ? '<div class="boom" data-testid="xss">Mã trong đánh giá đã chạy trên trình duyệt của người xem trang này</div>' : ''}`, a.body.name);
      this.$('#s-add').onclick = () => this.add(a.body); if (this.user) this.$('form').onsubmit = async e => { e.preventDefault(); const r = await this.api('POST', `/products/${m[1]}/reviews`, { content: this.$('#s-rv').value }); if (r.status === 201) this.render(); else { const x = this.$('[role=alert]'); x.hidden = false; x.textContent = r.body.error; } }; return;
    }
    if (p === '/cart') {
      const sum = this.cart.reduce((s, c) => s + c.price * (this.f.has('total_ui') ? 1 : c.qty), 0);
      this.frame(`<h1>Giỏ hàng</h1>${this.cart.length ? `<table><thead><tr><th>Sản phẩm</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead><tbody>${this.cart.map((c, i) => `<tr><td>${esc(c.name)}</td><td><input type="number" min="1" max="99" value="${c.qty}" data-q="${i}" aria-label="Số lượng ${esc(c.name)}"></td><td>${vnd(c.price * c.qty)}</td><td><button type="button" data-x="${i}" aria-label="Xóa ${esc(c.name)}">Xóa</button></td></tr>`).join('')}</tbody></table><label for="s-cp">Mã giảm giá</label><input id="s-cp" autocomplete="off"><p>Tổng cộng: <strong data-testid="total">${vnd(sum)}</strong></p><button type="button" id="s-buy">Đặt hàng</button><p role="alert" hidden></p>` : '<p>Giỏ hàng đang trống</p>'}`, 'Giỏ hàng');
      this.root.querySelectorAll('[data-q]').forEach(i => i.onchange = () => { this.cart[i.dataset.q].qty = Math.max(1, Math.min(99, parseInt(i.value) || 1)); this.render(); }); this.root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { this.cart.splice(b.dataset.x, 1); this.render(); });
      const buy = this.$('#s-buy'); if (buy) buy.onclick = async () => { if (this.f.has('btn_order_dead')) return; if (!this.user) return this.go('/login'); buy.disabled = true; const cp = this.$('#s-cp').value.trim(), r = await this.api('POST', '/orders', { items: this.cart.map(c => ({ product_id: c.id, qty: c.qty })), ...(cp ? { coupon: cp } : {}) }).catch(() => ({ body: { error: 'Không kết nối được máy chủ. Thử lại sau.' } })); if (!live()) return; if (r.status === 201 || r.status === 200) { this.cart = []; this.go('/orders?new=' + r.body.id); } else { buy.disabled = false; const x = this.$('[role=alert]'); x.hidden = false; x.textContent = r.body.error; } }; return;
    }
    if (p === '/orders') {
      if (!this.user) return this.go('/login'); const nw = (this.path.match(/new=(\d+)/) || [])[1]; this.frame('<h1>Đơn của tôi</h1><p role="status">Đang tải…</p>', 'Đơn của tôi'); const r = await this.api('GET', '/orders').catch(() => null); if (!live()) return; if (!r || r.status !== 200) { this.$('[role=status]').textContent = 'Không tải được đơn hàng'; return; }
      this.frame(`<h1>Đơn của tôi</h1>${nw ? `<p role="status">Đặt hàng thành công, mã đơn ${nw}</p>` : ''}<table><thead><tr><th>Mã</th><th>Trạng thái</th><th>Tổng</th></tr></thead><tbody>${r.body.items.map(o => `<tr><td>${o.id}</td><td>${{ pending: 'Chờ thanh toán', paid: 'Đã thanh toán', shipped: 'Đã giao', cancelled: 'Đã hủy' }[o.status]}</td><td>${vnd(o.total)}</td></tr>`).join('')}</tbody></table>`, 'Đơn của tôi'); return;
    }
    this.frame('<h1>Không có trang này</h1>', 'Không tìm thấy');
  }
  add(z) { const c = this.cart.find(i => i.id === z.id); if (c) c.qty++; else this.cart.push({ id: z.id, name: z.name, price: z.price, qty: 1 }); if (!this.f.has('cart_count')) { const s = this.$('[data-testid=cart-count]'); if (s) s.textContent = this.cart.reduce((a, c) => a + c.qty, 0); } }
  // Lỗi XSS được mô phỏng an toàn: phân tích trong tài liệu trơ, chỉ báo là mã SẼ chạy chứ không chạy thật.
  review(t) {
    if (!this.f.has('xss')) return esc(t); const d = new DOMParser().parseFromString(t, 'text/html'); let hit = false;
    d.querySelectorAll('*').forEach(e => { if (/^(SCRIPT|IFRAME|OBJECT|EMBED)$/.test(e.tagName)) { hit = true; e.remove(); return; } [...e.attributes].forEach(a => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) hit = true; if (!/^(class|title)$/.test(a.name)) e.removeAttribute(a.name); }); }); if (hit) this.xss = true; return d.body.innerHTML;
  }
  destroy() { this.gone = true; this.tick++; this.root.innerHTML = ''; this.root.onclick = null; }
}
