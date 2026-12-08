/**
 * "The counter": how content arrives as the page is scrolled, once, and never again.
 *
 * Markup says what kind of thing something is with `data-reveal`; this file only arms and releases it:
 *   mask    a heading rises, line by line, out of its own line
 *   unwrap  a photograph is uncovered from its bottom edge upwards
 *   set     cards and list items are set down (each child of a list on its own, or the element itself)
 *   draw    a list's rules are drawn, then each item's text is set down
 * Optional: data-reveal-step (ms between items that arrive together), data-reveal-delay (ms before the first).
 *
 * All the motion itself is CSS (global.css, "the counter"), so it follows prefers-reduced-motion by itself,
 * live. JS does three small things: it arms elements that are still below the first screen (so nothing visible
 * ever disappears, and nothing is hidden without JS), releases them when they come into the visible zone, and
 * removes every trace afterwards.
 *
 * The visible zone is the viewport above the phone action bar (measured, so a real iPhone's safe area counts):
 * nothing starts moving while it is still behind the bar. Delays are worked out at the moment of release from
 * what actually arrives together, so a stagger is only ever between things the visitor sees at the same time.
 */
import { isReduced } from "./motion";

type Verb = "mask" | "unwrap" | "set" | "draw";
type Item = {
  verb: Verb;
  host: HTMLElement; // the element carrying data-reveal
  target: HTMLElement; // what is observed
  kids: HTMLElement[]; // what carries data-rv / data-r
  step: number;
  delay: number;
  original?: Node[]; // mask: the heading's own nodes, put back when it has settled
  group?: boolean; // set: the whole list arrives as one group (a shelf you swipe sideways)
};

// ms between items (mask: between lines of a heading).
const STEP = { mask: 110, unwrap: 0, set: 70, draw: 90 } as const;
// Longest CSS transition per verb (ms), to know when the attributes can go.
const LONGEST = { mask: 900, unwrap: 1200, set: 800, draw: 1000 } as const;
// A fast fling can bring a whole list in at once; its cascade stops growing after this many steps.
const CASCADE = 4;

