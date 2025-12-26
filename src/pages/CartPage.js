const { CommonUtils } = require("../utils/CommonUtils");

class CartPage {
  constructor(page) {
    this.checkoutBtn = page.locator("#checkout");
  }

  async checkout() {
    await CommonUtils.click(this.checkoutBtn);
  }
}

module.exports = { CartPage };
