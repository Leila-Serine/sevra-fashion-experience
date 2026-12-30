import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage();
  p.on("pageerror", console.error);
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("http://127.0.0.1:3223/#gallery");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1300);
    for (const [name, n] of [
      ["gallery", 0],
      ["walk", 0.55],
      ["gallery-end", 3],
    ]) {
      await p
        .locator("#gallery")
        .evaluate(
          (e, n) =>
            scrollTo({
              top:
                scrollY +
                e.getBoundingClientRect().top +
                (n * (e.offsetHeight - e.firstChild.clientHeight)) / 3,
              behavior: "instant",
            }),
          n,
        );
      await p.waitForTimeout(1100);
      await p.screenshot({
        path: ".signature-check/" + name + width + ".jpg",
        quality: 92,
      });
    }
    await p.goto("http://127.0.0.1:3223/lookbook/fluid-form");
    await p.waitForTimeout(1450);
    await p.screenshot({
      path: ".signature-check/runway" + width + ".jpg",
      quality: 92,
    });
  }
} finally {
  await browser.close();
}
