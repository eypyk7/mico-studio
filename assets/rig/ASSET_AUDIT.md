# MİÇO rig artwork audit — 2026-12-09

The rig work is isolated on branch `mico-rig-v2`. The deployed `main` branch remains unchanged.

## Source artwork and extraction

Two 1536×1024 character sheets are available. The first extraction pass produced 17 candidate transparent PNGs in the working package: head, hair, ears, torso, upper/lower arm sections, hands, upper/lower leg sections, and shoes.

At contact-sheet scale, torso, hair, sleeves, trouser sections, and shoes are usable candidates. Hands retain white card backgrounds; the right ear crop is empty. The head crop already includes hair and ears, so separate hair/ear layers must not be overlaid on it.

## Neutral assembly draft

A provisional 540×960 assembly preview has now been created outside the deployed app:
- `mico-neutral-assembly-draft.png`
- `preview.jpg`
- `placement-draft.json`

This confirms that head, torso, trouser sections and shoes can be composed into a recognizable full-body silhouette. It also reveals the current arm crops are not yet anatomically aligned: the sleeves appear as detached pieces at the sides. The preview is a placement study only, not an approved neutral pose and not a rig-ready asset set.

## Required next work

1. Rework arm crops and align shoulder/elbow/wrist positions.
2. Remove the white card backgrounds from both hand crops or replace them with clean hands from the other source sheet.
3. Fix the empty right-ear crop only if separate ears are actually needed; current head crop already contains ears.
4. Reposition and scale all parts on a common 540×960 canvas, using the full-body reference for proportions.
5. Add a neutral-pose seam check and record joint pivots.
6. Only after visual approval, adapt the rig renderer and connect it to the app.

## Integration rule

Do not connect incomplete crops to `mico-rig.js` or change the deployed `index.html` until the aligned neutral-pose preview passes visual review. The live app remains unchanged.
