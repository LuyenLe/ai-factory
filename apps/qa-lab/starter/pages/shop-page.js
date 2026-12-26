// Page Object: gom cách tìm phần tử và thao tác vào một chỗ. Phép kiểm tra để ở bài test.
export class ShopPage {
  constructor(page) {
    this.page = page;
    this.status = page.getByRole('status');
    this.products = page.getByTestId('product');
    this.cartCount = page.getByTestId('cart-count');
    this.userName = page.getByTestId('user-name');
    this.total = page.getByTestId('total');
    this.error = page.getByRole('alert');
  }
  async open() {
    await this.page.goto('/');
  }
  async login(email, password) {
    await this.page.getByRole('link', { name: 'Đăng nhập' }).click();
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Mật khẩu').fill(password);
    await this.page.getByRole('button', { name: 'Đăng nhập' }).click();
  }
  async search(text) {
    await this.page.getByLabel('Tìm sản phẩm').fill(text);
    await this.page.getByRole('button', { name: 'Tìm', exact: true }).click();
  }
  async addToCart(name) {
    await this.products.filter({ hasText: name }).getByRole('button', { name: 'Thêm vào giỏ' }).click();
  }
  async openCart() {
    await this.page.getByRole('link', { name: 'Giỏ hàng' }).click();
  }
  async placeOrder() {
    await this.page.getByRole('button', { name: 'Đặt hàng' }).click();
  }
}
