# MİÇO arm rig — V10 calibration prototype

This module adds a two-segment arm renderer with shoulder, elbow and wrist pose controls. It remains isolated from the live app.

## Calibration page

Open `arm-calibration.html` in this folder to test the six extracted arm assets. It exposes independent shoulder, elbow and wrist sliders for both arms, plus reset and a sample wave pose.

## Required assets

The page loads six transparent PNG crops from the package's `arm-parts/` folder:

- `arm_upper_left.png`, `arm_lower_left.png`, `hand_left.png`
- `arm_upper_right.png`, `arm_lower_right.png`, `hand_right.png`

## Current limitations

- The crops come from a bent-arm pose, not neutral straight limbs.
- The torso artwork still contains its original folded arms. Overlaying extracted arms on it would duplicate sleeves and hands.
- The current anchors and local pivots are provisional; the calibration page is a parts-only test, not proof of anatomically correct alignment.
- No arm motion has been integrated into the main app.

## Next required art step

Create a neutral torso with clean shoulder sockets and neutral arm segments, or carefully remove the baked arms from the torso. Then calibrate shoulder/elbow/wrist pivots against the full 540×960 composition.

The deployed `main` branch and `index.html` remain unchanged.
