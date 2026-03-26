import { Locator, Page } from "playwright";

export class AdminPage {
  readonly page: Page;

  readonly userNameInput: Locator;
  readonly userRoleSelect: Locator;
  readonly adminRoleOption: Locator;
  readonly searchBtn: Locator;
  readonly tableRows: Locator;
  readonly loadingSpinner: Locator;

  constructor(page: Page) {
    this.page = page;

    this.userNameInput = page.locator(
      "(//input[@class='oxd-input oxd-input--active'])[2]"
    );
    this.userRoleSelect = page.locator(
      "(//div[@class='oxd-select-text-input'])[1]"
    );
    this.adminRoleOption = page.locator(
      "//div[@role='listbox']//span[text()='Admin']"
    );
    this.searchBtn = page.locator("//button[@type='submit']");
    this.tableRows = page.locator("//div[@class='oxd-table-card']");
    this.loadingSpinner = page.locator("//div[@class='oxd-table-loader']");
  }

  async waitForLoadingSpinnerToDisappear(): Promise<void> {
    const isVisible = await this.loadingSpinner.isVisible();
    if (isVisible) {
      await this.loadingSpinner.waitFor({ state: "hidden", timeout: 30000 });
    }
  }

  async filterAdminUser(username: string): Promise<void> {
    await this.userNameInput.fill(username);
    await this.page.waitForTimeout(1000);
  }

  async selectAdminRole(): Promise<void> {
    await this.userRoleSelect.click();
    await this.adminRoleOption.click();
  }

  async clickSearchBtn(): Promise<void> {
    await this.searchBtn.click();
    await this.page.waitForTimeout(3000);
  }

  //   dem so luong row sau khi filter
  async countRows(): Promise<number> {
    return await this.tableRows.count();
  }
}
