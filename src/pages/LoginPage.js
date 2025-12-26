const { CommonUtils } = require("../utils/CommonUtils");

class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginBtn = page.locator("#login-button");
    this.error = page.locator('[data-test="error"]');
  }

  async login(user) {
    await this.page.goto("/");
    await CommonUtils.fill(this.username, user.username);
    await CommonUtils.fill(this.password, user.password);
    await CommonUtils.click(this.loginBtn);
  }

  async getError() {
    return await CommonUtils.getText(this.error);
  }
}

module.exports = { LoginPage };
