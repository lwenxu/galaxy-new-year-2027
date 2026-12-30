import * as THREE from 'three';

/**
 * 3D WebGL 迪士尼跨年盛典大礼花交响曲（14 枚并发高密礼花弹 + 交叉金彗星扇面）
 * - 紧贴迪士尼城堡左右与高空绽放，打造紧凑、热闹、华丽的迪士尼城堡烟花秀构图；
 * - 支持垂柳金菊、双环宝石牡丹、锦缎金冠与城堡双翼交叉金彗星四大礼花形态。
 */

const SHELL_COUNT = 14;
const RAYS_PER_SHELL = 172;
const TRAIL_STEPS = 10;
const PARTICLES_PER_SHELL = RAYS_PER_SHELL * TRAIL_STEPS;
const TOTAL_PARTICLES = SHELL_COUNT * PARTICLES_PER_SHELL;

const LAUNCH_TIME = 0.52;
const BURST_LIFE = 2.95;
const TOTAL_LIFE = LAUNCH_TIME + BURST_LIFE;

const FIREWORK_VS = /* glsl */ `
uniform float u_pixelScale;
uniform float u_time;
uniform float u_globalAlpha;
uniform vec4 u_shellOrigin[${SHELL_COUNT}];
uniform vec4 u_shellColorA[${SHELL_COUNT}];
uniform vec4 u_shellColorB[${SHELL_COUNT}];

attribute float aShell;
attribute vec3 aDir;
attribute vec4 aMeta;

out vec3 v_color;
out float v_alpha;

void main() {
  int sid = int(aShell + 0.5);
  vec4 orig = u_shellOrigin[sid];
  float age = orig.w;
  if (age < 0.0 || age > ${TOTAL_LIFE.toFixed(2)} || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 colA = u_shellColorA[sid];
  vec4 colB = u_shellColorB[sid];
  float radius = colA.w;
  float willow = colB.w;
  float speedScale = aMeta.x;
  float tail = aMeta.y;
  float seed = aMeta.z;
  bool launchMask = aMeta.w > 0.5;

  vec3 pos = orig.xyz;
  float alpha = 0.0;
  float size = 0.20;
  vec3 color = colA.rgb;

  if (age < ${LAUNCH_TIME.toFixed(2)}) {
    if (!launchMask) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float t = clamp((age - seed * 0.14) / ${LAUNCH_TIME.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.65);
    float rise = 7.4;
    // 迪士尼经典的城堡双翼斜向交叉彗星升空轨迹！
    float fanLean = sign(orig.x) * 2.2 * (1.0 - ease);
    pos = vec3(
      orig.x - fanLean + sin(t * 6.0 + seed * 6.28) * 0.14 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - seed) * smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.86, 1.0, t)) * 0.96;
    color = mix(colA.rgb, vec3(4.1, 3.2, 1.7), 0.72);
    size = mix(0.28, 0.11, seed);
  } else {
    float burstAge = age - ${LAUNCH_TIME.toFixed(2)};
    float lag = tail * mix(0.24, 0.40, willow);
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float dragK = mix(2.28, 1.65, willow);
    float dist = (1.0 - exp(-dragK * t)) * radius * speedScale;
    float gravity = mix(0.54, 1.18, willow) * t * t;
    pos = orig.xyz + aDir * dist;
    pos.y -= gravity;

    float life = ${BURST_LIFE.toFixed(2)} * (0.78 + 0.22 * seed);
    float heat = 1.0 - smoothstep(0.32, life, t);
    float twinkle = 0.70 + 0.30 * sin(u_time * 18.0 + seed * 53.0);
    float tailAtten = pow(1.0 - tail, 1.48);
    alpha = smoothstep(0.0, 0.07, t) * heat * tailAtten * twinkle;

    float coreFlash = exp(-burstAge * 5.2);
    vec3 tipCol = mix(colA.rgb, colB.rgb, step(0.62, seed));
    color = mix(tipCol, vec3(4.3, 3.8, 2.7), coreFlash * 0.74);
    if (willow > 0.5) {
      color = mix(color, vec3(3.6, 2.25, 0.82), smoothstep(0.45, 1.45, t) * 0.68);
    }
    size = mix(0.21, 0.08, tail) * (0.58 + 0.50 * heat) * (0.85 + 0.35 * seed);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.4, 20.0);
  v_color = color;
  v_alpha = alpha * u_globalAlpha;
}
`;

const FIREWORK_FS = /* glsl */ `
in vec3 v_color;
in float v_alpha;
out vec4 fragColor;

void main() {
  if (v_alpha <= 0.008) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float glow = 1.05 * exp(-rr * 11.5) + 0.20 * exp(-rr * 2.6);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`;

