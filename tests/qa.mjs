/**
 * Browser QA for the built site, served under its real base path.
 *   npm run build && npm run qa
 * Checks: failed requests, console errors, overflow, axe (WCAG 2.2 AA + best practice) at 1440 and 390,
 * contact hrefs, canonical/OG/JSON-LD/robots, mobile menu, phone action bar, lightbox keyboard flow,
 * reduced motion, no-JS fallback, the skip link and the redesign's hero, gallery name tags and
 * name story. Exits 1 on any failure.
 * Uses the Playwright Chromium on this machine (PW_CHROMIUM=/path/to/chrome to override).
 */
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const raw = process.env.BASE_PATH ?? "/BellaGrooming/";
const BASE = raw === "/" ? "/" : `/${raw.replace(/^\/+|\/+$/g, "")}/`;
const SITE = (process.env.SITE_URL || "https://rjovicic.github.io").replace(/\/+$/, "");
const root = "dist";
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
const srv = http
  .createServer((q, r) => {
    let p = decodeURIComponent(q.url.split("?")[0]);
    if (!p.startsWith(BASE)) {
      r.writeHead(404);
      return r.end("outside base");
    }
    p = p.slice(BASE.length - 1);
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(root, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) {
      r.writeHead(404);
      return r.end();
    }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(r);
  })
  .listen(4410);
