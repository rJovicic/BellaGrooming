/**
 * The site's script: "the counter" (motion/reveal.ts), the photo viewer, the phone menu and a few small helpers.
 * No animation library: reveals, hover and the hero are CSS; the viewer and menu use the Web Animations API.
 * Motion stays calm on purpose: things arrive once, are never replayed, and nothing is scroll-linked.
 * prefers-reduced-motion is read live (motion.ts); under it everything is shown at rest.
 */
import { isReduced } from "./motion";
import { reveal } from "./reveal";
import { menu } from "./menu";
import { lightbox } from "./lightbox";

/* ---------------------------------------------------------------- header */
/* Hides on the way down, returns on the way up; marks the nav link of the section in view (aria-current). */
function header(): () => string | null {
  let current: string | null = null;
  const el = document.querySelector<HTMLElement>("[data-header]");
  if (!el) return () => current;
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

  const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav-link")];
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.find((l) => document.querySelector(l.hash) === entry.target);
        if (!link) continue;
        if (entry.isIntersecting) {
          links.forEach((l) => l.removeAttribute("aria-current"));
          link.setAttribute("aria-current", "true");
          current = link.hash;
        } else if (link.getAttribute("aria-current")) {
          link.removeAttribute("aria-current");
          if (current === link.hash) current = null;
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  links.forEach((l) => {
    const target = document.querySelector(l.hash);
    if (target) io.observe(target);
  });
  return () => current;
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
    target.scrollIntoView({ behavior: isReduced() ? "auto" : "smooth" });
    history.pushState(null, "", a.hash);
  });
}

anchors();
reveal();
menu(header());
lightbox();
actionBar();
