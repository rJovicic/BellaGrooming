/**
 * Script of the redesign prototype. Reuses the site's own arrivals (reveal.ts) and photo viewer (lightbox.ts)
 * unchanged, and adds a few small things: the header's turn to solid and its section marker, the menu, the hero
 * letting go once it is covered, the swipe counter of the gallery, the services' sticky print and the testimonial
 * carousel. Nothing here is needed to read the page.
 */
import { reveal } from "../scripts/reveal";
import { lightbox } from "../scripts/lightbox";
import { isReduced } from "../scripts/motion";

document.documentElement.classList.add("js");
// ?italic=off shows the same page without the italic accent (for comparing the two).
if (new URLSearchParams(location.search).get("italic") === "off") {
  document.documentElement.dataset.italic = "off";
}

/* ---------------------------------------------------------------- header, hero, action bar */
function frame() {
  const header = document.querySelector<HTMLElement>("[data-lab-header]");
  const hero = document.querySelector<HTMLElement>("[data-lh]");
  const bar = document.querySelector<HTMLElement>("[data-actionbar]");
  const cta = document.querySelector<HTMLElement>("[data-lab-cta]");
  const booking = document.querySelector<HTMLElement>("[data-lab-booking]");
  const contact = document.querySelector<HTMLElement>("[data-lab-contact]");
  if (!header || !hero) return;

  const heroH = () => hero.offsetHeight;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    header.toggleAttribute("data-solid", y > heroH() - 80);
    // Once the next scenes have covered the hero it is neither seen nor reachable by keyboard.
    const covered = y > heroH() * 1.02;
    hero.style.visibility = covered ? "hidden" : "";
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", update);
  update();

  // The phone action bar shows once the hero's own button has gone, and steps aside where the page itself
  // offers the same two actions (booking, contact).
  if (bar && cta && booking && contact) {
    const on = new Map<Element, boolean>();
    const sync = () => bar.toggleAttribute("data-visible", ![...on.values()].some(Boolean));
    const watch = (el: Element, margin = "0px") =>
      new IntersectionObserver(
        ([e]) => {
          on.set(el, !!e?.isIntersecting);
          sync();
        },
        { rootMargin: margin },
      ).observe(el);
    on.set(cta, true);
    watch(cta);
    watch(booking, "0px 0px -30% 0px");
    watch(contact, "0px 0px -30% 0px");
  }
}

/* ---------------------------------------------------------------- the gallery's swipe counter (phones) */
function wall() {
  const stage = document.querySelector<HTMLElement>("[data-lw-stage]");
  const count = document.querySelector<HTMLElement>("[data-lw-count]");
  const rule = document.querySelector<HTMLElement>("[data-lw-rule]");
  if (!stage || !count || !rule) return;
  const items = [...stage.querySelectorAll<HTMLElement>(".lw-item")];
  const pad = (n: number) => String(n).padStart(2, "0");
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = stage.scrollWidth - stage.clientWidth;
    if (max <= 0) return; // desktop: the wall does not scroll
    const p = stage.scrollLeft / max;
    rule.style.setProperty("--p", String(Math.max(0.08, p)));
    // The print whose left edge is nearest the left of the screen is "the current one".
    const left =
      stage.getBoundingClientRect().left + parseFloat(getComputedStyle(stage).paddingLeft);
    let best = 0;
    let dist = Infinity;
    items.forEach((el, i) => {
      const d = Math.abs(el.getBoundingClientRect().left - left);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    // At the very end the last print is the current one, even if it cannot reach the left edge.
    if (p > 0.985) best = items.length - 1;
    count.textContent = `${pad(best + 1)} / ${items.length}`;
  };
  stage.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", update);
  update();
}

/* ---------------------------------------------------------------- the testimonial carousel */
function quotes() {
  const root = document.querySelector<HTMLElement>("[data-lq]");
  const stage = root?.querySelector<HTMLElement>("[data-lq-stage]");
  if (!root || !stage) return;
  const ctl = root.querySelector<HTMLElement>("[data-lq-ctl]");
  const foot = root.querySelector<HTMLElement>("[data-lq-foot]");
  const count = root.querySelector<HTMLElement>("[data-lq-count]");
  const rule = root.querySelector<HTMLElement>("[data-lq-rule]");
  const slides = [...stage.querySelectorAll<HTMLElement>(".lq-slide")];
  ctl?.removeAttribute("hidden");
  foot?.removeAttribute("hidden");

  const current = () => {
    const left =
      stage.getBoundingClientRect().left + parseFloat(getComputedStyle(stage).paddingLeft);
    let best = 0;
    let dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.getBoundingClientRect().left - left);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  };
  const go = (i: number) => {
    const to = Math.max(0, Math.min(slides.length - 1, i));
    const left =
      stage.getBoundingClientRect().left + parseFloat(getComputedStyle(stage).paddingLeft);
    const dx = slides[to]!.getBoundingClientRect().left - left;
    stage.scrollBy({ left: dx, behavior: isReduced() ? "auto" : "smooth" });
  };
  let ticking = false;
  const update = () => {
    ticking = false;
    const i = current();
    if (count) count.textContent = `${i + 1} / ${slides.length}`;
    if (rule) rule.style.setProperty("--p", String((i + 1) / slides.length));
    root.querySelector<HTMLButtonElement>("[data-lq-prev]")!.disabled = i === 0;
    root.querySelector<HTMLButtonElement>("[data-lq-next]")!.disabled = i === slides.length - 1;
  };
  stage.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  root.querySelector("[data-lq-prev]")!.addEventListener("click", () => go(current() - 1));
  root.querySelector("[data-lq-next]")!.addEventListener("click", () => go(current() + 1));
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(current() + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(current() - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(slides.length - 1);
    }
  });
  window.addEventListener("resize", update);
  update();
}

