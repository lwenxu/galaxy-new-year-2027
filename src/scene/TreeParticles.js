import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../config/scenes.js';
import { TAU, clamp, smooth, RNG } from './builders/common.js';
import { buildJiangnanScene } from './builders/jiangnanBuilder.js';

const LANTERN_BOTTOM = 2.45;
const LANTERN_TOP = 8.05;
const DIGIT_SAMPLES = 512;

// 跨年粒子倒计时字形：3 → 2 → 1 → 2027
const DIGIT_PATHS = [
  'M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41',
  'M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48',
  'M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47',
  [
    'M -108 -22 C -102 -42 -70 -44 -66 -24 C -62 -8 -88 10 -108 38 L -62 38',
    'M -26 -40 C -5 -40 -2 -14 -2 0 C -2 14 -5 40 -26 40 C -47 40 -50 14 -50 0 C -50 -14 -47 -40 -26 -40 Z',
    'M 10 -22 C 16 -42 48 -44 52 -24 C 56 -8 30 10 10 38 L 56 38',
    'M 68 -38 L 112 -38 C 98 -10 88 14 82 40',
  ].join(' '),
];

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

/** 兼容导出：供 PhotoWall 轨道布局与单测共用 */
export function lanternRadius(t, angle = 0, ribbed = false) {
  const u = clamp(t, 0, 1);
  const base = 1.48 + 1.98 * Math.pow(Math.sin(Math.PI * u), 0.72);
  if (!ribbed) return base;
  const bulge = 1.0 + 0.068 * Math.pow(Math.abs(Math.cos(6 * angle)), 0.72) * Math.sin(Math.PI * u);
  return base * bulge;
}

