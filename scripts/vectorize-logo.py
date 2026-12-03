#!/usr/bin/env python3
"""
Vectorise the raster Bella logo (Bella_Logo.jpg) into clean SVGs.

The supplied logo is a JPEG. This traces its three colour layers with potrace
(the `potracer` pure-Python port) and writes:

  src/assets/brand/bella-logo.svg    full round lockup (ring, script, paw, arc text)
  src/assets/brand/bella-script.svg  "Bella" script + paw only (for the nav)

Colours are written as CSS custom properties with fallbacks, so the site can
recolour the mark (e.g. ivory on a dark band) without separate files.

If the owner has the original vector logo, replace these files with it.

Usage: python3 scripts/vectorize-logo.py <path/to/Bella_Logo.jpg>
Requires: potracer, opencv-python-headless, numpy, pillow (not project dependencies).
"""

from __future__ import annotations

import sys
from pathlib import Path

import cv2
import numpy as np
import potrace
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "brand"
SCALE = 2  # upsample before tracing for smoother curves


def denoise(mask: np.ndarray, min_area: int = 400) -> np.ndarray:
    """Drop JPEG specks: keep only connected components of a real size."""
    n, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    keep = np.zeros(n, bool)
    keep[1:] = stats[1:, cv2.CC_STAT_AREA] >= min_area
    return keep[labels]


def path_d(mask: np.ndarray, ox: float, oy: float) -> str:
    # potracer traces the falsy pixels, so hand it the inverted mask.
    bmp = potrace.Bitmap(~mask)
    plist = bmp.trace(turdsize=6, alphamax=1.0, opticurve=True, opttolerance=0.2)
    parts: list[str] = []
    f = lambda p: f"{(p.x / SCALE - ox):.1f} {(p.y / SCALE - oy):.1f}"  # noqa: E731
    for curve in plist:
        parts.append(f"M{f(curve.start_point)}")
        for seg in curve.segments:
            if seg.is_corner:
                parts.append(f"L{f(seg.c)}L{f(seg.end_point)}")
            else:
                parts.append(f"C{f(seg.c1)} {f(seg.c2)} {f(seg.end_point)}")
        parts.append("Z")
    return "".join(parts)


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    img = Image.open(sys.argv[1]).convert("RGB")
    img = img.resize((img.width * SCALE, img.height * SCALE), Image.LANCZOS)
    a = np.asarray(img).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]

    pink = (r - g > 60) & (r > 110)
    dark = (r < 120) & (g < 120) & (b < 120) & ~pink

    ys, xs = np.where(pink | dark)
    cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    rad = (xs.max() - xs.min()) / 2
    yy, xx = np.mgrid[0 : a.shape[0], 0 : a.shape[1]]
    dist = np.hypot(xx - cx, yy - cy)
    ring = pink & (dist > rad * 0.9)
    paw = pink & ~ring

    # Arc lettering sits on the lower part of the circle, outside the script area.
    arc = denoise(dark & (dist > rad * 0.62) & (yy > cy + rad * 0.15), 60)
    script = denoise(dark & ~arc)
    ring, paw = denoise(ring), denoise(paw)

    pad = 8
    x0, y0 = (xs.min() / SCALE) - pad, (ys.min() / SCALE) - pad
    w = (xs.max() - xs.min()) / SCALE + 2 * pad
    h = (ys.max() - ys.min()) / SCALE + 2 * pad

    d_ring = path_d(ring, x0, y0)
    d_paw = path_d(paw, x0, y0)
    d_script = path_d(script, x0, y0)
    d_arc = path_d(arc, x0, y0)

    OUT.mkdir(parents=True, exist_ok=True)
    full = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" '
        f'aria-label="Bella — salon za njegu ljubimaca">'
        f'<path fill-rule="evenodd" fill="var(--logo-ring, #982A58)" d="{d_ring}"/>'
        f'<path fill-rule="evenodd" fill="var(--logo-ink, #171717)" d="{d_script}"/>'
        f'<path fill-rule="evenodd" fill="var(--logo-ink, #171717)" d="{d_arc}"/>'
        f'<path fill-rule="evenodd" fill="var(--logo-paw, #D33274)" d="{d_paw}"/></svg>\n'
    )
    (OUT / "bella-logo.svg").write_text(full)

    # Script-only crop: bounding box of script + paw.
    sm = script | paw
    sy, sx = np.where(sm)
    p2 = 6
    sx0, sy0 = sx.min() / SCALE - p2, sy.min() / SCALE - p2
    sw = (sx.max() - sx.min()) / SCALE + 2 * p2
    sh = (sy.max() - sy.min()) / SCALE + 2 * p2
    script_svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {sw:.0f} {sh:.0f}" role="img" '
        f'aria-label="Bella">'
        f'<path fill-rule="evenodd" fill="var(--logo-ink, #171717)" d="{path_d(script, sx0, sy0)}"/>'
        f'<path fill-rule="evenodd" fill="var(--logo-paw, #D33274)" d="{path_d(paw, sx0, sy0)}"/></svg>\n'
    )
    (OUT / "bella-script.svg").write_text(script_svg)
    print("written", OUT / "bella-logo.svg", OUT / "bella-script.svg")


if __name__ == "__main__":
    main()
