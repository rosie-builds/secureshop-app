import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = process.env.OUT_DIR || "/downloads/secureshop-catalog";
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
  console.log(name, "->", title.slice(0, 90));
};
const clickText = async (txt) => {
  const done = await page.evaluate((t) => {
    const el = [...document.querySelectorAll("button, a")].find((n) => (n.textContent || "").trim().startsWith(t));
    if (el) { el.click(); return true; }
    return false;
  }, txt);
  await new Promise((r) => setTimeout(r, 450));
  return done;
};

await page.goto(BASE, { waitUntil: "networkidle0" });
await shot("01-home", false);
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: `${OUT}/full/01-home.png`, fullPage: true });
await page.evaluate(() => window.scrollTo(0, 0));

// wish a couple of the new products from the home grid
const hearts = await page.$$("article button[aria-label$='to wishlist']");
if (hearts[0]) await hearts[0].click();
if (hearts[2]) await hearts[2].click();
await new Promise((r) => setTimeout(r, 250));

await page.goto(BASE + "/categories", { waitUntil: "networkidle0" });
await shot("02-categories");
console.log("drones tile:", await clickText("Drones"));
await shot("03-category-drones");

await page.goto(BASE + "/product/dji-mavic3", { waitUntil: "networkidle0" });
await settle(900);
await shot("04-product-drone");
console.log("add drone:", await clickText("Add to cart"));

await page.goto(BASE + "/product/yale-assure", { waitUntil: "networkidle0" });
await settle(900);
console.log("add lock:", await clickText("Add to cart"));

await page.goto(BASE + "/search?q=drone", { waitUntil: "networkidle0" });
await shot("05-search-drone");

await page.goto(BASE + "/cart", { waitUntil: "networkidle0" });
await shot("06-cart");

await page.goto(BASE + "/wishlist", { waitUntil: "networkidle0" });
await shot("07-wishlist");

await page.goto(BASE + "/account", { waitUntil: "networkidle0" });
await shot("08-account");

await page.goto(BASE + "/checkout", { waitUntil: "networkidle0" });
await shot("09-checkout");
await page.evaluate(() => {
  const btn = [...document.querySelectorAll("button")].find((b) => b.textContent.startsWith("Place order"));
  if (btn) btn.click();
});
await shot("10-order-placed", false);

const state = await page.evaluate(() => JSON.parse(localStorage.getItem("secureshop-v1") || "{}"));
console.log("orders:", (state.orders || []).length, "cart:", (state.cart || []).length, "wish:", (state.wish || []).length);
await browser.close();
