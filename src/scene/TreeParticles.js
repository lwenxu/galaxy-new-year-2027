import * as THREE from 'three';

const TAU = Math.PI * 2;
const LANTERN_BOTTOM = 2.45;
const LANTERN_TOP = 8.05;
const STAR_HEIGHT = 9.55;
const DIGIT_SAMPLES = 512;

// 跨年粒子倒计时字形：3 → 2 → 1 → 2027
const DIGIT_PATHS = [
  'M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41',
  'M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48',
  'M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47',
  // 2027 宽幅迎新年号（四组独立连贯笔画，供 GPU 粒子重组绽放）
  [
    'M -108 -22 C -102 -42 -70 -44 -66 -24 C -62 -8 -88 10 -108 38 L -62 38',
    'M -26 -40 C -5 -40 -2 -14 -2 0 C -2 14 -5 40 -26 40 C -47 40 -50 14 -50 0 C -50 -14 -47 -40 -26 -40 Z',
    'M 10 -22 C 16 -42 48 -44 52 -24 C 56 -8 30 10 10 38 L 56 38',
    'M 68 -38 L 112 -38 C 98 -10 88 14 82 40',
  ].join(' '),
];

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

function createDigitTexture() {
  const data = new Float32Array(DIGIT_SAMPLES * DIGIT_PATHS.length * 4);
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  DIGIT_PATHS.forEach((digit, row) => {
    path.setAttribute('d', digit);
    const length = path.getTotalLength();
    for (let i = 0; i < DIGIT_SAMPLES; i++) {
      const point = path.getPointAtLength((length * i) / (DIGIT_SAMPLES - 1));
      const offset = (row * DIGIT_SAMPLES + i) * 4;
      data[offset] = point.x * 0.01;
      data[offset + 1] = -point.y * 0.01;
    }
  });
  const texture = new THREE.DataTexture(
    data,
    DIGIT_SAMPLES,
    DIGIT_PATHS.length,
    THREE.RGBAFormat,
    THREE.FloatType
  );
  texture.needsUpdate = true;
  return texture;
}

/** 确定性伪随机数生成器（xorshift32 + Box-Muller 正态分布） */
class RNG {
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

/**
 * 3D 星河宫灯廓线半径（t ∈ [0, 1] 对应底部鎏金托口到顶部鎏金华盖）
 * 12 道灯骨在圆周方向产生优雅的花瓣状外鼓
 */
export function lanternRadius(t, angle = 0, ribbed = false) {
  const u = clamp(t, 0, 1);
  const base = 1.48 + 1.98 * Math.pow(Math.sin(Math.PI * u), 0.72);
  if (!ribbed) return base;
  const bulge = 1.0 + 0.068 * Math.pow(Math.abs(Math.cos(6 * angle)), 0.72) * Math.sin(Math.PI * u);
  return base * bulge;
}

/** 环绕星河瑞灯外廓的双螺旋流光金绸路径（供粒子、RibbonMesh、PhotoWall 共用） */
export function helixPoint(t, shift = 0) {
  const u = clamp(t, 0, 1);
  const r = lanternRadius(u) * 1.10 + 0.16 * Math.sin(u * Math.PI);
  const angle = TAU * 2.65 * u + 0.35 + shift;
  const y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * u;
  return [r, angle, y];
}

export function ribbonWidth(t) {
  const u = clamp(t, 0, 1);
  const belly = Math.pow(Math.sin(Math.PI * u), 0.50);
  const wave = 0.23 + 0.08 * Math.pow(Math.sin(u * TAU * 2.4 + 0.5), 2);
  return wave * (0.34 + 0.76 * belly);
}

const GRID_N = 1200;
const ARC_LUT = (() => {
  const lut = new Float64Array(GRID_N + 1);
  const [r0, a0, y0] = helixPoint(0);
  let last = [r0 * Math.cos(a0), y0, r0 * Math.sin(a0)];
  let acc = 0;
  for (let i = 1; i <= GRID_N; i++) {
    const [r, a, y] = helixPoint(i / GRID_N);
    const cur = [r * Math.cos(a), y, r * Math.sin(a)];
    acc += Math.hypot(cur[0] - last[0], cur[1] - last[1], cur[2] - last[2]);
    lut[i] = acc;
    last = cur;
  }
  return lut;
})();

function sampleArcT(rng, begin = 0, end = 1) {
  let lo = Math.max(0, Math.floor(begin * GRID_N));
  let hi = Math.min(GRID_N, Math.ceil(end * GRID_N));
  const v = rng.between(ARC_LUT[lo], ARC_LUT[hi]);
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (ARC_LUT[mid] < v) lo = mid;
    else hi = mid;
  }
  const denom = Math.max(1e-9, ARC_LUT[hi] - ARC_LUT[lo]);
  return clamp((lo + (v - ARC_LUT[lo]) / denom) / GRID_N, begin, end);
}

const VERTEX_SHADER = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.5, 9.2, yPos);
  return mix(base, c0 * 1.18 + vec3(0.28, 0.16, 0.04), crown * 0.38);
}

