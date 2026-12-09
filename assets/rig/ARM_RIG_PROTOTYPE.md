# MİÇO arm rig — isolated prototype

This module adds a two-segment arm renderer with shoulder, elbow and wrist pose controls. It is deliberately **not connected to the live app**.

## Required assets

Put six transparent PNG crops in an `arm-parts/` folder beside the preview page:

- `arm_upper_left.png`, `arm_lower_left.png`, `hand_left.png`
- `arm_upper_right.png`, `arm_lower_right.png`, `hand_right.png`

The current crop set is still a cleanup candidate. The sleeve sections are posed bent crops, not anatomically neutral interchangeable limbs. The shoulder/elbow/wrist anchors and local image pivots are provisional and must be calibrated against a full neutral character composite.

## API

```js
const arms = new MicoArmRig(ctx, { basePath: "./arm-parts/" });
await arms.load();
arms.setIdle(performance.now());
arms.setWave(0.8, performance.now());
arms.drawAll();
```

Angles are radians. `setPose(side, { shoulder, elbow, wrist })` allows custom keyframes. Call `drawAll()` after the torso and before any foreground elements that should cover the wrists.

## Current limitations

- The supplied crops do not include clean shoulder sockets or neutral straight arm artwork.
- Current anchors are estimates only; no claim of visual/anatomical alignment is made.
- No app integration or deployment has been performed.
