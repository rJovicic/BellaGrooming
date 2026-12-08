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
  ok(
    "menu stays open while it animates out",
    await pg.evaluate(() => document.querySelector("[data-menu]").open),
  );
  await pg
    .waitForFunction(() => !document.querySelector("[data-menu]").open, null, { timeout: 2000 })
    .catch(() => {});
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
  await pg.waitForTimeout(100);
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
  await pg
    .waitForFunction(() => !document.querySelector("[data-lightbox]").open, null, { timeout: 2000 })
    .catch(() => {});
  await pg.waitForTimeout(50);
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

// 9. P1 motion: hero, hover on touch, reveals, menu, lightbox (keys, touch, preload, scroll lock), live reduced motion
{
  const heroCtx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const hp = await heroCtx.newPage();
  await hp.goto(URL0, { waitUntil: "domcontentloaded" });
  const hero = await hp.evaluate(() => {
    const photo = document.querySelector("[data-enter-photo]");
    const img = photo.querySelector("img");
    const fades = photo
      .getAnimations({ subtree: true })
      .some((a) => a.effect.getKeyframes().some((k) => "opacity" in k && k.opacity !== "1"));
    return {
      op: getComputedStyle(img).opacity,
      figure: getComputedStyle(photo).opacity,
      fades,
      cls: document.documentElement.className,
    };
  });
  ok(
    "hero photo is visible from the first frame (no opacity animation, no hiding class)",
    hero.op === "1" && hero.figure === "1" && !hero.fades && !hero.cls.includes("m-enter"),
    JSON.stringify(hero),
  );
  await heroCtx.close();
}
{
  // reveals: armed below the fold only, released on scroll, no layout shift, nothing left behind
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage();
  await pg.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await pg.goto(URL0);
  await pg.waitForTimeout(600);
  const armed = await pg.evaluate(() => {
    const els = [...document.querySelectorAll("[data-r]")];
    return {
      n: els.length,
      onScreen: els.filter((e) => e.getBoundingClientRect().top < innerHeight).length,
      verbs: [...new Set(els.map((e) => e.dataset.rv))].sort().join(","),
    };
  });
  ok(
    "reveals are armed below the first screen only, with all four verbs",
    armed.n > 10 && armed.onScreen === 0 && armed.verbs === "draw,mask,set,unwrap",
    JSON.stringify(armed),
  );
  const heads = await pg.$$eval("[data-reveal=mask]", (h) => h.map((e) => e.textContent.trim()));
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 260) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await pg.waitForTimeout(2600);
  const after = await pg.evaluate(() => ({
    left: document.querySelectorAll("[data-r],[data-rv]").length,
    cls: window.__cls,
    heads: [...document.querySelectorAll("[data-reveal=mask]")].map((e) => e.textContent.trim()),
    h2: document.querySelectorAll("h2 .mask-in").length,
  }));
  ok(
    "reveals leave no markers behind, headings keep their text, layout shift 0",
    after.left === 0 && after.cls < 0.001 && JSON.stringify(after.heads) === JSON.stringify(heads),
    JSON.stringify({ left: after.left, cls: after.cls }),
  );
  await ctx.close();
}
{
  // P1.1: reveals start above the phone action bar (360/390/414), headings line by line, cards each on their own,
  // no layout shift from the word wrapping, nothing stranded after a resize or a jump
  for (const width of [360, 390, 414]) {
    const ctx = await b.newContext({ viewport: { width, height: 800 } });
    const pg = await ctx.newPage();
    await pg.goto(URL0);
    await pg.waitForTimeout(500);
    const zone = (sel, offset) =>
      pg.evaluate(
        ([sel, offset]) => {
          const el = document.querySelector(sel);
          const barTop = document.querySelector("[data-actionbar]").getBoundingClientRect().top;
          const bottom = sel.includes("title") ? el.getBoundingClientRect().height : 0;
          // put the element so that its top (or, for a heading, its bottom) sits `offset` px above the bar
          const y =
            el.getBoundingClientRect()[bottom ? "bottom" : "top"] + scrollY - (barTop - offset);
          scrollTo(0, y);
        },
        [sel, offset],
      );
    const state = (sel) =>
      pg.evaluate((sel) => document.querySelector(sel)?.dataset.r ?? "gone", sel);
    const card = ".quotes > li:nth-child(3)";
    await zone(card, -6); // behind the bar
    await pg.waitForTimeout(150);
    const hidden = await state(card);
    await zone(card, 60); // 60px clear of the bar
    await pg.waitForTimeout(150);
    const shown = await state(card);
    ok(
      `a card waits behind the action bar and starts once clear of it (${width}px)`,
      hidden === "armed" && shown !== "armed",
      `behind: ${hidden}, clear: ${shown}`,
    );
    const head = "#bellissime-title";
    await zone(head, 14); // heading only partly clear
    await pg.waitForTimeout(150);
    const early = await state(head);
    await zone(head, 90);
    await pg.waitForTimeout(150);
    const late = await state(head);
    ok(
      `a heading starts once it is whole inside the visible zone (${width}px)`,
      early === "armed" && late !== "armed",
      `early: ${early}, whole: ${late}`,
    );
    await ctx.close();
  }
  {
    // a card is lowered in ~400ms (opacity) / ~640ms (move); the gallery shelves keep their slower values
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const pg = await ctx.newPage();
    await pg.goto(URL0);
    await pg.waitForTimeout(500);
    const timing = (sel) =>
      pg.evaluate(async (sel) => {
        const bar = document.querySelector("[data-actionbar]");
        const el = document.querySelector(sel);
        scrollTo(0, 1500); // bring the bar up so the zone can be measured
        await new Promise((r) => setTimeout(r, 500));
        const y =
          el.getBoundingClientRect().top + scrollY - (bar.getBoundingClientRect().top - 100);
        scrollTo(0, y);
        for (let i = 0; i < 40 && el.dataset.r !== "in"; i++)
          await new Promise((r) => setTimeout(r, 25));
        return { r: el.dataset.r, d: getComputedStyle(el).transitionDuration };
      }, sel);
    const card = await timing(".quotes > li:nth-child(3)");
    ok(
      "a card is solid after ~400ms and settles in ~640ms",
      card.r === "in" && card.d === "0.4s, 0.64s",
      JSON.stringify(card),
    );
    await pg.reload();
    await pg.waitForTimeout(500);
    const shelf = await timing(".shelf > li");
    ok(
      "the gallery shelves keep their own timing",
      shelf.r === "in" && shelf.d === "0.6s, 0.8s",
      JSON.stringify(shelf),
    );
    await ctx.close();
  }
  for (const vp of [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ]) {
    // the word wrapping must not move anything: same heading boxes and page height with and without script
    const heights = async (javaScriptEnabled) => {
      const ctx = await b.newContext({ viewport: vp, javaScriptEnabled });
      const pg = await ctx.newPage();
      await pg.goto(URL0);
      await pg.waitForTimeout(500);
      const r = await pg.evaluate(() => ({
        page: document.documentElement.scrollHeight,
        h: [...document.querySelectorAll("[data-reveal=mask]")].map((e) => [
          Math.round(e.getBoundingClientRect().height),
          Math.round(e.getBoundingClientRect().width),
        ]),
      }));
      await ctx.close();
      return r;
    };
    const [withJs, without] = [await heights(true), await heights(false)];
    ok(
      `word-split headings keep their box and the page height (${vp.width}px)`,
      withJs.page === without.page && JSON.stringify(withJs.h) === JSON.stringify(without.h),
      `${withJs.page} vs ${without.page}`,
    );
  }
  {
    // a resize while things are armed, then a read through the page: nothing stranded, no wrapper left
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const pg = await ctx.newPage();
    await pg.goto(URL0);
    await pg.waitForTimeout(400);
    await pg.setViewportSize({ width: 844, height: 390 });
    await pg.waitForTimeout(400);
    await pg.setViewportSize({ width: 414, height: 896 });
    await pg.waitForTimeout(400);
    await pg.evaluate(async () => {
      document.querySelector("#usluge").scrollIntoView({ behavior: "instant" }); // a jump past things
      await new Promise((r) => setTimeout(r, 300));
      for (let y = scrollY; y > 0; y -= 200) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
      for (let y = 0; y < document.body.scrollHeight; y += 200) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
    });
    await pg.waitForTimeout(2600);
    const left = await pg.evaluate(
      () => document.querySelectorAll("[data-r],[data-rv],.mask-w,.mask-in").length,
    );
    ok(
      "after a resize and a jump, scrolling through leaves nothing hidden or wrapped",
      left === 0,
      `${left} left`,
    );
    await ctx.close();
  }
}
{
  // touch: no stuck hover, tap opens the viewer, swipe follows the finger, flick changes, swipe down closes
  const ctx = await b.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  const pg = await ctx.newPage();
  const cdp = await ctx.newCDPSession(pg);
  const asked = [];
  pg.on("request", (r) => asked.push(r.url()));
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  const noHover = await pg.evaluate(() => matchMedia("(hover: none)").matches);
  const swipe = async (x0, y0, x1, y1, steps = 8, hold = 0) => {
    const pt = (x, y) => [{ x, y, id: 1 }];
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(x0, y0) });
    for (let i = 1; i <= steps; i++) {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: pt(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps),
      });
      await pg.waitForTimeout(12);
    }
    if (hold) await pg.waitForTimeout(hold);
    return {
      end: () => cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }),
    };
  };
  const count = () => pg.textContent("[data-lb-count]");
  const isOpen = () => pg.evaluate(() => document.querySelector("[data-lightbox]").open);

  const tile = pg.locator("[data-gallery] [data-index]").nth(1);
  await tile.scrollIntoViewIfNeeded();
  await pg.waitForTimeout(900);
  await tile.tap();
  await pg.waitForTimeout(150);
  ok("tap opens the viewer", await isOpen());
  const flying = await pg.evaluate(
    () => document.querySelector("[data-lightbox]").getAnimations({ subtree: true }).length,
  );
  ok(
    "viewer opens with an animation (photo flies from its tile)",
    flying >= 2,
    `${flying} running`,
  );
  await pg.waitForTimeout(700);
  const lock = await pg.evaluate(() => getComputedStyle(document.documentElement).overflow);
  ok("page scroll is locked while the viewer is open", lock === "hidden", lock);
  const nb = await pg.evaluate(() =>
    [...document.querySelectorAll(".lb-slide img")].map((i) => ({
      src: !!i.getAttribute("src"),
      done: i.complete && i.naturalWidth > 0,
    })),
  );
  const empty = await pg.evaluate(
    () => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
  );
  ok("no image on the page is empty or broken (viewer slides included)", empty === 0, `${empty}`);
  ok(
    "previous and next photos are preloaded and decoded",
    nb.every((x) => x.src && x.done),
    JSON.stringify(nb),
  );
  const fulls = await pg.$$eval("[data-gallery] [data-index]", (b) => b.map((x) => x.dataset.full));
  ok(
    "their files were requested",
    [0, 1, 2].every((i) => asked.some((u) => u.endsWith(fulls[i].split("/").pop()))),
  );
  // the finger moves the picture
  await swipe(300, 420, 150, 425, 6, 120);
  const during = await pg.evaluate(
    () => getComputedStyle(document.querySelector("[data-lb-track]")).transform,
  );
  const tx = Number(during.match(/matrix\(([^)]+)\)/)?.[1].split(",")[4] ?? 0);
  ok("picture follows the finger while dragging", tx < -100 && tx > -200, `translateX ${tx}`);
  await (await swipe(150, 425, 150, 425, 1)).end();
  await pg.waitForTimeout(600);
  ok(
    "a drag past a fifth of the width moves to the next photo",
    (await count()).startsWith("3 /"),
    await count(),
  );
  // a short flick counts as well, to the other side
  const f = await swipe(120, 400, 200, 402, 3);
  await f.end();
  await pg.waitForTimeout(600);
  ok("a quick flick goes back", (await count()).startsWith("2 /"), await count());
  // a small slow drag springs back
  const small = await swipe(200, 400, 230, 402, 4, 300);
  await small.end();
  await pg.waitForTimeout(500);
  ok(
    "a small drag springs back",
    (await count()).startsWith("2 /") && (await isOpen()),
    await count(),
  );
  // swipe down closes
  const down = await swipe(195, 300, 195, 620, 8, 60);
  await down.end();
  await pg.waitForTimeout(150);
  ok("swipe down: still animating out", await isOpen());
  await pg.waitForTimeout(700);
  ok("swipe down closes the viewer", !(await isOpen()));
  const after = await pg.evaluate(() => ({
    hidden: document.querySelectorAll("[data-lb-hide]").length,
    focus: document.activeElement?.matches("[data-gallery] [data-index]"),
    overflow: getComputedStyle(document.documentElement).overflow,
    zoom: getComputedStyle(document.querySelector("[data-gallery] .guest-photo img")).transform,
    tracks: document.querySelector("[data-lb-track]").style.transform,
  }));
  ok(
    "after closing: tile shown again, focus on a tile, scroll unlocked, nothing left transformed",
    after.hidden === 0 && after.focus && after.overflow !== "hidden" && after.tracks === "",
    JSON.stringify(after),
  );
  ok(
    "touch: no stuck zoom on the tapped tile",
    !noHover || after.zoom === "none",
    `${after.zoom} (hover:none ${noHover})`,
  );
  // tap on the dark ground closes
  await tile.tap();
  await pg.waitForTimeout(900);
  await pg.touchscreen.tap(195, 40);
  await pg.waitForTimeout(900);
  ok("tap on the ground closes the viewer", !(await isOpen()));
  // scroll position survives a full open and close
  const y0 = await pg.evaluate(() => scrollY);
  await tile.tap();
  await pg.waitForTimeout(900);
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(900);
  const y1 = await pg.evaluate(() => scrollY);
  ok(
    "scroll position restored after the viewer",
    Math.abs(y1 - y0) < 140,
    `${Math.round(y0)} → ${Math.round(y1)}`,
  );
  await ctx.close();
}
{
  // phone menu: animated both ways, locks the page, marks the current section, keyboard
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  await pg.evaluate(() => document.querySelector("#o-meni").scrollIntoView());
  await pg.waitForTimeout(500);
  await pg.evaluate(() => scrollBy(0, -30)); // scrolling up brings the header (and the burger) back
  await pg.waitForTimeout(700);
  const y0 = await pg.evaluate(() => scrollY);
  // a real mouse click: Playwright's own click would scroll the sticky burger "into view" and move the page
  const burger = await pg.locator("[data-menu-open]").boundingBox();
  await pg.mouse.click(burger.x + burger.width / 2, burger.y + burger.height / 2);
  await pg.waitForTimeout(120);
  const m = await pg.evaluate(() => {
    const d = document.querySelector("[data-menu]");
    return {
      anims: d.getAnimations({ subtree: true }).length,
      overflow: getComputedStyle(document.documentElement).overflow,
      current: d.querySelector('[aria-current="true"]')?.getAttribute("href"),
    };
  });
  ok(
    "menu opens with an animation and locks the page",
    m.anims >= 3 && m.overflow === "hidden",
    JSON.stringify(m),
  );
  ok("menu marks the section you are in", m.current === "#o-meni", String(m.current));
  await pg.waitForTimeout(900);
  await pg.keyboard.press("Tab");
  const focus = await pg.evaluate(() => document.activeElement.closest("dialog") !== null);
  ok("focus stays inside the open menu", focus);
  await pg.click("[data-menu-close]");
  await pg.waitForTimeout(100);
  ok(
    "menu close is animated, not instant",
    await pg.evaluate(() => document.querySelector("[data-menu]").open),
  );
  await pg.waitForTimeout(600);
  const m2 = await pg.evaluate(() => ({
    open: document.querySelector("[data-menu]").open,
    expanded: document.querySelector("[data-menu-open]").getAttribute("aria-expanded"),
    y: scrollY,
    focus: document.activeElement?.matches("[data-menu-open]"),
  }));
  ok(
    "menu closed: aria-expanded false, scroll kept, focus back on the burger",
    !m2.open && m2.expanded === "false" && Math.abs(m2.y - y0) < 2 && m2.focus,
    JSON.stringify({ ...m2, y0 }),
  );
  await pg.close();
}
{
  // keyboard: arrows (even pressed quickly), Esc mid-animation, Home focus order
  const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  await pg.locator("[data-gallery] [data-index]").first().focus();
  await pg.keyboard.press("Enter");
  await pg.waitForTimeout(700);
  await pg.keyboard.press("ArrowRight");
  await pg.keyboard.press("ArrowRight");
  await pg.keyboard.press("ArrowRight");
  await pg.waitForTimeout(700);
  ok(
    "three quick arrows move three photos, none lost",
    (await pg.textContent("[data-lb-count]")).startsWith("4 /"),
    await pg.textContent("[data-lb-count]"),
  );
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(80);
  await pg.keyboard.press("Escape"); // a second Esc finishes the exit at once
  await pg.waitForTimeout(150);
  ok(
    "Esc during the exit finishes it",
    await pg.evaluate(() => !document.querySelector("[data-lightbox]").open),
  );
  const prelit = await pg.evaluate(() => document.activeElement?.dataset.index);
  ok("focus returns to the tile now showing (4th)", prelit === "3", String(prelit));
  await pg.close();
}
{
  // reduced motion read live: a page loaded with motion obeys the switch made while it is open
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  await pg.goto(URL0);
  await pg.waitForTimeout(500);
  await pg.click("[data-menu-open]");
  await pg.waitForTimeout(100);
  await pg.emulateMedia({ reducedMotion: "reduce" });
  await pg.waitForTimeout(100);
  const running = await pg.evaluate(
    () => document.getAnimations().filter((a) => a.playState === "running").length,
  );
  ok(
    "switching to reduced motion finishes running animations at once",
    running === 0,
    `${running} running`,
  );
  await pg.keyboard.press("Escape");
  await pg.waitForTimeout(60);
  ok(
    "…and the menu then closes without animating",
    await pg.evaluate(() => !document.querySelector("[data-menu]").open),
  );
  const shown = await pg.evaluate(() => {
    const hidden = [...document.querySelectorAll("[data-r=armed]")].filter((e) => {
      const target = e.matches("[data-rv=mask]") ? e.querySelector(".mask-in") : e;
      const cs = getComputedStyle(target);
      return Number(cs.opacity) < 1 || cs.transform !== "none" || cs.clipPath !== "none";
    });
    return { armed: document.querySelectorAll("[data-r=armed]").length, hidden: hidden.length };
  });
  ok(
    "…and everything armed below the fold shows at rest",
    shown.armed > 0 && shown.hidden === 0,
    JSON.stringify(shown),
  );
  await pg.close();
}
await b.close();
srv.close();
const passed = results.filter((r) => r.pass).length;
console.log(`\n${passed}/${results.length} passed`);
process.exit(passed === results.length ? 0 : 1);
