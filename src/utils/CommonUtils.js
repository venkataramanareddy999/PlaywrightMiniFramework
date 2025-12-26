class CommonUtils {
  static async click(locator) {
    try {
      await locator.waitFor({ state: "visible", timeout: 5000 });
      await locator.click();
    } catch (e) {
      throw new Error(`Click failed: ${e.message}`);
    }
  }

  static async fill(locator, value) {
    try {
      await locator.waitFor({ state: "visible", timeout: 5000 });
      await locator.fill(value);
    } catch (e) {
      throw new Error(`Fill failed: ${e.message}`);
    }
  }

  static async getText(locator) {
    try {
      await locator.waitFor({ state: "visible", timeout: 5000 });
      return await locator.textContent();
    } catch (e) {
      throw new Error(`Get text failed: ${e.message}`);
    }
  }

  static async isVisible(locator) {
    try {
      return await locator.isVisible();
    } catch {
      return false;
    }
  }
}

module.exports = { CommonUtils };
