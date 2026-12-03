#!/usr/bin/env python3
"""
Prepare Bella's salon photographs for the website.

The photos supplied by the salon are Instagram exports with two overlays baked in:
  * the round Bella logo watermark (top-left, on the white wall), and
  * a magenta name tab (bottom-left, over the grooming table).

This script:
  1. removes the thin logo strokes by inpainting them from the surrounding wall,
  2. crops each portrait to 4:5 above the name tab, centred on the dog,
  3. strips all metadata (EXIF/GPS) and writes high-quality JPEG masters
     into src/assets/photos/ — Astro then generates AVIF/WebP sizes at build time.

When the owner supplies originals without overlays, drop them into the source
folder with the same names and run with --clean to skip the inpainting.

Usage:
  python3 scripts/prepare-photos.py <source-dir> [--clean]

Requires: opencv-python-headless, numpy, pillow (not project dependencies).
"""

from __future__ import annotations

import sys
from pathlib import Path

import cv2
import numpy as np

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "photos"

# name -> (source file, horizontal focus 0..1 of the crop window)
PORTRAITS: dict[str, tuple[str, float]] = {
    "oli": ("805314340_2344210976316930_264468748833272459_n.jpg", 0.5),
    # Maya & Foxy Blue: the watermark covers Maya's ear — needs the original photo.
    "hugo": ("871281716_4566698173644747_4627876493202458204_n.jpg", 0.5),
    "snow": ("875197608_1112958575050986_7333518916759254648_n.jpg", 0.7),
    "santos": ("881717222_1114174931533690_1971350542033166378_n.jpg", 0.45),
    "tedy": ("884930174_1446551123473542_6104108614676713829_n.jpg", 0.5),
    "budy": ("925679609_1577853694375571_3263083751545391478_n.jpg", 0.5),
    "pipo": ("925947740_1142482895193651_5622056661372936689_n.jpg", 0.5),
    "benito": ("926078295_2902924753424412_5956000115344094182_n.jpg", 0.4),
    "kiki": ("926368224_1166922492800327_7182532045140475667_n.jpg", 0.5),
    "kony": ("929519354_1671255687959325_1397728729420319227_n.jpg", 0.55),
    "toby": ("929542498_2038572633498980_7513259158802011785_n.jpg", 0.75),
    "pom": ("930088668_1741313444287907_4687081854696343727_n.jpg", 0.45),
    "lily": ("930663769_1847024699870624_3605053506863561933_n.jpg", 0.5),
    "cherry": ("931938185_4481108825488715_7219582489590675890_n.jpg", 0.5),
    "mila": ("933676689_1655425469613972_8391868610970416832_n.jpg", 0.55),
}

# Other supplied images: (source file, crop box x0, y0, x1, y1 or None for full frame).
# The pet photos and certificates are cut out of Melinda's social-media graphics.
EXTRAS: dict[str, tuple[str, tuple[int, int, int, int] | None]] = {
    "melinda": ("Melinda.jpg", (0, 120, 1440, 1920)),
    # Foxy Blue alone: the right half of the Maya & Foxy Blue photo, clear of both overlays.
    "foxy-blue": ("849161211_1628059622668416_8884764245558118276_n.jpg", (700, 170, 1440, 1095)),
    "grom": ("Grom od melinde.jpg", (360, 640, 960, 1240)),
    "loki": ("Loki od melinde.jpg", (420, 620, 990, 1190)),
    "mica": ("Mica od melinde.jpg", (420, 640, 990, 1210)),
    "certifikat-hit-dog": ("Certifikat.jpg", (292, 600, 798, 1280)),
    "certifikat-veterina": ("Certifikat 2.jpg", (292, 600, 798, 1280)),
}

# Geometry measured on the 1440x1800 exports; scaled for other sizes.
REF_W = 1440
LOGO_BOX = (60, 80, 310, 330)  # x0, y0, x1, y1 around the round watermark
TAB_TOP = 1500  # first row of the magenta name tab
MASK_REFERENCE = "hugo"  # plain wall behind the watermark
# Per-image bottom edge (reference px) where something else must be trimmed.
BOTTOM = {"mila": 1440}


def logo_mask(src: Path) -> np.ndarray:
    """Exact shape of the watermark, taken from a photo where it sits on a plain wall.

    The watermark is placed identically on every export, so one template mask
    fits all of them. Only the logo strokes are healed; fur, leashes or furniture
    next to the logo are left untouched.
    """
    ref = cv2.imread(str(src / PORTRAITS[MASK_REFERENCE][0]), cv2.IMREAD_COLOR)
    x0, y0, x1, y1 = LOGO_BOX
    region = ref[y0:y1, x0:x1]
    bg = cv2.medianBlur(region, 41)
    diff = cv2.absdiff(region, bg).max(axis=2)
    mask = (diff > 14).astype(np.uint8) * 255
    return cv2.dilate(mask, np.ones((3, 3), np.uint8), iterations=2)


def remove_watermark(img: np.ndarray, s: float, mask: np.ndarray) -> np.ndarray:
    x0, y0, x1, y1 = (int(round(v * s)) for v in LOGO_BOX)
    region = img[y0:y1, x0:x1]
    m = cv2.resize(mask, (x1 - x0, y1 - y0), interpolation=cv2.INTER_NEAREST)
    healed = cv2.inpaint(region, m, max(3, int(6 * s)), cv2.INPAINT_TELEA)
    out = img.copy()
    out[y0:y1, x0:x1] = healed
    return out


def crop_portrait(img: np.ndarray, s: float, name: str, focus: float, clean: bool) -> np.ndarray:
    h, w = img.shape[:2]
    bottom = h if clean else int(BOTTOM.get(name, TAB_TOP) * s)
    cw = int(round(bottom * 4 / 5))
    if cw > w:  # never upscale: fall back to full width, shorter height
        cw = w
        bottom = int(round(w * 5 / 4))
    x = int(round((w - cw) * focus))
    return img[0:bottom, x : x + cw]


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    clean = "--clean" in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    mask = None if clean else logo_mask(src)
    for name, (file, focus) in PORTRAITS.items():
        path = src / file
        img = cv2.imread(str(path), cv2.IMREAD_COLOR)
        if img is None:
            print(f"skip {name}: {path} not found")
            continue
        s = img.shape[1] / REF_W
        if not clean:
            img = remove_watermark(img, s, mask)
        img = crop_portrait(img, s, name, focus, clean)
        # cv2.imwrite writes no EXIF, so metadata is stripped by construction.
        cv2.imwrite(str(OUT / f"{name}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
        print(f"{name}: {img.shape[1]}x{img.shape[0]}")
    for name, (file, box) in EXTRAS.items():
        img = cv2.imread(str(src / file), cv2.IMREAD_COLOR)
        if img is None:
            print(f"skip {name}: {file} not found")
            continue
        if box:
            x0, y0, x1, y1 = box
            img = img[y0:y1, x0:x1]
        cv2.imwrite(str(OUT / f"{name}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 92])
        print(f"{name}: {img.shape[1]}x{img.shape[0]}")


if __name__ == "__main__":
    main()
