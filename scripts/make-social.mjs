/**
 * Renders the share image (1200x630), the apple-touch-icon and the SVG favicon
 * from the brand assets and the hero photo (Cherry). Run after changing the hero photo or the logo:
 *
 *   node scripts/make-social.mjs
 *
 * Uses Playwright's Chromium (pre-installed in CI images and dev containers;
 * locally: npx playwright install chromium).
 *
 * TEMPORARY PREVIEW REDACTION — see docs/PREVIEW-NOTES.md.
 * `--preview` draws the share image without Cherry's real photo (logo-only
 * layout), for a build where her photo is pending approval. This flag changes
 * nothing about the default (no-flag) behavior — run with no flag any time to
 * regenerate the real share image from the real photo again.
 */
const preview = process.argv.includes("--preview");
import { chromium } from "playwright";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = (p) => "file://" + resolve(root, p);
const font = (p) => file(`node_modules/${p}`);

// ---- favicon: the logo's paw on its own, in the site's raspberry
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
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${size.toFixed(1)} ${size.toFixed(1)}"><path fill="#b8325f" fill-rule="evenodd" d="${paw}"/></svg>\n`;
writeFileSync(resolve(root, "public/favicon.svg"), favicon);

const browser = await chromium.launch();

// ---- apple-touch-icon 180x180: paw on warm paper
{
  const page = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await page.setContent(
    `<body style="margin:0;background:#fbf3ec;display:grid;place-items:center;height:180px">${favicon.replace("<svg ", '<svg width="120" height="120" ')}</body>`,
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
    @font-face { font-family: Young; src: url(${font("@fontsource/young-serif/files/young-serif-latin-400-normal.woff2")}) format("woff2"); }
    @font-face { font-family: Young; src: url(${font("@fontsource/young-serif/files/young-serif-latin-ext-400-normal.woff2")}) format("woff2"); unicode-range: U+0100-024F; }
    @font-face { font-family: Rethink; src: url(${font("@fontsource-variable/rethink-sans/files/rethink-sans-latin-wght-normal.woff2")}) format("woff2"); font-weight: 400 800; }
    @font-face { font-family: Rethink; src: url(${font("@fontsource-variable/rethink-sans/files/rethink-sans-latin-ext-wght-normal.woff2")}) format("woff2"); font-weight: 400 800; unicode-range: U+0100-024F; }
    body { margin:0; width:1200px; height:630px; background:#3a2320; color:#f8e9e2; font-family: Rethink; position:relative; overflow:hidden; }
    .ribbon { position:absolute; left:0; right:0; bottom:0; height:14px; background: repeating-linear-gradient(90deg,#f2d6cf 0 14px,#fbf3ec 14px 28px); }
    .win { position:absolute; right:72px; top:56px; width:410px; height:520px; border-radius: 999px 999px 16px 16px; overflow:hidden; }
    .win img { width:100%; height:100%; object-fit:cover; object-position:50% 28%; }
    .win.logo-only { display:grid; place-items:center; background:#2b1917; }
    .win.logo-only img { width:60%; height:auto; object-fit:contain; }
    .seal { position:absolute; right:420px; bottom:84px; width:132px; height:132px; border-radius:50%; background:#fbf3ec; display:grid; place-items:center; transform:rotate(-8deg); box-shadow:0 18px 40px -18px rgba(0,0,0,.6); }
    .seal img { width:96px; }
    .t { position:absolute; left:72px; top:150px; width:560px; }
    h1 { font-family: Young; font-weight:400; font-size: 92px; line-height:.98; letter-spacing:-.025em; margin:0; }
    h1 span { display:block; }
    h1 .l1 { color:#f2d6cf; }
    p { margin: 28px 0 0; font-size: 26px; color:#d9bdb5; }
  </style></head><body>
    <div class="t"><h1><span class="l1">Malo njege.</span><span>Puno ljubavi.</span></h1><p>Salon za njegu pasa i mačaka · Poreč</p></div>
    ${
      preview
        ? `<div class="win logo-only"><img src="${file("src/assets/brand/bella-logo.svg")}"></div>`
        : `<div class="win"><img src="${file("src/assets/photos/cherry.jpg")}"></div>
    <div class="seal"><img src="${file("src/assets/brand/bella-logo.svg")}"></div>`
    }
    <div class="ribbon"></div>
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
