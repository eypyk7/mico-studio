/**
 * MİÇO Studio — 2D cut-out character rig
 * Requires transparent PNG body-part layers in assets/rig/.
 * This module is intentionally isolated until the artwork layers are ready.
 */
export class MicoRig {
  constructor(ctx, basePath = './assets/rig/') {
    this.ctx = ctx;
    this.basePath = basePath;
    this.parts = {};
    this.ready = false;
    this.names = [
      'torso', 'head', 'arm_back', 'arm_front',
      'hand_back', 'hand_front', 'leg_back', 'leg_front',
      'shoe_back', 'shoe_front'
    ];
    this.pivots = {
      torso: [270, 520],
      head: [270, 305],
      arm_back: [190, 430],
      arm_front: [350, 430],
      hand_back: [155, 610],
      hand_front: [385, 610],
      leg_back: [225, 700],
      leg_front: [315, 700],
      shoe_back: [220, 865],
      shoe_front: [320, 865]
    };
  }

  async load() {
    const loaded = await Promise.all(this.names.map(name => new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve([name, image]);
      image.onerror = () => resolve([name, null]);
      image.src = this.basePath + name + '.png';
    })));
    this.parts = Object.fromEntries(loaded.filter(([, image]) => image));
    this.ready = this.names.every(name => !!this.parts[name]);
    return this.ready;
  }

  drawPart(name, angle = 0, offsetX = 0, offsetY = 0) {
    const image = this.parts[name];
    if (!image) return;
    const [px, py] = this.pivots[name];
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(px + offsetX, py + offsetY);
    ctx.rotate(angle);
    ctx.drawImage(image, -px, -py);
    ctx.restore();
  }

  draw(timeMs, motion = 'idle', intensity = 0.65) {
    if (!this.ready) return false;
    const t = timeMs / 1000;
    const k = Math.max(0, Math.min(1, intensity));
    const swing = Math.sin(t * Math.PI * 2);
    const gait = Math.sin(t * Math.PI * 4);
    const pose = {
      head: 0, arm_back: 0, arm_front: 0,
      hand_back: 0, hand_front: 0,
      leg_back: 0, leg_front: 0,
      shoe_back: 0, shoe_front: 0,
      torsoY: 0, torsoTilt: 0
    };

    if (motion === 'walk') {
      pose.leg_back = gait * 0.48 * k;
      pose.leg_front = -gait * 0.48 * k;
      pose.shoe_back = -pose.leg_back * 0.45;
      pose.shoe_front = -pose.leg_front * 0.45;
      pose.arm_back = -gait * 0.32 * k;
      pose.arm_front = gait * 0.32 * k;
      pose.torsoY = -Math.abs(gait) * 8 * k;
    } else if (motion === 'wave') {
      pose.arm_front = -1.9 * k + Math.sin(t * 10) * 0.18 * k;
      pose.hand_front = Math.sin(t * 12) * 0.32 * k;
      pose.torsoTilt = -0.035 * k;
    } else if (motion === 'dance') {
      pose.arm_back = swing * 0.65 * k;
      pose.arm_front = -swing * 0.65 * k;
      pose.leg_back = -swing * 0.35 * k;
      pose.leg_front = swing * 0.35 * k;
      pose.torsoTilt = swing * 0.12 * k;
      pose.torsoY = -Math.abs(swing) * 24 * k;
      pose.head = Math.sin(t * 4) * 0.12 * k;
    } else if (motion === 'bounce') {
      pose.torsoY = -Math.abs(Math.sin(t * Math.PI * 2)) * 65 * k;
      pose.arm_back = -0.25 * k;
      pose.arm_front = 0.25 * k;
    } else if (motion === 'surprise') {
      pose.arm_back = -1.05 * k;
      pose.arm_front = 1.05 * k;
      pose.head = Math.sin(t * 2) * 0.06 * k;
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.translate(0, pose.torsoY);
    ctx.translate(270, 520);
    ctx.rotate(pose.torsoTilt);
    ctx.translate(-270, -520);
    this.drawPart('leg_back', pose.leg_back);
    this.drawPart('shoe_back', pose.shoe_back);
    this.drawPart('arm_back', pose.arm_back);
    this.drawPart('hand_back', pose.hand_back);
    this.drawPart('torso');
    this.drawPart('head', pose.head);
    this.drawPart('leg_front', pose.leg_front);
    this.drawPart('shoe_front', pose.shoe_front);
    this.drawPart('arm_front', pose.arm_front);
    this.drawPart('hand_front', pose.hand_front);
    ctx.restore();
    return true;
  }
}
