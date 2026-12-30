import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.env.TEST_ORIGIN || "http://127.0.0.1:3234";
const dir = "docs/media/";
await mkdir(dir, { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1600, height: 960 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text().slice(0, 150));
});
p.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const wait = (ms) => p.waitForTimeout(ms);
const view = (width, height) => p.setViewportSize({ width, height });
async function go(path = "") {
  await p.mouse.move(1, 1);
  await p.goto(base + "/" + path, { waitUntil: "load", timeout: 60000 });
  await p.evaluate(() => document.fonts.ready);
  await wait(1450);
}
async function center(selector) {
  await p
    .locator(selector)
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await wait(650);
}
async function still(name) {
  await p.evaluate(() =>
    Promise.all(
      [...document.images]
        .filter((im) => {
          const r = im.getBoundingClientRect();
          return r.bottom > 0 && r.top < innerHeight && r.width > 0;
        })
        .map((im) => im.decode()),
    ),
  );
  await p.screenshot({ path: dir + name + ".jpg", quality: 93 });
  console.log(name);
}
async function clip(name, count, step, delay = 125) {
  const frames = [];
  for (let i = 0; i < count; i++) {
    await step(i, i / (count - 1));
    await wait(60);
    frames.push(
      await sharp(await p.screenshot({ type: "jpeg", quality: 89 }))
        .resize(736, 432)
        .removeAlpha()
        .raw()
        .toBuffer(),
    );
  }
  const out = dir + name + ".webp";
  await sharp(Buffer.concat(frames), {
    raw: { width: 736, height: 432 * count, pageHeight: 432, channels: 3 },
  })
    .webp({ quality: 72, effort: 3, loop: 0, delay: Array(count).fill(delay) })
    .toFile(out);
  const pages = (await sharp(out, { animated: true }).metadata()).pages;
  assert(pages > 1);
  console.log(out, pages);
}
const gallery = (progress) =>
  p.locator("#gallery").evaluate(
    (el, v) =>
      scrollTo({
        top:
          scrollY +
          el.getBoundingClientRect().top +
          (el.offsetHeight - el.firstElementChild.clientHeight) * v,
        behavior: "instant",
      }),
    progress,
  );
try {
  const commerce = process.argv.includes("--commerce");
  if (!process.argv.includes("--motion")) {
    if (!commerce) {
      await view(1920, 1080);
      await go();
      await p.locator(".hero canvas").waitFor();
      await still("hero");
      await view(1280, 640);
      await wait(600);
      await still("social");
      await view(1600, 880);
      await center(".study");
      await p.locator(".study canvas").waitFor();
      await still("study");
      await p.getByRole("button", { name: "Glass", exact: true }).click();
      await wait(700);
      await still("glass");
      await gallery(0);
      await wait(1200);
      await still("gallery");
      await gallery(0.18);
      await wait(1100);
      await still("depth");
      await center(".feature");
      await still("editorial");
    }
    await view(1600, 1024);
    for (const [name, path] of Object.entries({
      collections: "collections",
      lookbook: "lookbook/fluid-form",
      shop: "shop",
      journal: "journal",
      contact: "contact",
      product: "product/bias-gown",
    })) {
      if (commerce && !["shop", "product"].includes(name)) continue;
      await go(path);
      await still(name);
      if (name === "shop") {
        await p.getByRole("combobox", { name: "Category" }).click();
        await wait(400);
        await still("filters");
      }
    }
    await p.locator(".zoom").hover({ position: { x: 290, y: 324 } });
    await wait(1200);
    await still("magnification");
    if (!commerce) {
      await view(900, 1180);
      await go();
      await still("tablet");
      await view(430, 932);
      await go();
      await still("mobile");
      await gallery(0);
      await wait(1200);
      await still("mobile-gallery");
      await go("lookbook/matter-in-motion");
      await still("mobile-lookbook");
    }
    await view(430, 932);
    await go("shop");
    await still("mobile-shop");
    await p.getByRole("combobox", { name: "Display currency" }).click();
    await wait(500);
    await still("mobile-currency");
  }
  if (!process.argv.includes("--stills")) {
    await view(1104, 648);
    if (!commerce) {
      await go();
      await p.locator(".hero canvas").waitFor();
      await clip("hero", 26, (i, t) =>
        p.mouse.move(
          560 + 430 * Math.sin(t * 6.28),
          310 + 200 * Math.cos(t * 6.28),
        ),
      );
      await clip("scroll", 32, (i, t) =>
        p.evaluate(
          (v) =>
            scrollTo({
              top: document.querySelector(".feature").offsetTop * v,
              behavior: "instant",
            }),
          t,
        ),
      );
      await center(".study");
      await clip(
        "study",
        30,
        async (i) => {
          if (i % 5 === 0) {
            await p
              .locator(".study button")
              .nth(i / 5)
              .click();
            await p.locator(".study canvas").waitFor();
          }
        },
        190,
      );
      await p.getByRole("button", { name: "Glass", exact: true }).click();
      await wait(350);
      await clip("glass", 28, (i, t) =>
        p.mouse.move(
          310 + 265 * Math.sin(t * 6.28),
          315 + 220 * Math.cos(t * 6.28),
        ),
      );
      await gallery(0);
      await wait(600);
      await clip("gallery", 36, (i, t) => gallery(Math.min(1, t * 1.09)));
    }
    await go("product/bias-gown");
    const r = await p.locator(".zoom").boundingBox();
    await clip("magnification", 26, (i, t) =>
      p.mouse.move(
        i < 2 || i > 21 ? 1 : r.x + r.width * (0.5 + 0.25 * Math.sin(t * 6)),
        r.y + r.height * (0.35 + t * 0.45),
      ),
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
