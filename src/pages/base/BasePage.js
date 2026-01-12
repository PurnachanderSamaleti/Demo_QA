import { Base_URL } from "../../constants/env";
export class BasePage {
  constructor(page) {
    this.page = page;
  }
  async navigateToURL(url) {
    await this.page.goto(url);
  }
  async getTitle() {
    return await this.page.title();
  }
  async getURL() {
    return this.page.url();
  }
  async clickElement(locator) {
    await locator.click();
  }
  async fillInput(locator, text) {
    await locator.fill(text);
  }
  async getText(locator) {
    return await locator.textContent();
  }
  async isVisible(locator) {
    return await locator.isVisible();
  }
  async waitForSelector(locator) {
    await this.page.waitForSelector(locator);
  }
  async takeScreenshot(path) {
    await this.page.screenshot({ path: path });
  }
  async closePage() {
    await this.page.close();
  }
}
