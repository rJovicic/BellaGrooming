#!/usr/bin/env python3
"""
Make "poster" cut-outs of a few salon photos for the cover-star effect.

Every salon photo is taken against the same white wall. This script pushes that wall
to white, then makes it transparent where it is connected to the frame's top and
sides (flood fill), so the fur, eyes and any light patches inside the dog stay opaque.
The site lays the cut-out on a coloured page; type set behind the dog is hidden by it,
like a magazine masthead behind the cover star. The frame is cropped just above the black
table, so the dog can stand on the bottom edge of the page.

It only works for dark or warm coats; white dogs merge with the wall, so they are not
processed.

Input:  src/assets/photos/<name>.jpg   (output of prepare-photos.py)
Output: src/assets/photos/poster/<name>.png  (RGBA; Astro re-encodes to AVIF/WebP with alpha)

Usage: python3 scripts/make-posters.py
Requires: numpy, pillow, opencv-python-headless (not project dependencies).
"""

from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "src" / "assets" / "photos"
OUT = ROOT / "poster"

# name -> (wall patches to paint white first, as fractions x0, y0, x1, y1 — for sockets or
# clips the levels leave behind; where the table starts, as a fraction of the height).
# The cut-out is cropped just above the table, so the dog can sit on the page's bottom edge.
POSTERS: dict[str, tuple[list[tuple[float, float, float, float]], float]] = {
    # Cherry: the only warm coat whose whole head is inside the frame. The patch is the
    # tip of the pink leash at the top edge.
    "cherry": ([(0.36, 0.0, 0.42, 0.02)], 0.57),
}


def white_point(a: np.ndarray) -> float:
    """The wall's brightness: a high percentile of the top third of the frame."""
    lum = a.mean(axis=2)
    return float(np.percentile(lum[: lum.shape[0] // 3], 70))


def poster(name: str, patches: list[tuple[float, float, float, float]], table: float) -> None:
    im = Image.open(ROOT / f"{name}.jpg").convert("RGB")
    a = np.asarray(im).astype(np.float32)
    wp = white_point(a)
    b = np.clip(a / wp * 255.0, 0, 255)
    h, w = b.shape[:2]
    for x0, y0, x1, y1 in patches:
        b[int(y0 * h) : int(y1 * h), int(x0 * w) : int(x1 * w)] = 255.0
    lum = b.mean(axis=2)

    # Wall = bright pixels connected to the top or side edges.
    bright = (lum > 200).astype(np.uint8)
    n, labels = cv2.connectedComponents(bright, connectivity=4)
    edge = set(np.unique(labels[0, :])) | set(np.unique(labels[:, 0])) | set(np.unique(labels[:, -1]))
    edge.discard(0)
    wall = np.isin(labels, list(edge)).astype(np.uint8)
    # Close tiny specks, then feather the edge: soft alpha from brightness near the fur.
    wall = cv2.morphologyEx(wall, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    near = cv2.dilate(wall, np.ones((5, 5), np.uint8))
    soft = np.clip((235.0 - lum) / 35.0, 0, 1)  # 1 = fur, 0 = wall
    alpha = np.where(wall == 1, 0.0, 1.0)
    edge_band = (near == 1) & (wall == 0)
    alpha[edge_band] = soft[edge_band]
    # Keep only the dog: drop loose specks (bits of wall texture, a stray hair).
    solid = (alpha > 0.5).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(solid, connectivity=8)
    if n > 1:
        main = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        keep = cv2.dilate((lab == main).astype(np.uint8), np.ones((5, 5), np.uint8))
        alpha = alpha * keep
    # Choke the edge by a pixel (the outermost fur is lit by the white wall), then soften it.
    alpha = cv2.erode(alpha.astype(np.float32), np.ones((3, 3), np.uint8))
    alpha = cv2.GaussianBlur(alpha, (0, 0), 0.7)
    rgb = b

    rgba = np.dstack([rgb, alpha * 255.0]).astype(np.uint8)
    # Crop above the table, then trim the empty wall either side of the dog.
    rgba = rgba[: int(table * h)]
    cols = np.where(rgba[..., 3].max(axis=0) > 8)[0]
    pad = 8
    rgba = rgba[:, max(cols[0] - pad, 0) : min(cols[-1] + pad, w)]
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray(rgba, "RGBA").save(OUT / f"{name}.png", optimize=True)
    print(f"{name}: wall {wp:.0f}, transparent {100 * (1 - alpha.mean()):.0f}%")


if __name__ == "__main__":
    for n, (p, table) in POSTERS.items():
        poster(n, p, table)
