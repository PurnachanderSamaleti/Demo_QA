exports.AccordionPage = class AccordionPage {
  constructor(page) {
    this.page = page;
    this.WidgetsTab = page.locator('(//div[@class="card-body"])[4]');
    this.accordion_btn = page.locator('(//li[@id="item-0"])[4]');
    this.section1 = page.locator('//div[@id="section1Heading"]');
    this.section2 = page.locator('//div[@id="section2Heading"]');
    this.section3 = page.locator('//div[@id="section3Heading"]');
    
  }
};
