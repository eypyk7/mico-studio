# Rig preview v2

Open `preview-v2.html` from a local static server or GitHub Pages after placing these eight aligned transparent 540×960 PNGs in `assets/rig/aligned-v2/`:

- head_normal.png
- torso.png
- leg_upper_left.png
- leg_upper_right.png
- leg_lower_left.png
- leg_lower_right.png
- shoe_left.png
- shoe_right.png

The preview imports `mico-lowerbody-rig.js` and provides idle, walk, bounce and dance controls. It intentionally does not animate the arms because the torso artwork contains the folded arms.

Current pivots are provisional and must be calibrated against the actual PNGs. The preview does not change `index.html` or the live app.
