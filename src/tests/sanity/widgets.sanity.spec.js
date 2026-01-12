import { test, expect } from "@playwright/test";
import { DashboardPage } from "../../pages/dashboard/DashboardPage";
import { AccordionPage } from "../../pages/tabs/Widgetstab/Accordionpage";
import { Autocomplete } from "../../pages/tabs/Widgetstab/AutocompletePage";

test("Accordion test on widget page", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const accordion = new AccordionPage(page);
  await dashboard.openDashboard();
  await dashboard.WidgetsTab.click();
  await accordion.accordion_btn.click();
  await accordion.section1.click();
  await accordion.section2.click();
  await accordion.section3.click();
});

test("Autocomplete test on Widget page", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const autocomplete = new Autocomplete(page);
  await dashboard.openDashboard();
  await dashboard.WidgetsTab.click();
  await autocomplete.Autocomplete.click();
  await autocomplete.multicolor.click();
  await autocomplete.singlecolor.click();
});
