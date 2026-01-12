import { test, expect } from "@playwright/test";
import { DashboardPage } from "../../pages/dashboard/DashboardPage";

test("Dashboard of Demo application", async ({ page }) => {
  const dashboard = new DashboardPage(page);
  await dashboard.openDashboard();
  await expect(dashboard.ElementsTab).toBeVisible();
  await expect(dashboard.FormsTab).toBeVisible();
  await expect(dashboard.AlertsFramesWindowsTab).toBeVisible();
  await expect(dashboard.WidgetsTab).toBeVisible();
  await expect(dashboard.InteractionsTab).toBeVisible();
  await expect(dashboard.BookStoreTab).toBeVisible();
});
