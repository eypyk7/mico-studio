/**
 * MİÇO Studio — lower-body articulation prototype.
 *
 * The torso artwork contains folded arms, so arm animation is intentionally
 * disabled. This module animates separated full-canvas leg/shoe layers.
 * Every input PNG must be transparent and aligned on the same 540x960 canvas.
 */
export class MicoLowerBodyRig {
  constructor(ctx, basePath = './aligned-v2/') {
    this.ctx = ctx;
    this.basePath = basePath;
    this.names = [
      'head_normal', 'torso',
      'leg_upper_left', 'leg_upper_right',
      'leg_lower_left', 'leg_lower_right',
      'shoe_left', 'shoe_right'
    ];
    this.parts = {};
    this.ready = false;
    // Provisional neutral-pose pivots in 540x960 canvas coordinates.
    this.joints = {
      leftHip: [199, 485], rightHip: [339, 485],
      leftKnee: [199, 660], rightKnee: [339, 660],
      leftAnkle: [199, 825], rightAnkle: [339, 825]
    };
  }

  async load() {
    const entries = await Promise.all(this.names.map(name => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve([name, img]);
      img.onerror = () => resolve([name, null]);
      img.src = this.basePath + name + '.png';
    })));
    this.parts = Object.fromEntries(entries.filter(([, img]) => img));
    this.ready = this.names.every(name => {
      const img = this.parts[name];
      return !!img && img.width === 540 && img.height === 960;
    });
    return this.ready;
  }

  // Draw an aligned full-canvas layer inside the current joint transform.
  drawLayer(name, originX, originY) {
    const img = this.parts[name];
    if (img) this.ctx.drawImage(img, -originX, -originY);
  }

  drawLeg(side, hipAngle, kneeAngle, ankleAngle) {
    const ctx = this.ctx;
    const left = side === 'left';
    const hip = left ? this.joints.leftHip : this.joints.rightHip;
    const knee = left ? this.joints.leftKnee : this.joints.rightKnee;
    const ankle = left ? this.joints.leftAnkle : this.joints.rightAnkle;
    const upper = left ? 'leg_upper_left' : 'leg_upper_right';
    const lower = left ? 'leg_lower_left' : 'leg_lower_right';
    const shoe = left ? 'shoe_left' : 'shoe_right';

    ctx.save();
    ctx.translate(hip[0], hip[1]);
    ctx.rotate(hipAngle);
    this.drawLayer(upper, hip[0], hip[1]);

    // The knee follows the upper-leg transform, so the chain stays connected.
    ctx.translate(knee[0] - hip[0], knee[1] - hip[1]);
    ctx.rotate(kneeAngle);
    this.drawLayer(lower, knee[0], knee[1]);

    // The ankle follows both hip and knee rotations.
    ctx.translate(ankle[0] - knee[0], ankle[1] - knee[1]);
    ctx.rotate(ankleAngle);
    this.drawLayer(shoe, ankle[0], ankle[1]);
    ctx.restore();
  }

  draw(timeMs, motion = 'idle', intensity = 0.6) {
    if (!this.ready) return false;
    const t = timeMs / 1000;
    const k = Math.max(0, Math.min(1, intensity));
    const gait = Math.sin(t * Math.PI * 2);
    let leftHip = 0, rightHip = 0, leftKnee = 0, rightKnee = 0;
    let leftAnkle = 0, rightAnkle = 0, bob = 0;

    if (motion === 'walk') {
      leftHip = gait * 0.34 * k;
      rightHip = -gait * 0.34 * k;
      leftKnee = Math.max(0, -gait) * 0.48 * k;
      rightKnee = Math.max(0, gait) * 0.48 * k;
      leftAnkle = -leftKnee * 0.35;
      rightAnkle = -rightKnee * 0.35;
      bob = -Math.abs(gait) * 5 * k;
    } else if (motion === 'bounce') {
      bob = -Math.abs(Math.sin(t * Math.PI * 2)) * 22 * k;
    } else if (motion === 'dance') {
      leftHip = Math.sin(t * Math.PI * 2) * 0.26 * k;
      rightHip = -leftHip;
      leftKnee = Math.max(0, -gait) * 0.25 * k;
      rightKnee = Math.max(0, gait) * 0.25 * k;
      bob = -Math.abs(gait) * 12 * k;
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.translate(0, bob);
    this.drawLeg('left', leftHip, leftKnee, leftAnkle);
    this.drawLeg('right', rightHip, rightKnee, rightAnkle);
    this.drawLayer('torso', 0, 0);
    this.drawLayer('head_normal', 0, 0);
    ctx.restore();
    return true;
  }
}
