import { chromium } from "playwright";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage();
p.on("pageerror", console.error);
p.on("console", (m) => {
  if (m.type() === "error") console.error(m.text().slice(0, 500));
});
await p.addInitScript(() => {
  window.stats = { cls: 0 };
  for (const type of ["largest-contentful-paint", "layout-shift", "event"])
    new PerformanceObserver((l) =>
      l.getEntries().forEach((e) => {
        if (type === "layout-shift" && !e.hadRecentInput) stats.cls += e.value;
        else if (type === "largest-contentful-paint") stats.lcp = e.startTime;
        else if (e.interactionId)
          stats.longest = Math.max(stats.longest || 0, e.duration);
      }),
    ).observe({ type, buffered: true, durationThreshold: 16 });
});
for (const [name, width, height, url] of [
  ["desktop", 1440, 900, ""],
  ["phone", 390, 844, ""],
  ["look", 1366, 768, "lookbook/fluid-form"],
  ["tablet", 820, 1180, ""],
  ["mobilelook",390,844,"lookbook/matter-in-motion"],["product",375,812,"product/bias-gown"],["pieces", 390, 844, "shop"],
]) {
  await p.setViewportSize({ width, height });
  await p.goto("http://127.0.0.1:3223/" + url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1450);
  await p.screenshot({ path: "docs/" + name + ".jpg", quality: 89,fullPage:name==='product' });
  if (!url) {
    console.log("canvas", await p.locator("canvas").count());
    await p.getByLabel("Next look").first().click();
    await p.waitForTimeout(400);
  }
  console.log(name, await p.evaluate(() => [stats, document.body.scrollWidth]));
}
await b.close();

