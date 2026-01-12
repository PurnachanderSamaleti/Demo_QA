exports.WebTable = class WebTable {
  constructor(page) {
    this.page = page;
    this.ElementTab = page.locator('//div[@id="tree-node"]"');
    this.Webtable = page.locator('(//li[@id="item-3"])[1]');
    this.Addbutton = page.locator(
      '(//div[@class="web-tables-wrapper"])/.//button[@id="addNewRecordButton"]'
    );
    this.firstname = page.locator(
      '(//form[@id="userForm"])/.//input[@id="firstName"]'
    );
    this.lastname = page.locator(
      '(//form[@id="userForm"])/.//input[@id="lastName"]'
    );
    this.email = page.locator(
      '(//form[@id="userForm"])/.//input[@id="userEmail"]'
    );
    this.age = page.locator('(//form[@id="userForm"])/.//input[@id="age"]');
    this.salary = page.locator(
      '(//form[@id="userForm"])/.//input[@id="salary"]'
    );
    this.department = page.locator(
      '(//form[@id="userForm"])/.//input[@id="department"]'
    );
    this.submitbutton = page.locator(
      '(//div[@class="modal-body"])/.//button[@id="submit"]'
    );
  }
};
