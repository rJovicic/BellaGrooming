/**
 * The site's only script (a few KB with Motion's mini APIs).
 *
 * Motion is limited on purpose:
 *   - the hero enters once on load (the headline lines, then the arched window),
 *   - one dealt moment: the guests step up onto their shelf the first time each shelf is seen,
 *   - hover/press feedback lives in CSS,
 *   - nothing else moves because the page scrolled.
 * Under prefers-reduced-motion everything is shown at rest.
 */
import { animate, inView, stagger } from "motion";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = [0.16, 1, 0.3, 1] as const;

/* ---------------------------------------------------------------- hero entrance */
/* The two headline lines, the lead and the actions rise in turn; the window settles in beside them. Once, on load. */
function heroEnter() {
  const hero = document.querySelector<HTMLElement>("[data-enter]");
  if (!hero || reduced) return;
  const items = hero.querySelectorAll<HTMLElement>("[data-enter-item]");
  const photo = hero.querySelector<HTMLElement>("[data-enter-photo]");
  if (photo) {
    animate(
      photo,
      { opacity: [0, 1], transform: ["translateY(6%)", "none"] },
      { duration: 1.2, delay: 0.25, ease },
    );
  }
  animate(
    items,
    { opacity: [0, 1], transform: ["translateY(16px)", "none"] },
    { duration: 0.9, delay: stagger(0.08, { startDelay: 0.45 }), ease },
  );
}

/* ---------------------------------------------------------------- the dealt moment */
/* The display counter: the first time a shelf comes into view, its guests step up onto it one by one,
   like pastries set out on a counter in the morning. Armed only while the shelf is below the fold,
   so nothing visible ever disappears. */
function shelvesFill() {
  if (reduced) return;
  document.querySelectorAll<HTMLElement>("[data-gallery] .shelf").forEach((shelf) => {
    if (shelf.getBoundingClientRect().top < window.innerHeight) return;
    const items = shelf.querySelectorAll<HTMLElement>("[data-shelf-item]");
    items.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
    });
    inView(
      shelf,
      () => {
        animate(
          items,
          { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] },
          { duration: 0.8, delay: stagger(0.07), ease },
        ).then(() =>
          items.forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
          }),
        );
      },
      { amount: 0.3 },
    );
  });
}

/* ---------------------------------------------------------------- header */
function header() {
  const el = document.querySelector<HTMLElement>("[data-header]");
  if (!el) return;
  let last = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    el.toggleAttribute("data-scrolled", y > 8);
    const goingDown = y > last + 4;
    const goingUp = y < last - 4;
    if (goingDown && y > 240) el.setAttribute("data-hidden", "");
    else if (goingUp || y < 240) el.removeAttribute("data-hidden");
    last = y;
    ticking = false;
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

  // Mark the nav link of the section in view (aria-current="true" draws the underline).
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav-link")];
  links.forEach((link) => {
    const target = document.querySelector(link.hash);
    if (!target) return;
    inView(
      target,
      () => {
        links.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
        return () => link.removeAttribute("aria-current");
      },
      { margin: "-45% 0px -50% 0px" },
    );
  });
}

/* ---------------------------------------------------------------- mobile menu */
function menu() {
  const dialog = document.querySelector<HTMLDialogElement>("[data-menu]");
  const open = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  const close = dialog?.querySelector<HTMLButtonElement>("[data-menu-close]");
  if (!dialog || !open || !close) return;

  open.addEventListener("click", () => {
    dialog.showModal(); // native focus trap + Esc to close
    open.setAttribute("aria-expanded", "true");
    if (!reduced) {
      animate(dialog, { opacity: [0, 1] }, { duration: 0.25 });
      animate(
        dialog.querySelectorAll("li, .btn"),
        { opacity: [0, 1], transform: ["translateY(12px)", "none"] },
        { duration: 0.5, delay: stagger(0.04, { startDelay: 0.05 }), ease },
      );
    }
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    open.setAttribute("aria-expanded", "false");
  });
  dialog.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) =>
    a.addEventListener("click", (e) => {
      // Close first, then move to the section (so the page can scroll).
      e.preventDefault();
      dialog.close();
      const target = document.querySelector<HTMLElement>(a.hash);
      target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      history.replaceState(null, "", a.hash);
    }),
  );
}

