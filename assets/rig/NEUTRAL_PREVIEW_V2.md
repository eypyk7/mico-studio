# MİÇO neutral assembly preview v2

Created a corrected neutral assembly preview from the candidate source crops.

## Files in the preview package

- `mico-neutral-assembly-v2.png`: transparent assembled character.
- `preview.jpg`: dark-background visual check.
- `placement-v2.json`: exact part placement and layer order.
- Eight full-canvas 540×960 transparent PNG layers for head, torso, upper/lower trouser legs and shoes.

## Visual correction

The previous preview placed separate sleeve crops around the torso, producing detached duplicate arms. Inspection showed the torso crop already contains the character's folded arms and hands. In v2, separate arm/hand crops are intentionally excluded from the neutral assembly. The result is a much cleaner full-body silhouette.

## Limitations

This is still a neutral-pose composition, not a skeletal character rig. The arm poses are baked into the torso artwork, so arm movement requires a new source drawing with arms separated cleanly from the torso, or a dedicated set of replacement poses. Leg layer boundaries are also approximate and need seam review before motion.

## Integration

Do not connect this preview to the live app as an articulated rig. Keep the work on `mico-rig-v2` until separated arm artwork and calibrated pivots are ready.