/** 环绕中心主景的螺旋轨道路径（供 PhotoWall 照片挂件与丝带共用） */
export function helixPoint(t, shift = 0) {
  const u = clamp(t, 0, 1);
  const r = lanternRadius(u) * 1.15 + 0.25 * Math.sin(u * Math.PI);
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
uniform vec3 u_animCenterA;
uniform vec3 u_animCenterB;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec;   // x: 主题色板索引(0..4), y: 亮度增益, z: 混金权重
attribute vec4 aCustomColor; // rgb: 建筑专属真实HDR色, w: 混合权重(0=纯主题, 0.7~0.86=建筑本色+主题氛围)
attribute vec4 aAnim;        // x: GPU动画类型(0..10), y/z/w: 对应参数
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

float canalCenterX_vs(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

float canalHalfW_vs(float z) {
  if (z <= 0.0) return mix(5.65, 6.05, smoothstep(0.0, 28.0, abs(z)));
  if (z <= 55.0) return mix(5.65, 3.85, smoothstep(0.0, 55.0, z));
  return mix(3.85, 3.05, smoothstep(55.0, 115.0, z));
}

vec3 butterflyCurve(float s) {
  float x = 1.65 * (1.0 - smoothstep(0.0, 0.52, s))
          + sin(s * 9.4) * (0.62 + 0.92 * sin(s * 3.14159265))
          - 0.30 * s;
  float y = 0.95 + 9.95 * pow(s, 0.92);
  float z = mix(-5.75, 2.25, smoothstep(0.0, 0.92, s))
          + cos(s * 7.6) * 0.68 * sin(s * 3.14159265);
  return vec3(x, y, z);
}

vec3 resolveRoleColor(float role, float secondaryBlend, vec4 customCol, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 themeCol = c0;
  if (idx == 1) themeCol = u_palette[1];
  else if (idx == 2) themeCol = u_palette[2];
  else if (idx == 3) themeCol = u_palette[3];
  else if (idx == 4) themeCol = u_palette[4];

  themeCol = mix(themeCol, c0, secondaryBlend * 0.42);
  // 建筑专属色与主题色和谐联动：既保留蓝瓦/红梅/粉莲/汉白玉/宝石蓝城堡本色，又让4套配色主题呈现迥异氛围
  float customWeight = customCol.w * 0.86;
  vec3 themeTint = normalize(themeCol + vec3(0.45)) * 1.32;
  vec3 base = customCol.w > 0.001
    ? mix(themeCol, customCol.rgb * mix(vec3(1.0), themeTint, 0.24), customWeight)
    : themeCol;
  float crown = smoothstep(8.2, 10.6, yPos);
  return mix(base, base * 1.12 + vec3(0.18, 0.12, 0.04), crown * 0.25);
}

void main() {
  int kind = int(aKind + 0.5);
  int animType = int(aAnim.x + 0.5);
  bool sceneBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || kind == 15 || kind == 16
    || (kind == 10 && position.y >= 0.5);
  if (!u_treeVisible && (sceneBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec3 pTree = position;
  float animFade = 1.0;
  float animGlow = 0.0;

  // 1. 分部件实时 GPU 动效（打铁花 / 音乐喷泉 / 旋转摩天轮 / 旋转木马 / 蝶舞星流 / 双龙瑞鹤 / 水波 / 热气球）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y + u_time * aSpeed + 4.0, 29.0) - 3.5;
    pTree.x += sin(u_time * 0.42 + aPhase) * 0.92;
    pTree.z += cos(u_time * 0.31 + aPhase * 0.81) * 0.55;
  } else if (animType == 1 || animType == 10) {
    // 非遗打铁花 (1) & 城堡音乐喷泉 (10) 实时重力抛物线火瀑/水弧
    float cyc = fract(u_time * aSpeed + aPhase * 0.15915494);
    float life = animType == 10 ? 1.28 : 1.52;
    float t = cyc * life;
    float az = aAnim.y;
    float vR = aAnim.z;
    float vY = aAnim.w;
    float grav = animType == 10 ? 5.65 : 3.85;
    pTree.x = position.x + cos(az) * vR * t;
    pTree.y = max(0.05, position.y + vY * t - 0.5 * grav * t * t);
    pTree.z = position.z + sin(az) * vR * t;
    animFade = smoothstep(0.0, 0.07, cyc) * (1.0 - smoothstep(0.70, 1.0, cyc));
    animGlow = (1.0 - cyc) * 0.55;
  } else if (animType == 2) {
    // 摩天轮转轮与星芒辐条持续旋转
    float wy = aAnim.y;
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, wy);
    rel.xy = rot2(rel.xy, u_time * aSpeed);
    rel.xz = rot2(rel.xz, -wy);
    pTree = u_animCenterA + rel;
  } else if (animType == 3) {
    // 摩天轮全景座舱：随轮公转且始终保持垂直悬垂微晃！
    float wy = 0.22;
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, wy);
    rel.xy = rot2(rel.xy, u_time * aSpeed);
    rel.xz = rot2(rel.xz, -wy);
    vec3 cab = aAnim.yzw;
    float swing = sin(u_time * 1.7 + aPhase) * 0.055 * max(0.0, -cab.y);
    cab.x += swing;
    pTree = u_animCenterA + rel + cab;
  } else if (animType == 4) {
    // 梦幻旋转木马：帐顶与8匹骏马绕柱旋转 + 骏马交替上下起伏奔腾
    vec3 rel = position - u_animCenterB;
    rel.xz = rot2(rel.xz, u_time * aSpeed);
    rel.y += aAnim.y * sin(u_time * 2.55 + aAnim.z);
    pTree = u_animCenterB + rel;
  } else if (animType == 5) {
    // 琉璃金莲 -> 古桥桥洞 -> 星空烟花：振翅金色蝴蝶流与蜿蜒星尘带
    float s = fract(aAnim.y + u_time * aSpeed);
    vec3 cPos = butterflyCurve(s);
    vec3 nextPos = butterflyCurve(min(1.0, s + 0.015));
    vec3 fwd = normalize(nextPos - cPos + vec3(0.0001));
    vec3 sideDir = normalize(cross(vec3(0.0, 1.0, 0.0), fwd) + vec3(0.0001));
    vec3 upDir = normalize(cross(fwd, sideDir));
    if (abs(aAnim.z) > 0.0001 || abs(aAnim.w) > 0.0001) {
      // 立体振翅金蝶
      float flap = 0.72 * sin(u_time * 11.2 + aPhase);
      float wx = aAnim.z;
      float wy = aAnim.w;
      float wingOut = wx * cos(flap);
      float wingLift = abs(wx) * sin(flap);
      pTree = cPos + sideDir * wingOut + fwd * wy + upDir * wingLift;
    } else {
      // 蝴蝶轨迹伴随星尘微粒
      float spiralA = s * 22.0 + aPhase;
      float spread = 0.16 + 0.36 * fract(aPhase * 3.17);
      pTree = cPos + sideDir * (cos(spiralA) * spread) + upDir * (sin(spiralA) * spread * 0.65);
    }
    animFade = smoothstep(0.0, 0.07, s) * (1.0 - smoothstep(0.88, 1.0, s));
    animGlow = 0.25 * (0.5 + 0.5 * sin(u_time * 6.0 + aPhase));
  } else if (animType == 6) {
    // 天坛双龙绕殿蜿蜒游走 & 殿顶双瑞鹤振翅翱翔
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, u_time * aSpeed);
    if (abs(aAnim.w) < 0.0001) {
      // 金龙蛇形律动
      float wave = sin(u_time * 2.6 - aAnim.y * 2.2);
      rel.y += aAnim.z * wave;
      rel.xz *= 1.0 + 0.036 * cos(u_time * 2.2 - aAnim.y * 2.0);
    } else {
      // 白鹤优雅拍翼
      float flap = sin(u_time * 4.4 + aAnim.y);
      rel.y += abs(aAnim.w) * 0.32 * flap + 0.16 * sin(u_time * 1.35 + aAnim.y);
    }
    pTree = u_animCenterA + rel;
  } else if (animType == 7) {
    // 水面涟漪与金波轻颤
    float wave = sin(u_time * 2.05 + position.x * 1.25 + position.z * 1.15);
    pTree.y += 0.028 * wave * aAnim.y;
    animGlow = max(0.0, wave) * 0.24 * aAnim.y;
  } else if (animType == 8) {
    // 悬挂宫灯与红梅花枝随夜风轻摆
    float drop = clamp((aAnim.z - position.y) / 1.35, 0.0, 1.5);
    float sway = aAnim.y * (0.35 + 0.65 * drop);
    pTree.x += sin(u_time * 1.55 + aPhase) * sway;
    pTree.z += cos(u_time * 1.25 + aPhase * 0.8) * sway * 0.65;
  } else if (animType == 9) {
    // 星穹热气球缓缓起伏飘浮
    pTree.y += aAnim.y * sin(u_time * 0.72 + aAnim.z);
    pTree.x += aAnim.w * sin(u_time * 0.40 + aAnim.z * 1.3);
    pTree.z += aAnim.w * 0.55 * cos(u_time * 0.35 + aAnim.z * 0.9);
  } else if (animType == 11) {
    // 纯粒子江南乌篷船 / 雕花彩灯画舫：实时沿蜿蜒运河顺流穿桥航行 + 船身柔波起伏！
    // position = 船体局部坐标(lx, ly, lz); aAnim = [11, z0, laneOffset, dirSignedScale]; aSpeed = 航速
    float dir = aAnim.w >= 0.0 ? 1.0 : -1.0;
    float sc = abs(aAnim.w);
    float zSpan = 90.0;
    float zMin = -20.0;
    float zBoat = mod(aAnim.y + u_time * aSpeed * dir - zMin, zSpan) + zMin;
    float cx = canalCenterX_vs(zBoat);
    float slope = (canalCenterX_vs(zBoat + 0.3) - canalCenterX_vs(zBoat - 0.3)) / 0.6;
    // 临近石拱桥洞时自然微靠河心穿行
    float nearArch = max(
      exp(-pow(zBoat / 3.4, 2.0)),
      max(exp(-pow((zBoat - 27.5) / 3.4, 2.0)), exp(-pow((zBoat - 55.5) / 3.4, 2.0)))
    );
    float hwRatio = canalHalfW_vs(zBoat) / 5.65;
    float laneX = aAnim.z * mix(1.0, 0.42, nearArch) * hwRatio;
    float bx = cx + laneX + sin(u_time * 0.45 + aPhase) * 0.12;
    float yaw = atan(slope * dir, dir) + sin(u_time * 0.55 + aPhase) * 0.035;

    vec3 loc = position * sc;
    // 船尾粒子水花尾迹微颤
    float wakeRipple = smoothstep(-1.2, -2.8, position.z) * 0.05 * sin(u_time * 4.5 + position.z * 6.0 + aPhase);
    loc.x += wakeRipple;
    loc.xz = rot2(loc.xz, yaw);
    float bob = 0.032 * sin(u_time * 1.75 + aPhase);
    pTree = vec3(bx + loc.x, max(0.03, loc.y + bob), zBoat + loc.z);
    // 远近两端柔和淡入淡出
    animFade = smoothstep(zMin, zMin + 3.0, zBoat) * (1.0 - smoothstep(zMin + zSpan - 4.0, zMin + zSpan, zBoat));
  } else if (animType == 12) {
    // 纯粒子游弋发光锦鲤鱼灯：沿椭圆水波轨迹灵动摆尾游动！
    // position = (centerX, localY, centerZ); aAnim = [12, localFwd, localSide, orbitRx]; aSpeed = 角速度
    float a = u_time * aSpeed + aPhase;
    float rx = aAnim.w;
    float rz = rx * 1.55;
    vec2 posXZ = position.xz + vec2(cos(a) * rx, sin(a) * rz);
    float sgn = aSpeed >= 0.0 ? 1.0 : -1.0;
    vec2 vel = normalize(vec2(-sin(a) * rx, cos(a) * rz) * sgn + vec2(0.0001));
    vec2 rightV = vec2(vel.y, -vel.x);
    float fwd = aAnim.y;
    float side = aAnim.z;
    // 优雅 S 形摆尾鱼身曲线（尾部大幅度摇曳，头部稳健领航！）
    float tailFactor = smoothstep(0.15, -0.65, fwd);
    float wag = sin(u_time * 7.6 + aPhase * 3.0 - fwd * 5.4) * (0.04 + 0.30 * tailFactor);
    vec2 pXZ = posXZ + vel * fwd + rightV * (side + wag);
    pTree = vec3(pXZ.x, position.y + 0.025 * sin(u_time * 2.4 + aPhase), pXZ.y);
    animGlow = 0.16 * (0.5 + 0.5 * sin(u_time * 4.2 + aPhase));
  } else if (kind == 14) {
    pTree.y += 0.14 * sin(u_time * aSpeed + aPhase);
    pTree.xz += 0.16 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
  } else if (kind == 3) {
    float flame = 0.022 * sin(u_time * 3.1 + aPhase * 2.0);
    pTree.y += 0.025 * cos(u_time * 2.6 + aPhase);
    animGlow = max(0.0, flame * 10.0);
  }

  // 开场自近景向远景万家灯火层层星光点亮（兼容所有纯粒子建筑、星桥、游船与万家灯火！）
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.24, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float zKey = clamp((pTree.z + 18.0) / 112.0, 0.0, 1.0);
      float hKey = clamp((pTree.y - 0.1) / 11.5, 0.0, 1.0);
      float waveKey = clamp(zKey * 0.65 + hKey * 0.35, 0.0, 1.0);
      float front = smoothstep(0.06, 0.82, u_intro);
      float appear = smoothstep(waveKey - 0.12, waveKey + 0.06, front * 1.14);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.40, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.05 * (1.0 - smoothstep(0.76, 0.94, u_intro));
    }
  }

  // 3. 跨年倒计时 3 → 2 → 1 → 2027 粒子形态重组（随相机朝向呈现）
  float digitAmount = 0.0;
  float sparkle = 0.0;
  bool isYearPhase = false;
  if (u_countdown >= 0.0 && sceneBody) {
    float phase = min(u_countdown, 3.999);
    int digit = int(phase);
    isYearPhase = (digit == 3);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391 + position.x * 0.137);
    int sampleId = int(seed * ${DIGIT_SAMPLES}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391 + position.y * 0.293);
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
    vec3 digitPos = vec3(0.0, 5.25, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 4. 盛景 <-> 星云 平滑变形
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
      float radialAtten = clamp(length(p.xz) * 0.15, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 5. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead + animGlow;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 14.5;
    float band = exp(-pow((dist - waveRadius) * 0.65, 2.0));
    float env = exp(-u_pulseAge * 1.42) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.34;
    v_rippleBoost += wave * 1.55;
  }

  // 5b. 建筑亮棱柔和流光呼吸脉冲
  if (kind == 2 && animType == 0 && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp(pTree.y / 10.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.15);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 22.0 : 9.0), 2.0));
    v_rippleBoost += w1 * 0.52 * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float effectiveAnimFade = mix(animFade, 1.0, max(digitAmount, morph));
  if (effectiveAnimFade <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.32;
  else if (kind == 13) sz *= 1.12;
  else if (kind == 1) sz *= 1.10;
  else if (kind == 2) sz *= 1.15;
  else if (kind == 5) sz *= 1.20;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.50, v_rippleBoost * 0.28);

  float maxSize = (kind == 6) ? 84.0
    : ((kind == 12) ? 50.0
    : ((kind == 16) ? 46.0
    : ((kind == 15) ? 18.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, aCustomColor, p.y)
           * aColorSpec.y * introFade * effectiveAnimFade;

  // 柔和前后立体景深分层
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.1), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.68 + 0.32 * smoothstep(-0.75, 0.75, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.86 + 0.14 * smoothstep(-0.75, 0.75, facing), 1.0, morph * 0.65);
  }

  // 大气透视（支持百米纵深万家灯火远景，远方万户暖光依然晶莹清晰）
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 14.0) / 112.0, 0.0, 1.0);
    float depthAtten = mix(1.10, 0.78, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.86 + u_skyAtmo * 10.0;
    col = mix(col, atmoTint, depthNorm * 0.16) * depthAtten;
  }

  // 外盘柔和渐暗
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(8.2, 16.0, length(position.xz));
    float foreground = smoothstep(0.45, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.28 + 0.14 * foreground) * (1.0 - morph);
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
    // 纯粒子星愿城堡全亮度闪耀（仅微调喷泉与柔光核避免过曝）
    float dioramaMix = (1.0 - smoothstep(0.0, 0.35, morph)) * (1.0 - digitAmount);
    if (animType == 1 || animType == 10) {
      col *= mix(1.0, 0.68, dioramaMix);
    } else if (kind == 6) {
      col *= mix(1.0, 0.55, dioramaMix);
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
  float pulse = 0.86 + 0.14 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 16.5 : ((v_kind == 0) ? 14.5 : 12.5);
    float haloK = (v_kind == 3) ? 0.072 : ((v_kind == 8) ? 0.048 : ((v_kind == 1) ? 0.036 : 0.022));
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.6);
    if (v_kind == 1) gain = 0.35;
    else if (v_kind == 2) gain = 0.44;
    else if (v_kind == 3) gain = 0.50;
    else if (v_kind == 8) gain = 0.38;
    else if (v_kind == 13) gain = 0.70;
    else if (v_kind == 14) gain = 0.74;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9 + u_time * 0.75;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.28, 0.58, abs(q.x) + 0.85 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.62 ? diamond : exp(-rr * 9.0);
    glow = 0.62 * exp(-rr * 9.5) + 0.24 * shape;
    pulse = 0.72 + 0.28 * sin(u_time * 3.2 + v_phase * 9.0);
    gain = 0.60;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.22 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.38 + 0.62 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.15;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 8.5) + 0.08 * exp(-rr * 2.6);
    pulse = 0.82 + 0.18 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.85;
  } else if (v_kind == 12) {
    glow = 0.26 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.44;
  } else if (v_kind == 15) {
    // 精致五瓣发光樱花/红梅精灵（克制通透、花瓣清晰分明，绝不叠爆成白棉团！）
    float rot = v_phase * 2.3 + sin(u_time * 0.9 + v_phase) * 0.20;
    vec2 q = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * p;
    float r = length(q);
    float ang = atan(q.y, q.x);
    float lobe = pow(0.5 + 0.5 * cos(5.0 * ang), 0.78);
    float petalEdge = 0.44 + 0.44 * lobe;
    float flowerMask = 1.0 - smoothstep(petalEdge - 0.12, petalEdge + 0.04, r);
    // 每瓣内部微妙的深玫红心到柔粉瓣沿渐变 + 纤细金蕊
    float petalDepth = 0.52 + 0.48 * smoothstep(0.16, 0.80, r);
    float centerGold = exp(-rr * 36.0);
    vec3 deepHeart = v_color * vec3(0.92, 0.36, 0.52);
    vec3 petalCol = mix(deepHeart, v_color * 0.92, petalDepth) * flowerMask;
    vec3 stamen = vec3(2.35, 1.62, 0.48) * centerGold * 0.65;
    float twinkle = 0.88 + 0.12 * sin(u_time * 2.4 + v_phase * 5.0);
    fragColor = vec4((petalCol + stamen) * twinkle * u_densityNormalizer * 0.34, 1.0);
    return;
  } else if (v_kind == 16) {
    // 摄影级圆鼓暖红宫灯精灵（透光丝绸、暗金灯骨、炽亮烛芯、上下金盖与流苏！）
    vec2 q = vec2(p.x, -p.y);
    vec2 bodyUv = vec2(q.x / 0.56, (q.y - 0.06) / 0.52);
    float bodyR = length(bodyUv);
    float bodyMask = 1.0 - smoothstep(0.84, 1.04, bodyR);
    float ribs = 0.80 + 0.20 * cos(q.x * 18.0);
    float candle = exp(-dot(q - vec2(0.0, 0.02), q - vec2(0.0, 0.02)) * 8.5);
    float caps = (exp(-pow((q.y - 0.58) * 18.0, 2.0)) + exp(-pow((q.y + 0.46) * 18.0, 2.0))) * step(abs(q.x), 0.28);
    float tassel = exp(-abs(q.x) * 22.0) * smoothstep(-0.44, -0.52, q.y) * (1.0 - smoothstep(-0.88, -0.96, q.y));
    float halo = exp(-dot(q - vec2(0.0, 0.04), q - vec2(0.0, 0.04)) * 3.4) * 0.45;
    float flicker = 0.90 + 0.10 * sin(u_time * 5.8 + v_phase * 4.7);
    vec3 silk = mix(vec3(1.82, 0.10, 0.04), vec3(2.65, 0.72, 0.12), clamp(candle * 1.15, 0.0, 1.0)) * ribs;
    vec3 core = vec3(3.15, 2.05, 0.72) * exp(-dot(q - vec2(0.0, 0.02), q - vec2(0.0, 0.02)) * 28.0);
    vec3 gold = vec3(2.25, 1.45, 0.36) * caps + vec3(2.15, 0.34, 0.10) * tassel;
    vec3 finalC = (silk + core) * bodyMask + gold + vec3(1.95, 0.28, 0.06) * halo;
    fragColor = vec4(finalC * flicker * 0.96, 1.0);
    return;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.72;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.88) * 0.48 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.11 + v_color * 0.68) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`;

// 独立的八芒迎新晨星 SDF 着色器（城堡尖塔星 / 天坛宝顶芒 / 星桥北辰）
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
uniform float u_starScale;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 basePos = position;
  basePos.y += 0.06 * sin(u_time * 1.15) * (1.0 - morph);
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
  float sz = 1.62 * u_starScale * ${STAR_UV_SCALE} * u_pixelScale * pop / max(clip.w, 0.1);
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

// 缓缓升空的 3D 祈福孔明灯（模式 0，用于星桥花树 & 祈年盛典） / 梦幻星穹浮光星珠（模式 1，用于星穹城堡）
const SKY_LANTERN_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;
uniform float u_skySpriteMode;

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
  float drift = u_time * 0.16 + sin(u_time * 0.15) * 0.55;
  p.y = mod(position.y + u_time * aSpeed + 3.0, 22.0) + 1.5;
  p.x = mod(position.x + drift * (0.42 + aSpeed * 0.22) + sin(u_time * 0.36 + aPhase) * 1.05 + 18.0, 36.0) - 18.0;
  p.z = position.z + cos(u_time * 0.30 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  v_defocus = 1.0 - smoothstep(10.0, 17.0, clip.w);
  float wrapFade = smoothstep(1.6, 5.2, p.y)
    * (1.0 - smoothstep(19.5, 23.2, p.y))
    * smoothstep(5.0, 9.5, clip.w);
  float introFade = smoothstep(0.22, 0.62, u_intro);
  // 留出画面中央主体清晰空间，孔明灯主要在左右与高空纵深飘飞
  float centerClear = smoothstep(3.0, 8.2, length(p.xz)) * 0.68 + 0.32;
  v_alpha = wrapFade * introFade * centerClear * (1.0 - smoothstep(15.5, 18.0, abs(p.x)));
  v_tilt = sin(u_time * (0.7 + abs(aSpin)) + aPhase) * 0.14;
  v_phase = aPhase;

  float modeScale = u_skySpriteMode > 0.5 ? 0.62 : 1.0;
  gl_PointSize = clamp(aSize * modeScale / max(clip.w, 0.1), 0.018, 0.074) * u_pixelScale;
}
`;

