const { CommonUtils } = require("../utils/CommonUtils");

class CheckoutPage {
  constructor(page) {
    this.first = page.locator("#first-name");
    this.last = page.locator("#last-name");
    this.zip = page.locator("#postal-code");
    this.continueBtn = page.locator("#continue");
    this.finishBtn = page.locator("#finish");
    this.success = page.locator(".complete-header");
  }

  async fillDetails(data) {
    await CommonUtils.fill(this.first, data.firstName);
    await CommonUtils.fill(this.last, data.lastName);
    await CommonUtils.fill(this.zip, data.postalCode);
    await CommonUtils.click(this.continueBtn);
  }

  async finish() {
    await CommonUtils.click(this.finishBtn);
  }

  async isSuccess() {
    return await CommonUtils.isVisible(this.success);
  }
}

module.exports = { CheckoutPage };
