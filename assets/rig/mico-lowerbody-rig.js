/**
 * MİÇO Studio — lower-body articulation prototype.
 *
 * This is a safer first animation stage: the torso artwork contains folded
 * arms, so arm animation is intentionally disabled. The module animates the
 * separated legs and shoes while keeping the torso/head stable.
 *
 * Required aligned transparent 540x960 PNGs in assets/rig/aligned-v2/:
 * head_normal, torso, leg_upper_left, leg_upper_right,
 * leg_lower_left, leg_lower_right, shoe_left, shoe_right.
 */
export class MicoLowerBodyRig {
  constructor(ctx, basePath = './assets/rig/aligned-v2/') {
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
    // Approximate pivots from the v2 neutral assembly; refine after seam review.
    this.pivots = {
      leg_upper_left: [199, 485],
      leg_upper_right: [339, 485],
      leg_lower_left: [199, 660],
      leg_lower_right: [339, 660],
      shoe_left: [199, 825],
      shoe_right: [339, 825]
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
    this.ready = this.names.every(name => !!this.parts[name]);
    return this.ready;
  }

  part(name, angle = 0, dx = 0, dy = 0) {
    const img = this.parts[name];
    if (!img) return;
    const [px, py] = this.pivots[name] || [270, 480];
    this.ctx.save();
    this.ctx.translate(px + dx, py + dy);
    this.ctx.rotate(angle);
    this.ctx.drawImage(img, -px, -py);
    this.ctx.restore();
  }

  draw(timeMs, motion = 'idle', intensity = 0.6) {
    if (!this.ready) return false;
    const t = timeMs / 1000;
    const k = Math.max(0, Math.min(1, intensity));
    const gait = Math.sin(t * Math.PI * 2);
    const walk = motion === 'walk' ? gait : 0;
    const bounce = motion === 'bounce' ? Math.abs(Math.sin(t * Math.PI * 2)) : 0;
    const dance = motion === 'dance' ? Math.sin(t * Math.PI * 2) : 0;

    // Back leg first, then front leg, then torso and head.
    const leftHip = (walk * 0.34 + dance * 0.26) * k;
    const rightHip = (-walk * 0.34 - dance * 0.26) * k;
    const leftKnee = Math.max(0, -walk) * 0.48 * k;
    const rightKnee = Math.max(0, walk) * 0.48 * k;
    const leftAnkle = -leftKnee * 0.35;
    const rightAnkle = -rightKnee * 0.35;
    const bob = -bounce * 22 * k - Math.abs(walk) * 5 * k;

    this.ctx.save();
    this.ctx.translate(0, bob);
    this.part('leg_upper_left', leftHip);
    this.part('leg_lower_left', leftHip + leftKnee);
    this.part('shoe_left', leftHip + leftKnee + leftAnkle);
    this.part('leg_upper_right', rightHip);
    this.part('leg_lower_right', rightHip + rightKnee);
    this.part('shoe_right', rightHip + rightKnee + rightAnkle);
    this.part('torso');
    this.part('head_normal');
    this.ctx.restore();
    return true;
  }
}
