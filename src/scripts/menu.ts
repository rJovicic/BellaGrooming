/**
 * The phone menu: a chocolate page that opens as a circle growing from the burger and closes the same way back.
 * It is a native modal <dialog> (focus trap, inert page, focus return), with the exit animated before close().
 * Esc, the close button and a menu link all take the same animated exit; pressing Esc again skips ahead.
 */
import { EASE_IN_OUT, EASE_OUT, isReduced } from "./motion";

export function menu(currentSection: () => string | null) {
  const dialog = document.querySelector<HTMLDialogElement>("[data-menu]");
  const opener = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  const closer = dialog?.querySelector<HTMLButtonElement>("[data-menu-close]");
  if (!dialog || !opener || !closer) return;
  const links = [...dialog.querySelectorAll<HTMLAnchorElement>("[data-menu-link]")];
  let state: "closed" | "open" | "closing" = "closed";

  const origin = () => {
    const r = opener.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  const reach = (x: number, y: number) =>
    Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4;

  const show = () => {
    if (state !== "closed" || dialog.open) return;
    const here = currentSection();
    links.forEach((a) =>
      here && a.hash === here
        ? a.setAttribute("aria-current", "true")
        : a.removeAttribute("aria-current"),
    );
    dialog.showModal();
    state = "open";
    opener.setAttribute("aria-expanded", "true");
    if (isReduced()) return;

    const { x, y } = origin();
    dialog.animate(
      {
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach(x, y)}px at ${x}px ${y}px)`],
      },
      { duration: 480, easing: EASE_IN_OUT },
    );
    // Each link rises out of its own line; the contact block settles in after them.
    dialog.querySelectorAll<HTMLElement>(".menu-body li").forEach((li, i) => {
      li.style.overflow = "clip";
      li.firstElementChild
        ?.animate(
          { transform: ["translateY(110%)", "translateY(0)"] },
          { duration: 600, delay: 140 + i * 50, easing: EASE_OUT, fill: "backwards" },
        )
        .finished.then(
          () => (li.style.overflow = ""),
          () => (li.style.overflow = ""),
        );
    });
    dialog.querySelectorAll<HTMLElement>(".menu-contact > *").forEach((el, i) => {
      el.animate(
        { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0)"] },
        { duration: 600, delay: 380 + i * 70, easing: EASE_OUT, fill: "backwards" },
      );
    });
  };

  const hide = async () => {
    if (state !== "open") return;
    state = "closing";
    if (!isReduced()) {
      const { x, y } = origin();
      const exit = dialog.animate(
        {
          clipPath: [`circle(${reach(x, y)}px at ${x}px ${y}px)`, `circle(0px at ${x}px ${y}px)`],
        },
        { duration: 320, easing: EASE_IN_OUT, fill: "forwards" },
      );
      await exit.finished.catch(() => {});
    }
    dialog.close();
  };

  opener.addEventListener("click", show);
  closer.addEventListener("click", () => void hide());
  // Esc: always ours, so the exit is animated; a second Esc while it runs finishes it at once.
  dialog.addEventListener("cancel", (e) => e.preventDefault());
  dialog.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    if (state === "closing") dialog.getAnimations().forEach((a) => a.finish());
    else void hide();
  });
  dialog.addEventListener("close", () => {
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    state = "closed";
    opener.setAttribute("aria-expanded", "false");
  });
  // Move to the section while the menu draws back, so the page is already there when it opens up.
  links.forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      void hide();
      document.querySelector<HTMLElement>(a.hash)?.scrollIntoView({ behavior: "instant" });
      history.replaceState(null, "", a.hash);
    }),
  );
  // The burger disappears at desktop width: an open menu must not be left behind.
  matchMedia("(min-width: 900px)").addEventListener("change", (e) => {
    if (e.matches && dialog.open) dialog.close();
  });
}
