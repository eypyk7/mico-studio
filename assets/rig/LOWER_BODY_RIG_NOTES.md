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
