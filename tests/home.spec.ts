import test, { expect } from "@playwright/test";
import { LoginPage } from "../nhu-testing11-playwright/pages/LoginPage";
import { HomePage } from "../nhu-testing11-playwright/pages/HomePage";

test.describe("Home page tests", () => {
  // LUU Y: vi test case nay can login thanh cong
  // nen se viet code login trong ham beforeEach de dam bao tat ca test
  // case deu duoc login truoc khi thuc hien
  test.beforeEach(async ({ page }) => {
    // code login
    const loginPage = new LoginPage(page);

    await loginPage.login("Admin", "admin123");

    await loginPage.isLoginSuccess();

    // await page.waitForTimeOut(3000);
  });
  test("Verify sidebar menu", async ({ page }) => {
    const homePage = new HomePage(page);

    const menuNames = await homePage.getSideBarMenuNames();

    await test.step("Verify menu count", async () => {
      expect(menuNames.length).toBeGreaterThan(0);
    });

    await test.step("Verify menuyu exist", async () => {
      expect(menuNames).toContain("Admin");
    });
  });
});