const SKY_LANTERN_FS = /* glsl */ `
uniform float u_time;
uniform vec3 u_tint;
uniform float u_skySpriteMode;

in float v_defocus;
in float v_tilt;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSkyLantern(vec2 q) {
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

  if (u_skySpriteMode > 0.5) {
    // 方案 B 城堡模式：梦幻嘉年华漂浮十字星芒光球
    float twinkle = 0.72 + 0.28 * sin(u_time * 3.8 + v_phase * 5.0);
    float core = exp(-dot(uv, uv) * 14.0);
    float crossRay = exp(-abs(uv.x) * 18.0) * exp(-abs(uv.y) * 2.4)
                   + exp(-abs(uv.y) * 18.0) * exp(-abs(uv.x) * 2.4);
    float halo = exp(-dot(uv, uv) * 3.2) * 0.32;
    vec3 orbCol = mix(vec3(1.15, 0.88, 0.52), vec3(0.68, 0.88, 1.25), fract(v_phase * 1.7));
    vec3 finalCol = (orbCol * (core * 1.25 + crossRay * 0.52 + halo)) * (1.0 - smoothstep(0.84, 1.0, r));
    fragColor = vec4(finalCol * twinkle * v_alpha * 0.75, 1.0);
    return;
  }

  // 方案 A & C 国风模式：暖光祈福孔明灯
  vec2 p = vec2(uv.x, -uv.y);
  float c = cos(v_tilt);
  float s = sin(v_tilt);
  vec2 q = mat2(c, -s, s, c) * p;

  float d = sdSkyLantern(q);
  float aa = max(0.022, 0.7 * length(dFdx(q))) + 0.055 * v_defocus;
  float bodyMask = 1.0 - smoothstep(-aa, aa, d);

  float flicker = 0.88 + 0.12 * sin(u_time * 6.5 + v_phase * 5.0) * cos(u_time * 4.2 + v_phase * 2.3);
  vec2 flamePos = q - vec2(0.0, -0.34);
  float flameCore = exp(-dot(flamePos, flamePos) * 26.0) * flicker;
  float innerGlow = exp(-dot(q - vec2(0.0, -0.14), q - vec2(0.0, -0.14)) * 3.8);

  float ribs = 0.90 + 0.10 * cos(q.x * 16.0);
  float rim = exp(-pow((q.y + 0.50) * 26.0, 2.0)) * step(abs(q.x), 0.34);

  vec3 topPaper = mix(vec3(0.95, 0.34, 0.14), u_tint * 0.95, 0.18);
  vec3 warmPaper = vec3(1.18, 0.66, 0.22);
  vec3 candleCol = vec3(1.55, 1.28, 0.78);
  vec3 paperCol = mix(topPaper, warmPaper, clamp(innerGlow * 1.15, 0.0, 1.0)) * ribs;
  paperCol += candleCol * flameCore * 0.95;
  paperCol += vec3(0.45, 0.28, 0.08) * rim * 0.45;

  float halo = exp(-max(d, 0.0) * 6.5) * 0.34 * flicker;
  vec3 outerGlow = vec3(1.05, 0.56, 0.18) * halo;

  float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
  vec3 finalCol = (paperCol * bodyMask * 0.82 + outerGlow) * edgeFade;
  fragColor = vec4(finalCol * v_alpha * (1.0 - 0.22 * v_defocus), 1.0);
}
`;

