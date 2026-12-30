import { test, expect } from "@playwright/test";
test("DZD persists through product, bag and checkout", async ({ page }) => {
  await page.goto("/product/bias-gown");
  await expect(page.locator(".details:visible")).toContainText(/18 500 DA/);
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByText("Add to bag").click();
  await page
    .getByRole("button", { name: "Increase quantity", exact: true })
    .click();
  await expect(page.locator("h3")).toContainText(/37 000 DA/);
  await page.reload();
  await page.getByText("Demo checkout").click();
  await expect(page.locator("h3")).toContainText(/37 000 DA/);
});
test("hover magnifies the image and pointer exit restores the crop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/product/bias-gown");
  const img = page.locator(".zoom img");
  await img.hover();
  await expect(img).toHaveCSS("transform", /matrix\(1\.75/);
  await page.mouse.move(0, 0);
  await expect(img).toHaveCSS("transform", "none");
});
test("responsive textures upload without WebGL errors", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error" || /GL_INVALID|WebGL: INVALID/.test(msg.text()))
      warnings.push(msg.text());
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const width of [900, 430, 1600]) {
    await page.setViewportSize({ width, height: 960 });
    await page.goto("/");
    await page.locator(".hero canvas").waitFor();
    await page.locator(".hero canvas").screenshot();
  }
  expect(warnings).toEqual([]);
});
test("Escape returns focus to the search control", async ({ page }) => {
  await page.goto("/shop");
  const trigger = page.getByRole("button", { name: "Search", exact: true });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
