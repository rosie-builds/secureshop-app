import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = process.env.OUT_DIR || "/downloads/secureshop-instinct";
const BASE = process.env.BASE_URL || "http://127.0.0.1:3100";

mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
});

const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(BASE, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 700));

const sw = await page.evaluate(async () => {
  if (!("serviceWorker" in navigator)) return "unsupported";
  const reg = await navigator.serviceWorker.getRegistration();
  return reg ? (reg.active ? "active" : "registered") : "none";
});
const manifest = await page.evaluate(async () => {
  const link = document.querySelector('link[rel="manifest"]');
  if (!link) return null;
  const res = await fetch(link.href);
  const json = await res.json();
  return { name: json.name, display: json.display, icons: json.icons.length };
});
console.log("serviceWorker:", sw, "manifest:", JSON.stringify(manifest));

await page.screenshot({ path: `${OUT}/01-home-390x844.png` });
await page.screenshot({ path: `${OUT}/02-home-full-390.png`, fullPage: true });

// interaction: add first product to cart
const before = await page.$$eval("article button[aria-label$='to cart']", (els) => els.length);
await page.click("article button[aria-label$='to cart']");
await new Promise((r) => setTimeout(r, 450));
await page.screenshot({ path: `${OUT}/03-added-to-cart-390x844.png` });

// interaction: category filter
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 250));
const cats = await page.$$("section:nth-of-type(2) button");
if (cats[1]) await cats[1].click();
await new Promise((r) => setTimeout(r, 450));
await page.screenshot({ path: `${OUT}/04-category-filter-390x844.png`, fullPage: true });

// search overlay
await page.evaluate(() => window.scrollTo(0, 0));
const searchBtn = await page.$("button[aria-label='Search']");
if (searchBtn) await searchBtn.click();
await new Promise((r) => setTimeout(r, 350));
await page.type("input[placeholder^='Search cameras']", "tapo", { delay: 30 });
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: `${OUT}/05-search-390x844.png` });

console.log("buttons with add:", before);
await browser.close();
