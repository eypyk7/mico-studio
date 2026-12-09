# MİÇO rig artwork audit — 2026-12-09

The rig work is isolated on branch `mico-rig-v2`. The deployed `main` branch remains unchanged.

## Source artwork

Two 1536×1024 character sheets are available:
- `a_clean_transparent_background_character_sprite_s.png`: expression, face, hand, sleeve, trouser and shoe atlas on a brown background.
- `a_clean_high_quality_graphic_art_asset_sheet_on_a.png`: labeled rig-part sheet on a light background. This sheet provides clear component groupings and is the preferred source for the first extraction pass.

## First extraction pass

A local extraction pass created 17 candidate transparent PNGs and a contact sheet:
- head_normal, hair, ear_left
- torso
- arm_upper_left, arm_lower_left, arm_upper_right, arm_lower_right
- hand_left, hand_right
- leg_upper_left, leg_lower_left, leg_upper_right, leg_lower_right
- shoe_left, shoe_right

The torso, hair, sleeves, trouser-leg pieces and shoes look usable as candidate crops at contact-sheet scale. The hands still contain white card remnants, the right ear crop did not produce a useful visible cutout, and some cutout edges need cleanup. These are not yet rig-ready.

## Next asset work

1. Improve the hand and ear masks and re-check edges at full resolution.
2. Build aligned 540×960 layers with the intended character proportions and original neutral pose.
3. Define joint pivots for shoulders, elbows, wrists, hips, knees and ankles.
4. Render a stacked neutral-pose preview and inspect seams.
5. Only after that, adapt the rig renderer and connect it to the app.

## Integration rule

Do not connect incomplete crops to `mico-rig.js` or change the deployed `index.html` until the aligned neutral-pose preview passes visual review.
