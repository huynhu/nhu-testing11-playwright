import test from "@playwright/test";
import { LoginPage } from "../nhu-testing11-playwright/pages/LoginPage";

test.describe("Login tests", () => {
  test("Test Log in thanh cong", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    await loginPage.isLoginSuccess();
  });
});
