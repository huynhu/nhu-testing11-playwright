import test, { expect } from "@playwright/test";
import { LoginPage } from "../nhu-testing11-playwright/pages/LoginPage";
import { readCsv } from "./utils/readCsv";

test.describe("Login tests", () => {
  test("Test Log in thanh cong", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    await loginPage.isLoginSuccess();
  });
});

test.describe("Login test with data provider", () => {
  // doc data tu file csv
  const loginDatas = readCsv("data/login_data.csv");
  console.log(`data: ${loginDatas}`);

  // LUU Y: tao test case dua theo luong data trong file csv
  // dung loop de tao so luong test case de tranh trung title test case\
  // for...of: duyet data theo tung phan tu cua mang

  for (const testData of loginDatas) {
    // tao title cho tung testcase
    console.log(`username: ${testData.username}`);
    const title = ` Login with username=${testData.username} => 
            ${testData.expectedResult}`;
    test(title, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.login(testData.username, testData.password);

      // dua vao expectedResult trong csv de kiem tra pass/fail
      if (testData.expectedResult === "success") {
        await loginPage.isLoginSuccess();
      } else {
        await expect(await loginPage.isLoginSuccess()).toBe(false);
      }
    });
  }
});

// allure-playwright: plugin giup tao bao cao allure cho testcase
// allure-commandline: plugin giup hien thi bao cao allure html
