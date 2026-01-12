import { Base_URL } from "../../constants/env";
import { BasePage } from "../base/BasePage";
export class DashboardPage extends BasePage {
  async openDashboard() {
    await this.navigateToURL(Base_URL);
  }
  constructor(page) {
    super(page);
    this.page = page;
    this.ElementsTab = page.locator('(//div[@class="card-body"])[1]');
    this.FormsTab = page.locator('(//div[@class="card-body"])[2]');
    this.AlertsFramesWindowsTab = page.locator(
      '(//div[@class="card-body"])[3]'
    );
    this.WidgetsTab = page.locator('(//div[@class="card-body"])[4]');
    this.InteractionsTab = page.locator('(//div[@class="card-body"])[5]');
    this.BookStoreTab = page.locator('(//div[@class="card-body"])[6]');
  }
}
