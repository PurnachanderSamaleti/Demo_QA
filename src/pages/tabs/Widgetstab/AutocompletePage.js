exports.Autocomplete = class Autocomplete {
  constructor(page) {
    this.page = page;
    this.Autocomplete = page.locator('//span[text()="Auto Complete"]');
    this.multicolor = page.locator(
      '//div[@id="autoCompleteMultipleContainer"]'
    );
    this.singlecolor = page.locator('//div[@id="autoCompleteSingleContainer"]');
  }
};
