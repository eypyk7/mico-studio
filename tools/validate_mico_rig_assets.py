#!/usr/bin/env python3
"""Validate MİÇO aligned rig PNG layers before enabling the browser preview.

Usage:
  python tools/validate_mico_rig_assets.py assets/rig/aligned-v2

Requires Pillow. All eight PNGs must be RGBA, 540x960, non-empty, and contain
some transparent pixels so the canvas can reveal the layers underneath.
"""
from pathlib import Path
import sys
from PIL import Image

REQUIRED = [
    "head_normal.png", "torso.png",
    "leg_upper_left.png", "leg_upper_right.png",
    "leg_lower_left.png", "leg_lower_right.png",
    "shoe_left.png", "shoe_right.png",
]

def main():
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("assets/rig/aligned-v2")
    errors = []
    print(f"Checking rig assets in: {folder}")
    for name in REQUIRED:
        path = folder / name
        if not path.exists():
            errors.append(f"MISSING  {name}")
            continue
        try:
            with Image.open(path) as image:
                image.load()
                if image.size != (540, 960):
                    errors.append(f"SIZE     {name}: {image.size}, expected (540, 960)")
                if image.mode != "RGBA":
                    errors.append(f"MODE     {name}: {image.mode}, expected RGBA")
                elif image.getchannel("A").getextrema() == (255, 255):
                    errors.append(f"ALPHA    {name}: no transparent pixels")
                elif image.getbbox() is None:
                    errors.append(f"EMPTY    {name}: image has no visible pixels")
                else:
                    print(f"OK       {name}  {image.size} {image.mode}")
        except Exception as exc:
            errors.append(f"INVALID  {name}: {exc}")
    if errors:
        print("\n".join(errors))
        print(f"\nFAIL: {len(errors)} issue(s); preview must stay disabled.")
        raise SystemExit(1)
    print("\nPASS: all required PNGs meet the basic technical checks.")
    print("Visual joint alignment still requires manual review.")

if __name__ == "__main__":
    main()
