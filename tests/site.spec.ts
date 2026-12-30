import { test, expect } from "@playwright/test";
import { routes } from "../features/data";
test("static routes and missing page", async ({ request }) => {
  for (const path of ["", ...routes, "robots.txt", "sitemap.xml"])
    expect((await request.get("/" + path)).status(), path).toBe(200);
  expect((await request.get("/missing")).status()).toBe(404);
});
test("shop to checkout", async ({ page: p }) => {
  await p.goto("/shop");
  await p.getByRole("combobox", { name: "Category" }).click();
  await p.getByRole("option", { name: "Dresses", exact: true }).click();
  await p.getByRole("combobox", { name: "Size" }).click();
  await p.getByRole("option", { name: "M", exact: true }).click();
  await expect(p.locator("article")).toHaveCount(1);
  await p.getByRole("button", { name: "Save Bias gown", exact: true }).click();
  await p.goto("/wishlist");
  await p
    .getByRole("button", { name: "Quick view Bias gown", exact: true })
    .click();
  await p.getByRole("button", { name: "M", exact: true }).click();
  await p.getByRole("button", { name: "Espresso" }).click();
  await p.getByText("Add to bag").click();
  await p
    .getByRole("button", { name: "Increase quantity", exact: true })
    .click();
  await expect(p.locator("h3").getByText("37 000 DA")).toBeVisible();
  await p.reload();
  await expect(p.getByText("Espresso / M")).toBeVisible();
  await p.getByText("Demo checkout").click();
  await p.getByText("Complete demo").click();
  await expect(p.getByText("Demo complete")).toBeVisible();
  await p.goto("/cart");
  await expect(p.getByText("No pieces selected yet.")).toBeVisible();
});
test("navigation, season and search", async ({ page: p }) => {
  await p.goto("/");
  await expect(p.locator("canvas")).toHaveCount(0);
  await p.getByText("Collections", { exact: true }).first().click();
  await p.getByText("Autumn / Winter", { exact: true }).click();
  await expect(p.locator(".archive a")).toHaveCount(2);
  await p.getByLabel("Search", { exact: true }).click();
  await p.getByPlaceholder("Search pieces and materials").fill("hoops");
  await p.getByRole("dialog").getByText("Arc hoops").click();
  await p.getByRole("button", { name: "Zoom image", exact: true }).click();
  await expect(
    p.getByRole("button", { name: "Zoom image", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("mobile look and keyboard", async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("/lookbook/fluid-form");
  await p.getByRole("button", { name: "View Bias gown", exact: true }).click();
  await p.keyboard.press("Escape");
  await p.keyboard.press("ArrowRight");
  await p
    .getByRole("button", { name: "View Contour jacket", exact: true })
    .waitFor();
  await p.getByRole("button", { name: "Magnify", exact: true }).click();
  await expect(p.locator(".optic")).toBeVisible();
  await p.keyboard.press("Escape");
  await p.mouse.move(260, 250);
  await p.mouse.down();
  await p.mouse.move(70, 250);
  await p.mouse.up();
  await expect(
    p.getByRole("button", { name: "View Plume blouse", exact: true }),
  ).toBeVisible();
  await p.getByLabel("Menu", { exact: true }).click();
  await p.getByText("Shop", { exact: true }).last().click();
  await expect(p.locator("article")).toHaveCount(8);
});
test("no webgl", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.addInitScript(() =>
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: () => null,
    }),
  );
  await p.goto("/");
  await expect(p.locator(".hero img:visible")).toBeVisible();
  await p.getByRole("link", { name: "Discover collection" }).click();
  await expect(p.getByRole("link", { name: /Enter lookbook/ })).toBeVisible();
});
