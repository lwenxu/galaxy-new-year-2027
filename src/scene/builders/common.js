/**
 * 3D 粒子建筑与特效共享几何构建工具库
 * 约定世界坐标系（默认相机在 -Z 朝向 +Z 观察原点）：
 * - +X = 屏幕左侧，-X = 屏幕右侧
 * - -Z = 前景（靠近镜头），+Z = 背景（远离镜头）
 * - +Y = 垂直向上
 */

export const TAU = Math.PI * 2;

export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export const smooth = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

export const lerp = (a, b, t) => a + (b - a) * t;

/** 确定性伪随机数生成器（xorshift32 + Box-Muller 正态分布） */
export class RNG {
  constructor(seed = 2027) {
    this.s = seed | 0 || 1;
  }
  rand() {
    let x = this.s;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.s = x;
    return (x >>> 0) / 4294967296;
  }
  between(a, b) {
    return a + (b - a) * this.rand();
  }
  int(n) {
    return Math.floor(this.rand() * n);
  }
  normal(mean = 0, std = 1) {
    const u1 = Math.max(1e-7, this.rand());
    const u2 = this.rand();
    return mean + std * Math.sqrt(-2 * Math.log(u1)) * Math.cos(TAU * u2);
  }
  pick(arr, weights) {
    if (!weights) return arr[this.int(arr.length)];
    let r = this.rand();
    for (let i = 0; i < arr.length; i++) {
      r -= weights[i];
      if (r <= 0) return arr[i];
    }
    return arr[arr.length - 1];
  }
}

