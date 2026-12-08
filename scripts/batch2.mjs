import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = process.env.OUT_DIR || "/downloads/secureshop-batch2";
const BASE = process.env.BASE_URL || "http://127.0.0.1:3100";
mkdirSync(OUT, { recursive: true });
mkdirSync(`${OUT}/full`, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--font-render-hinting=none",
    "--force-color-profile=srgb",
    "--autoplay-policy=no-user-gesture-required",
  ],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

const soundLog = [];
page.on("response", (r) => {
  const u = r.url();
  if (u.includes("/sounds/")) soundLog.push(`${r.status()} ${u.split("/").pop()}`);
});
page.on("requestfailed", (r) => {
  if (r.url().includes("/sounds/")) soundLog.push(`FAILED ${r.url()}`);
});

const settle = async (ms = 550) => {
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, ms));
};
const shot = async (name, full = true) => {
  await settle();
  await page.screenshot({ path: `${OUT}/${name}.png` });
  if (full) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: `${OUT}/full/${name}.png`, fullPage: true });
    await page.evaluate(() => window.scrollTo(0, 0));
  }
  console.log(name, "ok");
};
const slideTo = async (i) => {
  await page.evaluate((idx) => {
    const track = document.querySelector("[data-carousel]");
    if (!track) return;
    track.dispatchEvent(new Event("pointerdown"));
    const first = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const step = first.getBoundingClientRect().width + gap;
    track.scrollTo({ left: idx * step, behavior: "instant" });
  }, i);
  await new Promise((r) => setTimeout(r, 500));
};

await page.goto(BASE, { waitUntil: "networkidle0" });
await settle(800);
// auto-advance proof: read the scroll position, wait, read again
const before = await page.evaluate(() => document.querySelector("[data-carousel]").scrollLeft);
await new Promise((r) => setTimeout(r, 5200));
const after = await page.evaluate(() => document.querySelector("[data-carousel]").scrollLeft);
console.log("auto-advance scrollLeft:", before, "->", after);
await slideTo(0);
await shot("01-home", false);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: `${OUT}/full/01-home.png`, fullPage: true });
await page.evaluate(() => window.scrollTo(0, 0));

await slideTo(2);
await shot("02-carousel-slide3", false);
await slideTo(4);
await shot("03-carousel-slide5", false);

await page.goto(BASE + "/signin", { waitUntil: "networkidle0" });
await settle(700);
await shot("04-signin");

await page.evaluate(() => {
  const tab = [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Create account");
  if (tab) tab.click();
});
await new Promise((r) => setTimeout(r, 400));
await page.type("input[placeholder='Your name']", "Mo Sha");
await page.type("input[placeholder='you@example.com']", "mo.sha@example.com");
await page.type("input[type='password']", "secure123");
await new Promise((r) => setTimeout(r, 300));
await shot("05-signup-filled", false);

await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button[type='submit']")][0];
  if (btn) btn.click();
});
await new Promise((r) => setTimeout(r, 1200));
console.log("after signup url:", page.url());
await shot("06-account-signed-in");

await page.goto(BASE + "/settings", { waitUntil: "networkidle0" });
await settle(700);
await shot("07-settings");

// sounds: confirm both files serve and play without error
const audio = await page.evaluate(async () => {
  const out = {};
  for (const name of ["heart-tap", "cha-ching"]) {
    try {
      const a = new Audio(`/sounds/${name}.mp3`);
      a.volume = 0.2;
      await a.play();
      await new Promise((r) => setTimeout(r, 200));
      out[name] = `playing, duration ${a.duration.toFixed(2)}s`;
      a.pause();
    } catch (e) {
      out[name] = `error ${e.message}`;
    }
  }
  return out;
});
console.log("audio:", JSON.stringify(audio));

// heart sound through the real UI: tap a wishlist heart on the home screen
await page.goto(BASE, { waitUntil: "networkidle0" });
await settle(600);
await page.evaluate(() => {
  const heart = document.querySelector("article button[aria-label$='to wishlist']");
  if (heart) heart.click();
});

// lock into the cart, then checkout to fire the cha-ching
await page.goto(BASE + "/product/yale", { waitUntil: "networkidle0" });
await settle(900);
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith("Add to cart"));
  if (btn) btn.click();
});
await new Promise((r) => setTimeout(r, 500));

await page.goto(BASE + "/cart", { waitUntil: "networkidle0" });
await settle(600);
await shot("08-cart");

await page.goto(BASE + "/checkout", { waitUntil: "networkidle0" });
await settle(600);
await shot("09-checkout");
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.startsWith("Place order"));
  if (btn) btn.click();
});
await shot("10-order-placed", false);

console.log("sounds requested:", soundLog.join(", ") || "none");
const state = await page.evaluate(() => JSON.parse(localStorage.getItem("secureshop-v1") || "{}"));
console.log("cart:", (state.cart || []).length, "wish:", (state.wish || []).length, "soundOn:", state.soundOn);
await browser.close();
