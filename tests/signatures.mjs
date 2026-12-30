import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
const [run = "after", port = "3223"] = process.argv.slice(2);
const root = ".signature-check/";
await mkdir(root, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(process.env.TEST_ORIGIN || "http://127.0.0.1:" + port);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1150);
    async function capture(selector, name) {
      const target = page.locator(selector),
        canvas = target.locator("canvas");
      await canvas.waitFor();
      await page.mouse.move(width * 0.7, height * 0.42);
      const a = await canvas.screenshot();
      await page.waitForTimeout(240);
      const b = await canvas.screenshot();
      assert(!a.equals(b), name + " is static");
      const file = width + "-" + name;
      await page.screenshot({ path: root + run + file + ".jpg" });
      // Compare typography, original texture, positioning and controls separately from moving pixels.
      const style = await page.addStyleTag({
        content: selector + " canvas{opacity:0!important}",
      });
      const still = await page.screenshot();
      await style.evaluate((e) => e.remove());
      await writeFile(root + run + file + ".png", still);
      if (run === "after") {
        const box = await target.boundingBox();
        const top = Math.max(0, Math.ceil(box.y));
        const region = {
          left: 0,
          top,
          width,
          height: Math.min(height, Math.floor(box.y + box.height)) - top,
        };
        const pixels = (f) => sharp(f).extract(region).raw().toBuffer();
        const old = await pixels(
            await readFile(root + "before" + file + ".png"),
          ),
          now = await pixels(still);
        const changed = now.reduce((n, v, i) => n + Number(v !== old[i]), 0);
        console.log(file, changed, "changed channels");
        const maxDelta = now.reduce(
          (max, v, i) => Math.max(max, Math.abs(v - old[i])),
          0,
        );
        console.log("Largest channel delta", maxDelta);
        assert(
          maxDelta <= 1 && changed < now.length * 0.0001,
          "Visible signature difference",
        );
      }
    }
    await capture(".hero", "hero");
    const hero = page.locator(".hero");
    await hero.locator(".motion").click();
    await page.waitForSelector(".hero canvas", { state: "detached" });
    await hero.locator(".motion").click();
    await page.waitForSelector(".hero canvas");
    for (const slug of [
      "soft-architecture",
      "matter-in-motion",
      "silent-edit",
      "fluid-form",
    ]) {
      await hero.getByLabel("Next look").click();
      await page.waitForFunction(
        (s) => document.querySelector(".hero .cta").pathname.endsWith(s),
        slug,
      );
    }
    await page
      .locator(".study")
      .evaluate((el) =>
        el.scrollIntoView({ behavior: "instant", block: "center" }),
      );
    await page.waitForTimeout(450);
    await capture(".study", "study");
    for (const name of [
      "Satin",
      "Organza",
      "Glass",
      "Bronze",
      "Light",
      "Silk",
    ]) {
      await page
        .locator(".study")
        .getByRole("button", { name, exact: true })
        .click();
      await page.locator(".study canvas").waitFor();
      assert.equal(await page.locator(".study h2").innerText(), name);
    }
    assert.deepEqual(errors, []);
    console.log(width, "motion, pause, slider and six materials OK");
    await page.close();
  }
} finally {
  await browser.close();
}

