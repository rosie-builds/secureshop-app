import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = process.env.OUT_DIR || "/downloads/secureshop-screens";
const BASE = process.env.BASE_URL || "http://127.0.0.1:3100";
mkdirSync(OUT, { recursive: true });
mkdirSync(`${OUT}/full`, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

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
  const title = await page.evaluate(() => document.body.innerText.split("\n").filter(Boolean).slice(0, 3).join(" | "));
  console.log(name, "->", title.slice(0, 80));
};

await page.goto(BASE, { waitUntil: "networkidle0" });
await shot("01-home", false);

const hearts = await page.$$("article button[aria-label$='to wishlist']");
if (hearts[0]) await hearts[0].click();
await new Promise((r) => setTimeout(r, 200));
const hearts2 = await page.$$("article button[aria-label$='to wishlist']");
if (hearts2[1]) await hearts2[1].click();
await new Promise((r) => setTimeout(r, 250));

for (const [name, path] of [
  ["02-categories", "/categories"],
  ["03-product-detail", "/product/h6c"],
  ["04-cart", "/cart"],
  ["05-wishlist", "/wishlist"],
  ["06-account", "/account"],
  ["07-search", "/search?q=camera"],
  ["08-checkout", "/checkout"],
]) {
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  await shot(name);
}

await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.startsWith("Place order"));
  if (btn) btn.click();
});
await shot("09-order-placed", false);

const state = await page.evaluate(() => JSON.parse(localStorage.getItem("secureshop-v1") || "{}"));
console.log("orders:", (state.orders || []).length, "cart:", (state.cart || []).length, "wish:", (state.wish || []).length);
await browser.close();
