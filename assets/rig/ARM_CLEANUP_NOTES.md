# Arm and hand cleanup — first pass

Created a local cleanup package `mico-arm-cleanup-v1.zip` containing cleaned PNG candidates for:
- arm_upper_left
- arm_lower_left
- arm_upper_right
- arm_lower_right
- hand_left
- hand_right

The cleanup pass removes pale neutral card pixels while preserving saturated fabric and skin. It improves the white background remnants but does not solve joint alignment. The hand-left crop still has a tiny stray line and should be refined before use.

## Visual assessment
- Sleeve crops are isolated with transparent backgrounds.
- Skin cuffs remain visible at the sleeve ends.
- Hand crops are more usable than the previous versions, but still require a final artifact cleanup.
- The sleeve crops are posed as fixed bent segments; they are not interchangeable full arm drawings.

## Next
Use the cuffs as wrist/elbow landmarks only after confirming which crop is upper vs lower arm against the source atlas. Then align shoulder, elbow and wrist pivots on the common 540×960 canvas. Do not integrate these candidates into the app yet.
