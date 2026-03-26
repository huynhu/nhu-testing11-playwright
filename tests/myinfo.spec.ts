import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { createHook } from "node:async_hooks";
import { MyInfoPage } from "../pages/MyInfoPage";
import { hightlightStep } from "./utils/highlightStep";

test.describe("My info test", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login("Admin", "admin123");

    const homePage = new HomePage(page);
    // them step doi locator sidebar menu hien thi de dam bao click vao menu My info k bi loi

    // await homePage.sidebarMenuNames.first().waitFor({ timeout: 30000 });
    await page.waitForURL("**/dashboard**", { timeout: 30000 });
    // click vao menu My Info
    await homePage.clickMyInfoMenu();
  });

  test("TC1: Upload avatar", async ({ page }) => {
    const myInfoPage = new MyInfoPage(page);

    await hightlightStep(page, myInfoPage.avatarWrapper);

    await myInfoPage.uploadAvatar();
    const uploadFileCount = await myInfoPage.fileInput.evaluate((el) => {
      // input ở đây chính là fileInput trong MyInfoPage
      // vì hàm evaluate sẽ trả về fileInput element từ DOM của page
      // nên mình có thể truy cập vào thuộc tính files của input để kiểm tra đã upload file thành công hay chưa
      const input = el as HTMLInputElement;
      return input.files ? input.files.length : 0;
    });
    expect(uploadFileCount).toBeGreaterThan(0);

    // expect(true).toBeTruthy();
  });
});