/** 创建结构化粒子收集器（统一处理散落星云坐标、自定义建筑色与 GPU 动画参数） */
export function createParticleEmitter(qualityScale, seed = 2027) {
  const rng = new RNG(seed);
  const extra = new RNG(seed + 8200000);
  const positions = [];
  const scatterPositions = [];
  const colorSpecs = [];
  const customColors = [];
  const anims = [];
  const sizes = [];
  const phases = [];
  const kinds = [];
  const speeds = [];

  const n = (base) => Math.max(1, Math.round(base * qualityScale));

  const makeScatter = (tx, ty, tz, kind, rGen) => {
    if (kind === 4 || kind === 5 || kind === 12) {
      return [tx, ty, tz];
    }
    const angle = Math.atan2(tz, tx) + rGen.normal(0, 0.72) + ty * 0.22;
    const baseR =
      kind === 0 || kind === 13 || kind === 14
        ? rGen.between(7.0, 20.5)
        : rGen.between(3.8, 15.2);
    const phi = rGen.between(-0.68, 0.78);
    const sy = 5.0 + Math.sin(phi) * baseR * 0.68 + rGen.normal(0, 0.45);
    const horiz = Math.cos(phi) * baseR;
    return [horiz * Math.cos(angle), sy, horiz * Math.sin(angle)];
  };

  /**
   * 发射单颗粒子
   * @param {number} x,y,z 建筑态世界坐标
   * @param {number} role 主题色板索引 0..4
   * @param {number} gain 亮度增益
   * @param {number} blend 混金权重 0..1
   * @param {number} size 粒子世界半径
   * @param {number} kind 粒子类别（0底盘 1主体面 2主体亮棱 3暖光内芯 4背景星 5升腾碎金 6核心光晕 7闪星 8风摆 10十字星芒 11琉璃珠 12前景柔焦 13/14外环星尘）
   * @param {object} [opts]
   * @param {number} [opts.speed=0]
   * @param {number[]} [opts.rgb] 可选专属 HDR 建筑色 [r,g,b]
   * @param {number} [opts.mix=0] 专属建筑色权重 (0=纯跟随主题色板, 0.75=保留标志性色彩且随主题微调)
   * @param {number[]} [opts.anim] GPU 动画四元组 [animType, p1, p2, p3]
   * @param {number} [opts.phase] 自定义相位
   * @param {RNG} [opts.rGen]
   */
  const add = (x, y, z, role, gain, blend, size, kind, opts = {}) => {
    const rGen = opts.rGen || rng;
    const speed = opts.speed ?? 0;
    const rgb = opts.rgb;
    const mixW = rgb ? (opts.mix ?? 0.74) : 0;
    const anim = opts.anim;

    positions.push(x, y, z);
    const [sx, sy, sz] = makeScatter(x, y, z, kind, rGen);
    scatterPositions.push(sx, sy, sz);
    colorSpecs.push(role, gain, blend);
    customColors.push(rgb ? rgb[0] : 0, rgb ? rgb[1] : 0, rgb ? rgb[2] : 0, mixW);
    anims.push(anim ? anim[0] : 0, anim ? anim[1] : 0, anim ? anim[2] : 0, anim ? anim[3] : 0);
    sizes.push(size);
    phases.push(opts.phase !== undefined ? opts.phase : rGen.between(0, TAU));
    kinds.push(kind);
    speeds.push(speed);
  };

  /** 沿线段采样清晰建筑亮棱 */
  const addSegment = (p0, p1, count, style) => {
    const c = Math.max(1, count);
    const jitter = style.jitter ?? 0.018;
    for (let i = 0; i < c; i++) {
      const t = (i + rng.rand() * 0.85) / c;
      const x = lerp(p0[0], p1[0], t) + rng.normal(0, jitter);
      const y = lerp(p0[1], p1[1], t) + rng.normal(0, jitter);
      const z = lerp(p0[2], p1[2], t) + rng.normal(0, jitter);
      add(
        x,
        y,
        z,
        style.role ?? 0,
        rng.between(style.gainMin ?? 0.75, style.gainMax ?? 1.15),
        style.blend ?? 0.2,
        rng.between(style.sizeMin ?? 0.044, style.sizeMax ?? 0.086),
        style.kind ?? 2,
        style
      );
    }
  };

  /** 沿圆环采样 */
  const addRing = (cx, cy, cz, radius, count, style = {}) => {
    const c = Math.max(1, count);
    const jitterR = style.jitterR ?? 0.02;
    const jitterY = style.jitterY ?? 0.016;
    const aStart = style.aStart ?? 0;
    const aSpan = style.aSpan ?? TAU;
    for (let i = 0; i < c; i++) {
      const a = aStart + (aSpan * (i + rng.rand() * 0.7)) / c;
      const r = radius + rng.normal(0, jitterR);
      const y = cy + rng.normal(0, jitterY);
      add(
        cx + r * Math.cos(a),
        y,
        cz + r * Math.sin(a),
        style.role ?? 0,
        rng.between(style.gainMin ?? 0.72, style.gainMax ?? 1.15),
        style.blend ?? 0.2,
        rng.between(style.sizeMin ?? 0.045, style.sizeMax ?? 0.085),
        style.kind ?? 2,
        style
      );
    }
  };

  /** 悬挂小宫灯（朱红温暖发光灯体 + 上下鎏金盖 + 轻摇动画） */
  const addHangingLantern = (cx, cy, cz, scale, count, swayAmp = 0.08, seedPhase = rng.between(0, TAU)) => {
    const c = Math.max(14, count);
    const anim = [8, swayAmp, cy + 0.35 * scale, 0];
    // 中心炽亮朱红灯芯光珠，保证远看也能一眼辨认一串串喜庆红灯笼
    add(cx, cy, cz, 1, 1.38, 0.04, 0.24 * scale, 11, {
      rgb: [3.95, 0.65, 0.26],
      mix: 0.86,
      anim,
      phase: seedPhase,
      speed: 0.45,
    });
    for (let i = 0; i < c; i++) {
      const u = rng.rand();
      const a = rng.between(0, TAU);
      if (u < 0.74) {
        const v = rng.rand();
        const r = scale * (0.22 + 0.30 * Math.sin(Math.PI * v)) + rng.normal(0, 0.012);
        const y = cy - scale * 0.44 + v * scale * 0.88;
        const isCore = rng.rand() < 0.34;
        add(
          cx + r * Math.cos(a) * (isCore ? 0.48 : 1.0),
          y,
          cz + r * Math.sin(a) * (isCore ? 0.48 : 1.0),
          isCore ? 0 : 1,
          isCore ? rng.between(1.35, 1.85) : rng.between(1.02, 1.55),
          0.05,
          rng.between(0.062, 0.125) * clamp(scale, 0.75, 1.45),
          isCore ? 3 : 11,
          {
            rgb: isCore ? [4.15, 2.45, 0.72] : [3.85, 0.44, 0.22],
            mix: 0.84,
            anim,
            phase: seedPhase,
            speed: 0.35,
          }
        );
      } else if (u < 0.90) {
        const isTop = rng.rand() < 0.5;
        const r = scale * rng.between(0.05, 0.26);
        const y = cy + (isTop ? scale * 0.45 : -scale * 0.46);
        add(cx + r * Math.cos(a), y, cz + r * Math.sin(a), 0, rng.between(1.05, 1.40), 0.22, 0.068, 2, {
          rgb: [3.6, 2.65, 0.88],
          mix: 0.78,
          anim,
          phase: seedPhase,
        });
      } else {
        const t = rng.rand();
        const r = scale * 0.06 * (0.4 + t);
        const y = cy - scale * (0.48 + t * 0.42);
        add(cx + r * Math.cos(a), y, cz + r * Math.sin(a), 1, rng.between(0.82, 1.25), 0.15, 0.055, 8, {
          rgb: [3.6, 1.35, 0.42],
          mix: 0.78,
          anim: [8, swayAmp * 1.45, cy + 0.35 * scale, 0],
          phase: seedPhase,
        });
      }
    }
  };

  /**
   * 持续喷涌的 GPU 拖尾抛物线火树 / 非遗打铁花 / 音乐喷泉（animType = 1 / 10）
   * 每束火花由 5 节连贯拖尾粒子组成，在顶点着色器沿真实重力抛物线高速喷发，呈现绚烂连续流光火瀑！
   */
  const addFountain = (ox, oy, oz, count, opts = {}) => {
    const trailSteps = 5;
    const rayCount = Math.max(8, Math.round(count / trailSteps));
    const spreadR = opts.spreadR ?? 4.2;
    const minVy = opts.minVy ?? 5.6;
    const maxVy = opts.maxVy ?? 9.2;
    const isWater = Boolean(opts.water);
    const speedMin = opts.speedMin ?? 0.34;
    const speedMax = opts.speedMax ?? 0.58;
    const coneBias = opts.coneBias ?? 0.62;

    for (let r = 0; r < rayCount; r++) {
      const az = rng.between(0, TAU);
      const radialFrac = Math.pow(rng.rand(), coneBias);
      const vR = spreadR * (0.20 + 0.80 * radialFrac) * rng.between(0.86, 1.16);
      const vY = lerp(maxVy, minVy, radialFrac * 0.60) * rng.between(0.86, 1.14);
      const raySpeed = rng.between(speedMin, speedMax);
      const rayPhase = rng.between(0, TAU);
      const isHotRay = rng.rand() < 0.34;
      const oxJ = ox + rng.normal(0, 0.12);
      const oyJ = oy + rng.between(0, 0.14);
      const ozJ = oz + rng.normal(0, 0.12);

      for (let s = 0; s < trailSteps; s++) {
        const tailFrac = s / (trailSteps - 1); // 0=火头, 1=火尾
        const stepPhase = (rayPhase - tailFrac * 0.24 + TAU) % TAU;
        const rgb = isWater
          ? s === 0
            ? [3.65, 4.15, 4.45]
            : rng.rand() < 0.62
              ? [1.45, 3.15, 4.15]
              : [3.65, 3.05, 1.85]
          : s === 0
            ? [4.65, 3.85, 2.05]
            : isHotRay
              ? [4.15, 2.65, 0.82]
              : [3.85, 1.48, 0.45];

        const gain = (s === 0 ? rng.between(1.38, 1.85) : rng.between(0.75, 1.28)) * (1 - tailFrac * 0.52);
        const size = (s === 0 ? rng.between(0.092, 0.145) : rng.between(0.052, 0.095)) * (1 - tailFrac * 0.35);

        add(oxJ, oyJ, ozJ, isWater ? 2 : 4, gain, 0.12, size, s === 0 && isHotRay ? 10 : 2, {
          rgb,
          mix: isWater ? 0.82 : 0.84,
          speed: raySpeed,
          phase: stepPhase,
          anim: [isWater ? 10 : 1, az, vR, vY],
        });
      }
    }
    // 喷口底部暖光核
    add(ox, oy + 0.24, oz, 0, isWater ? 0.58 : 0.92, 0.1, isWater ? 0.72 : 1.08, 6, {
      rgb: isWater ? [2.1, 3.2, 4.0] : [4.1, 2.6, 0.88],
      mix: 0.78,
    });
  };

  /** 共享遥远星空、升腾碎金与前景柔焦氛围层 */
  const addSkyAtmosphere = (starCount = 13500, emberCount = 2800, bokehCount = 60) => {
    for (let i = 0; i < n(starCount); i++) {
      const role = rng.pick([0, 2, 1], [0.44, 0.34, 0.22]);
      add(
        rng.between(-48, 48),
        rng.between(-6, 34),
        rng.between(-48, 48),
        role,
        rng.between(0.45, 1.15),
        0.15,
        rng.between(0.09, 0.21),
        4
      );
    }
    for (let i = 0; i < n(emberCount); i++) {
      const role = rng.pick([0, 4, 2, 1], [0.42, 0.26, 0.18, 0.14]);
      add(
        rng.between(-20, 20),
        rng.between(-3.5, 26),
        rng.between(-20, 20),
        role,
        rng.between(0.62, 1.22),
        0.2,
        rng.between(0.10, 0.24),
        5,
        { speed: rng.between(0.38, 1.02) }
      );
    }
    for (let i = 0; i < n(bokehCount); i++) {
      const role = rng.pick([0, 4, 1], [0.46, 0.30, 0.24]);
      add(
        rng.between(-18, 18),
        rng.between(-2, 20),
        rng.between(-12, 12),
        role,
        0.24,
        0.18,
        rng.between(0.48, 1.08),
        12,
        { speed: rng.between(0.28, 0.72) }
      );
    }
  };

  return {
    rng,
    extra,
    n,
    add,
    addSegment,
    addRing,
    addHangingLantern,
    addFountain,
    addSkyAtmosphere,
    finish() {
      return {
        positions,
        scatterPositions,
        colorSpecs,
        customColors,
        anims,
        sizes,
        phases,
        kinds,
        speeds,
      };
    },
  };
}
