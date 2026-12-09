#!/usr/bin/env python3
"""
MİÇO Studio sprite-sheet extraction helper.

The source sheet is a labeled composite image, not a transparent sprite atlas.
This script extracts manually specified rectangles and applies GrabCut to
remove the light card background. It writes cropped RGBA PNGs and a contact
sheet for human review. It does NOT claim the resulting parts are rig-ready.

Usage:
  python tools/extract_mico_parts.py source.png output_dir

Edit RECTS below after checking the source image dimensions. Coordinates are
(x1, y1, x2, y2) in source-image pixels.
"""
from pathlib import Path
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw

# Initial rectangles for the 1536x1024 light-background component sheet.
# These are conservative crop windows; refine them before production use.
RECTS = {
    "head": (278, 25, 514, 278),
    "torso": (278, 280, 557, 638),
    "arm_upper_left": (556, 280, 737, 463),
    "arm_lower_left": (735, 280, 910, 463),
    "hand_left": (912, 280, 1047, 463),
    "arm_upper_right": (556, 463, 737, 640),
    "arm_lower_right": (735, 463, 910, 640),
    "hand_right": (912, 463, 1047, 640),
    "leg_upper_left": (280, 640, 418, 1005),
    "leg_lower_left": (418, 640, 557, 1005),
    "leg_upper_right": (557, 640, 697, 1005),
    "leg_lower_right": (697, 640, 836, 1005),
    "shoe_left": (837, 640, 946, 1005),
    "shoe_right": (947, 640, 1055, 1005),
}

def extract(src, rect):
    x1, y1, x2, y2 = rect
    crop = src[y1:y2, x1:x2].copy()
    if crop.size == 0:
        raise ValueError(f"Empty crop: {rect}")
    h, w = crop.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    # Use a narrow interior rectangle to classify the pale card background.
    inset = max(3, int(min(w, h) * 0.035))
    inner = (inset, inset, max(1, w - 2*inset), max(1, h - 2*inset))
    cv2.grabCut(crop, mask, inner, bgd, fgd, 5, cv2.GC_INIT_WITH_RECT)
    alpha = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    # Keep the largest connected foreground component; labels and card borders
    # can otherwise be mistaken for foreground.
    n, labels, stats, _ = cv2.connectedComponentsWithStats((alpha > 0).astype(np.uint8), 8)
    if n > 1:
        largest = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
        alpha[labels != largest] = 0
    rgba = cv2.cvtColor(crop, cv2.COLOR_BGR2RGBA)
    rgba[:, :, 3] = alpha
    return Image.fromarray(rgba).crop(Image.fromarray(rgba).getbbox() or (0,0,w,h))

def main():
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    src_path, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)
    src = cv2.imread(str(src_path), cv2.IMREAD_COLOR)
    if src is None:
        raise SystemExit(f"Cannot read source image: {src_path}")
    if src.shape[1] != 1536 or src.shape[0] != 1024:
        print(f"Warning: expected 1536x1024, got {src.shape[1]}x{src.shape[0]}")
    thumbs = []
    for name, rect in RECTS.items():
        img = extract(src, rect)
        path = out_dir / f"{name}.png"
        img.save(path)
        thumb = img.copy()
        thumb.thumbnail((170, 170))
        thumbs.append((name, thumb.copy()))
        print(f"wrote {path} ({img.width}x{img.height})")
    sheet = Image.new("RGB", (720, ((len(thumbs)+3)//4)*220), "#242936")
    d = ImageDraw.Draw(sheet)
    for i, (name, img) in enumerate(thumbs):
        x, y = (i % 4)*180, (i // 4)*220
        sheet.paste(img, (x+(170-img.width)//2, y), img)
        d.text((x+8, y+178), name, fill="white")
    sheet.save(out_dir / "contact-sheet.jpg", quality=90)
    print("Review contact-sheet.jpg before rigging; these crops are not automatically aligned.")

if __name__ == "__main__":
    main()