void main() {
  int kind = int(aKind + 0.5);
  bool lanternBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.5);
  if (!u_treeVisible && (lanternBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 元旦星河瑞灯动态（Y-up）
  if (kind == 5 || kind == 12) {
    // 升腾金箔星尘与暖色柔焦光斑（取代雪花下落，改为新年祈福升腾）
    pTree.y = mod(position.y + u_time * aSpeed + 4.0, 29.0) - 3.5;
    pTree.x += sin(u_time * 0.42 + aPhase) * 0.92;
    pTree.z += cos(u_time * 0.31 + aPhase * 0.81) * 0.55;
  } else if (kind == 8) {
    // 垂落金丝流苏：随夜风轻柔摆动
    float spin = u_time * 0.055;
    pTree.xz = rot2(pTree.xz, spin);
    float hang = clamp((2.38 - position.y) / 1.75, 0.0, 1.0);
    float sway = hang * hang;
    pTree.x += sin(u_time * 1.45 + position.y * 1.25 + aPhase * 0.25) * 0.22 * sway;
    pTree.z += cos(u_time * 1.15 + position.y * 1.10 + aPhase * 0.25) * 0.18 * sway;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.45) ? 0.015 : 0.058);
    pTree.xz = rot2(pTree.xz, spin);
    // 宫灯微微悬浮呼吸起伏
    if (pTree.y >= 0.45) {
      pTree.y += 0.12 * sin(u_time * 0.95);
    }
    if (kind == 3) {
      // 宫灯内芯温暖烛光微颤
      float flame = 0.03 * sin(u_time * 3.1 + aPhase * 2.0);
      pTree.xz *= 1.0 + flame;
      pTree.y += 0.04 * cos(u_time * 2.6 + aPhase);
    } else {
      float taper = clamp((9.2 - pTree.y) / 3.0, 0.0, 1.0);
      pTree.xz += 0.010 * taper * vec2(sin(u_time * 1.15 + aPhase), cos(u_time * 1.05 + aPhase));
    }
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.015);
    if (kind == 14) {
      pTree.y += 0.14 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋点亮动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.24, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.36, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.55) / 8.75, 0.0, 1.0);
      float front = smoothstep(0.12, 0.78, u_intro);
      float appear = smoothstep(h - 0.08, h + 0.06, front * 1.08);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.42;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.42 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 3. 跨年倒计时 3 → 2 → 1 → 2027 粒子形态重组（随相机朝向呈现）
  float digitAmount = 0.0;
  float sparkle = 0.0;
  bool isYearPhase = false;
  if (u_countdown >= 0.0 && lanternBody) {
    float phase = min(u_countdown, 3.999);
    int digit = int(phase);
    isYearPhase = (digit == 3);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${DIGIT_SAMPLES}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float singleScale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float yearScale = mix(3.25, 5.15, smoothstep(0.5, 1.35, aspect));
    float scale = digit == 3 ? mix(singleScale, yearScale, fly) : singleScale;
    float spreadRadius = (digit == 3 ? 0.048 : 0.068) * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.72);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.52;
    vec3 digitPos = vec3(0.0, 5.35, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 4. 瑞灯 <-> 星云 平滑变形
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 5. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 5b. 宫灯灯骨与金绸自下而上的鎏金流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - ${LANTERN_BOTTOM.toFixed(2)}) / ${(LANTERN_TOP - LANTERN_BOTTOM).toFixed(2)}, 0.0, 1.0);
    float c1 = fract(u_time * 0.165);
    float c2 = fract(u_time * 0.165 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 24.0 : 9.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 24.0 : 9.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.95 : 0.45);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.14;
  else if (kind == 2) sz *= 1.16;
  else if (kind == 5) sz *= 1.22;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.54 + 0.46 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.84 + 0.16 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 外盘和画面底缘的星尘柔和渐暗
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }

  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 7.0);
    vec3 gold = isYearPhase ? vec3(1.0, 0.86, 0.45) : vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.24 + 3.4 * glint), digitLight);
    float digitSize = mix(2.2, 6.9, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`;

const FRAGMENT_SHADER = /* glsl */ `
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 17.0 : ((v_kind == 0) ? 15.0 : 12.5);
    float haloK = (v_kind == 3) ? 0.075 : ((v_kind == 8) ? 0.048 : ((v_kind == 1) ? 0.038 : 0.020));
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.6);
    if (v_kind == 1) gain = 0.36;
    else if (v_kind == 2) gain = 0.44;
    else if (v_kind == 3) gain = 0.50;
    else if (v_kind == 8) gain = 0.38;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    // 升腾金箔星尘与菱形礼花碎金
    float a = v_phase * 1.9 + u_time * 0.75;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.28, 0.58, abs(q.x) + 0.85 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.62 ? diamond : exp(-rr * 9.0);
    glow = 0.62 * exp(-rr * 9.5) + 0.24 * shape;
    pulse = 0.72 + 0.28 * sin(u_time * 3.2 + v_phase * 9.0);
    gain = 0.62;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.22 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.15;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 8.5) + 0.08 * exp(-rr * 2.6);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.85;
  } else if (v_kind == 12) {
    glow = 0.26 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.46;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.88) * 0.52 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`;

// 独立的八芒迎新晨星 SDF 着色器（16 顶点星芒轮廓，替代圣诞五角星）
const STAR_OUTLINE = (() => {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const angle = Math.PI / 2 - (i * Math.PI) / 8;
    const isOuter = i % 2 === 0;
    const isCardinal = i % 4 === 0;
    const r = isOuter ? (isCardinal ? 1.0 : 0.74) : 0.28;
    pts.push([Math.cos(angle) * r, Math.sin(angle) * r]);
  }
  return pts;
})();

const STAR_SCATTER_HEIGHT = 5.2;
const STAR_UV_SCALE = 2.25;
const STAR_OUTLINE_SCALE = 0.82;
const STAR_PIXEL_LIMIT = 232;

const STAR_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 basePos = position;
  basePos.y += 0.12 * sin(u_time * 0.95) * (1.0 - morph);
  vec3 p = mix(basePos, vec3(0.0, ${STAR_SCATTER_HEIGHT}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.68 * ${STAR_UV_SCALE} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${STAR_PIXEL_LIMIT}.0);
}
`;

