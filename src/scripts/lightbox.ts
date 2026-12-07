/**
 * The photo viewer. A native modal <dialog> (focus trap, inert page, Esc, focus return) around a three-slide track
 * (previous, current, next), so the picture follows the finger and its neighbours are already there.
 *
 *   open    the tapped photo flies from its tile to the viewer (FLIP: a transform plus a clip that matches the
 *           tile's crop), the backdrop and controls fade in
 *   move    drag, swipe, arrows and buttons all end in the same slide animation; fast flicks count
 *   close   the photo flies back to its tile (the current one, not necessarily the first), or, dragged down far
 *           enough, from where the finger left it; Esc, ×, a tap on the ground and the swipe-down all use it
 *   reduced no flying and no finger-follow; every change is instant, swipes still work
 *
 * The next and previous photos are decoded ahead of time, and a photo that has not arrived yet shows its tile's
 * thumbnail, so the viewer is never empty.
 */
import { EASE_IN_OUT, EASE_OUT, clamp, isReduced } from "./motion";

type State = "closed" | "opening" | "idle" | "moving" | "closing";
type Drag = {
  id: number;
  x0: number;
  y0: number;
  dx: number;
  dy: number;
  vx: number;
  lastX: number;
  lastT: number;
  axis: "" | "x" | "y";
  raf: number;
};

