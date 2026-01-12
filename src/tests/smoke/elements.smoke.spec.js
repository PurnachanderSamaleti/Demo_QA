import { TextboxPage } from "../../pages/tabs/Elementstab/TextboxPage";
import { test, expect } from "@playwright/test";
import { DashboardPage } from "../../pages/dashboard/DashboardPage";
import { Checkboxpage } from "../../pages/tabs/Elementstab/CheckboxPage";
import { RadioButtonpage } from "../../pages/tabs/Elementstab/RadioButtonPage";
import { Buttonpage } from "../../pages/tabs/Elementstab/ButtonPage";
import { WebTable } from "../../pages/tabs/Elementstab/WebtablePage";
//import { Base_URL } from "../../constants/env";

test("Elements Page Smoke Test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const textbox = new TextboxPage(page);
  await dashboard.openDashboard();
  await dashboard.ElementsTab.click();
  await textbox.Textboxpage.click();
  await textbox.fullname.fill("Purna Chander");
  await textbox.email.fill("purnachander@gmail.com");
  await textbox.currentaddress.fill("Hyderabad");
  await textbox.permanentaddress.fill("Hyderabad");
  await textbox.submitbutton.click();
  await expect(page.locator('xpath=//div[@id="output"]')).toBeVisible();
});

test("Checkbox Page Smoke Test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const checkbox = new Checkboxpage(page);
  await dashboard.openDashboard();
  await dashboard.ElementsTab.click();
  await checkbox.Checkboxpage.click();
  await checkbox.expandallbutton.click();
  await expect(page.locator('//div[@id="tree-node"]')).toBeVisible();
});

test("Radio Button Page Smoke Test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const radiobtn = new RadioButtonpage(page);
  await dashboard.openDashboard();
  await dashboard.ElementsTab.click();
  await radiobtn.RadioButtonpage.click();
  await radiobtn.radiobuttonyes.click();
  await expect(page.locator('xpath=//span[@class="text-success"]')).toHaveText(
    "Yes"
  );
});
test("Button Page Smoke Test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const buttonpage = new Buttonpage(page);
  await page.goto("https://demoqa.com/");
  await dashboard.ElementsTab.click();
  await buttonpage.Buttonpage.click();
  await buttonpage.doubleclickbutton.dblclick();
  await expect(page.locator('xpath=//p[@id="doubleClickMessage"]')).toHaveText(
    "You have done a double click"
  );
});
test("WebTables page Smoke Test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const Wtable = new WebTable(page);
  await page.goto("https://demoqa.com/");
  await dashboard.ElementsTab.click();
  await Wtable.Webtable.click();
  await Wtable.Addbutton.click();
});
