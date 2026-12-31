import * as THREE from 'three';
import { TAU, RNG } from './builders/common.js';

/**
 * 江南不夜水乡 · 漫天孔明灯海系统（900 盏全 GPU 驱动，零 CPU 每帧开销！）
 * - 四层纵深电影感布阵：
 *   0. 近景左右上角大光斑框景孔明灯（28 盏，柔和焦外浪漫氛围！）
 *   1. 中景自星桥、琼楼与临河街巷缓缓升腾的清晰暖灯（220 盏）
 *   2. 远景百米绵延古镇上方漫天涌起的孔明灯潮（380 盏）
 *   3. 极远地平线群山与古塔上空汇聚成星河的万点天灯（272 盏）
 * - 摄影级孔明灯 SDF 着色器：上圆下收暖纸灯廓形、底部炽亮烛焰、细纸灯骨与暖蜜琥珀焦外光晕
 */

const TOTAL_LANTERNS = 900;

const LANTERN_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_globalAlpha;
uniform float u_density;
uniform vec3 u_palette[5];

attribute vec4 aMeta;  // x: size, y: riseSpeed, z: phase, w: layer(0=近景大灯, 1=中景升腾, 2=远景灯潮, 3=地平线天河)
attribute float aRank; // 0..1 按演出幕次动态增减天灯数量

out float v_phase;
out float v_layer;
out float v_alpha;
out vec3 v_tint;

void main() {
  // bridge 默认显示 ~76% (~685 盏)，lanterns 满载 100% (900 盏漫天孔明灯海！)，gala 显示 ~64% (~575 盏)
  float visibleThreshold = clamp(u_density * 0.76, 0.45, 1.0);
  if (aRank > visibleThreshold || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float introFade = smoothstep(0.10, 0.78, u_intro);
  float scatterFade = 1.0 - smoothstep(0.05, 0.65, u_scatter) * 0.62;
  float countdownFade = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.36, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float size = aMeta.x;
  float speed = aMeta.y;
  float phase = aMeta.z;
  float layer = aMeta.w;

  // 自江南古镇屋脊与云天之间循环袅袅升空，伴随柔和江风摇曳
  float minY = layer < 0.5 ? 4.8 : (layer < 1.5 ? 6.0 : (layer < 2.5 ? 6.5 : 8.0));
  float spanY = layer < 0.5 ? 11.5 : (layer < 1.5 ? 15.5 : (layer < 2.5 ? 19.5 : 23.0));
  float yLocal = mod(position.y - minY + u_time * speed, spanY);
  float hNorm = yLocal / spanY;

  vec3 pos = position;
  pos.y = minY + yLocal;
  float swayAmp = layer < 0.5 ? 0.55 : (layer < 1.5 ? 0.85 : 1.15);
  pos.x += sin(u_time * 0.44 + phase) * swayAmp + sin(u_time * 0.19 + phase * 1.7) * 0.42;
  pos.z += cos(u_time * 0.34 + phase * 0.83) * swayAmp * 0.55;

  float edgeFade = smoothstep(0.0, 0.14, hNorm) * (1.0 - smoothstep(0.82, 1.0, hNorm));
  float alpha = introFade * scatterFade * countdownFade * edgeFade * u_globalAlpha;
  if (alpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float px = size * u_pixelScale / max(clip.w, 0.1);
  float maxPx = layer < 0.5 ? 68.0 : (layer < 1.5 ? 44.0 : (layer < 2.5 ? 26.0 : 16.0));
  gl_PointSize = clamp(px, 2.4, maxPx);

  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.78 + u_palette[1] * 0.22 + vec3(0.5)) * 1.48, 0.14);
  v_tint = themeTint;
  v_phase = phase;
  v_layer = layer;
  v_alpha = alpha;
}
`;

const LANTERN_FS = /* glsl */ `
uniform float u_time;

in float v_phase;
in float v_layer;
in float v_alpha;
in vec3 v_tint;

out vec4 fragColor;

