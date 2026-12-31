import * as THREE from 'three';

/**
 * 3D WebGL 江南除夕跨年盛世大礼花（14 枚并发高密礼花弹 + 铁树银花金丝垂柳 + 点击天空即刻绽放！）
 * - 高悬于绵延百米的江南古镇与飞檐古塔天际线之上，呈现「东风夜放花千树，更吹落、星如雨」的绝美意境；
 * - 配色遵循地道国风新春烟火美学：香槟流金垂柳、盛世朱金牡丹、桃花粉金菊、琥珀玉白双环礼花、青岚晨金点缀。
 */

const SHELL_COUNT = 14;
const RAYS_PER_SHELL = 172;
const TRAIL_STEPS = 10;
const PARTICLES_PER_SHELL = RAYS_PER_SHELL * TRAIL_STEPS;
const TOTAL_PARTICLES = SHELL_COUNT * PARTICLES_PER_SHELL;

const LAUNCH_TIME = 0.56;
const BURST_LIFE = 3.15;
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
  float size = 0.28;
  vec3 color = colA.rgb;

  if (age < ${LAUNCH_TIME.toFixed(2)}) {
    if (!launchMask) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float t = clamp((age - seed * 0.14) / ${LAUNCH_TIME.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.65);
    float rise = 12.5;
    pos = vec3(
      orig.x + sin(t * 6.0 + seed * 6.28) * 0.22 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - seed) * smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.86, 1.0, t)) * 0.96;
    color = mix(colA.rgb, vec3(4.2, 3.3, 1.8), 0.72);
    size = mix(0.42, 0.16, seed);
  } else {
    float burstAge = age - ${LAUNCH_TIME.toFixed(2)};
    float lag = tail * mix(0.24, 0.44, willow);
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float dragK = mix(2.22, 1.58, willow);
    float dist = (1.0 - exp(-dragK * t)) * radius * speedScale;
    float gravity = mix(0.72, 1.55, willow) * t * t;
    pos = orig.xyz + aDir * dist;
    pos.y -= gravity;

    float life = ${BURST_LIFE.toFixed(2)} * (0.78 + 0.22 * seed);
    float heat = 1.0 - smoothstep(0.32, life, t);
    float twinkle = 0.72 + 0.28 * sin(u_time * 18.0 + seed * 53.0);
    float tailAtten = pow(1.0 - tail, 1.44);
    alpha = smoothstep(0.0, 0.07, t) * heat * tailAtten * twinkle;

    float coreFlash = exp(-burstAge * 5.0);
    vec3 tipCol = mix(colA.rgb, colB.rgb, step(0.62, seed));
    color = mix(tipCol, vec3(4.4, 3.85, 2.65), coreFlash * 0.74);
    if (willow > 0.5) {
      color = mix(color, vec3(3.75, 2.38, 0.86), smoothstep(0.42, 1.45, t) * 0.72);
    }
    size = mix(0.34, 0.13, tail) * (0.62 + 0.48 * heat) * (0.85 + 0.35 * seed);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.5, 22.0);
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
  float glow = 1.05 * exp(-rr * 11.5) + 0.22 * exp(-rr * 2.6);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`;

// 江南除夕烟火色板：流金垂柳 / 朱红牡丹 / 桃花粉金 / 暖玉流萤 / 破晓青金
const JIANGNAN_PAIRS = [
  [[4.25, 3.22, 1.25], [4.30, 3.78, 2.65]], // 盛世纯金铁树银花
  [[4.15, 2.85, 1.02], [4.15, 0.82, 0.58]], // 鎏金 + 朱红牡丹
  [[4.20, 3.12, 1.38], [4.08, 1.35, 1.65]], // 香槟金 + 桃花粉
  [[4.25, 2.48, 0.86], [4.30, 3.65, 2.25]], // 暖琥珀 + 珍珠金
  [[4.10, 1.05, 0.85], [4.20, 3.15, 1.18]], // 丹红 + 灿金垂柳
  [[2.05, 3.45, 3.85], [4.20, 3.05, 1.28]], // 宋瓷青岚 + 晨金点缀
];

export class AmbientFireworks {
  constructor() {
    this.shells = Array.from({ length: SHELL_COUNT }, () => ({
      origin: new THREE.Vector4(0, 18, 45, -1),
      colorA: new THREE.Vector4(4.2, 3.1, 1.2, 7.2),
      colorB: new THREE.Vector4(4.1, 1.2, 0.8, 1),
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
    this._salvoPending = 7;
    this._salvoTimer = 0.02;
    this._salvoIndex = 0;
  }

  triggerSceneSwitchSalvo() {
    this._salvoPending = 6;
    this._salvoTimer = 0.02;
    this._salvoIndex = 0;
  }

  /** 用户点击夜空时在视野前方高空即刻绽放一枚盛大江南礼花！ */
  launchAtClick(camera, ndcX = 0, ndcY = 0.3, themeSparkColors = null) {
    const slot =
      this.shells.find((s) => s.origin.w < 0 || s.origin.w >= TOTAL_LIFE) ||
      this.shells.reduce((best, s) => (s.origin.w > best.origin.w ? s : best), this.shells[0]);

    this._forwardXZ.set(-camera.position.x, 0, -camera.position.z);
    if (this._forwardXZ.lengthSq() < 1e-4) this._forwardXZ.set(0, 0, 1);
    else this._forwardXZ.normalize();
    this._rightXZ.set(-this._forwardXZ.z, 0, this._forwardXZ.x);

    const distAhead = 40.0 + Math.random() * 14.0;
    const sideOffset = THREE.MathUtils.clamp(ndcX, -0.85, 0.85) * 26.0;
    const by = THREE.MathUtils.clamp(14.5 + ndcY * 11.5, 11.5, 25.5);

    const bx = this._forwardXZ.x * distAhead + this._rightXZ.x * sideOffset;
    const bz = this._forwardXZ.z * distAhead + this._rightXZ.z * sideOffset;

    const pair = JIANGNAN_PAIRS[this._pairCursor++ % JIANGNAN_PAIRS.length];
    const cA = themeSparkColors?.[0] && this._pairCursor % 3 === 0 ? themeSparkColors[0] : pair[0];
    const cB = themeSparkColors?.[1] && this._pairCursor % 3 === 0 ? themeSparkColors[1] : pair[1];
    slot.origin.set(bx, by, bz, LAUNCH_TIME * 0.72);
    slot.colorA.set(cA[0], cA[1], cA[2], 7.4 + Math.random() * 2.4);
    slot.colorB.set(cB[0], cB[1], cB[2], Math.random() < 0.65 ? 1 : 0);
  }

  _launch(camera, themeSparkColors, presetSlot = null) {
    const slot = this.shells.find((s) => s.origin.w < 0 || s.origin.w >= TOTAL_LIFE);
    if (!slot) return;

    this._forwardXZ.set(-camera.position.x, 0, -camera.position.z);
    if (this._forwardXZ.lengthSq() < 1e-4) this._forwardXZ.set(0, 0, 1);
    else this._forwardXZ.normalize();
    this._rightXZ.set(-this._forwardXZ.z, 0, this._forwardXZ.x);

    // 高悬于绵延百米江南古镇与飞檐古塔后方的深蓝夜空（绝不遮挡左上角标题，完美复刻概念图烟花构图！）
    const distBehind = 36.0 + Math.random() * 22.0;
    let sideOffset;
    let by;
    if (presetSlot === -2) {
      sideOffset = -(11.0 + Math.random() * 5.0);
      by = 12.8 + Math.random() * 3.5;
    } else if (presetSlot === 2) {
      sideOffset = 11.0 + Math.random() * 6.5;
      by = 14.2 + Math.random() * 3.8;
    } else if (presetSlot === -1) {
      sideOffset = -(4.5 + Math.random() * 4.5);
      by = 13.8 + Math.random() * 3.5;
    } else if (presetSlot === 1) {
      sideOffset = 4.5 + Math.random() * 5.5;
      by = 15.0 + Math.random() * 3.5;
    } else if (presetSlot === 0) {
      sideOffset = 1.5 + (Math.random() - 0.5) * 6.0;
      by = 16.0 + Math.random() * 2.8;
    } else {
      const sign = Math.random() < 0.42 ? -1 : 1;
      sideOffset = sign * (4.0 + Math.random() * 14.5);
      by = 12.5 + Math.random() * 5.8;
    }

    const bx = this._forwardXZ.x * distBehind + this._rightXZ.x * sideOffset;
    const bz = this._forwardXZ.z * distBehind + this._rightXZ.z * sideOffset;

    const pair = JIANGNAN_PAIRS[this._pairCursor++ % JIANGNAN_PAIRS.length];
    const cA = this._pairCursor % 4 === 0 && themeSparkColors?.[0] ? themeSparkColors[0] : pair[0];
    const cB = this._pairCursor % 4 === 0 && themeSparkColors?.[1] ? themeSparkColors[1] : pair[1];
    const radius = 5.8 + Math.random() * 3.4;
    const willow = Math.random() < 0.68 ? 1 : 0;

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

    if (introProgress < 0.60 || suppress) return;

    if (this._salvoPending > 0) {
      this._salvoTimer -= dt;
      if (this._salvoTimer <= 0) {
        const slots = [1, -1, 2, 0, -2, 1, 2];
        this._launch(camera, themeSparkColors, slots[this._salvoIndex % slots.length]);
        this._salvoIndex++;
        this._salvoPending--;
        this._salvoTimer = 0.28;
      }
      return;
    }

    this._cooldown -= dt;
    if (this._cooldown <= 0) {
      this._launch(camera, themeSparkColors);
      if (Math.random() < 0.78) {
        this._launch(camera, themeSparkColors);
      }
      if (this._pace >= 1.15 && Math.random() < 0.68) {
        this._launch(camera, themeSparkColors);
      }
      this._cooldown = (0.72 + Math.random() * 0.56) / this._pace;
    }
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