export function lightbox() {
  const dialog = document.querySelector<HTMLDialogElement>("[data-lightbox]");
  const items = [...document.querySelectorAll<HTMLButtonElement>("[data-gallery] [data-index]")];
  if (!dialog || !items.length) return;
  const n = items.length;
  const wrap = (i: number) => (i + n) % n;
  const $ = <T extends Element>(sel: string) => dialog.querySelector<T>(sel)!;
  const bg = $<HTMLElement>("[data-lb-bg]");
  const stage = $<HTMLElement>("[data-lb-stage]");
  const track = $<HTMLElement>("[data-lb-track]");
  const nameEl = $<HTMLElement>("[data-lb-name]");
  const countEl = $<HTMLElement>("[data-lb-count]");
  const chrome = [...dialog.querySelectorAll<HTMLElement>(".lb-btn, .lb-caption")];
  let slides = [...track.querySelectorAll<HTMLElement>(".lb-slide")]; // always [previous, current, next]
  const imgOf = (s: HTMLElement) => s.firstElementChild as HTMLImageElement;

  let state: State = "closed";
  let index = 0;
  let settle: { anim: Animation; done: () => void } | null = null;
  let hiddenTile: HTMLElement | null = null;
  let drag: Drag | null = null;

  /* ---------------------------------------------------------------- pictures */
  const warm = new Set<number>(); // decoded and ready
  const requested = new Map<number, HTMLImageElement>(); // held so the decoded bitmaps stay cached
  const full = (i: number) => items[wrap(i)]!.dataset.full!;

  const preload = (i: number) => {
    i = wrap(i);
    if (requested.has(i)) return;
    const im = new Image();
    im.decoding = "async";
    im.src = full(i);
    requested.set(i, im);
    im.decode().then(
      () => {
        warm.add(i);
        // Swap a tile thumbnail for the real picture once it can be shown without a blank frame.
        slides.forEach((s) => {
          const el = imgOf(s);
          if (Number(el.dataset.i) === i && el.getAttribute("src") !== full(i)) el.src = full(i);
        });
      },
      () => {},
    );
  };
  const preloadAround = () => {
    preload(index);
    preload(index + 1);
    preload(index - 1);
  };

  const fill = (slide: HTMLElement, i: number, current: boolean) => {
    const tile = items[wrap(i)]!;
    const el = imgOf(slide);
    el.dataset.i = String(wrap(i));
    el.style.setProperty("--r", tile.dataset.ratio ?? "0.75");
    el.alt = current ? tile.dataset.alt! : "";
    if (current) {
      slide.removeAttribute("aria-hidden");
      el.setAttribute("data-lb-img", "");
    } else {
      slide.setAttribute("aria-hidden", "true");
      el.removeAttribute("data-lb-img");
    }
    // Only the picture on show may stand in for itself with a thumbnail; neighbours wait for their file.
    const placeholder = current && !warm.has(wrap(i)) && el.dataset.ph === String(wrap(i));
    if (!placeholder && el.getAttribute("src") !== full(i)) el.src = full(i);
  };
  const paint = () => {
    fill(slides[0]!, index - 1, false);
    fill(slides[1]!, index, true);
    fill(slides[2]!, index + 1, false);
    nameEl.textContent = items[index]!.dataset.name!;
    countEl.textContent = `${index + 1} / ${n}`;
    hiddenTile?.removeAttribute("data-lb-hide");
    hiddenTile = items[index]!;
    hiddenTile.setAttribute("data-lb-hide", "");
  };

  /* ---------------------------------------------------------------- geometry (FLIP) */
  /** The transform and clip that make the viewer's picture look exactly like its tile (same crop, same place). */
  const asTile = (picture: HTMLImageElement, tile: HTMLElement) => {
    const photo = tile.querySelector<HTMLElement>(".guest-photo")!;
    const T = photo.getBoundingClientRect();
    const R = picture.getBoundingClientRect();
    const onScreen =
      T.width > 0 && T.bottom > 0 && T.top < innerHeight && T.right > 0 && T.left < innerWidth;
    if (!onScreen || R.width === 0) return null;
    const s = Math.max(T.width / R.width, T.height / R.height); // the tile crops like object-fit: cover
    const bw = T.width / s;
    const bh = T.height / s;
    const focus = getComputedStyle(photo.querySelector("img")!).objectPosition.split(" ");
    const l = (R.width - bw) * ((parseFloat(focus[0] ?? "50") || 50) / 100);
    const t = (R.height - bh) * ((parseFloat(focus[1] ?? "50") || 50) / 100);
    return {
      transform: `translate(${T.left - R.left - s * l}px, ${T.top - R.top - s * t}px) scale(${s})`,
      clipPath: `inset(${t}px ${R.width - bw - l}px ${R.height - bh - t}px ${l}px)`,
    };
  };
  const rest = { transform: "none", clipPath: "inset(0px 0px 0px 0px)" };

  /* ---------------------------------------------------------------- open */
  const open = (i: number, opener: HTMLElement) => {
    if (state !== "closed" || dialog.open) return;
    state = "opening";
    index = i;
    const thumb = opener.querySelector("img")?.currentSrc;
    const cur = imgOf(slides[1]!);
    if (!warm.has(i) && thumb) {
      cur.dataset.ph = String(i);
      cur.src = thumb;
    }
    paint();
    dialog.showModal();
    preloadAround();

    if (!isReduced()) {
      const from = asTile(cur, opener);
      const flights: Animation[] = [
        bg.animate({ opacity: [0, 1] }, { duration: 320, easing: "ease-out" }),
        ...chrome.map((el) =>
          el.animate(
            { opacity: [0, 1] },
            { duration: 260, delay: 140, easing: "ease-out", fill: "backwards" },
          ),
        ),
      ];
      cur.style.transformOrigin = "0 0";
      flights.push(
        from
          ? cur.animate([from, rest], { duration: 480, easing: EASE_OUT })
          : cur.animate(
              { opacity: [0, 1], transform: ["scale(0.96)", "none"] },
              { duration: 380, easing: EASE_OUT },
            ),
      );
      Promise.allSettled(flights.map((a) => a.finished)).then(() => {
        cur.style.transformOrigin = "";
        if (state === "opening") state = "idle";
      });
    } else {
      state = "idle";
    }
  };

  /* ---------------------------------------------------------------- slide to the next or previous */
  const finishSettle = () => {
    if (!settle) return;
    const s = settle;
    settle = null;
    s.anim.cancel();
    s.done();
  };

  /** A gesture during the opening flight does not wait for it: the flight is finished at once. */
  const skipOpening = () => {
    if (state !== "opening") return;
    dialog.getAnimations({ subtree: true }).forEach((a) => a.finish());
    state = "idle";
  };

  const go = (dir: 1 | -1, from = 0) => {
    skipOpening();
    if (state === "moving") finishSettle();
    if (state !== "idle") return;
    const commit = () => {
      track.getAnimations().forEach((a) => a.cancel());
      track.style.transform = "";
      // Move the elements, not their sources: the picture that slides in is the very one that was waiting.
      if (dir > 0) {
        slides.push(slides.shift()!);
        track.append(track.firstElementChild!);
      } else {
        slides.unshift(slides.pop()!);
        track.prepend(track.lastElementChild!);
      }
      index = wrap(index + dir);
      paint();
      preloadAround();
      state = "idle";
    };
    if (isReduced()) return commit();
    state = "moving";
    // Name and counter (and the screen reader's announcement) follow the move at once, not after it.
    const next = items[wrap(index + dir)]!;
    nameEl.textContent = next.dataset.name!;
    countEl.textContent = `${wrap(index + dir) + 1} / ${n}`;
    const W = stage.clientWidth;
    const to = -dir * W;
    const anim = track.animate(
      [{ transform: `translate3d(${from}px,0,0)` }, { transform: `translate3d(${to}px,0,0)` }],
      {
        duration: 220 + 180 * clamp(Math.abs(to - from) / W, 0, 1),
        easing: EASE_OUT,
        fill: "forwards",
      },
    );
    settle = { anim, done: commit };
    anim.addEventListener("finish", () => {
      if (settle?.anim === anim) {
        settle = null;
        commit();
      }
    });
  };

  /** Let go of a drag that did not go far enough: everything eases back where it was. */
  const springBack = (from: string, backdrop: number) => {
    if (isReduced()) {
      track.style.transform = "";
      return resetDrag();
    }
    state = "moving";
    const anims = [
      track.animate([{ transform: from }, { transform: "none" }], {
        duration: 280,
        easing: EASE_OUT,
      }),
      bg.animate([{ opacity: backdrop }, { opacity: 1 }], { duration: 280, easing: "ease-out" }),
    ];
    track.style.transform = "";
    chrome.forEach((el) => (el.style.opacity = ""));
    bg.style.opacity = "";
    settle = {
      anim: anims[0]!,
      done: () => {
        anims.forEach((a) => a.cancel());
        state = "idle";
      },
    };
    anims[0]!.addEventListener("finish", () => {
      if (settle?.anim === anims[0]) {
        settle = null;
        anims.forEach((a) => a.cancel());
        state = "idle";
      }
    });
  };
  const resetDrag = () => {
    track.style.transform = "";
    bg.style.opacity = "";
    chrome.forEach((el) => (el.style.opacity = ""));
  };

  /* ---------------------------------------------------------------- close */
  const close = async (draggedDown = 0) => {
    if (state === "closed" || state === "closing") return;
    finishSettle();
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    state = "closing";
    if (!isReduced()) {
      const tile = items[index]!;
      const cur = imgOf(slides[1]!);
      const backdrop = Number(bg.style.opacity || 1);
      track.style.transform = "";
      bg.style.opacity = "";
      chrome.forEach((el) => (el.style.opacity = ""));
      tile.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      const to = asTile(cur, tile);
      cur.style.transformOrigin = "0 0";
      const flights = [
        bg.animate([{ opacity: backdrop }, { opacity: 0 }], {
          duration: 300,
          easing: "ease-in",
          fill: "forwards",
        }),
        ...chrome.map((el) => el.animate({ opacity: [1, 0] }, { duration: 160, fill: "forwards" })),
        to
          ? cur.animate([{ ...rest, transform: `translateY(${draggedDown}px)` }, to], {
              duration: 340,
              easing: EASE_IN_OUT,
              fill: "forwards",
            })
          : cur.animate(
              { opacity: [1, 0], transform: [`translateY(${draggedDown}px)`, "scale(0.96)"] },
              { duration: 240, easing: EASE_IN_OUT, fill: "forwards" },
            ),
      ];
      await Promise.allSettled(flights.map((a) => a.finished));
    }
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener("close", () => {
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    resetDrag();
    slides.forEach((s) => (imgOf(s).style.transformOrigin = ""));
    hiddenTile?.removeAttribute("data-lb-hide");
    hiddenTile = null;
    settle = null;
    drag = null;
    state = "closed";
    items[index]?.focus({ preventScroll: true });
  });

  /* ---------------------------------------------------------------- touch, pen and mouse */
  const apply = () => {
    if (!drag) return;
    drag.raf = 0;
    if (drag.axis === "x") {
      track.style.transform = `translate3d(${drag.dx}px,0,0)`;
    } else if (drag.axis === "y") {
      const k = clamp(Math.abs(drag.dy) / (innerHeight * 0.5), 0, 1);
      track.style.transform = `translate3d(0,${drag.dy}px,0) scale(${1 - 0.1 * k})`;
      bg.style.opacity = String(1 - 0.6 * k);
      chrome.forEach((el) => (el.style.opacity = String(1 - k)));
    }
  };

  stage.addEventListener("pointerdown", (e) => {
    if (drag) {
      drag = null; // a second finger: drop the gesture and leave a pinch to the browser
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    skipOpening();
    if (state === "moving") finishSettle();
    if (state !== "idle") return;
    drag = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      dx: 0,
      dy: 0,
      vx: 0,
      lastX: e.clientX,
      lastT: e.timeStamp,
      axis: "",
      raf: 0,
    };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x0;
    drag.dy = e.clientY - drag.y0;
    const dt = e.timeStamp - drag.lastT;
    if (dt > 0) drag.vx = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastT = e.timeStamp;
    if (!drag.axis && Math.hypot(drag.dx, drag.dy) > 8) {
      drag.axis = Math.abs(drag.dx) > Math.abs(drag.dy) ? "x" : "y";
    }
    if (drag.axis && !isReduced() && !drag.raf) drag.raf = requestAnimationFrame(apply);
  });
  const release = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    cancelAnimationFrame(d.raf);
    if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    const held = track.style.transform || "none";
    const backdrop = Number(bg.style.opacity || 1);
    if (e.type === "pointercancel") return springBack(held, backdrop);
    if (!d.axis) {
      // A tap: on the ground it closes, on the picture it does nothing.
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      if (!hit?.closest(".lb-img")) void close();
      return;
    }
    if (d.axis === "x") {
      const far = Math.abs(d.dx) > stage.clientWidth * 0.2;
      const flick = Math.abs(d.vx) > 0.5 && Math.abs(d.dx) > 24;
      if (far || flick) go(((far ? d.dx : d.vx) < 0 ? 1 : -1) as 1 | -1, isReduced() ? 0 : d.dx);
      else springBack(held, 1);
    } else if (d.dy > Math.min(120, innerHeight * 0.15)) {
      void close(isReduced() ? 0 : d.dy);
    } else {
      springBack(held, backdrop);
    }
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  /* ---------------------------------------------------------------- buttons, keys, tiles */
  items.forEach((tile, i) => {
    tile.addEventListener("click", () => open(i, tile));
    tile.addEventListener("pointerdown", () => preload(i), { passive: true });
  });
  $("[data-lb-close]").addEventListener("click", () => void close());
  $("[data-lb-prev]").addEventListener("click", () => go(-1));
  $("[data-lb-next]").addEventListener("click", () => go(1));
  dialog.addEventListener("cancel", (e) => e.preventDefault());
  dialog.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (state === "closing") dialog.getAnimations({ subtree: true }).forEach((a) => a.finish());
      else void close();
    } else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  });
}