void main() {
  if (v_alpha <= 0.005) discard;

  float tilt = sin(u_time * 1.05 + v_phase * 2.1) * 0.088;
  float ct = cos(tilt);
  float st = sin(tilt);
  vec2 raw = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(raw.x * ct - raw.y * st, -(raw.x * st + raw.y * ct));

  // 上圆下微收的真实中式孔明灯廓形
  float widthProfile = mix(0.32, 0.52, smoothstep(-0.62, 0.36, p.y));
  float domeNarrow = 1.0 - 0.28 * pow(max(0.0, (p.y - 0.25) / 0.48), 2.0);
  float halfW = max(0.08, widthProfile * domeNarrow);
  float ax = p.x / halfW;
  float ay = (p.y - 0.02) / 0.62;

  float bodyDist = pow(abs(ax), 2.55) + pow(abs(ay), 2.75);
  float edgeSoft = v_layer < 0.5 ? 0.22 : 0.13;
  float bodyMask = 1.0 - smoothstep(1.0 - edgeSoft, 1.0 + edgeSoft * 0.8, bodyDist);

  float paperRibs = 0.86 + 0.14 * cos(ax * 5.2);
  float bottomRim = exp(-pow((p.y + 0.56) * 26.0, 2.0)) * step(abs(p.x), 0.34);

  vec2 flamePos = vec2(0.0, -0.34);
  float flameDist2 = dot(p - flamePos, p - flamePos);
  float flameCore = exp(-flameDist2 * 30.0);
  float flameGlow = exp(-flameDist2 * 5.2);

  float hGrad = clamp((p.y + 0.60) / 1.24, 0.0, 1.0);
  vec3 bottomHoney = vec3(3.35, 1.96, 0.58);
  vec3 topAmber = vec3(1.92, 0.60, 0.15);
  vec3 paperCol = mix(bottomHoney, topAmber, pow(hGrad, 0.82)) * paperRibs;
  vec3 flameCol = vec3(4.2, 3.15, 1.45) * flameCore * 0.86 + vec3(2.85, 1.55, 0.38) * flameGlow * 0.46;

  float haloFalloff = v_layer < 0.5 ? 2.5 : 3.5;
  float haloAmt = v_layer < 0.5 ? 0.48 : (v_layer < 1.5 ? 0.38 : 0.48);
  float halo = exp(-dot(p, p) * haloFalloff) * haloAmt;

  float flicker = 0.88 + 0.12 * sin(u_time * (3.4 + fract(v_phase * 2.7) * 2.4) + v_phase * 7.3);

  vec3 col = (paperCol + flameCol) * bodyMask
           + vec3(1.38, 0.74, 0.24) * bottomRim * 0.55
           + vec3(2.15, 0.96, 0.24) * halo;

  float layerGain = v_layer < 0.5 ? 0.74 : (v_layer < 1.5 ? 0.88 : (v_layer < 2.5 ? 0.86 : 0.84));
  fragColor = vec4(col * v_tint * flicker * layerGain * v_alpha, 1.0);
}
`;

export class SkyLanterns {
  constructor(initialTheme) {
    this.geometry = this._buildGeometry();
    const paletteUniform = initialTheme.palette.map((c) => new THREE.Vector3(c[0], c[1], c[2]));
    this.uniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_intro: { value: 0 },
      u_scatter: { value: 0 },
      u_countdown: { value: -1 },
      u_countdownRestore: { value: 0 },
      u_globalAlpha: { value: 1 },
      u_density: { value: 1.0 },
      u_palette: { value: paletteUniform },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: LANTERN_VS,
      fragmentShader: LANTERN_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }

  _buildGeometry() {
    const rng = new RNG(202799);
    const positions = new Float32Array(TOTAL_LANTERNS * 3);
    const meta = new Float32Array(TOTAL_LANTERNS * 4);
    const ranks = new Float32Array(TOTAL_LANTERNS);

    let idx = 0;
    const pushLantern = (x, y, z, size, speed, layer, rank) => {
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
      meta[idx * 4] = size;
      meta[idx * 4 + 1] = speed;
      meta[idx * 4 + 2] = rng.between(0, TAU);
      meta[idx * 4 + 3] = layer;
      ranks[idx] = rank;
      idx++;
    };

    // 0. 近景左右上角电影大光斑框景孔明灯（28 盏：完美呼应概念图左右上方的温暖大天灯！）
    for (let i = 0; i < 28; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * rng.between(7.5, 16.5);
      const z = rng.between(-11.5, 1.5);
      const y = rng.between(6.0, 15.5);
      pushLantern(x, y, z, rng.between(0.68, 1.05), rng.between(0.28, 0.48), 0, i / 28);
    }

    // 1. 中景自星桥、琼楼与临河两岸缓缓升空的孔明灯（220 盏）
    for (let i = 0; i < 220; i++) {
      const x = rng.between(-26.0, 26.0);
      const z = rng.between(-2.0, 36.0);
      const y = rng.between(6.5, 21.5);
      pushLantern(x, y, z, rng.between(0.46, 0.80), rng.between(0.30, 0.56), 1, i / 220);
    }

    // 2. 远景百米绵延古镇上方漫天涌起的孔明灯潮（380 盏）
    for (let i = 0; i < 380; i++) {
      const x = rng.between(-52.0, 52.0);
      const z = rng.between(28.0, 86.0);
      const y = rng.between(7.5, 26.5);
      pushLantern(x, y, z, rng.between(0.40, 0.72), rng.between(0.26, 0.52), 2, i / 380);
    }

    // 3. 极远群山与地平线上空汇聚成星河的万点天灯（272 盏）
    for (let i = 0; i < 272; i++) {
      const x = rng.between(-74.0, 74.0);
      const z = rng.between(76.0, 126.0);
      const y = rng.between(9.0, 30.5);
      pushLantern(x, y, z, rng.between(0.38, 0.68), rng.between(0.24, 0.48), 3, i / 272);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));
    geom.setAttribute('aRank', new THREE.BufferAttribute(ranks, 1));
    return geom;
  }

  setDensity(density) {
    this.uniforms.u_density.value = density;
  }

  setLerpedTheme(paletteVectors) {
    const pal = this.uniforms.u_palette.value;
    for (let i = 0; i < 5; i++) {
      pal[i].copy(paletteVectors[i]);
    }
  }

  update(elapsed, pixelScale, introProgress, scatterFactor, countdown = -1, countdownRestore = 0, suppress = false) {
    const u = this.uniforms;
    u.u_time.value = elapsed;
    u.u_pixelScale.value = pixelScale;
    u.u_intro.value = introProgress;
    u.u_scatter.value = scatterFactor;
    u.u_countdown.value = countdown;
    u.u_countdownRestore.value = countdownRestore;
    u.u_globalAlpha.value = suppress ? 0 : 1;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