const STAR_FS = /* glsl */ `
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star8_sdf(vec2 p) {
  const vec2 v[16] = vec2[16](
    ${STAR_OUTLINE.map(([x, y]) => `vec2(${x.toFixed(8)}, ${y.toFixed(8)})`).join(',\n    ')}
  );
  p /= ${STAR_OUTLINE_SCALE};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 16; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 16];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${STAR_OUTLINE_SCALE} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${STAR_UV_SCALE};
  float sd = star8_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float r = length(p);
  float center = exp(-dot(p, p) * 5.2);
  // 外围细金光环（新年朝阳意象）
  float solarRing = exp(-pow((r - 0.54) * 14.0, 2.0)) * 0.42;
  vec3 body = mix(u_starBody, u_starCore, center) * coverage + u_starBody * solarRing * (1.0 - coverage * 0.6);

  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.10) * 4.0)), 22.0) * exp(-r * 1.38);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.07 + 0.3927) * 4.0)), 30.0) * exp(-r * 1.92) * 0.54;
  float flare = exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 1.25) * (0.32 + 0.07 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.62, 2.15, r)) * (1.0 - smoothstep(1.74, 2.15, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 6.5) * (1.0 - coverage) * 0.38;
  vec3 glow = (u_starBody * 0.38 + vec3(0.16, 0.11, 0.04)) * halo;
  glow += (u_starCore * 0.12) * exp(-dot(p, p) * 2.8) * (1.0 - coverage);
  glow += (u_starBody * 0.26 + u_starCore * 0.10) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.15 + u_starBody * 0.24) * flare;
  glow *= edgeFade;
  float pulse = (0.95 + 0.05 * sin(u_time * 1.8)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`;

// 缓缓升空的 3D 祈福孔明灯（SDF 点精灵，取代冰晶雪花，营造元旦新年祈愿氛围）
const SKY_LANTERN_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

out float v_defocus;
out float v_tilt;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.18 + sin(u_time * 0.15) * 0.6;
  // 孔明灯缓缓上升，随晚风微摇
  p.y = mod(position.y + u_time * aSpeed + 3.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.45 + aSpeed * 0.25) + sin(u_time * 0.38 + aPhase) * 1.15 + 15.0, 30.0) - 15.0;
  p.z = position.z + cos(u_time * 0.32 + aPhase * 0.7) * 0.90;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  v_defocus = 1.0 - smoothstep(8.5, 14.0, clip.w);
  float wrapFade = smoothstep(-2.3, 1.2, p.y)
    * (1.0 - smoothstep(18.0, 21.3, p.y))
    * smoothstep(4.2, 8.2, clip.w);
  float introFade = smoothstep(0.18, 0.58, u_intro);
  // 避开正中心主宫灯主体前方过近遮挡
  float centerClear = smoothstep(3.2, 6.2, length(p.xz)) * 0.65 + 0.35;
  v_alpha = wrapFade * introFade * centerClear * (1.0 - smoothstep(13.2, 15.0, abs(p.x)));
  v_tilt = sin(u_time * (0.7 + abs(aSpin)) + aPhase) * 0.14;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.022, 0.082) * u_pixelScale;
}
`;

const SKY_LANTERN_FS = /* glsl */ `
uniform float u_time;
uniform vec3 u_tint;

