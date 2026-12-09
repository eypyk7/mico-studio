# Lower-body articulation prototype

Added `mico-lowerbody-rig.js` as an isolated prototype. It animates the separated upper/lower leg and shoe layers for `walk`, `bounce`, and `dance` motions. The torso and head remain stable. Arms are intentionally not animated because the current torso layer already contains the folded arms and hands.

## Required assets
The module expects eight transparent 540×960 full-canvas PNGs in `assets/rig/aligned-v2/`: `head_normal.png`, `torso.png`, `leg_upper_left.png`, `leg_upper_right.png`, `leg_lower_left.png`, `leg_lower_right.png`, `shoe_left.png`, and `shoe_right.png`.

## Pivot status
The hip, knee, and ankle pivots in the module are approximate estimates from the v2 composition. They must be visually calibrated against the aligned PNGs before this module is connected to the app. The module is not yet integrated into `index.html`; the deployed app is unchanged.

## Known limitation
The current torso artwork has arms baked into the jacket. Independent arm gestures require new artwork with arms separated from the torso, or replacement arm poses that include the occluded torso areas.


## Joint transform correction

The renderer now applies hierarchical transforms: the knee follows the hip rotation and the ankle follows both hip and knee rotations. This avoids rotating each lower segment around a fixed world-space pivot. The pivots are still provisional and must be calibrated visually.

A validation utility was added at `tools/validate_mico_rig_assets.py`. It checks that all eight expected layers exist, are RGBA, are 540×960, and contain transparency. Passing the script is a technical check only; it does not replace visual seam/pivot review.


## Uploaded aligned layer set — local validation

An aligned eight-layer set was supplied to the working environment and passed basic checks: each PNG is 540×960, RGBA, contains transparency, and is non-empty. A neutral composite preview was generated and visually reviewed; the head, torso, two upper/lower leg chains and shoes form a coherent full-body silhouette. The torso still includes folded arms, so the current rig only targets lower-body movement.

A self-contained local test package was assembled as `mico-rig-preview-v3.zip`, including the eight PNGs, the lower-body rig module, a browser preview page, and a neutral stack image. The PNGs are present in that downloadable package but have not been committed to this repository branch. The preview has not been run in a browser yet, and the joint pivots remain provisional pending motion review.


## First motion proof — offline render

A 12-frame walking preview was rendered from the eight aligned PNG layers using the current provisional hip/knee/ankle pivot estimates. The animated proof is included in the local package as `walk-test.gif` (and `walk-frame-01.jpg`). This verifies that the layer stack can be transformed into a walking-like sequence at image level. It is not yet a browser execution of `mico-lowerbody-rig.js`, and it does not prove the pivots are anatomically calibrated; visual seam review is still required. The head and torso remain stable while the legs move. The live app and its `index.html` remain untouched.


## Visual review of walking GIF

The 12-frame, 540×960 GIF was inspected as a contact sheet. The alternating leg positions are visible and the character remains recognizable across the loop. The torso and arms remain fixed as intended. The current cycle is only a motion proof: the lower trouser sections and shoes show slight seam/overlap artifacts at some poses, and the pivots still need calibration. The GIF was generated offline from the aligned PNGs; a headless Chromium attempt did not complete reliably in this environment, so the browser preview is not marked as tested. The deployed app remains unchanged.
