import { Locator, Page } from "@playwright/test";
export const hightlightStep = async (
  page: Page,
  locator: Locator,
  delayMs = 500
): Promise<void> => {
  const target = locator.first(); // Lấy phần tử đầu tiên nếu có nhiều phần tử khớp
  //   Vì target có thể không tìm thấy
  //  => return nếu target không tồn tại để tránh lỗi
  try {
    await target.waitFor({ state: "visible", timeout: 5000 });
  } catch (error) {
    return;
  }
  // Lưu lại style gốc của phần tử để có thể khôi phục sau khi hightlight
  let originalStyle = "";
  // evaluate là hàm sẽ truy cập trực tiếp vào thẻ đang xét
  originalStyle = await target.evaluate((el) => {
    const element = el as HTMLElement;
    // <button style="background-color: blue">Click</button>
    const previousStyle = element.getAttribute("style") || ""; // => nếu có thì trả về background-color: blue, còn k trả về chuỗi rỗng
    // thêm style hightlight vào phần tử
    element.style.outline = "2px solid red"; // viền đỏ xung quanh phần tử
    element.style.backgroundColor = "yellow";

    return previousStyle;
  });
  await page.waitForTimeout(delayMs); // Đợi 1 khoảng thời gian để người dùng có thể thấy phần tử được highlight

  // Khôi phục về style gốc của phần tử
  await target.evaluate((el, previousStyle) => {
    const element = el as HTMLElement;
    if (previousStyle) {
      element.setAttribute("style", previousStyle);
    } else {
      element.removeAttribute("style");
    }
  });
};
