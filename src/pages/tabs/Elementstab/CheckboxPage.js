exports.Checkboxpage = class Checkboxpage{
    constructor(page){
        this.page = page;
        this.ElementsTab = page.locator('(//div[@class="card-body"])[1]');
        this.Checkboxpage = page.locator('(//li[@id="item-1"])[1]');
        this.expandallbutton = page.locator('//button[@title="Expand all"]');
        this.collapseallbutton = page.locator('//button[@title="Collapse all"]');
        this.homecheckbox = page.locator('//span[@class="rct-checkbox"]');
    }
}