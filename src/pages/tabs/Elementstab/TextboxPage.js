exports.TextboxPage = class TextboxPage {
  constructor(page) {
    this.page = page;
    this.ElementsTab = page.locator('(//div[@class="card-body"])[1]');
    this.Textboxpage = page.locator('(//li[@id="item-0"])[1]');
    this.fullname = page.locator('//input[@id="userName"]');
    this.email = page.locator('//input[@id="userEmail"]');
    this.currentaddress = page.locator('//textarea[@id="currentAddress"]');
    this.permanentaddress = page.locator('//textarea[@id="permanentAddress"]');
    this.submitbutton = page.locator('//button[@id="submit"]');
  }
};
