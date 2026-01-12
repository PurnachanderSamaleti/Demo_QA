exports.RadioButtonpage = class RadioButtonpage{
    constructor(page){
        this.page = page;
        this.ElementsTab = page.locator('(//div[@class="card-body"])[1]');
        this.RadioButtonpage = page.locator('(//li[@id="item-2"])[1]');
        this.radiobuttonyes = page.locator('//label[@for="yesRadio"]');
        this.radiobuttonimpressive = page.locator('//label[@for="impressiveRadio"]');
        this.radiobuttonno = page.locator('//label[@for="noRadio"]');
    }
}