import { chromium } from "playwright";
import assert from "node:assert/strict";
const site = process.env.TEST_ORIGIN || "http://127.0.0.1:3234";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || /GL_INVALID/.test(m.text()))
      errors.push(m.text().slice(0, 150));
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.url(), r.status()]);
  });
  await page.addInitScript(() => {
    window.measurements = { cls: 0 };
    for (const type of ["largest-contentful-paint", "layout-shift"])
      new PerformanceObserver((entries) =>
        entries.getEntries().forEach((e) => {
          if (type === "layout-shift") {
            if (!e.hadRecentInput) window.measurements.cls += e.value;
          } else window.measurements.lcp = e.startTime;
        }),
      ).observe({ type, buffered: true });
  });
  const xml = await (await page.request.get(site + "/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]),
  );
  assert.equal(paths.length, 29);
  const links = new Set();
  for (const u of paths) {
    if (site.startsWith("https")) assert.equal(u.origin, site);
    const res = await page.goto(site + u.pathname, { timeout: 60000 });
    assert.equal(res.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    if (u.pathname === "/") {
      await page.locator(".hero canvas").waitFor();
      await page.waitForTimeout(1800);
      console.log("Homepage", await page.evaluate(() => window.measurements));
      await page.keyboard.press("Tab");
      assert(
        await page
          .locator(".skip")
          .evaluate((el) => el === document.activeElement),
      );
      await page.getByLabel("Search", { exact: true }).click();
      await page.locator("dialog[open]").waitFor();
      await page.keyboard.press("Escape");
      await page.locator("dialog").waitFor({ state: "detached" });
      assert(
        await page
          .getByLabel("Search", { exact: true })
          .evaluate((el) => el === document.activeElement),
      );
    }
    const report = await page.evaluate(async () => {
      const images = [...document.images];
      await Promise.all(
        images.map((im) => {
          im.loading = "eager";
          return im.decode();
        }),
      );
      return {
        buttons: [...document.querySelectorAll("button")].filter(
          (b) =>
            !b.textContent.trim() &&
            !b.ariaLabel &&
            !b.querySelector("img[alt]"),
        ).length,
        links: [...document.links].map((a) => a.pathname),
      };
    });
    assert.equal(report.buttons, 0, u.pathname);
    report.links.forEach((p) => links.add(p));
  }
  for (const link of links)
    assert(
      paths.some((u) => u.pathname === link),
      link,
    );
  assert.deepEqual(errors, []);
  console.log(
    paths.length,
    "routes,",
    links.size,
    "link targets, image decoding, console and keyboard checks OK",
  );
} finally {
  await browser.close();
}