const URL0 = "http://127.0.0.1:4410" + BASE;
const results = [];
const ok = (name, pass, info = "") => {
  results.push({ name, pass, info });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? "  — " + info : ""}`);
};
const b = await chromium.launch(
  process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
);

// 1. every local request resolves under the subpath (no 404s), no console errors
for (const vp of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  const ctx0 = await b.newContext({ viewport: vp });
  const pg = await ctx0.newPage();
  const bad = [];
  const errs = [];
  pg.on("response", (r) => {
    if (r.url().startsWith("http://127.0.0.1") && r.status() >= 400)
      bad.push(r.status() + " " + r.url());
  });
  pg.on("console", (m) => {
    if (m.type() === "error") errs.push(m.text());
  });
  pg.on("pageerror", (e) => errs.push(String(e)));
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
  });
  await pg.waitForLoadState("networkidle");
  ok(`no failed requests @${vp.width}`, !bad.length, bad.slice(0, 5).join(", "));
  ok(`no console errors @${vp.width}`, !errs.length, errs.slice(0, 3).join(" | "));
  // horizontal overflow
  const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(`no horizontal overflow @${vp.width}`, ov <= 0, `${ov}px`);
  // axe
  await pg.evaluate(() => scrollTo(0, 0));
  await pg.waitForTimeout(1500);
  const axe = await new AxeBuilder({ page: pg })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  ok(
    `axe @${vp.width}: 0 violations`,
    axe.violations.length === 0,
    axe.violations.map((v) => `${v.id}(${v.nodes.length}): ${v.nodes[0].target}`).join("; "),
  );
  await ctx0.close();
}

// 2. hrefs
{
  const pg = await b.newPage();
  await pg.goto(URL0);
  const hrefs = await pg.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  ok("tel link", hrefs.includes("tel:+385976730118"));
  ok(
    "whatsapp link",
    hrefs.some((h) => h.startsWith("https://wa.me/385976730118?text=")),
  );
  ok("mailto link", hrefs.includes("mailto:groomingsalonbella@gmail.com"));
  ok(
    "instagram/facebook/maps",
    [
      "instagram.com/bella_groomingsalonporec",
      "facebook.com/bellagroomingsalon",
      "share.google/",
    ].every((s) => hrefs.some((h) => h.includes(s))),
  );
  const ids = await pg.$$eval("[id]", (e) => e.map((x) => x.id));
  const anchors = hrefs.filter((h) => h.startsWith("#"));
  const missing = anchors.filter((h) => h.length > 1 && !ids.includes(h.slice(1)));
  ok("in-page anchors resolve", !missing.length, missing.join(","));
  const ext = await pg.$$eval(
    'a[target="_blank"]',
    (as) => as.filter((a) => !/noopener/.test(a.rel)).length,
  );
  ok("external links rel=noopener", ext === 0);
  const head = await pg.evaluate(() => ({
    canon: document.querySelector("link[rel=canonical]").href,
    og: document.querySelector('meta[property="og:image"]').content,
    ld: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
  }));
  ok("canonical under subpath", head.canon === SITE + BASE, head.canon);
  ok(
    "og:image absolute + reachable",
    head.og.startsWith(SITE + BASE) &&
      fs.existsSync(path.join(root, head.og.slice((SITE + BASE).length))),
    head.og,
  );
  ok(
    "JSON-LD has no unverified street/hours",
    !head.ld.address.streetAddress && !head.ld.openingHours,
  );
  await pg.close();
}
for (const f of ["robots.txt", "sitemap-index.xml", "favicon.svg", "apple-touch-icon.png"])
  ok(`dist/${f} exists`, fs.existsSync(path.join(root, f)));
ok(
  "robots points at subpath sitemap",
  fs
    .readFileSync(path.join(root, "robots.txt"), "utf8")
    .includes(SITE + BASE + "sitemap-index.xml"),
);

// 3. mobile menu: open, focus trapped, Esc closes, link navigates
{
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  await pg.click("[data-menu-open]");
  ok("menu opens as modal", await pg.evaluate(() => document.querySelector("[data-menu]").open));
  ok(
    "menu button aria-expanded=true",
    (await pg.getAttribute("[data-menu-open]", "aria-expanded")) === "true",
  );
  await pg.keyboard.press("Escape");
  ok("Esc closes menu", !(await pg.evaluate(() => document.querySelector("[data-menu]").open)));
  await pg.click("[data-menu-open]");
  await pg.waitForTimeout(300);
  await pg.click('[data-menu-link][href="#kontakt"]');
  await pg.waitForTimeout(2500);
  const top = await pg.evaluate(
    () => document.querySelector("#kontakt").getBoundingClientRect().top,
  );
  ok("menu link scrolls to #kontakt", Math.abs(top) < 120, `top ${Math.round(top)}`);
  // action bar visible mid-page, hidden at contact
  await pg.evaluate(() => scrollTo(0, document.querySelector("#galerija").offsetTop));
  await pg.waitForTimeout(600);
  ok(
    "phone action bar shows mid-page",
    await pg.evaluate(() =>
      document.querySelector("[data-actionbar]").hasAttribute("data-visible"),
    ),
  );
  await pg.evaluate(() => scrollTo(0, 0));
  await pg.waitForTimeout(600);
  ok(
    "phone action bar hidden on hero",
    !(await pg.evaluate(() =>
      document.querySelector("[data-actionbar]").hasAttribute("data-visible"),
    )),
  );
  await pg.close();
}

// 4. lightbox: keyboard open, arrows, Esc, focus return
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  const first = pg.locator("[data-gallery] [data-index]").first();
  await first.focus();
  await pg.keyboard.press("Enter");
  await pg.waitForTimeout(400);
  ok(
    "lightbox opens from keyboard",
    await pg.evaluate(() => document.querySelector("[data-lightbox]").open),
  );
  const n1 = await pg.textContent("[data-lb-name]");
  await pg.keyboard.press("ArrowRight");
  await pg.waitForTimeout(300);
  const n2 = await pg.textContent("[data-lb-name]");
  ok("ArrowRight shows next", n1 !== n2, `${n1} → ${n2}`);
  await pg.keyboard.press("ArrowLeft");
  await pg.keyboard.press("ArrowLeft");
  await pg.waitForTimeout(300);
  ok("wraps around backwards", (await pg.textContent("[data-lb-count]")).startsWith("12 /"));
  const loaded = await pg.evaluate(() => {
    const i = document.querySelector("[data-lb-img]");
    return new Promise((r) =>
      i.complete ? r(i.naturalWidth) : (i.onload = () => r(i.naturalWidth)),
    );
  });
  ok("lightbox image loads", loaded > 0, `${loaded}px`);
  await pg.waitForTimeout(800);
  const shown = await pg.$eval("[data-lb-img]", (i) => {
    const r = i.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), o: getComputedStyle(i).opacity };
  });
  ok(
    "lightbox image is visible on screen",
    shown.w > 200 && shown.h > 200 && shown.o === "1",
    JSON.stringify(shown),
  );
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(200);
  ok(
    "Esc closes, focus returns to opener",
    await pg.evaluate(
      () =>
        !document.querySelector("[data-lightbox]").open &&
        document.activeElement?.matches("[data-gallery] [data-index]"),
    ),
  );
  await pg.close();
}

// 5. reduced motion: hero visible immediately, nothing hidden, the shelves never armed
{
  const ctx = await b.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  const pg = await ctx.newPage();
  await pg.goto(URL0);
  await pg.waitForTimeout(150);
  const op = await pg.$$eval("[data-enter-item],[data-enter-photo]", (els) =>
    els.map((e) => getComputedStyle(e).opacity),
  );
  ok(
    "reduced motion: hero shown at once",
    op.every((o) => o === "1"),
    op.join(","),
  );
  ok(
    "reduced motion: no js-enter class",
    !(await pg.evaluate(() => document.documentElement.classList.contains("js-enter"))),
  );
  await pg.evaluate(() => document.querySelector("#galerija").scrollIntoView());
  await pg.waitForTimeout(300);
  const shelfOp = await pg.$$eval("[data-shelf-item]", (els) =>
    els.map((e) => getComputedStyle(e).opacity),
  );
  ok(
    "reduced motion: every gallery photo visible",
    shelfOp.length === 12 && shelfOp.every((o) => o === "1"),
    shelfOp.join(","),
  );
  await ctx.close();
}

// 6. no-JS: content visible after fallback
{
  const ctx = await b.newContext({ javaScriptEnabled: false });
  const pg = await ctx.newPage();
  await pg.goto(URL0);
  await pg.waitForTimeout(2200);
  const op = await pg.$$eval("[data-enter-item]", (els) =>
    els.map((e) => getComputedStyle(e).opacity),
  );
  ok(
    "no-JS: hero visible",
    op.every((o) => o === "1"),
  );
  await ctx.close();
}

// 7. keyboard: skip link first, visible on focus
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0);
  await pg.keyboard.press("Tab");
  const s = await pg.evaluate(() => ({
    cls: document.activeElement.className,
    top: document.activeElement.getBoundingClientRect().top,
  }));
  ok("first Tab = visible skip link", s.cls.includes("skip-link") && s.top >= 0, JSON.stringify(s));
  await pg.close();
}

// 7b. every focus ring stands off its ground (WCAG 1.4.11: 3:1), at desktop and phone widths.
// The ring colour is compared with the nearest opaque background behind the focused element.
for (const vp of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  const pg = await b.newPage({ viewport: vp });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  const seen = new Set();
  const weak = [];
  for (let i = 0; i < 80; i++) {
    await pg.keyboard.press("Tab");
    const r = await pg.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return null;
      const lum = (c) => {
        const m = c.match(/[\d.]+/g).map(Number);
        if (m.length > 3 && m[3] === 0) return null;
        const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]);
      };
      const s = getComputedStyle(e);
      let p = e.parentElement;
      let bg = null;
      while (p && bg === null) {
        bg = lum(getComputedStyle(p).backgroundColor);
        p = p.parentElement;
      }
      bg ??= lum(getComputedStyle(document.documentElement).backgroundColor);
      const ring = s.outlineStyle === "none" ? null : lum(s.outlineColor);
      const [hi, lo] = ring === null ? [1, 1] : [ring, bg].sort((x, y) => y - x);
      const label = `${e.className || e.tagName} ${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 24)}`;
      return { label, ratio: +((hi + 0.05) / (lo + 0.05)).toFixed(2) };
    });
    if (!r) continue;
    if (seen.has(r.label)) break;
    seen.add(r.label);
    if (r.ratio < 3) weak.push(`${r.label} (${r.ratio}:1)`);
  }
  ok(
    `focus rings visible on their ground @${vp.width}`,
    seen.size > 20 && !weak.length,
    weak.join("; ") || `${seen.size} stops`,
  );
  await pg.close();
}

// 8. redesign content: one h1 with the brand line, the hero's one action, gallery name tags,
//    booking by WhatsApp and phone, the name story, and the shelves filling on a phone
{
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  const m = await pg.evaluate(() => {
    const names = [...document.querySelectorAll("[data-gallery] .tag")].map((n) =>
      n.textContent.trim(),
    );
    const cta = document.querySelector("[data-hero-cta]");
    const booking = [...document.querySelectorAll("#termin a")].map((a) => a.getAttribute("href"));
    return {
      h1: [...document.querySelectorAll("h1")].map((h) =>
        h.textContent.replace(/\s+/g, " ").trim(),
      ),
      cta: cta?.getAttribute("href") ?? "",
      names,
      booking,
      steps: document.querySelectorAll("#termin ol li").length,
      quote: document.querySelector(".ns-quote")?.textContent ?? "",
      reviews: document.querySelectorAll("#njega blockquote").length,
      story: document.querySelectorAll("#o-meni .story p").length,
    };
  });
  ok(
    "one h1: Malo njege. Puno ljubavi.",
    m.h1.length === 1 && m.h1[0] === "Malo njege. Puno ljubavi.",
    m.h1.join(" | "),
  );
  ok("hero's one action opens WhatsApp", m.cta.startsWith("https://wa.me/"), m.cta);
  ok(
    "every gallery photo carries its name tag",
    m.names.length === 12 && m.names.every(Boolean),
    m.names.join(", "),
  );
  ok(
    "booking: three steps, WhatsApp and phone",
    m.steps === 3 &&
      m.booking.some((h) => h.startsWith("https://wa.me/")) &&
      m.booking.some((h) => h.startsWith("tel:")),
    m.booking.join(" "),
  );
  ok("five owners' reviews shown", m.reviews === 5, String(m.reviews));
  ok("Melinda's full story (four paragraphs)", m.story === 4, String(m.story));
  ok("name story quote present", m.quote.includes("Gdje su moje ljepote!?"));
  const shelf = pg.locator("[data-gallery] .shelf").nth(1);
  await shelf.scrollIntoViewIfNeeded();
  await pg.waitForTimeout(1600);
  const op = await shelf
    .locator("[data-shelf-item]")
    .evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
  ok(
    "shelf guests step in and stay visible",
    op.every((o) => o === "1"),
    op.join(","),
  );
  await pg.close();
}
await b.close();
srv.close();
const passed = results.filter((r) => r.pass).length;
console.log(`\n${passed}/${results.length} passed`);
process.exit(passed === results.length ? 0 : 1);
