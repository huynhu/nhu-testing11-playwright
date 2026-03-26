import test, { expect } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

test.describe("Get by role test", () => {
  test("Demo Get By Role", async ({ page }) => {
    // B1: Doc file HTML co chua element can lay

    // duong dan toi file HTML
    const htmlPath = path.join(__dirname, "fixtures", "getbyrole-demo.html");

    // doc file html va load vao page cua playwright
    const htmlContent = fs.readFileSync(htmlPath, "utf-8");
    await page.setContent(htmlContent);

    // getbyrole có 2 params
    // - param 1: role của element cần lấy: button, heading, link, textbox,...
    // - param2: thêm các option để xác định chính xác element
    // name: text hiển thị trên element (text hien thi, aria-label, title, placeholder, alt...)
    // level (chỉ áp dụng cho heading): thẻ h1, h2, h3,... tương ứng với level 1, 2, 3,...
    // exact: true/false, mặc định là false, nếu true thì text phải khớp hoàn toàn, nếu false thì text chỉ cần chứa là được

    // heading h1, h2, h3,...
    // <h1>Test getByRole - Playwright Demo</h1>
    const heading1 = page.getByRole("heading", {
      name: "Test getByRole - Playwright Demo",
      level: 1,
      exact: true,
    });

    await expect(heading1).toBeVisible();

    const heading2 = page.getByRole("heading", {
      name: "Heading Level 2",
      level: 2,
      exact: true,
    });
    await expect(heading2).toBeVisible();

    // tim theo the <a>
    const homeLink = page.getByRole("link", { name: "Trang chủ" });
    await expect(homeLink).toBeVisible();

    const form = page.getByRole("form");
    await expect(form).toBeVisible();

    const usernameInput = page.getByRole("textbox", {
      name: "Username input field",
    });
    await expect(usernameInput).toBeVisible();

    const messageTextArea = page.getByRole("textbox", {
      name: "Message textarea",
    });
    await expect(messageTextArea).toBeVisible();

    // checkbox
    const agreeCheckbox = page.getByRole("checkbox", {
      name: "Agree to terms checkbox",
    });
    await agreeCheckbox.check();
    await page.waitForTimeout(3000);
    await expect(agreeCheckbox).toBeChecked();

    const maleRadio = page.getByRole("radio", { name: "Male gender option" });

    await maleRadio.check();
    await expect(maleRadio).toBeChecked();

    const femaleRadio = page.getByRole("radio", {
      name: "Female gender option",
    });
    await expect(femaleRadio).not.toBeChecked();

    const countrySelect = page.getByRole("combobox", {
      name: "Country selection",
    });
    await countrySelect.selectOption("vn");
    await expect(countrySelect).toHaveValue("vn");

    const submitBtn = page.getByRole("button", { name: "Submit form button" });

    await expect(submitBtn).toBeVisible();

    const table = page.getByRole("table");
    const rows = page.getByRole("row");
    await expect(rows).toHaveCount(4); // 1 row header + 3 row data
  });
});
