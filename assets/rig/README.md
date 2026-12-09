# MİÇO Studio — Rig artwork specification

The existing deployed character is a single flattened image. It cannot be articulated cleanly as separate limbs without preparing transparent cut-out artwork. The rig loader is therefore isolated and does not replace the current preview yet.

## Required files

Place these transparent PNGs in this folder:

- torso.png
- head.png
- arm_back.png
- arm_front.png
- hand_back.png
- hand_front.png
- leg_back.png
- leg_front.png
- shoe_back.png
- shoe_front.png

## Artwork rules

- Every PNG must use the same transparent canvas: 540 × 960 px.
- Keep the character aligned to the same canvas coordinates in every layer.
- Remove the hidden/overlapping portion behind joints so the pieces rotate without visible gaps.
- Keep the head, torso, hands, shoes and limbs as separate layers.
- Do not resize or crop individual pieces after alignment.

## Loader

The module `mico-rig.js` loads these layers and supports idle, walk, wave, dance, bounce and surprise poses. It returns `false` from `draw()` until every required layer exists, allowing the current single-image renderer to remain the fallback.
