import { Locator, Page } from "playwright";

export class LoginPage {
  // define cac locator: userInput, passwordInput, logInBtn
  readonly page: Page; //page object giup tuong tac voi trang web
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    this.userNameInput = page.locator("input[name='username']");
    this.passwordInput = page.locator("input[name='password']");
    this.loginBtn = page.locator("button[type='submit']");
  }

  // define cac step
  async login(username: string, password: string): Promise<void> {
    // doi loa trang web thanh cong
    await this.page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
      {
        waitUntil: "domcontentloaded", // doi den khi hoan thanh xong viec load trang web
        timeout: 30000,
      }
    );
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
  //   them ham kiem tra testcase

  async isLoginSuccess(): Promise<boolean> {
    try {
      await this.page.waitForURL(/.*dashboard/, { timeout: 4000 });
      return true;
    } catch (error) {
      return false;
    }
  }
}
