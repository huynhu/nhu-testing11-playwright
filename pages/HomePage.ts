import { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;

  // locator
  readonly sidebarMenuNames: Locator;
  readonly myInfoMenu: Locator;
  readonly adminMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sidebarMenuNames = page.locator(
      "//span[@class='oxd-text oxd-text--span oxd-main-menu-item--name']"
    );
    this.myInfoMenu = page.locator("//span[text()='My Info'");
    this.adminMenu = page.locator("//span[text()='Admin']");
  }

  async getSideBarMenuNames(): Promise<string[]> {
    const count = await this.sidebarMenuNames.count();

    // Vi object Locator chua nhieu attribue, ham
    const menuNames: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await this.sidebarMenuNames.nth(i).textContent();
      if (name) {
        menuNames.push(name.trim());
      }
    }
    return menuNames;
  }

  async clickMyInfoMenu(): Promise<void> {
    await this.sidebarMenuNames.first().waitFor({ timeout: 30000 });
    await this.myInfoMenu.click();
  }

  async clickAdminMenu(): Promise<void> {
    await this.sidebarMenuNames.first().waitFor({ timeout: 30000 });
    await this.adminMenu.click();
  }
}
