exports.PracticeForm = class PracticeForm {
  constructor(page) {
    this.page = page;
    this.Practiceform = page.locator('(//li[@id="item-0"])[2]');
    this.PfFn = page.locator('//input[@id="firstName"]');
    this.PfLn = page.locator('//input[@id="lastName"]');
    this.PfEmail = page.locator(
      '(//form[@id="userForm"])/.//input[@id="userEmail"]'
    );
  }
};
