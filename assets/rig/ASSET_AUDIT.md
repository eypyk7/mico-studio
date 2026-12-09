# MİÇO rig artwork audit — 2026-12-09

This audit was made from the extracted PNGs in the current rig artwork package. It is intentionally separate from the live app.

## Result

The extracted files are not yet suitable as a complete articulated rig. Do not connect them to `index.html` as if they were aligned full-canvas layers.

### Usable candidates (after alignment/cleanup)
- `torso_front.png`: front torso and jacket, cropped.
- `torso_back.png`: back torso, cropped.
- `head_smile.png`: smiling head, cropped.
- `head_angry.png`: alternate head/expression, cropped.
- `head_open_mouth.png`: partial face/expression elements; not a complete replacement head.
- `pants_back.png`: full pants candidate, cropped.
- `shoe_left.png`, `shoe_right.png`, `shoe_side.png`: shoe candidates.
- `arm_extended.png`, `arm_left.png`: arm candidates, cropped.
- `hand_open.png`, `hand_peace.png`: hand candidates.

### Known extraction defects
- `arm_bent.png` is fully transparent/empty.
- `arm_right.png` contains only tiny stray fragments.
- `hand_thumb.png`, `leg_angle.png`, `leg_straight.png`, and `pants_front.png` contain only small fragments rather than complete body parts.
- `leg_bent.png` contains a partial leg fragment, not a complete leg layer.
- `head_open_mouth.png` and `head_angry.png` contain separated facial fragments in addition to the head crop.

## Required artwork work before rig integration

1. Re-extract the missing arm and leg artwork from the original high-resolution character sheet (not from these defective crops).
2. Create a clean transparent PNG for each required layer: head, torso, upper/lower arms, hands, upper/lower legs, and shoes.
3. Place each layer on the same 540×960 transparent canvas, preserving the original character's scale and position.
4. Mark shoulder, elbow, wrist, hip, knee, and ankle pivots in that shared coordinate space.
5. Preview all layers stacked in the neutral pose before enabling animation.

## Integration rule

The existing `mico-rig.js` expects full-canvas, aligned transparent layers. Until the above checks pass, keep it isolated and leave the currently deployed `index.html` unchanged. This avoids a broken or visibly misassembled character in the live app.
