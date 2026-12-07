/**
 * Shared motion tokens and the live reduced-motion preference.
 *
 * `isReduced()` is read at the moment of use, never cached, so a visitor who switches the setting while the page
 * is open is respected at once: running animations jump to their end state and nothing new moves.
 * CSS-driven motion (reveals, hover, hero) follows the same media query on its own.
 */
export const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)"; // arrivals
export const EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)"; // curtains and exits

const query = window.matchMedia("(prefers-reduced-motion: reduce)");
export const isReduced = () => query.matches;

query.addEventListener("change", () => {
  if (!query.matches) return;
  for (const a of document.getAnimations()) {
    try {
      a.finish();
    } catch {
      /* an infinite animation cannot finish; the site has none */
    }
  }
});

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
