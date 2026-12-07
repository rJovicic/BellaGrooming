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
  python3 scripts/prepare-photos.py --originals <icloud-dir>

--originals (current pipeline, Dec 2026): the owner's own camera originals
(iCloud export, 9:16, no watermark, no name tab). Each named dog is cropped
to a 3:4 master from a hand-set box around the whole dog. Nothing is painted,
retouched or colour-graded; only cropping, auto-orientation and re-encoding.
The 3:4 masters are taller than every slot on the page, so each slot's own
CSS aspect-ratio + object-position picks the final framing.
See docs/PHOTO-INVENTORY.md for which archive file is which dog.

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


# name -> (original file in the iCloud export, crop width as a share of the
# photo's width, crop centre x, crop centre y — both 0..1 of the photo).
# Names are confirmed by matching each original to the salon's own named post.
ORIGINALS: dict[str, tuple[str, float, float, float]] = {
    "cherry": ("6629bc20-d536-4330-8e26-b71669051037.jpg", 1.0, 0.5, 0.56),
    "kiki": ("47bba648-9033-4144-9701-ef46b3b230bd.jpg", 1.0, 0.5, 0.57),
    "mila": ("d8fa2e47-beab-460d-9a3e-d8c969af30da.jpg", 1.0, 0.5, 0.42),
    "benito": ("53633535-7635-41e6-8f6a-8a03d065b758.jpg", 1.0, 0.5, 0.53),
    "hugo": ("e5db3d51-dae9-48f8-9970-b9ae0301b2d1.jpg", 1.0, 0.5, 0.49),
    "kony": ("460fc64d-ca13-48a4-a8d8-0152939c6dfb.jpg", 0.8, 0.58, 0.5),
    "santos": ("b41120bc-1fb9-4525-9115-1848050c9b10.jpg", 0.95, 0.45, 0.44),
    "lily": ("dd1acfb0-32b0-4c8f-afeb-8f3667888118.jpg", 0.9, 0.55, 0.42),
    "pom": ("5b844363-fef1-4597-8c0f-3969e71da877.jpg", 1.0, 0.5, 0.48),
    "tedy": ("344f3793-1c73-4ca4-b260-02f6a437b2f3.jpg", 0.85, 0.5, 0.5),
    "budy": ("30001f2c-6210-46fd-aba7-d81d798674c0.jpg", 1.0, 0.5, 0.5),
    "snow": ("10fc70dc-2908-4f6f-b8fa-a1220ca6cbb3.jpg", 1.0, 0.5, 0.44),
    "oli": ("04579144-801c-48bd-9ccd-9d9429f12081.jpg", 1.0, 0.5, 0.5),
    "toby": ("9986c80a-fe84-4b1e-9ac6-b28eb49e4f41.jpg", 1.0, 0.5, 0.47),
    "pipo": ("1efcbcbf-6b8b-4b70-8d93-9b7f9b61982e.jpg", 0.85, 0.55, 0.52),
    # Foxy Blue is the right-hand dog of a two-dog photo.
    "foxy-blue": ("f26e0156-a0e2-44a9-8f66-4b1041da4555.jpg", 0.52, 0.74, 0.56),
}
ORIGINAL_RATIO = 3 / 4  # width / height of the masters


def crop_original(img: np.ndarray, wf: float, cx: float, cy: float) -> np.ndarray:
    h, w = img.shape[:2]
    cw = int(round(w * wf))
    ch = int(round(cw / ORIGINAL_RATIO))
    if ch > h:
        ch = h
        cw = int(round(h * ORIGINAL_RATIO))
    x = min(max(int(round(w * cx - cw / 2)), 0), w - cw)
    y = min(max(int(round(h * cy - ch / 2)), 0), h - ch)
    return img[y : y + ch, x : x + cw]


def run_originals(src: Path) -> None:
    for name, (file, wf, cx, cy) in ORIGINALS.items():
        img = cv2.imread(str(src / file), cv2.IMREAD_COLOR)  # applies EXIF orientation
        if img is None:
            print(f"skip {name}: {file} not found")
            continue
        img = crop_original(img, wf, cx, cy)
        # cv2.imwrite writes no EXIF, so metadata (incl. GPS) is stripped by construction.
        cv2.imwrite(str(OUT / f"{name}.jpg"), img, [cv2.IMWRITE_JPEG_QUALITY, 90])
        print(f"{name}: {img.shape[1]}x{img.shape[0]}")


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
    OUT.mkdir(parents=True, exist_ok=True)
    if sys.argv[1] == "--originals":
        run_originals(Path(sys.argv[2]))
        return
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
