/**
 * "The counter": how content arrives as the page is scrolled, once, and never again.
 *
 * Markup says what kind of thing something is with `data-reveal`; this file only arms and releases it:
 *   mask    a heading rises out of its own line
 *   unwrap  a photograph is uncovered from its bottom edge upwards
 *   set     cards and list items are set down in turn (a list's children, or the element itself)
 *   draw    a list's rules are drawn, then each item's text is set down
 * Optional: data-reveal-step (ms between items), data-reveal-delay (ms before the first).
 *
 * All the motion itself is CSS (global.css, "the counter"), so it follows prefers-reduced-motion by itself,
 * live. JS does three small things: it arms elements that are still below the first screen (so nothing visible
 * ever disappears, and nothing is hidden without JS), flips them to "in" when they come into view, and removes
 * every trace afterwards.
 */
import { isReduced } from "./motion";

type Host = { items: HTMLElement[]; settle: number };

const STEP = { mask: 0, unwrap: 0, set: 70, draw: 90 } as const;
// Longest CSS transition per verb (ms), to know when the attributes can go.
const LONGEST = { mask: 800, unwrap: 1200, set: 800, draw: 1000 } as const;

export function reveal() {
  if (!("IntersectionObserver" in window) || isReduced()) return;
  const fold = window.innerHeight;
  const hosts = new Map<Element, Host>();

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((host) => {
    const verb = host.dataset.reveal as keyof typeof STEP;
    if (!(verb in STEP)) return;
    // Anything on the first screen, or already scrolled past (a reload mid-page), stays exactly as it is.
    if (host.getBoundingClientRect().top < fold) return;

    const step = Number(host.dataset.revealStep ?? STEP[verb]);
    const delay = Number(host.dataset.revealDelay ?? 0);
    let items: HTMLElement[];
    if (verb === "mask") {
      const inner = document.createElement("span");
      inner.className = "mask-in";
      inner.append(...host.childNodes);
      host.append(inner);
      items = [host];
    } else {
      items = host.matches("ul, ol") ? (Array.from(host.children) as HTMLElement[]) : [host];
    }
    items.forEach((el, i) => {
      el.dataset.rv = verb;
      el.dataset.r = "armed";
      el.style.setProperty("--d", `${delay + i * step}ms`);
    });
    hosts.set(host, { items, settle: LONGEST[verb] + delay + (items.length - 1) * step + 250 });
  });
  if (!hosts.size) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const { items, settle } = hosts.get(entry.target)!;
        items.forEach((el) => (el.dataset.r = "in"));
        window.setTimeout(
          () =>
            items.forEach((el) => {
              delete el.dataset.r;
              delete el.dataset.rv;
              el.style.removeProperty("--d");
            }),
          settle,
        );
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  hosts.forEach((_, host) => io.observe(host));
}
