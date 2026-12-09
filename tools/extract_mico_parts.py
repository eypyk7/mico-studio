#!/usr/bin/env python3
"""Extract candidate MİÇO parts from the 1536x1024 component sheet.

Usage:
  python tools/extract_mico_parts.py source.png output_dir

The sheet is a painted brown/grey atlas, not a transparent sprite sheet.
Every output is a candidate crop only. Inspect contact-sheet.jpg and clean
edges manually before using any output in the articulated rig.
"""
from pathlib import Path
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw

# Tight source rectangles measured against the 1536x1024 atlas.
# Coordinates: x1, y1, x2, y2. These isolate useful component candidates.
RECTS = {
    "head_smile":       (18, 12, 280, 252),
    "body_full":        (0, 235, 325, 1020),
    "torso_front":      (730, 405, 950, 610),
    "torso_back":       (930, 405, 1090, 600),
    "sleeve_left":      (1090, 395, 1208, 560),
    "sleeve_center":    (1200, 395, 1335, 560),
    "sleeve_right":     (1325, 395, 1530, 565),
    "hand_fist":        (1070, 555, 1150, 655),
    "hand_open":        (1150, 555, 1235, 655),
    "hand_point":       (1230, 555, 1320, 655),
    "hand_thumb":       (1315, 555, 1405, 655),
    "hand_peace":       (1395, 555, 1528, 655),
    "pants_full":       (0, 610, 630, 925),
    "leg_straight_left":(0, 620, 115, 925),
    "leg_straight_mid": (110, 620, 235, 925),
    "leg_straight_right":(230, 620, 360, 925),
    "leg_bent":         (355, 620, 500, 925),
    "leg_angle":        (495, 620, 635, 925),
    "shoe_front_left":  (15, 875, 155, 1020),
    "shoe_front_right":(150, 875, 330, 1020),
    "shoe_alt_left":    (630, 835, 755, 1020),
    "shoe_alt_right":   (755, 835, 890, 1020),
}

def cutout(src, rect):
    x1, y1, x2, y2 = rect
    crop = src[y1:y2, x1:x2].copy()
    h, w = crop.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    # Leave a small border around the subject; GrabCut estimates foreground.
    inset = max(2, int(min(w, h) * 0.025))
    rect_gc = (inset, inset, max(1, w - 2*inset), max(1, h - 2*inset))
    cv2.grabCut(crop, mask, rect_gc, bgd, fgd, 7, cv2.GC_INIT_WITH_RECT)
    alpha = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    # Remove isolated background flecks while preserving disconnected fingers.
    n, labels, stats, _ = cv2.connectedComponentsWithStats((alpha > 0).astype(np.uint8), 8)
    if n > 1:
        keep = np.zeros_like(alpha)
        areas = sorted(stats[1:, cv2.CC_STAT_AREA], reverse=True)
        threshold = max(20, int(areas[0] * 0.012)) if areas else 20
        for label in range(1, n):
            if stats[label, cv2.CC_STAT_AREA] >= threshold:
                keep[labels == label] = 255
        alpha = keep
    rgba = cv2.cvtColor(crop, cv2.COLOR_BGR2RGBA)
    rgba[:, :, 3] = alpha
    image = Image.fromarray(rgba)
    bbox = image.getbbox()
    return image.crop(bbox) if bbox else image

def main():
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    source, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    src = cv2.imread(str(source), cv2.IMREAD_COLOR)
    if src is None:
        raise SystemExit(f"Cannot open {source}")
    if src.shape[1] != 1536 or src.shape[0] != 1024:
        raise SystemExit(f"Expected 1536x1024 source, got {src.shape[1]}x{src.shape[0]}")
    thumbs = []
    for name, rect in RECTS.items():
        part = cutout(src, rect)
        part.save(out / f"{name}.png")
        thumb = part.copy()
        thumb.thumbnail((150, 150))
        thumbs.append((name, thumb))
    cols, cell_w, cell_h = 4, 190, 190
    sheet = Image.new("RGB", (cols*cell_w, ((len(thumbs)+cols-1)//cols)*cell_h), "#242936")
    draw = ImageDraw.Draw(sheet)
    for i, (name, thumb) in enumerate(thumbs):
        x, y = (i % cols)*cell_w, (i // cols)*cell_h
        sheet.paste(thumb, (x+(150-thumb.width)//2+20, y+5), thumb)
        draw.text((x+8, y+160), name, fill="white")
    sheet.save(out / "contact-sheet.jpg", quality=92)
    print(f"Created {len(thumbs)} candidate crops in {out}. Review before rig integration.")

if __name__ == "__main__":
    main()
