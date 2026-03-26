import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { AdminPage } from "../pages/AdminPage";
import { hightlightStep } from "./utils/highlightStep";

test.describe("TC: Admin page test", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.USERNAME!, process.env.PASSWORD!);

    const homePage = new HomePage(page);
    await page.waitForURL("**/dashboard**", { timeout: 30000 });
    await homePage.clickAdminMenu();
  });

  test("TC1: Filter admin user", async ({ page }) => {
    const adminPage = new AdminPage(page);
    await hightlightStep(page, adminPage.userNameInput);

    await adminPage.filterAdminUser("Admin");
    await adminPage.selectAdminRole();
    await adminPage.clickSearchBtn();

    await adminPage.waitForLoadingSpinnerToDisappear();

    // verify kết quả filter ra đúng user Admin
    const countRows = await adminPage.countRows();
    expect(countRows).toBeGreaterThan(0);
    // expect(true).toBeTruthy();
  });
});