export class TreeParticles {
  constructor(initialTheme, initialSceneStyle = DEFAULT_SCENE_STYLE) {
    this.particleCount = 0;
    this.sceneStyle = resolveSceneStyle(initialSceneStyle).id;
    const styleCfg = resolveSceneStyle(this.sceneStyle);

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
      u_animCenterA: { value: new THREE.Vector3(...styleCfg.animCenterA) },
      u_animCenterB: { value: new THREE.Vector3(...styleCfg.animCenterB) },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;

    // 独立八芒迎新星愿晨星（远悬于江南天际，星云模式飞向中央）
    const starX = 0.0;
    const starZ = 48.0;
    this.starGeometry = new THREE.BufferGeometry();
    this.starGeometry.setAttribute('position', new THREE.Float32BufferAttribute([starX, styleCfg.starHeight, starZ], 3));
    this.starUniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_scatter: { value: 0 },
      u_intro: { value: 0 },
      u_countdownVisibility: { value: 1 },
      u_starScale: { value: styleCfg.starScale },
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
    this.starPoints.renderOrder = 4;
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

    // 缓缓升空的 20 盏祈福孔明灯 / 梦幻星芒（保留属性名 bigSnowPoints 兼容现有单测）
    const lanternRng = new RNG(992027);
    const lanternCount = 20;
    const bigPos = new Float32Array(lanternCount * 3);
    const bigSize = new Float32Array(lanternCount);
    const bigPhase = new Float32Array(lanternCount);
    const bigSpeed = new Float32Array(lanternCount);
    const bigSpin = new Float32Array(lanternCount);
    for (let i = 0; i < lanternCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      bigPos[i * 3] = side * lanternRng.between(4.2, 16.5);
      bigPos[i * 3 + 1] = lanternRng.between(1.5, 22.0);
      bigPos[i * 3 + 2] = lanternRng.between(-8.5, 11.5);
      bigSize[i] = lanternRng.between(0.88, 1.48);
      bigPhase[i] = lanternRng.between(0, TAU);
      bigSpeed[i] = lanternRng.between(0.38, 0.80);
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
      u_skySpriteMode: { value: styleCfg.skySpriteMode },
      u_tint: { value: new THREE.Vector3(p1[0] / tintMax, p1[1] / tintMax, p1[2] / tintMax) },
    };
    this.bigSnowMaterial = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.bigSnowUniforms,
      vertexShader: SKY_LANTERN_VS,
      fragmentShader: SKY_LANTERN_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    this.bigSnowPoints = new THREE.Points(this.bigSnowGeometry, this.bigSnowMaterial);
    this.bigSnowPoints.frustumCulled = false;
    this.bigSnowPoints.renderOrder = 2;

    this.group.add(this.points);
    this.group.add(this.starPoints);
    this.group.add(this.bigSnowPoints);
  }

