/**
 * Browser QA for the isolated redesign prototype (/lab/redesign/).
 *   npm run lab:build && npm run lab:qa
 * Serves dist-lab under the real base path. Checks: no failed requests or console errors, no horizontal
 * overflow at 360/390/1440, axe, noindex, hero LCP and layout shift, viewer open/close and keys, carousel
 * keys, reduced motion (everything visible, nothing animating), no-JS (everything visible).
 * Exits 1 on any failure. Uses the Playwright Chromium on this machine (PW_CHROMIUM overrides).
 */
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const BASE = "/BellaGrooming/";
const root = "dist-lab";
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".png": "image/png",
};
const srv = http
  .createServer((q, r) => {
    let p = decodeURIComponent(q.url.split("?")[0]);
    if (!p.startsWith(BASE)) {
      r.writeHead(404);
      return r.end();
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
  .listen(4411);
const URL0 = "http://127.0.0.1:4411" + BASE + "lab/redesign/";
let failed = 0;
const ok = (name, pass, info = "") => {
  if (!pass) failed++;
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? "  — " + info : ""}`);
};
const b = await chromium.launch(
  process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
);
const sweep = (pg) =>
  pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    scrollTo(0, 0);
  });

for (const vp of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]) {
  const ctx = await b.newContext({ viewport: vp });
  const pg = await ctx.newPage();
  const bad = [];
  const errs = [];
  pg.on("response", (r) => {
    if (r.url().startsWith("http://127.0.0.1") && r.status() >= 400)
      bad.push(r.status() + " " + r.url());
  });
  pg.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  pg.on("pageerror", (e) => errs.push(String(e)));
  await pg.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.waitForTimeout(2200);
  const lcp = await pg.evaluate(() => Math.round(window.__lcp));
  await sweep(pg);
  await pg.waitForTimeout(500);
  ok(`no failed requests @${vp.width}`, !bad.length, bad.slice(0, 5).join(", "));
  ok(`no console errors @${vp.width}`, !errs.length, errs.slice(0, 3).join(" | "));
  const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(`no horizontal overflow @${vp.width}`, ov <= 0, `${ov}px`);
  const cls = await pg.evaluate(() => Math.round(window.__cls * 1000) / 1000);
  ok(`layout shift <= 0.02 @${vp.width}`, cls <= 0.02, `CLS ${cls}`);
  ok(
    `hero LCP under 2.5 s locally @${vp.width}`,
    lcp > 0 && lcp < 2500,
    `${lcp} ms (localhost, unthrottled: indicative only)`,
  );
  const imgs = await pg.evaluate(
    () => [...document.images].filter((i) => i.currentSrc && i.complete && !i.naturalWidth).length,
  );
  ok(`all images decode @${vp.width}`, imgs === 0, `${imgs} broken`);
  await pg.waitForTimeout(1500);
  const axe = await new AxeBuilder({ page: pg })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  ok(
    `axe @${vp.width}: 0 violations`,
    axe.violations.length === 0,
    axe.violations.map((v) => `${v.id}(${v.nodes.length}): ${v.nodes[0].target}`).join("; "),
  );
  await ctx.close();
}

// meta: the prototype must never be indexed
{
  const pg = await b.newPage();
  await pg.goto(URL0);
  const robots = await pg.$eval('meta[name="robots"]', (m) => m.content).catch(() => "");
  ok("noindex, nofollow", /noindex/.test(robots) && /nofollow/.test(robots), robots);
  ok("no canonical", (await pg.$$('link[rel="canonical"]')).length === 0);
  ok("one h1", (await pg.$$("h1")).length === 1);
  await pg.close();
}

// viewer + carousel (desktop)
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto(URL0, { waitUntil: "networkidle" });
  const tile = pg.locator("[data-gallery] [data-index]").first();
  await tile.scrollIntoViewIfNeeded();
  await tile.click();
  await pg.waitForTimeout(900);
  const dlg = pg.locator("dialog[data-lightbox]");
  ok("viewer opens", await dlg.evaluate((d) => d.open));
  await pg.keyboard.press("ArrowRight");
  await pg.waitForTimeout(600);
  ok("viewer ArrowRight advances", /2\s*\/\s*12/.test(await dlg.innerText()));
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(900);
  ok("viewer closes on Escape", !(await dlg.evaluate((d) => d.open)));
  ok(
    "focus returns to a gallery tile",
    await pg.evaluate(() => !!document.activeElement?.closest("[data-gallery]")),
  );

  const stage = pg.locator("[data-lq-stage]");
  await stage.scrollIntoViewIfNeeded();
  await stage.focus();
  const x0 = await stage.evaluate((s) => s.scrollLeft);
  await pg.keyboard.press("ArrowRight");
  await pg.waitForTimeout(900);
  const x1 = await stage.evaluate((s) => s.scrollLeft);
  ok("carousel ArrowRight scrolls", x1 > x0, `${x0} -> ${x1}`);
  await pg.keyboard.press("Home");
  await pg.waitForTimeout(900);
  ok("carousel Home returns", (await stage.evaluate((s) => s.scrollLeft)) <= 2);
  await ctx.close();
}

// the whole journey is there, in order
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  const order = [
    "#pocetna",
    ".ls",
    "#galerija",
    ".lx",
    "#usluge",
    "#o-meni",
    "#obitelj",
    "#recenzije",
    "#termin",
    "#kontakt",
  ];
  const ys = await pg.evaluate(
    (sels) => sels.map((s) => document.querySelector(s)?.getBoundingClientRect().top ?? null),
    order,
  );
  ok(
    "all 10 scenes exist",
    ys.every((y) => y !== null),
    JSON.stringify(ys),
  );
  ok(
    "scenes are in the intended order",
    ys.every((y, i) => i === 0 || y > ys[i - 1]),
  );
  const fonts = await pg.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family);
  });
  ok(
    "the italic (Fraunces) loaded",
    fonts.some((f) => /Fraunces/.test(f)),
    fonts.join(","),
  );
  await pg.close();
}

// ?italic=off: the same page without the accent (genuine italic is switched off, nothing is slanted)
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0 + "?italic=off", { waitUntil: "networkidle" });
  const st = await pg.evaluate(() => {
    const e = document.querySelector(".lh-title .l-it");
    const c = getComputedStyle(e);
    return { off: document.documentElement.dataset.italic, style: c.fontStyle, fam: c.fontFamily };
  });
  ok(
    "italic=off: no slant, Young Serif",
    st.off === "off" && st.style === "normal" && /Young/.test(st.fam),
    JSON.stringify(st),
  );
  await pg.close();
}

// first screen at small phones: headline and the booking button are visible without scrolling
for (const vp of [
  { width: 390, height: 844 },
  { width: 360, height: 740 },
  { width: 360, height: 640 },
]) {
  const pg = await b.newPage({ viewport: vp });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.waitForTimeout(2200);
  const r = await pg.evaluate(() => {
    const h = document.querySelector("h1").getBoundingClientRect();
    const c = document.querySelector("[data-lab-cta]").getBoundingClientRect();
    return { h1: Math.round(h.bottom), cta: Math.round(c.bottom), vh: innerHeight };
  });
  ok(
    `first screen @${vp.width}x${vp.height}: headline and button in view`,
    r.cta <= r.vh,
    JSON.stringify(r),
  );
  await pg.close();
}

// the menu (phone): opens, traps focus, closes with Escape and returns focus, leads to a section
{
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const pg = await ctx.newPage();
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.waitForTimeout(1500);
  const opener = pg.locator("[data-lab-menu-open]");
  await opener.tap();
  await pg.waitForTimeout(900);
  const dlg = pg.locator("dialog[data-lab-menu]");
  ok("menu opens", await dlg.evaluate((d) => d.open));
  ok("menu button reports expanded", (await opener.getAttribute("aria-expanded")) === "true");
  ok(
    "menu is typographic: no images or pictures in it",
    await dlg.evaluate((d) => d.querySelectorAll("img, picture").length === 0),
  );
  ok(
    "menu fits the screen without scrolling",
    await dlg.evaluate((d) => d.scrollHeight <= d.clientHeight + 1),
  );
  for (let i = 0; i < 14; i++) await pg.keyboard.press("Tab");
  ok(
    "menu traps focus",
    await pg.evaluate(() => !!document.activeElement?.closest("dialog[data-lab-menu]")),
  );
  const axe = await new AxeBuilder({ page: pg })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .analyze();
  ok(
    "axe with the menu open: 0 violations",
    axe.violations.length === 0,
    axe.violations.map((v) => `${v.id}(${v.nodes.length}): ${v.nodes[0].target}`).join("; "),
  );
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(700);
  ok("Escape closes the menu", !(await dlg.evaluate((d) => d.open)));
  ok(
    "focus returns to the menu button",
    await pg.evaluate(() => document.activeElement?.hasAttribute("data-lab-menu-open")),
  );
  await opener.tap();
  await pg.waitForTimeout(900);
  await pg.locator("[data-lab-menu-link][href='#usluge']").tap();
  await pg.waitForTimeout(1800);
  const top = await pg.evaluate(() =>
    Math.round(document.querySelector("#usluge").getBoundingClientRect().top),
  );
  ok(
    "a menu line closes it and leads to the section",
    !(await dlg.evaluate((d) => d.open)) && Math.abs(top - 72) < 12,
    `top ${top}`,
  );
  await ctx.close();
}

// desktop: the marker follows the section; the sticky print follows the service row
{
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.locator("#usluge").scrollIntoViewIfNeeded();
  await pg.evaluate(() => document.querySelector("#usluge").scrollIntoView());
  await pg.waitForTimeout(700);
  const cur = await pg.evaluate(() =>
    document.querySelector("[data-lab-nav][aria-current]")?.textContent?.trim(),
  );
  ok("nav marks the section you are in", cur === "Usluge", String(cur));
  ok(
    "desktop shows the links and no menu button",
    await pg.evaluate(
      () => getComputedStyle(document.querySelector("[data-lab-menu-open]")).display === "none",
    ),
  );
  const row = pg.locator("[data-lsv-row]").nth(2);
  await row.focus();
  await pg.waitForTimeout(300);
  const st = await pg.evaluate(() => ({
    active: [...document.querySelectorAll("[data-lsv-row]")].findIndex((r) =>
      r.hasAttribute("data-active"),
    ),
    on: [...document.querySelectorAll(".lsv-slide")].findIndex((s) => s.dataset.state === "on"),
  }));
  ok(
    "services: focusing a row brings its print",
    st.active === 2 && st.on === 2,
    JSON.stringify(st),
  );
  await pg.close();
}

// reduced motion: nothing hidden, nothing animating
{
  const ctx = await b.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const pg = await ctx.newPage();
  await pg.goto(URL0, { waitUntil: "networkidle" });
  await pg.waitForTimeout(300);
  const info = await pg.evaluate(() => ({
    anims: document.getAnimations().filter((a) => a.playState === "running").length,
    hid: [...document.querySelectorAll("[data-reveal]")].filter(
      (e) => getComputedStyle(e).opacity === "0",
    ).length,
  }));
  ok("reduced motion: no running animations", info.anims === 0, `${info.anims} running`);
  ok("reduced motion: nothing hidden", info.hid === 0, `${info.hid} hidden`);
  await ctx.close();
}

// no JS: content still there
{
  const ctx = await b.newContext({
    viewport: { width: 1440, height: 900 },
    javaScriptEnabled: false,
  });
  const pg = await ctx.newPage();
  await pg.goto(URL0, { waitUntil: "load" });
  await pg.waitForTimeout(2200);
  const info = await pg.evaluate(() => ({
    hid: [...document.querySelectorAll("[data-reveal]")].filter(
      (e) => getComputedStyle(e).opacity === "0",
    ).length,
    tiles: document.querySelectorAll("[data-gallery] [data-index]").length,
  }));
  ok("no-JS: nothing stays hidden", info.hid === 0, `${info.hid} hidden`);
  ok("no-JS: 12 gallery tiles present", info.tiles === 12, `${info.tiles}`);
  await ctx.close();
}

await b.close();
srv.close();
console.log(failed ? `\n${failed} check(s) FAILED` : "\nall lab checks passed");
process.exit(failed ? 1 : 0);