const DISNEY_PAIRS = [
  [[4.15, 2.95, 1.02], [4.05, 1.15, 1.78]], // 迪士尼经典鎏金 + 玫瑰粉
  [[4.10, 1.18, 2.25], [4.25, 3.25, 1.45]], // 梦幻樱粉 + 香槟金
  [[1.45, 3.45, 4.15], [4.15, 2.95, 1.25]], // 冰雪宝蓝 + 晨金
  [[3.25, 1.55, 4.25], [4.15, 2.65, 1.48]], // 魔法紫霞 + 桃金
  [[4.20, 3.15, 1.18], [4.25, 3.75, 2.75]], // 盛典纯金垂柳
  [[4.10, 0.95, 1.35], [4.15, 3.05, 1.12]], // 热情朱红 + 流金
  [[1.65, 2.65, 4.25], [4.10, 1.55, 2.45]], // 幻彩青蓝 + 糖果粉
];

export class AmbientFireworks {
  constructor() {
    this.shells = Array.from({ length: SHELL_COUNT }, () => ({
      origin: new THREE.Vector4(0, 11, 10, -1),
      colorA: new THREE.Vector4(4.0, 2.7, 0.95, 4.2),
      colorB: new THREE.Vector4(3.9, 1.2, 1.75, 0),
    }));

    this.geometry = this._buildGeometry();
    this.uniforms = {
      u_pixelScale: { value: 500 },
      u_time: { value: 0 },
      u_globalAlpha: { value: 1 },
      u_shellOrigin: { value: this.shells.map((s) => s.origin) },
      u_shellColorA: { value: this.shells.map((s) => s.colorA) },
      u_shellColorB: { value: this.shells.map((s) => s.colorB) },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: FIREWORK_VS,
      fragmentShader: FIREWORK_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;

    this._pace = 1.0;
    this._cooldown = 0.35;
    this._salvoPending = 0;
    this._salvoTimer = 0;
    this._salvoIndex = 0;
    this._pairCursor = 0;
    this._forwardXZ = new THREE.Vector3();
    this._rightXZ = new THREE.Vector3();
  }

  _buildGeometry() {
    const positions = new Float32Array(TOTAL_PARTICLES * 3);
    const shells = new Float32Array(TOTAL_PARTICLES);
    const dirs = new Float32Array(TOTAL_PARTICLES * 3);
    const meta = new Float32Array(TOTAL_PARTICLES * 4);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    let ptr = 0;
    for (let s = 0; s < SHELL_COUNT; s++) {
      for (let r = 0; r < RAYS_PER_SHELL; r++) {
        const h1 = Math.sin((s * 317 + r * 17.31 + 1.1) * 12.9898) * 43758.5453;
        const seed = h1 - Math.floor(h1);
        const h2 = Math.sin((s * 193 + r * 41.73 + 2.7) * 78.233) * 29481.23;
        const seed2 = h2 - Math.floor(h2);

        const y = 1 - ((r + 0.5) / RAYS_PER_SHELL) * 2;
        const rad = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = r * goldenAngle + seed2 * 0.35;
        const dx = Math.cos(theta) * rad;
        const dz = Math.sin(theta) * rad;
        // 双环牡丹结构：1/3 内环璀璨星芯 + 2/3 舒展外环大菊
        const speedScale = r % 3 === 0 ? 0.48 + seed * 0.22 : 0.84 + seed * 0.34;

        for (let t = 0; t < TRAIL_STEPS; t++) {
          shells[ptr] = s;
          dirs[ptr * 3] = dx;
          dirs[ptr * 3 + 1] = y;
          dirs[ptr * 3 + 2] = dz;
          meta[ptr * 4] = speedScale;
          meta[ptr * 4 + 1] = t / TRAIL_STEPS;
          meta[ptr * 4 + 2] = seed;
          meta[ptr * 4 + 3] = r < 22 && t === 0 ? 1 : 0;
          ptr++;
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aShell', new THREE.BufferAttribute(shells, 1));
    geom.setAttribute('aDir', new THREE.BufferAttribute(dirs, 3));
    geom.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));
    return geom;
  }

  setPace(pace) {
    this._pace = Math.max(0.5, pace || 1.0);
  }

  triggerWelcomeSalvo() {
    this._salvoPending = 9;
    this._salvoTimer = 0.02;
    this._salvoIndex = 0;
  }

  triggerSceneSwitchSalvo() {
    this._salvoPending = 8;
    this._salvoTimer = 0.02;
    this._salvoIndex = 0;
  }

  _launch(camera, themeSparkColors, presetSlot = null) {
    const slot = this.shells.find((s) => s.origin.w < 0 || s.origin.w >= TOTAL_LIFE);
    if (!slot) return;

    this._forwardXZ.set(-camera.position.x, 0, -camera.position.z);
    if (this._forwardXZ.lengthSq() < 1e-4) this._forwardXZ.set(0, 0, 1);
    else this._forwardXZ.normalize();
    this._rightXZ.set(-this._forwardXZ.z, 0, this._forwardXZ.x);

    // 紧贴纤长城堡双翼两侧盛放的华丽礼花花墙（左右对称簇拥，留出上方蓝色深空衬托金色流星大弧线与卡通烟花！）
    const distBehind = 6.0 + Math.random() * 6.5;
    let sideOffset;
    let by;
    if (presetSlot === -3) {
      sideOffset = -(8.6 + Math.random() * 2.2);
      by = 5.4 + Math.random() * 2.2;
    } else if (presetSlot === 3) {
      sideOffset = 8.6 + Math.random() * 2.2;
      by = 5.4 + Math.random() * 2.2;
    } else if (presetSlot === -2) {
      sideOffset = -(5.4 + Math.random() * 2.2);
      by = 6.8 + Math.random() * 2.2;
    } else if (presetSlot === 2) {
      sideOffset = 5.4 + Math.random() * 2.2;
      by = 6.8 + Math.random() * 2.2;
    } else if (presetSlot === -1) {
      sideOffset = -(3.4 + Math.random() * 1.8);
      by = 8.6 + Math.random() * 2.0;
    } else if (presetSlot === 1) {
      sideOffset = 3.4 + Math.random() * 1.8;
      by = 8.6 + Math.random() * 2.0;
    } else if (presetSlot === 0) {
      sideOffset = (Math.random() - 0.5) * 3.4;
      by = 10.2 + Math.random() * 1.6;
    } else {
      const sign = Math.random() < 0.5 ? -1 : 1;
      sideOffset = sign * (3.2 + Math.random() * 7.2);
      by = 5.2 + Math.random() * 4.8;
    }

    const bx = this._forwardXZ.x * distBehind + this._rightXZ.x * sideOffset;
    const bz = this._forwardXZ.z * distBehind + this._rightXZ.z * sideOffset;

    const pair = DISNEY_PAIRS[this._pairCursor++ % DISNEY_PAIRS.length];
    const cA = this._pairCursor % 5 === 0 && themeSparkColors?.[0] ? themeSparkColors[0] : pair[0];
    const cB = this._pairCursor % 5 === 0 && themeSparkColors?.[1] ? themeSparkColors[1] : pair[1];
    const radius = 3.4 + Math.random() * 2.4;
    const willow = Math.random() < 0.56 ? 1 : 0;

    slot.origin.set(bx, by, bz, 0);
    slot.colorA.set(cA[0], cA[1], cA[2], radius);
    slot.colorB.set(cB[0], cB[1], cB[2], willow);
  }

  update(dt, elapsed, camera, pixelScale, introProgress, themeSparkColors, suppress = false) {
    this.uniforms.u_time.value = elapsed;
    this.uniforms.u_pixelScale.value = pixelScale;

    const targetAlpha = suppress ? 0 : 1;
    this.uniforms.u_globalAlpha.value +=
      (targetAlpha - this.uniforms.u_globalAlpha.value) * (1 - Math.exp(-dt * 6));

    for (const s of this.shells) {
      if (s.origin.w >= 0) {
        s.origin.w += dt;
        if (s.origin.w >= TOTAL_LIFE) s.origin.w = -1;
      }
    }

    if (introProgress < 0.62 || suppress) return;

    if (this._salvoPending > 0) {
      this._salvoTimer -= dt;
      if (this._salvoTimer <= 0) {
        const slots = [-2, 2, -1, 1, 0, -3, 3, -1, 1];
        this._launch(camera, themeSparkColors, slots[this._salvoIndex % slots.length]);
        this._salvoIndex++;
        this._salvoPending--;
        this._salvoTimer = 0.22;
      }
      return;
    }

    this._cooldown -= dt;
    if (this._cooldown <= 0) {
      this._launch(camera, themeSparkColors);
      if (Math.random() < 0.88) {
        this._launch(camera, themeSparkColors);
      }
      if (this._pace >= 1.0 && Math.random() < 0.62) {
        this._launch(camera, themeSparkColors);
      }
      this._cooldown = (0.54 + Math.random() * 0.48) / this._pace;
    }
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
