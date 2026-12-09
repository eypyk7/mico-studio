# MİÇO rig artwork audit — 2026-12-09

This audit compares the extracted PNG crops with the two 1536×1024 character sheets available in the working project. The rig work remains isolated on branch `mico-rig-v2`; the live `main` app is unchanged.

## Important source discovery

A higher-resolution character parts sheet is available in the working files:
- `a_clean_transparent_background_character_sprite_s.png` (1536×1024 RGBA)
- `a_clean_high_quality_graphic_art_asset_sheet_on_a.png` (1536×1024 RGBA)

Visual inspection shows the first sheet contains the most useful source material: multiple head expressions, separate upper/lower arm poses, hand poses, separate trouser-leg poses, and shoe angles. Despite its filename, its background is a brown studio-style background rather than transparent. Each component therefore needs a careful alpha mask before it can be used as a transparent rig layer.

## Current extracted-crop findings

The extracted files in `parts/` are not a complete rig and are not aligned to a common 540×960 canvas.

### Usable candidates (after cleanup and alignment)
- `torso_front.png`, `torso_back.png`: front/back torso candidates.
- `head_smile.png`, `head_angry.png`: expression/head candidates.
- `pants_back.png`: full trouser candidate.
- `shoe_left.png`, `shoe_right.png`, `shoe_side.png`: shoe candidates.
- `arm_extended.png`, `arm_left.png`: arm candidates.
- `hand_open.png`, `hand_peace.png`: hand candidates.

### Known extraction defects
- `arm_bent.png` is empty.
- `arm_right.png` contains only small stray fragments.
- `hand_thumb.png`, `leg_angle.png`, `leg_straight.png`, and `pants_front.png` contain incomplete fragments.
- `leg_bent.png` is only a partial leg fragment.
- `head_open_mouth.png` includes facial sub-parts and is not a clean complete head layer.

## Required next asset pass

1. Re-extract components directly from the 1536×1024 source sheet, not from the defective crops.
2. Create alpha masks to remove the brown/white sheet background without eating soft hair, skin, fabric, or shoe edges.
3. Build separate transparent layers for head, torso, upper/lower arms, hands, upper/lower legs, and shoes.
4. Place every layer on a shared 540×960 canvas and record shoulder, elbow, wrist, hip, knee, and ankle pivots.
5. Stack the layers in a neutral-pose preview and visually verify seams before enabling animation.

## Integration rule

The existing `mico-rig.js` expects full-canvas, aligned transparent layers. It must remain isolated until the stacked neutral pose is verified. Do not replace or alter the deployed `index.html` yet.
