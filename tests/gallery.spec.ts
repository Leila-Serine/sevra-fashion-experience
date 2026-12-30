import { test, expect } from "@playwright/test";
test("walk, skip, enter and pair runway views", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#gallery");
  const g = page.locator("#gallery:visible");
  await expect(g.locator("[data-room]")).toBeVisible();
  await expect(g.getByRole("link", { name: "Orbit cuff" })).toHaveAttribute(
    "href",
    "/product/orbit-cuff",
  );
  await g.getByLabel("Next collection").click();
  await expect(g.locator("h2")).toContainText("Soft Architecture");
  await g.getByLabel("Show The Silent Edit").click();
  await expect(g.locator("h2")).toContainText("The Silent Edit");
  await g.getByText("Open lookbook").click();
  await expect(page).toHaveURL(/lookbook\/silent-edit/);
  await page.getByRole("button",{name:"Next look"}).click();
  await expect(page.locator('img[src="/silhouette-0.webp"]:visible')).toBeVisible();
  await expect(page.getByRole("heading",{name:"The bias cut"})).toBeVisible();
  await page.goto("/#gallery");
  await page.getByRole("link", { name: "Skip gallery" }).click();
  await expect(page.locator("#fittings:visible")).toBeInViewport();
});
test("reduced motion gallery exposes direct links", async ({ page }) => {
  await page.goto("/collections");
  await page.getByText("Enter spatial gallery").click();
  await page
    .locator("#gallery:visible")
    .getByText("Matter in Motion", { exact: false })
    .last()
    .click();
  await expect(page).toHaveURL(/lookbook\/matter-in-motion/);
});
test("tap the foreground accessory on a phone", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  try {
    await page.goto("/#gallery");
    await page
      .locator("#gallery:visible")
      .getByRole("link", { name: "Orbit cuff" })
      .tap();
    await expect(page).toHaveURL(/product\/orbit-cuff/);
  } finally {
    await page.close();
  }
});