in float v_defocus;
in float v_tilt;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSkyLantern(vec2 q) {
  // 孔明灯经典微收底灯罩廓形：上圆润微阔，下微敛平口
  float ny = clamp((q.y + 0.52) / 1.08, 0.0, 1.0);
  float halfW = mix(0.28, 0.45, smoothstep(0.0, 0.65, ny)) * (1.0 - 0.16 * pow(max(0.0, ny - 0.68) / 0.32, 2.0));
  float dx = abs(q.x) - halfW;
  float dyTop = q.y - 0.56;
  float dyBot = -0.52 - q.y;
  float dy = max(dyTop, dyBot);
  return length(max(vec2(dx, dy), 0.0)) + min(max(dx, dy), 0.0) - 0.055;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  // GLSL 点精灵 Y 轴向下，翻转使灯顶朝上
  vec2 p = vec2(uv.x, -uv.y);
  float c = cos(v_tilt);
  float s = sin(v_tilt);
  vec2 q = mat2(c, -s, s, c) * p;

  float d = sdSkyLantern(q);
  float aa = max(0.022, 0.7 * length(dFdx(q))) + 0.055 * v_defocus;
  float bodyMask = 1.0 - smoothstep(-aa, aa, d);

  // 烛火在底部中心轻柔跳动
  float flicker = 0.88 + 0.12 * sin(u_time * 6.5 + v_phase * 5.0) * cos(u_time * 4.2 + v_phase * 2.3);
  vec2 flamePos = q - vec2(0.0, -0.34);
  float flameCore = exp(-dot(flamePos, flamePos) * 26.0) * flicker;
  float innerGlow = exp(-dot(q - vec2(0.0, -0.14), q - vec2(0.0, -0.14)) * 3.8);

  // 纸面纵向灯骨暗纹 + 底部暗金竹框
  float ribs = 0.90 + 0.10 * cos(q.x * 16.0);
  float rim = exp(-pow((q.y + 0.50) * 26.0, 2.0)) * step(abs(q.x), 0.34);

  vec3 topPaper = mix(vec3(0.95, 0.34, 0.14), u_tint * 0.95, 0.22);
  vec3 warmPaper = vec3(1.18, 0.66, 0.22);
  vec3 candleCol = vec3(1.55, 1.28, 0.78);
  vec3 paperCol = mix(topPaper, warmPaper, clamp(innerGlow * 1.15, 0.0, 1.0)) * ribs;
  paperCol += candleCol * flameCore * 0.95;
  paperCol += vec3(0.45, 0.28, 0.08) * rim * 0.45;

  // 外围温柔暖光晕
  float halo = exp(-max(d, 0.0) * 6.5) * 0.34 * flicker;
  vec3 outerGlow = vec3(1.05, 0.56, 0.18) * halo;

  float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
  vec3 finalCol = (paperCol * bodyMask * 0.82 + outerGlow) * edgeFade;
  fragColor = vec4(finalCol * v_alpha * (1.0 - 0.22 * v_defocus), 1.0);
}
`;

export class TreeParticles {
  constructor(initialTheme) {
    this.particleCount = 0;
    this.group = new THREE.Group();
    this.geometry = new THREE.BufferGeometry();

    this.uniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_sizeBoost: { value: 1.14 },
      u_densityNormalizer: { value: 1.45 },
      u_scatter: { value: 0 },
      u_scatterTwist: { value: 1.35 },
      u_countdown: { value: -1 },
      u_countdownRestore: { value: 0 },
      u_treeVisible: { value: true },
      u_digits: { value: null },
      u_intro: { value: 0 },
      u_palette: {
        value: initialTheme.palette.map((c) => new THREE.Vector3(c[0], c[1], c[2])),
      },
      u_skyAtmo: { value: new THREE.Vector3(...initialTheme.skyGlow) },
      u_starCore: { value: new THREE.Vector3(...initialTheme.starCore) },
      u_pulseOrigin: { value: new THREE.Vector3(0, 5.2, 0) },
      u_pulseAge: { value: 10 },
      u_pulseStrength: { value: 0 },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;

    // 独立八芒迎新晨星网格
    this.starGeometry = new THREE.BufferGeometry();
    this.starGeometry.setAttribute('position', new THREE.Float32BufferAttribute([0, STAR_HEIGHT, 0], 3));
    this.starUniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_scatter: { value: 0 },
      u_intro: { value: 0 },
      u_countdownVisibility: { value: 1 },
      u_starBody: { value: new THREE.Vector3(...initialTheme.starBody) },
      u_starCore: { value: new THREE.Vector3(...initialTheme.starCore) },
      u_depthOnly: { value: false },
    };
    this.starMaterial = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.starUniforms,
      vertexShader: STAR_VS,
      fragmentShader: STAR_FS,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    this.starPoints = new THREE.Points(this.starGeometry, this.starMaterial);
    this.starPoints.frustumCulled = false;
    this._starHitPoint = new THREE.Vector3();

    this.starDepthPoints = new THREE.Points(
      this.starGeometry,
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        uniforms: { ...this.starUniforms, u_depthOnly: { value: true } },
        vertexShader: STAR_VS,
        fragmentShader: STAR_FS,
        colorWrite: false,
        depthWrite: true,
      })
    );
    this.starDepthPoints.frustumCulled = false;

    // 缓缓升空的 18 盏祈福孔明灯（保留属性名 bigSnowPoints 兼容现有单测与渲染管线）
    const lanternRng = new RNG(992027);
    const lanternCount = 18;
    const bigPos = new Float32Array(lanternCount * 3);
    const bigSize = new Float32Array(lanternCount);
    const bigPhase = new Float32Array(lanternCount);
    const bigSpeed = new Float32Array(lanternCount);
    const bigSpin = new Float32Array(lanternCount);
    for (let i = 0; i < lanternCount; i++) {
      // 分布在主宫灯左右与后景夜空中，构成纵深
      const side = i % 2 === 0 ? -1 : 1;
      bigPos[i * 3] = side * lanternRng.between(3.4, 14.2);
      bigPos[i * 3 + 1] = lanternRng.between(-2.0, 21.5);
      bigPos[i * 3 + 2] = lanternRng.between(-11.0, 8.5);
      bigSize[i] = lanternRng.between(0.88, 1.52);
      bigPhase[i] = lanternRng.between(0, TAU);
      bigSpeed[i] = lanternRng.between(0.42, 0.86);
      bigSpin[i] = (lanternRng.rand() < 0.5 ? -1 : 1) * lanternRng.between(0.14, 0.34);
    }
    this.bigSnowGeometry = new THREE.BufferGeometry();
    this.bigSnowGeometry.setAttribute('position', new THREE.BufferAttribute(bigPos, 3));
    this.bigSnowGeometry.setAttribute('aSize', new THREE.BufferAttribute(bigSize, 1));
    this.bigSnowGeometry.setAttribute('aPhase', new THREE.BufferAttribute(bigPhase, 1));
    this.bigSnowGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(bigSpeed, 1));
    this.bigSnowGeometry.setAttribute('aSpin', new THREE.BufferAttribute(bigSpin, 1));

    const p1 = initialTheme.palette[1];
    const tintMax = Math.max(1, p1[0], p1[1], p1[2]);
    this.bigSnowUniforms = {
      u_scatter: this.uniforms.u_scatter,
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_intro: { value: 0 },
      u_tint: { value: new THREE.Vector3(p1[0] / tintMax, p1[1] / tintMax, p1[2] / tintMax) },
    };
    this.bigSnowMaterial = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.bigSnowUniforms,
      vertexShader: SKY_LANTERN_VS,
      fragmentShader: SKY_LANTERN_FS,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    this.bigSnowPoints = new THREE.Points(this.bigSnowGeometry, this.bigSnowMaterial);
    this.bigSnowPoints.frustumCulled = false;

    this.group.add(this.points);
    this.group.add(this.starPoints);
    this.group.add(this.bigSnowPoints);
  }

  rebuild(qualityScale, sizeBoost = 1.14) {
    const rng = new RNG(2027);
    const extra = new RNG(8202027);
    const positions = [];
    const scatterPositions = [];
    const colorSpecs = [];
    const sizes = [];
    const phases = [];
    const kinds = [];
    const speeds = [];

    const n = (base) => Math.max(1, Math.round(base * qualityScale));

    const makeScatter = (tx, ty, tz, kind, rGen) => {
      if (kind === 4 || kind === 5 || kind === 12) {
        return [tx, ty, tz];
      }
      const angle = Math.atan2(tz, tx) + rGen.normal(0, 0.65) + ty * 0.22;
      const baseR =
        kind === 0 || kind === 13 || kind === 14
          ? rGen.between(6.5, 19.5)
          : rGen.between(3.4, 14.2);
      const phi = rGen.between(-0.68, 0.78);
      const sy = 4.9 + Math.sin(phi) * baseR * 0.68 + rGen.normal(0, 0.45);
      const horiz = Math.cos(phi) * baseR;
      return [horiz * Math.cos(angle), sy, horiz * Math.sin(angle)];
    };

    const add = (x, y, z, role, gain, blend, size, kind, speed = 0, rGen = rng) => {
      positions.push(x, y, z);
      const [sx, sy, sz] = makeScatter(x, y, z, kind, rGen);
      scatterPositions.push(sx, sy, sz);
      colorSpecs.push(role, gain, blend);
      sizes.push(size);
      phases.push(rGen.between(0, TAU));
      kinds.push(kind);
      speeds.push(speed);
    };

    // 1. 银河底座 12 道波纹同心环（保留标志性星海波纹底座）
    const rings = [2, 2.7, 3.5, 4.4, 5.4, 6.5, 7.7, 9, 10.4, 11.9, 13.5, 15.3];
    const ringWeight = rings.map((r) => Math.pow(r, 0.8));
    const ringSum = ringWeight.reduce((a, b) => a + b, 0);
    const pickRing = () => {
      let r = rng.rand() * ringSum;
      for (let i = 0; i < rings.length; i++) {
        r -= ringWeight[i];
        if (r <= 0) return i;
      }
      return rings.length - 1;
    };

    for (let i = 0; i < n(60000); i++) {
      const base = rings[pickRing()];
      const a = rng.between(0, TAU);
      let r =
        base +
        0.075 * Math.sin(3 * a + base * 0.8) +
        0.04 * Math.sin(7 * a - base) +
        rng.normal(0, 0.10 + base * 0.016);
      const edge = smooth((r - 10.5) / 6.5);
      r += 0.10 * Math.pow(Math.max(0, r - 10), 2);
      const role = rng.pick([0, 1, 2], [0.50, 0.30, 0.20]);
      const gain = rng.between(0.45, 0.95) * (1 - edge);
      add(r * Math.cos(a), rng.normal(0.02, 0.04), r * Math.sin(a), role, gain, 0.25, rng.between(0.045, 0.095), 0);
    }

    // 2. 底座星云盘面与四条旋臂
    for (let i = 0; i < n(44000); i++) {
      let r = Math.sqrt(rng.between(4, 16.6 * 16.6));
      const a = rng.between(0, TAU);
      const edge = smooth((r - 10.5) / 6.5);
      r += 0.10 * Math.pow(Math.max(0, r - 10), 2);
      const role = rng.pick([0, 1, 3], [0.46, 0.30, 0.24]);
      const gain = rng.between(0.25, 0.72) * (1 - edge);
      add(r * Math.cos(a), rng.normal(0.01, 0.05), r * Math.sin(a), role, gain, 0.18, rng.between(0.044, 0.096), 0);
    }

    for (let i = 0; i < n(22000); i++) {
      const arm = rng.int(4);
      let r = rng.between(2.5, 16);
      const a = (arm * Math.PI) / 2 + r * 0.33 + rng.normal(0, 0.10);
      const f = rng.between(0.28, 0.80) * (1 - smooth((r - 10.5) / 6.5));
      r += 0.10 * Math.pow(Math.max(0, r - 10), 2);
      const role = arm === 1 ? 1 : 0;
      add(r * Math.cos(a), rng.normal(0.04, 0.035), r * Math.sin(a), role, f, 0.2, rng.between(0.05, 0.102), 0);
    }

    // 3. 底座星芒闪烁 + 中心星海光核
    for (let i = 0; i < n(4000); i++) {
      let r = Math.sqrt(rng.between(2.5 * 2.5, 16 * 16));
      const a = rng.between(0, TAU);
      const fade = 1 - smooth((r - 10.5) / 6.5);
      r += 0.10 * Math.pow(Math.max(0, r - 10), 2);
      const role = rng.pick([4, 0, 1], [0.45, 0.31, 0.24]);
      add(r * Math.cos(a), rng.between(0.03, 0.12), r * Math.sin(a), role, 1.15 * fade, 0.2, rng.between(0.094, 0.21), 7);
    }

    for (let i = 0; i < n(800); i++) {
      const r = Math.abs(rng.normal(0.22, 0.13));
      const a = rng.between(0, TAU);
      add(r * Math.cos(a), rng.normal(0.38, 0.16), r * Math.sin(a), 0, rng.between(0.9, 1.25), 0.1, rng.between(0.055, 0.11), 7);
    }
    add(0, 0.35, 0, 0, 0.55, 0.0, 1.45, 6);
    add(0, 0.39, 0, 0, 1.05, 0.2, 0.52, 6);

    // 4. 星河瑞灯 · 十二瓣宫灯丝绸灯面 (kind 1)
    for (let i = 0; i < n(46000); i++) {
      const t = rng.rand();
      const a = rng.between(0, TAU);
      const rSurf = lanternRadius(t, a, true);
      const r = rSurf + rng.normal(0, 0.048);
      const y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t + rng.normal(0, 0.028);
      // 柔和纬线织纹与中腹暖红灯影（降低混金比例，让朱红灯面与十二道鎏金灯骨层次分明）
      const lattice = 0.85 + 0.20 * Math.pow(Math.abs(Math.sin(t * Math.PI * 8.0)), 3.0);
      const centerWarm = 0.72 + 0.38 * Math.sin(Math.PI * t);
      const role = rng.pick([1, 3, 0, 2], [0.64, 0.20, 0.10, 0.06]);
      const gain = rng.between(0.46, 0.94) * lattice * centerWarm;
      add(r * Math.cos(a), y, r * Math.sin(a), role, gain, 0.06, rng.between(0.046, 0.094), 1);
    }

    // 5. 十二道鎏金立体灯骨 + 上下鎏金莲瓣灯盖 + 瑞云金腰带 + 宝顶鎏金葫芦 (kind 2)
    // 5a. 十二道经线鎏金灯骨
    for (let i = 0; i < n(16000); i++) {
      const rib = rng.int(12);
      const t = rng.rand();
      const a = (rib / 12) * TAU + rng.normal(0, 0.016);
      const r = lanternRadius(t, a, true) + 0.055 + rng.normal(0, 0.020);
      const y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t + rng.normal(0, 0.016);
      const role = rng.pick([0, 2, 4], [0.52, 0.32, 0.16]);
      const gain = rng.between(0.88, 1.24);
      add(r * Math.cos(a), y, r * Math.sin(a), role, gain, 0.35, rng.between(0.048, 0.092), 2);
    }

    // 5b. 上下鎏金灯盖与莲瓣花口（y = 2.45 & y = 8.05）+ 宫灯中部瑞云金腰带（y = 5.25）
    for (let i = 0; i < n(9500); i++) {
      const which = rng.rand();
      const a = rng.between(0, TAU);
      if (which < 0.38) {
        // 下鎏金灯座与外翘莲瓣
        const petal = 0.18 * Math.pow(Math.abs(Math.cos(6 * a)), 1.6);
        const r = rng.between(0.52, 1.66) + petal + rng.normal(0, 0.022);
        const y = LANTERN_BOTTOM - 0.12 + 0.18 * (r / 1.75) + rng.normal(0, 0.025);
        add(r * Math.cos(a), y, r * Math.sin(a), rng.pick([0, 2]), rng.between(0.92, 1.28), 0.35, rng.between(0.050, 0.095), 2);
      } else if (which < 0.76) {
        // 上鎏金华盖与外翘莲瓣
        const petal = 0.22 * Math.pow(Math.abs(Math.cos(6 * a)), 1.5);
        const r = rng.between(0.42, 1.72) + petal + rng.normal(0, 0.022);
        const y = LANTERN_TOP + 0.12 - 0.16 * (r / 1.8) + rng.normal(0, 0.025);
        add(r * Math.cos(a), y, r * Math.sin(a), rng.pick([0, 2]), rng.between(0.92, 1.30), 0.35, rng.between(0.050, 0.095), 2);
      } else {
        // 中腹瑞云金丝回纹腰带
        const wave = 0.24 * Math.sin(12 * a);
        const t = 0.5 + wave / (LANTERN_TOP - LANTERN_BOTTOM);
        const r = lanternRadius(t, a, true) + 0.08 + rng.normal(0, 0.02);
        const y = 5.25 + wave + rng.normal(0, 0.035);
        add(r * Math.cos(a), y, r * Math.sin(a), rng.pick([0, 2, 4]), rng.between(0.95, 1.32), 0.3, rng.between(0.052, 0.094), 2);
      }
    }

    // 5c. 宝顶鎏金葫芦尖塔（y = 8.08 .. 9.08）
    for (let i = 0; i < n(3600); i++) {
      const u = rng.rand();
      const a = rng.between(0, TAU);
      // 宝顶两层圆润收束轮廓
      const gourd = u < 0.45
        ? 0.62 * Math.sin((u / 0.45) * Math.PI) + 0.24 * (1 - u)
        : 0.38 * Math.sin(((u - 0.45) / 0.55) * Math.PI) + 0.06;
      const r = Math.max(0.05, gourd) + rng.normal(0, 0.018);
      const y = LANTERN_TOP + 0.06 + u * 1.05;
      add(r * Math.cos(a), y, r * Math.sin(a), rng.pick([0, 2, 4]), rng.between(0.90, 1.28), 0.35, rng.between(0.048, 0.088), 2);
    }

    // 5d. 外环双螺旋流光瑞气丝带粒子（与 RibbonMesh 同轨，增强流动星尘）
    for (let i = 0; i < n(10000); i++) {
      const track = i % 2;
      const t = sampleArcT(rng);
      const [r0, a0, y0] = helixPoint(t, track * Math.PI);
      const w = ribbonWidth(t) * (track === 0 ? 1.0 : 0.72);
      const across = rng.between(-1, 1);
      const r = r0 - across * w * 0.28 + rng.normal(0, 0.025);
      const y = y0 + across * w + rng.normal(0, 0.022);
      const role = rng.pick([0, 2, 4], [0.46, 0.38, 0.16]);
      const gain = rng.between(0.75, 1.15) * Math.pow(Math.sin(Math.PI * t), 0.35);
      add(r * Math.cos(a0), y, r * Math.sin(a0), role, gain, 0.3, rng.between(0.045, 0.088), 1);
    }

    // 6. 垂落鎏金流苏与如意结环 (kind 8)
    // 6a. 如意结玉环（y = 2.16）
    for (let i = 0; i < n(2800); i++) {
      const a = rng.between(0, TAU);
      const tubeA = rng.between(0, TAU);
      const majorR = 0.36;
      const minorR = 0.075;
      const x = (majorR + minorR * Math.cos(tubeA)) * Math.cos(a);
      const y = 2.18 + minorR * Math.sin(tubeA) + 0.06 * Math.cos(4 * a);
      const z = (majorR + minorR * Math.cos(tubeA)) * Math.sin(a);
      add(x, y, z, rng.pick([0, 2, 4]), rng.between(0.95, 1.32), 0.3, rng.between(0.046, 0.085), 8);
    }
    // 6b. 18 缕垂落金红丝穗（y = 2.02 -> 0.58）
    for (let i = 0; i < n(16500); i++) {
      const strand = rng.int(18);
      const along = Math.pow(rng.rand(), 0.85);
      const y = 2.02 - along * 1.44 + rng.normal(0, 0.02);
      const baseR = 0.14 + 0.44 * Math.pow(along, 1.15);
      const a = (strand / 18) * TAU + rng.normal(0, 0.055) + along * 0.18;
      const r = baseR + rng.normal(0, 0.045 * (0.4 + along));
      const role = along > 0.72 ? rng.pick([0, 4, 2]) : rng.pick([1, 0, 3], [0.48, 0.34, 0.18]);
      const gain = rng.between(0.45, 1.02) * (1.0 - 0.18 * along);
      add(r * Math.cos(a), y, r * Math.sin(a), role, gain, 0.25, rng.between(0.042, 0.092), 8);
    }

    // 7. 宫灯内部温暖烛光光心体积 (kind 3)
    for (let i = 0; i < n(22000); i++) {
      const t = 0.12 + rng.rand() * 0.76;
      const mr = lanternRadius(t) * 0.76;
      const a = rng.between(0, TAU);
      // 偏向中心聚集的暖色烛心
      const frac = Math.pow(rng.rand(), 0.75);
      const r = mr * frac;
      const y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t;
      const coreFactor = 1.0 - frac * 0.65;
      const role = frac < 0.42 ? rng.pick([0, 2, 4], [0.55, 0.30, 0.15]) : rng.pick([1, 3, 0], [0.46, 0.34, 0.20]);
      add(r * Math.cos(a), y, r * Math.sin(a), role, rng.between(0.42, 1.05) * coreFactor, 0.28, rng.between(0.045, 0.105), 3);
    }

    // 8. 宫灯琉璃金珠装饰 (kind 11)
    for (let i = 0; i < n(680); i++) {
      const pick = rng.rand();
      let r, a, y;
      if (pick < 0.55) {
        // 沿 12 道灯骨均匀镶嵌金珠
        const rib = rng.int(12);
        const t = 0.08 + rng.rand() * 0.84;
        a = (rib / 12) * TAU;
        r = lanternRadius(t, a, true) + 0.10;
        y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t;
      } else if (pick < 0.82) {
        // 上下莲瓣灯口悬垂珠饰
        const isTop = rng.rand() < 0.5;
        a = (rng.int(24) / 24) * TAU + rng.normal(0, 0.02);
        r = isTop ? 1.88 : 1.80;
        y = isTop ? LANTERN_TOP - rng.between(0.02, 0.32) : LANTERN_BOTTOM - rng.between(0.05, 0.38);
      } else {
        // 宫灯外圈悬浮瑞光珠
        const t = rng.between(0.15, 0.88);
        a = rng.between(0, TAU);
        r = lanternRadius(t) * rng.between(1.06, 1.22);
        y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t;
      }
      const role = rng.pick([0, 2, 4, 1], [0.36, 0.28, 0.26, 0.10]);
      const sz = rng.rand() < 0.08 ? rng.between(0.32, 0.44) : rng.between(0.16, 0.30);
      add(r * Math.cos(a), y, r * Math.sin(a), role, 1.20, 0.25, sz, 11, rng.between(0.15, 0.8));
    }

    // 9. 灯身与星海底座十字闪烁星芒 (kind 10)
    for (let i = 0; i < n(180); i++) {
      const t = rng.between(0.05, 0.96);
      const a = rng.between(0, TAU);
      const r = lanternRadius(t, a, true) * rng.between(0.85, 1.18);
      const y = LANTERN_BOTTOM + (LANTERN_TOP - LANTERN_BOTTOM) * t;
      const role = rng.pick([2, 4, 0]);
      add(r * Math.cos(a), y, r * Math.sin(a), role, 1.38, 0.25, rng.between(0.33, 0.62), 10, rng.between(0.2, 1.3));
    }

    for (let i = 0; i < n(140); i++) {
      const r = rng.between(3.5, 15);
      const a = rng.between(0, TAU);
      const role = rng.pick([4, 0, 1], [0.45, 0.30, 0.25]);
      add(r * Math.cos(a), rng.between(0.05, 0.18), r * Math.sin(a), role, 1.2, 0.2, rng.between(0.24, 0.48), 10, rng.between(0.2, 1.2));
    }

    // 10. 遥远背景星辰 (kind 4)
    for (let i = 0; i < n(14000); i++) {
      const role = rng.pick([0, 2, 1], [0.45, 0.32, 0.23]);
      add(
        rng.between(-45, 45),
        rng.between(-7, 33),
        rng.between(-45, 45),
        role,
        rng.between(0.45, 1.15),
        0.15,
        rng.between(0.09, 0.216),
        4
      );
    }

    // 11. 升腾金箔星尘 (kind 5) 与前景暖色柔焦光斑 (kind 12)
    for (let i = 0; i < n(3000); i++) {
      const role = rng.pick([0, 4, 2, 1], [0.42, 0.26, 0.18, 0.14]);
      add(
        rng.between(-18, 18),
        rng.between(-3.5, 25.5),
        rng.between(-18, 18),
        role,
        rng.between(0.68, 1.28),
        0.22,
        rng.between(0.11, 0.26),
        5,
        rng.between(0.40, 1.05)
      );
    }

    for (let i = 0; i < n(65); i++) {
      const role = rng.pick([0, 4, 1], [0.46, 0.30, 0.24]);
      add(
        rng.between(-16, 16),
        rng.between(-3, 20),
        rng.between(-10, 12),
        role,
        0.28,
        0.18,
        rng.between(0.5, 1.12),
        12,
        rng.between(0.30, 0.78)
      );
    }

    // 12. 底座外圈补充星尘 (kind 13 / 14)
    for (let i = 0; i < n(10000); i++) {
      let r = Math.sqrt(extra.between(3.8 * 3.8, 16.5 * 16.5));
      const a = extra.between(0, TAU);
      const gain = extra.between(0.65, 1.15) * (1 - smooth((r - 10.5) / 6.5));
      r += 0.10 * Math.pow(Math.max(0, r - 10), 2);
      const role = extra.pick([4, 2, 0], [0.44, 0.30, 0.26]);
      add(r * Math.cos(a), extra.between(0.025, 0.10), r * Math.sin(a), role, gain, 0.2, extra.between(0.105, 0.22), 13, 0, extra);
    }

    for (let i = 0; i < n(4800); i++) {
      const r = Math.sqrt(extra.between(7 * 7, 22 * 22));
      const a = extra.between(0, TAU);
      const y = -Math.log(Math.max(1e-7, extra.rand())) + 0.08;
      const fade = (1 - smooth((r - 10) / 13)) * Math.exp(-y * 0.13);
      const role = extra.pick([0, 2, 1], [0.45, 0.30, 0.25]);
      add(r * Math.cos(a), y, r * Math.sin(a), role, fade * extra.between(0.38, 0.82), 0.15, extra.between(0.085, 0.205), 14, extra.between(0.2, 0.65), extra);
    }

    this.particleCount = positions.length / 3 + 1;
    this.uniforms.u_densityNormalizer.value = clamp(Math.pow(0.75 / qualityScale, 0.55), 0.75, 2.15);
    this.uniforms.u_sizeBoost.value = sizeBoost;

    this.geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    this.geometry.setAttribute('aScatterPos', new THREE.Float32BufferAttribute(scatterPositions, 3));
    this.geometry.setAttribute('aColorSpec', new THREE.Float32BufferAttribute(colorSpecs, 3));
    this.geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));
    this.geometry.setAttribute('aKind', new THREE.Float32BufferAttribute(kinds, 1));
    this.geometry.setAttribute('aSpeed', new THREE.Float32BufferAttribute(speeds, 1));
    this.geometry.computeBoundingSphere();

    return this.particleCount;
  }

  triggerPulse(worldPos) {
    this.uniforms.u_pulseOrigin.value.copy(worldPos);
    this.uniforms.u_pulseAge.value = 0;
    this.uniforms.u_pulseStrength.value = 1.0;
  }

  prepareCountdown() {
    this.uniforms.u_digits.value ??= createDigitTexture();
  }

  setTreeVisible(visible) {
    this.uniforms.u_treeVisible.value = visible;
    this.starPoints.visible = visible;
    this.starDepthPoints.visible = visible;
  }

  update(dt, elapsed, pixelScale, scatterFactor, introProgress = 1, countdown = -1, countdownRestore = 0) {
    this.uniforms.u_time.value = elapsed;
    this.uniforms.u_pixelScale.value = pixelScale;
    this.uniforms.u_scatter.value = scatterFactor;
    this.uniforms.u_intro.value = introProgress;
    this.uniforms.u_countdown.value = countdown;
    this.uniforms.u_countdownRestore.value = countdownRestore;

    this.starUniforms.u_time.value = elapsed;
    this.starUniforms.u_pixelScale.value = pixelScale;
    this.starUniforms.u_scatter.value = scatterFactor;
    this.starUniforms.u_intro.value = introProgress;
    this.starUniforms.u_countdownVisibility.value =
      1 - smooth(countdown / 0.58) * (1 - smooth(scatterFactor)) * (1 - countdownRestore);

    this.bigSnowUniforms.u_time.value = elapsed;
    this.bigSnowUniforms.u_pixelScale.value = pixelScale;
    this.bigSnowUniforms.u_intro.value = introProgress;

    if (this.uniforms.u_pulseStrength.value > 0.001) {
      this.uniforms.u_pulseAge.value += dt;
      if (this.uniforms.u_pulseAge.value > 3.2) {
        this.uniforms.u_pulseStrength.value = 0;
      }
    }
  }

  setLerpedTheme(paletteVectors, starBody, starCore, skyGlow) {
    for (let i = 0; i < 5; i++) {
      this.uniforms.u_palette.value[i].copy(paletteVectors[i]);
    }
    if (skyGlow) {
      this.uniforms.u_skyAtmo.value.copy(skyGlow);
    }
    this.uniforms.u_starCore.value.copy(starCore);
    this.starUniforms.u_starBody.value.copy(starBody);
    this.starUniforms.u_starCore.value.copy(starCore);

    const p1 = paletteVectors[1];
    const tintMax = Math.max(1, p1.x, p1.y, p1.z);
    this.bigSnowUniforms.u_tint.value.set(p1.x / tintMax, p1.y / tintMax, p1.z / tintMax);
  }

  starBodyDepthAtNDC(camera, ndcX, ndcY, width, height, hardwarePointLimit) {
    const u = this.starUniforms;
    const reveal = smooth((u.u_intro.value - 0.70) / 0.22) * u.u_countdownVisibility.value;
    if (reveal <= 0.001) return Infinity;

    const star = this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute('position'), 0);
    const morph = smooth(u.u_scatter.value);
    star.y = THREE.MathUtils.lerp(
      star.y + 0.12 * Math.sin(u.u_time.value * 0.95) * (1 - morph),
      STAR_SCATTER_HEIGHT,
      morph
    );
    camera.updateMatrixWorld();
    this.starPoints.localToWorld(star).applyMatrix4(camera.matrixWorldInverse);
    const depth = -star.z;
    if (depth < camera.near || depth > camera.far) return Infinity;

    star.applyMatrix4(camera.projectionMatrix);
    const pop = reveal * (1 + 0.34 * Math.sin(Math.PI * reveal));
    const pointSize = clamp(
      (1.68 * STAR_UV_SCALE * u.u_pixelScale.value * pop) / Math.max(depth, 0.1),
      2,
      Math.min(STAR_PIXEL_LIMIT, hardwarePointLimit)
    );
    const units = STAR_UV_SCALE / (pointSize * STAR_OUTLINE_SCALE);
    const x = (ndcX - star.x) * width * units;
    const y = (ndcY - star.y) * height * units;
    if (Math.abs(x) > 1 || Math.abs(y) > 1) return Infinity;

    let inside = false;
    for (let i = 0; i < STAR_OUTLINE.length; i++) {
      const [ax, ay] = STAR_OUTLINE[i];
      const [bx, by] = STAR_OUTLINE[(i + 1) % STAR_OUTLINE.length];
      if ((ay > y) !== (by > y) && x < ax + ((bx - ax) * (y - ay)) / (by - ay)) inside = !inside;
    }
    return inside ? depth : Infinity;
  }

  dispose() {
    this.uniforms.u_digits.value?.dispose();
    this.geometry.dispose();
    this.material.dispose();
    this.starGeometry.dispose();
    this.starMaterial.dispose();
    this.starDepthPoints.material.dispose();
    this.bigSnowGeometry.dispose();
    this.bigSnowMaterial.dispose();
  }
}
