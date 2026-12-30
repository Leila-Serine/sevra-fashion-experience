import { test, expect } from "@playwright/test";
for (const mobile of [false, true]) {
  test.describe(mobile ? "touch" : "desktop", () => {
    test.use({
      hasTouch: mobile,
      viewport: mobile
        ? { width: 375, height: 720 }
        : { width: 1366, height: 768 },
      reducedMotion: mobile ? "reduce" : "no-preference",
    });
    test("all menus fit, dismiss and commit", async ({ page: p }) => {
      await p.goto("/shop");
      await expect(p.locator("select")).toHaveCount(0);
      const combo = (name: string) => p.getByRole("combobox", { name });
      const box = p.getByRole("listbox");
      const click = mobile ? "tap" : "click";
      await expect(combo("Display currency")).toHaveText("DZD");
      for (const [name, option] of [
        ["Category", "Dresses"],
        ["Size", "M"],
        ["Colour", "Champagne"],
        ["Sort", "Price high to low"],
        ["Display currency", "EUR"],
      ]) {
        await combo(name)[click]();
        await expect(box).toBeVisible();
        await expect(box.getByRole("option", { selected: true })).toHaveCount(
          1,
        );
        await expect
          .poll(() =>
            box.evaluate((el) => {
              const r = el.getBoundingClientRect();
              return (
                r.x >= 0 &&
                r.y >= 0 &&
                r.bottom <= innerHeight &&
                r.right <= innerWidth
              );
            }),
          )
          .toBeTruthy();
        await expect(box).toHaveCSS(
          "transition-duration",
          mobile ? /^0s|^0.00001s/ : /0.2s/,
        );
        await box
          .getByRole("option", {
            name: option,
            exact: name !== "Display currency",
          })
          [click]();
        await expect(box).toBeHidden();
      }
      await expect(p.locator("article")).toHaveCount(1);
      await expect(p.locator("article")).toContainText("€123.33");
      await p.reload();
      await expect(combo("Display currency")).toHaveText("EUR");
      await combo("Category")[click]();
      await p.locator("h1").first()[click]();
      await expect(box).toBeHidden();
      await combo("Category").focus();
      for (const key of ["Enter", "ArrowDown", "Escape"])
        await p.keyboard.press(key);
      await expect(combo("Category")).toBeFocused();
      await expect(combo("Category")).toHaveText("Category");
      for (const key of ["Enter", "ArrowDown", "Enter"])
        await p.keyboard.press(key);
      await expect(combo("Category")).toHaveText("Dresses");
    });
  });
}
test("converted totals use displayed unit prices", async ({ page: p }) => {
  await p.goto("/product/bias-gown");
  await p.getByRole("button", { name: "M", exact: true }).click();
  await p.getByText("Add to bag").click();
  await p
    .getByRole("button", { name: "Increase quantity", exact: true })
    .click();
  for (const [code, total] of [
    ["EUR", "246.66"],
    ["USD", "271.34"],
    ["GBP", "212.14"],
    ["DZD", "37 000 DA"],
  ]) {
    await p.getByRole("combobox", { name: "Display currency" }).click();
    await p.getByRole("option", { name: code }).click();
    await expect(p.locator("h3")).toContainText(total);
  }
});

test("currency follows a saved gown from the collection to the lookbook", async ({
  page: p,
}) => {
  await p.goto("/collections/fluid-form");
  const card = p
    .locator(".grid article:visible")
    .filter({ hasText: "Bias gown" });
  await expect(card).toContainText("18 500 DA");
  await p.getByRole("combobox", { name: "Display currency" }).click();
  await p.getByRole("option", { name: "EUR" }).click();
  await expect(card).toContainText("€123.33");
  await p.getByRole("button", { name: "Save Bias gown", exact: true }).click();
  await p.goto("/wishlist");
  await expect(card).toContainText("€123.33");
  await p
    .getByRole("button", { name: "Quick view Bias gown", exact: true })
    .click();
  await expect(p.getByRole("dialog")).toContainText("€123.33");
  await p.keyboard.press("Escape");
  await p.goto("/lookbook/fluid-form");
  await p.getByRole("button", { name: "View Bias gown" }).click();
  await expect(p.getByRole("dialog")).toContainText("€123.33");
});
