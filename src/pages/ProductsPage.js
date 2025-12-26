const { CommonUtils } = require("../utils/CommonUtils");

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator(".inventory_item button");
    this.cart = page.locator(".shopping_cart_link");
  }

  async addProduct(index = 0) {
    await CommonUtils.click(this.products.nth(index));
  }

  async goToCart() {
    await CommonUtils.click(this.cart);
  }
}

module.exports = { ProductsPage };
