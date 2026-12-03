/**
 * Renders the share image (1200x630), the apple-touch-icon and the SVG favicon
 * from the brand assets and the cover cut-out. Run after changing the cover photo or the logo:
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

// ---- favicon: the logo's paw on its own, in the site's deep cherry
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
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${size.toFixed(1)} ${size.toFixed(1)}"><path fill="#5e1129" fill-rule="evenodd" d="${paw}"/></svg>\n`;
writeFileSync(resolve(root, "public/favicon.svg"), favicon);

const browser = await chromium.launch();

// ---- apple-touch-icon 180x180: paw on blush
{
  const page = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await page.setContent(
    `<body style="margin:0;background:#f1dcd6;display:grid;place-items:center;height:180px">${favicon.replace("<svg ", '<svg width="120" height="120" ')}</body>`,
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
    @font-face { font-family: Bodoni; src: url(${font("@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-normal.woff2")}) format("woff2"); font-weight: 400 900; }
    @font-face { font-family: Bodoni; font-style: italic; src: url(${font("@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-italic.woff2")}) format("woff2"); font-weight: 400 900; }
    @font-face { font-family: Bodoni; src: url(${font("@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-ext-standard-normal.woff2")}) format("woff2"); font-weight: 400 900; unicode-range: U+0100-024F; }
    @font-face { font-family: Schibsted; src: url(${font("@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2")}) format("woff2"); font-weight: 400 900; }
    @font-face { font-family: Schibsted; src: url(${font("@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-ext-wght-normal.woff2")}) format("woff2"); font-weight: 400 900; unicode-range: U+0100-024F; }
    body { margin:0; width:1200px; height:630px; background:#f1dcd6; color:#241310; font-family: Schibsted; position:relative; overflow:hidden; }
    .mast { position:absolute; left:52px; top:18px; margin:0; font-family: Bodoni; font-weight:600; font-size: 400px; line-height:.78; letter-spacing:-.045em; text-transform:none; color:#5e1129; }
    .star { position:absolute; right:40px; bottom:0; width:560px; }
    .t { position:absolute; left:64px; bottom:56px; width:520px; }
    h1 { font-family: Bodoni; font-weight:500; font-size: 52px; line-height:1.02; letter-spacing:-.03em; margin:14px 0 0; }
    h1 em { font-style: italic; font-weight: 400; color:#5e1129; }
    p { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color:#5e1129; }
  </style></head><body>
    <p class="mast">Bella</p>
    <img class="star" src="${file("src/assets/photos/poster/cherry.png")}">
    <div class="t"><p>Salon za njegu ljubimaca · Poreč</p><h1>Svaka šapica zaslužuje malo <em>Bella</em> njege.</h1></div>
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