/* ---------------------------------------------------------------- the section marker (desktop links) */
function marker() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-lab-nav]")];
  const pairs = links
    .map((a) => ({ a, el: document.querySelector<HTMLElement>(a.getAttribute("href") ?? "") }))
    .filter((p): p is { a: HTMLAnchorElement; el: HTMLElement } => !!p.el);
  if (!pairs.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.4;
    let cur: HTMLAnchorElement | undefined;
    for (const p of pairs) if (p.el.getBoundingClientRect().top <= line) cur = p.a;
    // The booking and reading scenes between two links belong to the link before them.
    for (const p of pairs) {
      if (p.a === cur) p.a.setAttribute("aria-current", "location");
      else p.a.removeAttribute("aria-current");
    }
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

/* ---------------------------------------------------------------- the menu (phone and tablet) */
function menu() {
  const dlg = document.querySelector<HTMLDialogElement>("[data-lab-menu]");
  const opener = document.querySelector<HTMLButtonElement>("[data-lab-menu-open]");
  if (!dlg || !opener) return;
  const root = document.documentElement;
  const show = () => {
    dlg.removeAttribute("data-closing");
    dlg.showModal();
    opener.setAttribute("aria-expanded", "true");
    root.classList.add("l-lock");
  };
  const hide = (after?: () => void) => {
    if (!dlg.open) return;
    const done = () => {
      dlg.removeAttribute("data-closing");
      dlg.close();
      after?.();
    };
    if (isReduced()) return done();
    if (dlg.hasAttribute("data-closing")) return;
    dlg.setAttribute("data-closing", "");
    dlg.addEventListener("animationend", done, { once: true });
    window.setTimeout(() => dlg.hasAttribute("data-closing") && done(), 450);
  };
  opener.addEventListener("click", show);
  dlg.querySelector("[data-lab-menu-close]")?.addEventListener("click", () => hide());
  // Escape closes with the same shutter as the button does.
  dlg.addEventListener("cancel", (e) => {
    e.preventDefault();
    hide();
  });
  dlg.addEventListener("close", () => {
    opener.setAttribute("aria-expanded", "false");
    root.classList.remove("l-lock");
  });
  dlg.querySelectorAll<HTMLAnchorElement>("[data-lab-menu-link]").forEach((a) =>
    a.addEventListener("click", (e) => {
      const target = document.querySelector<HTMLElement>(a.getAttribute("href") ?? "");
      if (!target) return;
      e.preventDefault();
      hide(() => {
        target.scrollIntoView({ behavior: isReduced() ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", a.getAttribute("href"));
      });
    }),
  );
  // Rotating a tablet to a wide layout: the bar has the links again, so the menu has no place.
  window.matchMedia("(min-width: 900px)").addEventListener("change", (m) => m.matches && hide());
}

/* ---------------------------------------------------------------- services: the sticky print follows the row */
function services() {
  const root = document.querySelector<HTMLElement>("[data-lab-services]");
  if (!root) return;
  const rows = [...root.querySelectorAll<HTMLElement>("[data-lsv-row]")];
  const slides = [...root.querySelectorAll<HTMLElement>(".lsv-slide")];
  const wide = window.matchMedia("(min-width: 900px)");
  let cur = -1;
  const set = (i: number) => {
    if (i === cur) return;
    const prev = cur;
    cur = i;
    rows.forEach((r, k) => r.toggleAttribute("data-active", k === i));
    slides.forEach((s, k) => {
      s.dataset.state = k === i ? "on" : k === prev ? "prev" : "off";
    });
  };
  set(0);
  let ticking = false;
  const pick = () => {
    ticking = false;
    if (!wide.matches) return;
    const mid = window.innerHeight * 0.5;
    let best = 0;
    let dist = Infinity;
    rows.forEach((r, i) => {
      const b = r.getBoundingClientRect();
      const d = Math.abs(b.top + b.height / 2 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    set(best);
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(pick);
      }
    },
    { passive: true },
  );
  rows.forEach((r, i) => {
    r.addEventListener("pointerenter", () => wide.matches && set(i));
    r.addEventListener("focusin", () => wide.matches && set(i));
  });
}

reveal();
lightbox();
frame();
marker();
menu();
wall();
services();
quotes();
