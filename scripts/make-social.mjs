/**
 * Renders the share image (1200x630), the apple-touch-icon and the SVG favicon
 * from the brand assets. Run after changing the hero photo or the logo:
 *
 *   node scripts/make-social.mjs
 *
 * Uses Playwright's Chromium (pre-installed in CI images and dev containers;
 * locally: npx playwright install chromium).
 */
import { chromium } from "playwright";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = (p) => "file://" + resolve(root, p);
const font = (p) => file(`node_modules/${p}`);

// ---- favicon: the logo's paw on its own, in the berry of the logo ring
const script = readFileSync(resolve(root, "src/assets/brand/bella-script.svg"), "utf8");
const paw = script.match(/<path[^>]*fill="var\(--logo-paw[^"]*"[^>]*d="([^"]+)"/)?.[1];
if (!paw) throw new Error("paw path not found in bella-script.svg");
const nums = paw.match(/-?\d+(\.\d+)?/g).map(Number);
const xs = nums.filter((_, i) => i % 2 === 0);
const ys = nums.filter((_, i) => i % 2 === 1);
const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
const size = Math.max(x1 - x0, y1 - y0) * 1.18;
const vx = (x0 + x1) / 2 - size / 2;
const vy = (y0 + y1) / 2 - size / 2;
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${size.toFixed(1)} ${size.toFixed(1)}"><path fill="#982a58" fill-rule="evenodd" d="${paw}"/></svg>\n`;
writeFileSync(resolve(root, "public/favicon.svg"), favicon);

const browser = await chromium.launch();

// ---- apple-touch-icon 180x180: paw on cream
{
  const page = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await page.setContent(
    `<body style="margin:0;background:#f7f1e8;display:grid;place-items:center;height:180px">${favicon.replace("<svg ", '<svg width="120" height="120" ')}</body>`,
  );
  await page.screenshot({ path: resolve(root, "public/apple-touch-icon.png") });
  await page.close();
}

// ---- share image 1200x630
{
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  // A file:// page may load the local fonts and photos (about:blank may not).
  const dir = mkdtempSync(join(tmpdir(), "bella-og-"));
  const html = join(dir, "og.html");
  writeFileSync(
    html,
    `<!doctype html><html><head><style>
    @font-face { font-family: Gloock; src: url(${font("@fontsource/gloock/files/gloock-latin-ext-400-normal.woff2")}) format("woff2"); }
    @font-face { font-family: Gloock; src: url(${font("@fontsource/gloock/files/gloock-latin-400-normal.woff2")}) format("woff2"); unicode-range: U+0000-00FF; }
    @font-face { font-family: Hanken; src: url(${font("@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2")}) format("woff2"); }
    @font-face { font-family: Hanken; src: url(${font("@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-ext-wght-normal.woff2")}) format("woff2"); unicode-range: U+0100-024F; }
    body { margin:0; width:1200px; height:630px; background:#f7f1e8; color:#2f211c; display:grid; grid-template-columns: 1fr 430px; font-family: Hanken; }
    .t { padding: 64px 40px 56px 72px; display:flex; flex-direction:column; justify-content:space-between; }
    .logo { width: 150px; }
    h1 { font-family: Gloock; font-weight:400; font-size: 66px; line-height:1.02; letter-spacing:-0.025em; margin:0; }
    p { margin: 0; font-size: 22px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color:#982a58; }
    .ph { padding: 34px 34px 34px 0; } .mat { background:#fcfaf6; padding:12px; height:100%; box-sizing:border-box; box-shadow: 0 0 0 1px rgb(47 33 28 / .14); }
    .mat img { width:100%; height:100%; object-fit:cover; display:block; }
  </style></head><body>
    <div class="t"><img class="logo" src="${file("src/assets/brand/bella-script.svg")}"><h1>Svaka šapica zaslužuje malo Bella njege.</h1><p>Salon za njegu ljubimaca · Poreč</p></div>
    <div class="ph"><div class="mat"><img src="${file("src/assets/photos/hugo.jpg")}"></div></div>
  </body></html>`,
  );
  await page.goto("file://" + html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: resolve(root, "src/assets/social/og.jpg"),
    type: "jpeg",
    quality: 88,
  });
  await page.close();
  rmSync(dir, { recursive: true, force: true });
}

await browser.close();
console.log("favicon.svg, apple-touch-icon.png, og.jpg written");
