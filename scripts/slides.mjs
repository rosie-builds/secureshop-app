import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox","--disable-dev-shm-usage","--font-render-hinting=none","--force-color-profile=srgb"] });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto("http://127.0.0.1:3100/", { waitUntil: "networkidle0" });
await p.evaluate(() => document.fonts.ready);
for (const i of [1, 3]) {
  await p.evaluate((idx) => {
    const t = document.querySelector("[data-carousel]");
    t.dispatchEvent(new Event("pointerdown"));
    const f = t.firstElementChild;
    const gap = parseFloat(getComputedStyle(t).columnGap || "0") || 0;
    t.scrollTo({ left: idx * (f.getBoundingClientRect().width + gap), behavior: "instant" });
  }, i);
  await new Promise((r) => setTimeout(r, 600));
  await p.screenshot({ path: `/downloads/secureshop-batch2/0${i === 1 ? "2b" : "4b"}-carousel-slide${i + 1}.png` });
}
await b.close();
