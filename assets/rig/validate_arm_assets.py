#!/usr/bin/env python3
"""Validate MICO's six extracted arm PNGs and print an audit table."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent / "arm-parts"
NAMES = [
    "arm_upper_left.png", "arm_lower_left.png", "hand_left.png",
    "arm_upper_right.png", "arm_lower_right.png", "hand_right.png",
]
errors = []
print("file,width,height,alpha_bbox,opaque_pixels,transparent_pixels")
for name in NAMES:
    path = ROOT / name
    if not path.exists():
        errors.append(f"MISSING: {name}")
        continue
    with Image.open(path) as im:
        if im.format != "PNG": errors.append(f"NOT PNG: {name}")
        if im.mode != "RGBA": errors.append(f"NOT RGBA: {name} ({im.mode})")
        alpha = im.getchannel("A")
        bbox = alpha.getbbox()
        values = list(alpha.getdata())
        opaque = sum(v == 255 for v in values)
        transparent = sum(v == 0 for v in values)
        if bbox is None: errors.append(f"EMPTY: {name}")
        if transparent == 0: errors.append(f"NO TRANSPARENCY: {name}")
        print(f"{name},{im.width},{im.height},{bbox},{opaque},{transparent}")
if errors:
    print("\nFAIL")
    print("\n".join(errors))
    raise SystemExit(1)
print("\nPASS: six PNG/RGBA assets present, non-empty and contain transparency.")
print("NOTE: this checks file integrity only, not anatomical alignment or rig quality.")