  _applySceneMeta(styleId) {
    const cfg = resolveSceneStyle(styleId);
    this.sceneStyle = cfg.id;
    this.uniforms.u_animCenterA.value.set(...cfg.animCenterA);
    this.uniforms.u_animCenterB.value.set(...cfg.animCenterB);
    this.starUniforms.u_starScale.value = cfg.starScale;
    this.bigSnowUniforms.u_skySpriteMode.value = cfg.skySpriteMode;

    const starPosAttr = this.starGeometry.getAttribute('position');
    starPosAttr.setXYZ(0, 0.0, cfg.starHeight, 48.0);
    starPosAttr.needsUpdate = true;
  }

  rebuild(qualityScale, sizeBoost = 1.14, sceneStyle = this.sceneStyle) {
    this._applySceneMeta(sceneStyle);
    const data = buildJiangnanScene(qualityScale, this.sceneStyle);

    this.particleCount = data.positions.length / 3 + 1;
    this.uniforms.u_densityNormalizer.value = clamp(Math.pow(0.75 / qualityScale, 0.55), 0.75, 2.15);
    this.uniforms.u_sizeBoost.value = sizeBoost;

    this.geometry.setAttribute('position', new THREE.Float32BufferAttribute(data.positions, 3));
    this.geometry.setAttribute('aScatterPos', new THREE.Float32BufferAttribute(data.scatterPositions, 3));
    this.geometry.setAttribute('aColorSpec', new THREE.Float32BufferAttribute(data.colorSpecs, 3));
    this.geometry.setAttribute('aCustomColor', new THREE.Float32BufferAttribute(data.customColors, 4));
    this.geometry.setAttribute('aAnim', new THREE.Float32BufferAttribute(data.anims, 4));
    this.geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(data.sizes, 1));
    this.geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(data.phases, 1));
    this.geometry.setAttribute('aKind', new THREE.Float32BufferAttribute(data.kinds, 1));
    this.geometry.setAttribute('aSpeed', new THREE.Float32BufferAttribute(data.speeds, 1));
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
    star.x = THREE.MathUtils.lerp(star.x, 0, morph);
    star.y = THREE.MathUtils.lerp(
      star.y + 0.06 * Math.sin(u.u_time.value * 1.15) * (1 - morph),
      STAR_SCATTER_HEIGHT,
      morph
    );
    star.z = THREE.MathUtils.lerp(star.z, 0, morph);
    camera.updateMatrixWorld();
    this.starPoints.localToWorld(star).applyMatrix4(camera.matrixWorldInverse);
    const depth = -star.z;
    if (depth < camera.near || depth > camera.far) return Infinity;

    star.applyMatrix4(camera.projectionMatrix);
    const pop = reveal * (1 + 0.34 * Math.sin(Math.PI * reveal));
    const pointSize = clamp(
      (1.62 * u.u_starScale.value * STAR_UV_SCALE * u.u_pixelScale.value * pop) / Math.max(depth, 0.1),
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
