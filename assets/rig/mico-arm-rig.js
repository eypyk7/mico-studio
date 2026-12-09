/**
 * MİÇO Studio — articulated two-segment arm prototype.
 *
 * Expects transparent PNG crops (upper/lower sleeve + hand) and draws them
 * around configurable shoulder/elbow/wrist pivots on the 540x960 stage.
 * This is intentionally isolated from index.html until placement is approved.
 */
export class MicoArmRig {
  constructor(ctx, options = {}) {
    this.ctx = ctx;
    this.assets = {};
    this.ready = false;
    this.basePath = options.basePath ?? "./arm-parts/";
    this.anchors = {
      left:  { shoulder: [174, 365], elbow: [130, 438], wrist: [112, 505], hand: [104, 520] },
      right: { shoulder: [366, 365], elbow: [410, 438], wrist: [428, 505], hand: [436, 520] },
      ...(options.anchors ?? {})
    };
    this.pose = { left: { shoulder: 0, elbow: 0, wrist: 0 }, right: { shoulder: 0, elbow: 0, wrist: 0 } };
    this.assetNames = [
      "arm_upper_left", "arm_lower_left", "hand_left",
      "arm_upper_right", "arm_lower_right", "hand_right"
    ];
  }

  async load() {
    const loaded = await Promise.all(this.assetNames.map(name => new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve([name, image]);
      image.onerror = () => resolve([name, null]);
      image.src = this.basePath + name + ".png";
    })));
    this.assets = Object.fromEntries(loaded);
    this.ready = loaded.every(([, image]) => image instanceof HTMLImageElement);
    return this.ready;
  }

  setPose(side, { shoulder = 0, elbow = 0, wrist = 0 } = {}) {
    if (!["left", "right"].includes(side)) throw new Error("side must be left or right");
    this.pose[side] = { shoulder, elbow, wrist };
  }

  setWave(amount = 1, timeMs = 0) {
    const swing = Math.sin(timeMs / 210) * 0.42 * amount;
    this.setPose("left", { shoulder: -0.12, elbow: -0.55 - swing, wrist: Math.sin(timeMs / 120) * 0.18 * amount });
    this.setPose("right", { shoulder: 0.08, elbow: 0.08, wrist: 0 });
  }

  setIdle(timeMs = 0, amount = 1) {
    const breathe = Math.sin(timeMs / 850) * 0.025 * amount;
    this.setPose("left", { shoulder: -0.04 + breathe, elbow: -0.08, wrist: 0 });
    this.setPose("right", { shoulder: 0.04 - breathe, elbow: 0.08, wrist: 0 });
  }

  draw(side, pose = this.pose[side]) {
    if (!this.ready || !["left", "right"].includes(side)) return;
    const ctx = this.ctx;
    const a = this.anchors[side];
    const isLeft = side === "left";
    const upper = this.assets[`arm_upper_${side}`];
    const lower = this.assets[`arm_lower_${side}`];
    const hand = this.assets[`hand_${side}`];
    const direction = isLeft ? -1 : 1;
    const upperAngle = pose.shoulder ?? 0;
    const lowerAngle = upperAngle + (pose.elbow ?? 0);
    const wristAngle = lowerAngle + (pose.wrist ?? 0);

    // Crops are drawn from their proximal edge. The local pivots below are
    // deliberately configurable because the source crops are not yet aligned.
    this.#segment(upper, a.shoulder, upperAngle, isLeft ? [upper.width * 0.78, 8] : [upper.width * 0.22, 8], direction);
    const elbow = this.#joint(a.shoulder, a.elbow, upperAngle, direction);
    this.#segment(lower, elbow, lowerAngle, isLeft ? [lower.width * 0.78, 7] : [lower.width * 0.22, 7], direction);
    const wrist = this.#joint(elbow, a.wrist, lowerAngle, direction);
    this.#segment(hand, wrist, wristAngle, isLeft ? [hand.width * 0.78, 12] : [hand.width * 0.22, 12], direction);
  }

  drawAll() {
    this.draw("left");
    this.draw("right");
  }

  #segment(image, pivot, angle, localPivot, direction) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(pivot[0], pivot[1]);
    ctx.rotate(angle);
    ctx.scale(direction, 1);
    ctx.drawImage(image, -localPivot[0], -localPivot[1]);
    ctx.restore();
  }

  #joint(from, to, angle, direction) {
    // Preserve the calibrated neutral joint as the base; add the rotation delta.
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [from[0] + dx * c - dy * s * direction, from[1] + dx * s * direction + dy * c];
  }
}
