import puppeteer from "puppeteer-core";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SRC = "resources/android/svg";
const RES = "resources/android/res";

const DENSITIES = [
  ["mdpi", 1, 48, 108],
  ["hdpi", 1.5, 72, 162],
  ["xhdpi", 2, 96, 216],
  ["xxhdpi", 3, 144, 324],
  ["xxxhdpi", 4, 192, 432],
];

const svg = (name) => readFileSync(`${SRC}/${name}.svg`, "utf8");
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-color-profile=srgb"],
});
const page = await browser.newPage();

async function render(name, size, out, transparent) {
  const source = svg(name).replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}svg{display:block}</style></head><body>${source}</body></html>`,
    { waitUntil: "load" }
  );
  mkdirSync(dirname(out), { recursive: true });
  await page.screenshot({ path: out, omitBackground: transparent });
}

for (const [dir, , legacySize, adaptiveSize] of DENSITIES) {
  const base = `${RES}/mipmap-${dir}`;
  await render("legacy", legacySize, `${base}/ic_launcher.png`, false);
  await render("round", legacySize, `${base}/ic_launcher_round.png`, false);
  await render("background", adaptiveSize, `${base}/ic_launcher_background.png`, false);
  await render("foreground", adaptiveSize, `${base}/ic_launcher_foreground.png`, true);
  await render("monochrome", adaptiveSize, `${base}/ic_launcher_monochrome.png`, true);
  console.log("rendered", dir, legacySize, adaptiveSize);
}

// preview sheet for review
await render("legacy", 512, "/downloads/icon-preview/icon-512.png", false);
await render("round", 512, "/downloads/icon-preview/icon-round-512.png", false);
await render("foreground", 512, "/downloads/icon-preview/icon-foreground-512.png", true);
await browser.close();