export function reveal() {
  if (!("IntersectionObserver" in window) || isReduced()) return;
  const fold = window.innerHeight;
  const items = new Map<Element, Item>();
  const pending = new Set<HTMLElement>();

  const add = (item: Item) => {
    item.kids.forEach((el) => {
      el.dataset.rv = item.verb;
      el.dataset.r = "armed";
    });
    items.set(item.target, item);
    pending.add(item.target);
  };

  /** Every word in its own clip, so each line can rise from its own line whatever width it wraps at. */
  const splitWords = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        if ((child as Element).tagName !== "BR") splitWords(child);
        continue;
      }
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const frag = document.createDocumentFragment();
      for (const part of (child.textContent ?? "").split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.append(part);
          continue;
        }
        const clip = document.createElement("span");
        clip.className = "mask-w";
        const inner = document.createElement("span");
        inner.className = "mask-in";
        inner.textContent = part;
        clip.append(inner);
        frag.append(clip);
      }
      child.replaceWith(frag);
    }
  };

  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((host) => {
    const verb = host.dataset.reveal as Verb;
    if (!(verb in STEP)) return;
    const step = Number(host.dataset.revealStep ?? STEP[verb]);
    const delay = Number(host.dataset.revealDelay ?? 0);

    // A list of cards: each child is its own target, so its stagger belongs to what arrives with it.
    // (data-reveal-group keeps a list whole: a row that scrolls sideways has children out of sight.)
    if (verb === "set" && host.matches("ul, ol") && !host.hasAttribute("data-reveal-group")) {
      for (const child of Array.from(host.children) as HTMLElement[]) {
        // Anything on the first screen, or already scrolled past (a reload mid-page), stays exactly as it is.
        if (child.getBoundingClientRect().top < fold) continue;
        add({ verb, host, target: child, kids: [child], step, delay });
      }
      return;
    }
    if (host.getBoundingClientRect().top < fold) return;

    if (verb === "mask") {
      const original = Array.from(host.childNodes).map((n) => n.cloneNode(true));
      splitWords(host);
      add({ verb, host, target: host, kids: [host], step, delay, original });
    } else if (verb === "draw" || (verb === "set" && host.matches("ul, ol"))) {
      const kids = Array.from(host.children) as HTMLElement[];
      add({ verb, host, target: host, kids, step, delay, group: verb === "set" });
    } else {
      add({ verb, host, target: host, kids: [host], step, delay });
    }
  });
  if (!items.size) return;

  const clear = (item: Item) => {
    if (item.original) {
      item.host.replaceChildren(...item.original);
    }
    item.kids.forEach((el) => {
      delete el.dataset.r;
      delete el.dataset.rv;
      el.style.removeProperty("--d");
    });
  };

  /** Release one item. `n` is its place among the items of its list that arrived in the same moment. */
  const release = (item: Item, n: number) => {
    let last = item.delay;
    if (item.verb === "mask") {
      // Lines are worked out now, from where the words actually sit, not from any earlier width.
      const words = Array.from(item.host.querySelectorAll<HTMLElement>(".mask-w"));
      const tops: number[] = [];
      const lineOf = words.map((w) => {
        const top = w.getBoundingClientRect().top;
        let i = tops.findIndex((t) => Math.abs(t - top) < 6);
        if (i < 0) i = tops.push(top) - 1;
        return i;
      });
      words.forEach((w, i) => {
        const d = item.delay + lineOf[i]! * item.step;
        (w.firstElementChild as HTMLElement).style.setProperty("--d", `${d}ms`);
        last = Math.max(last, d);
      });
    } else if (item.verb === "draw" || item.group) {
      item.kids.forEach((el, i) => {
        el.style.setProperty("--d", `${item.delay + i * item.step}ms`);
      });
      last = item.delay + Math.max(0, item.kids.length - 1) * item.step;
    } else {
      last = item.delay + (item.verb === "set" ? Math.min(n, CASCADE) * item.step : 0);
      item.kids.forEach((el) => el.style.setProperty("--d", `${last}ms`));
    }
    item.kids.forEach((el) => (el.dataset.r = "in"));
    window.setTimeout(() => clear(item), LONGEST[item.verb] + last + 250);
  };

  const onEnter: IntersectionObserverCallback = (entries, observer) => {
    const arrived = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) =>
        a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
    const seen = new Map<HTMLElement, number>();
    for (const entry of arrived) {
      const item = items.get(entry.target);
      if (!item) continue;
      observer.unobserve(entry.target);
      pending.delete(item.target);
      const n = seen.get(item.host) ?? 0;
      seen.set(item.host, n + 1);
      release(item, n);
    }
  };

  /*
   * The visible zone ends at the top of the phone action bar (0 high where it is not shown, i.e. on a desktop).
   * Headings start when the whole heading is inside it; everything else once ~48px of it is (both counted from
   ~48px above the bar, so the first thing the visitor sees is already in place). rootMargin cannot be
   * changed on a live observer, so the two observers are rebuilt (watching only what is still pending) when it
   * changes, e.g. on rotation.
   */
  let restObs: IntersectionObserver | undefined;
  let maskObs: IntersectionObserver | undefined;
  let zone = "";
  const bar = document.querySelector<HTMLElement>("[data-actionbar]");
  const build = () => {
    const barH = bar ? Math.round(bar.getBoundingClientRect().height) : 0;
    const rest = Math.round(barH ? barH + Math.max(48, innerHeight * 0.06) : innerHeight * 0.1);
    const mask = rest;
    if (zone === `${rest}|${mask}`) return;
    zone = `${rest}|${mask}`;
    restObs?.disconnect();
    maskObs?.disconnect();
    restObs = new IntersectionObserver(onEnter, { rootMargin: `0px 0px -${rest}px 0px` });
    maskObs = new IntersectionObserver(onEnter, {
      rootMargin: `0px 0px -${mask}px 0px`,
      threshold: 0.98,
    });
    pending.forEach((t) => (items.get(t)!.verb === "mask" ? maskObs! : restObs!).observe(t));
  };
  build();

  let timer = 0;
  const rebuild = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(build, 150);
  };
  window.addEventListener("resize", rebuild);
  window.addEventListener("orientationchange", rebuild);
}
