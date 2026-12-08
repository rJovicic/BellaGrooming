#!/usr/bin/env python3
"""
Lab only: prepare the extra photographs for the redesign prototype from the owner's archive.

    python3 scripts/lab-photos.py --originals "<folder with the 235 archive JPGs>"

Same rules as the site: no retouching, no AI, no colour change. The photograph is only resized
(long edge <= 1600 px, uncut: the layout crops with CSS), re-encoded at q90 and stripped of EXIF/GPS.
P### is the position in the alphabetical file list, as in docs/PHOTO-INVENTORY.md.
"""
import argparse
import os

from PIL import Image, ImageOps

PICKS = {
    # Services
    165: "svc-cut",  # tall sculpted poodle
    217: "svc-bath",  # white samoyed, fresh from bath and blow-dry
    128: "svc-paws",  # bichon, paws forward over the table edge
    177: "svc-cat",  # tabby cat on the table
    # About / Melinda
    36: "about-hug",  # Melinda holding a ginger curly dog
    # Booking
    110: "booking-pom",  # Melinda and a pomeranian with a pink bow
    # Salon
    103: "salon-neon",  # the neon Bella sign
    134: "salon-arch",  # round table, stone arch, steel bath
    187: "salon-sofa",  # dog on the green sofa, Bella door behind
}

ap = argparse.ArgumentParser()
ap.add_argument("--originals", required=True)
ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "..", "src", "lab", "photos"))
a = ap.parse_args()
files = sorted(os.listdir(a.originals))
assert len(files) == 235, f"expected 235 files, got {len(files)}"
os.makedirs(a.out, exist_ok=True)
for n, name in PICKS.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(a.originals, files[n - 1]))).convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS)
    path = os.path.join(a.out, f"{name}.jpg")
    im.save(path, "JPEG", quality=90, optimize=True, progressive=True)  # no exif= argument: stripped
    print(f"P{n:03d} -> {name}.jpg {im.size} {os.path.getsize(path)//1024} KB")
