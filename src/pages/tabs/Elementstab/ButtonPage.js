exports.Buttonpage = class Buttonpage{
    constructor(page){
        this.page = page;
        this.ElementsTab = page.locator('(//div[@class="card-body"])[1]');
        this.Buttonpage = page.locator('(//li[@id="item-4"])[1]');
        this.doubleclickbutton = page.locator('//button[@id="doubleClickBtn"]');
        this.rightclickbutton = page.locator('//button[@id="rightClickBtn"]');
        this.clickmebutton = page.locator('//button[text()="Click Me"]');
        
    }
}