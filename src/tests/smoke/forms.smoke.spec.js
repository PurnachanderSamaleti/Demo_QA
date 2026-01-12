import { test, expect } from "@playwright/test";
import { PracticeForm } from "../../pages/tabs/FormsTab/PracticeformPage";
import { DashboardPage } from "../../pages/dashboard/DashboardPage";
//import { Base_URL } from "../../constants/env";
test("Practice form page test", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  const practiceform = new PracticeForm(page);
  await dashboard.openDashboard();
  await dashboard.FormsTab.click();
  await practiceform.Practiceform.click();
  await practiceform.PfFn.fill("Samaleti");
  await practiceform.PfLn.fill("Chandu");
  await practiceform.PfEmail.fill("Chandu@gmail.com");
});