/* ---------------------------------------------------------------- lightbox */
function lightbox() {
  const dialog = document.querySelector<HTMLDialogElement>("[data-lightbox]");
  const items = [...document.querySelectorAll<HTMLButtonElement>("[data-gallery] [data-index]")];
  if (!dialog || !items.length) return;
  const img = dialog.querySelector<HTMLImageElement>("[data-lb-img]")!;
  const name = dialog.querySelector<HTMLElement>("[data-lb-name]")!;
  const count = dialog.querySelector<HTMLElement>("[data-lb-count]")!;
  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (i: number, dir = 0) => {
    index = (i + items.length) % items.length;
    const item = items[index]!;
    img.src = item.dataset.full!;
    img.alt = item.dataset.alt!;
    name.textContent = item.dataset.name!;
    count.textContent = `${index + 1} / ${items.length}`;
    if (!reduced && dir) {
      animate(
        img,
        { opacity: [0, 1], transform: [`translateX(${dir * 16}px)`, "translateX(0px)"] },
        { duration: 0.4, ease },
      );
    }
  };

  items.forEach((btn, i) =>
    btn.addEventListener("click", () => {
      opener = btn;
      show(i);
      dialog.showModal();
      if (!reduced)
        animate(
          img,
          { opacity: [0, 1], transform: ["scale(0.97)", "scale(1)"] },
          { duration: 0.45, ease },
        );
    }),
  );
  dialog.querySelector("[data-lb-close]")!.addEventListener("click", () => dialog.close());
  dialog.querySelector("[data-lb-prev]")!.addEventListener("click", () => show(index - 1, -1));
  dialog.querySelector("[data-lb-next]")!.addEventListener("click", () => show(index + 1, 1));
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1, -1);
    if (e.key === "ArrowRight") show(index + 1, 1);
  });
  // Click on the empty ground closes, like most lightboxes.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  // Simple swipe on touch screens.
  let x0: number | null = null;
  dialog.addEventListener("touchstart", (e) => (x0 = e.touches[0]?.clientX ?? null), {
    passive: true,
  });
  dialog.addEventListener(
    "touchend",
    (e) => {
      if (x0 === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? x0) - x0;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      x0 = null;
    },
    { passive: true },
  );
  dialog.addEventListener("close", () => opener?.focus());
}

/* ---------------------------------------------------------------- phone action bar */
/* Hidden while the hero's own button is on screen and while the contact section is in view. */
function actionBar() {
  const bar = document.querySelector<HTMLElement>("[data-actionbar]");
  const hero = document.querySelector<HTMLElement>("[data-enter] .btn");
  const contact = document.querySelector<HTMLElement>("[data-contact]");
  if (!bar || !hero || !contact) return;
  let heroVisible = true;
  let contactVisible = false;
  const sync = () => bar.toggleAttribute("data-visible", !heroVisible && !contactVisible);
  new IntersectionObserver(([e]) => {
    heroVisible = !!e?.isIntersecting;
    sync();
  }).observe(hero);
  new IntersectionObserver(
    ([e]) => {
      contactVisible = !!e?.isIntersecting;
      sync();
    },
    { rootMargin: "0px 0px -30% 0px" },
  ).observe(contact);
}

/* ---------------------------------------------------------------- in-page links */
/* Smooth scrolling for clicked anchors only; keyboard focus moves at once (no CSS scroll-behavior). */
function anchors() {
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || a.hasAttribute("data-menu-link") || a.classList.contains("skip-link")) return;
    const target = a.hash.length > 1 ? document.querySelector<HTMLElement>(a.hash) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.pushState(null, "", a.hash);
  });
}

heroEnter();
anchors();
shelvesFill();
header();
menu();
lightbox();
actionBar();
