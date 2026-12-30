import { test, expect } from "@playwright/test";
import { routes } from "../features/data";
test("each route renders at phone width", async ({ page: p }) => {
  test.setTimeout(110000);
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.setViewportSize({ width: 375, height: 812 });
  for (const path of ["", ...routes]) {
    await p.goto("/" + path);
    await p.evaluate(() => document.fonts.ready);
    await expect(p.locator("main h1").first()).toBeAttached();
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(375);
  }
  expect(errors).toEqual([]);
});
test("shop empty filter, sorting, currency and removal", async ({
  page: p,
}) => {
  await p.goto("/shop");
  await p.getByRole("textbox", { name: "Search products" }).fill("missing");
  await p.getByText(/Clear filters/).click();
  await p.getByRole("combobox", { name: "Colour" }).click();
  await p.getByRole("option", { name: "Copper", exact: true }).click();
  await p.getByRole("combobox", { name: "Sort" }).click();
  await p
    .getByRole("option", { name: "Price low to high", exact: true })
    .click();
  await expect(p.locator("article").first()).toContainText("Ripple sash");
  await p.getByRole("combobox", { name: "Display currency" }).click();
  await p.getByRole("option", { name: "USD", exact: false }).click();
  await p
    .getByRole("button", { name: "Quick view Ripple sash", exact: true })
    .click();
  await p.getByText("Add to bag").click();
  await expect(p.locator("h3")).toContainText("25.67");
  await p.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(p.getByText(/No pieces/)).toBeVisible();
});
test("material changes and motion lifecycle", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.goto("/");
  await expect(p.locator(".hero canvas")).toBeAttached({ timeout: 12000 });
  await p.getByRole("button", { name: "Pause motion", exact: true }).click();
  await expect(p.locator("canvas")).toHaveCount(0);
  await p.locator(".study:visible").scrollIntoViewIfNeeded();
  await p.getByRole("button", { name: "Bronze", exact: true }).click();
  await expect(p.locator(".study:visible h2")).toHaveText("Bronze");
  await expect(p.locator(".study canvas")).toBeAttached({ timeout: 12000 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await expect(p.locator("canvas")).toHaveCount(0);
});
