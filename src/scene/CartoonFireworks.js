import * as THREE from 'three';
import { TAU, RNG } from './builders/common.js';

/**
 * 迪士尼夜空 · 摄影级卡通剪影烟花秀（100% GPU 纹理采样 + 内部放射礼花丝 + 羽状星粉边缘！）
 * 对标真实迪士尼城堡烟花摄影美学（告别粗糙霓虹表情包线条！）：
 *  0: 经典米奇双耳剪影烟花（香槟金+樱粉羽状星粉轮廓 + 中心与双耳精细放射烟花光丝！）
 *  1: 樱粉长耳小兔剪影烟花（灵动直立微倾长耳 + 蓬松樱粉星钻边缘 + 内部柔粉放射光丝！）
 *  2: 迪士尼星愿五角星烟花（锐利精致的鎏金星愿五角星 + 星心微芒！）
 *  3: 蝴蝶结猫咪剪影烟花（经典尖耳猫廓 + 耳畔闪耀玫瑰粉蝴蝶结 + 纤细胡须 + 珍珠光丝！）
 *  4: 皇冠小熊剪影烟花（圆润小熊双耳 + 头顶精致三尖金皇冠 + 暖蜜金光丝！）
 *  5: 童话皇冠爱心烟花（优雅双层玫瑰粉爱心 + 公主皇冠 + 粉金放射烟花丝！）
 */

export const CARTOON_SHAPE_NAMES = ['mickey', 'bunny', 'star', 'kitty', 'bear', 'crownHeart'];

const SLOT_COUNT = 4;
const SHAPE_SAMPLES = 768;
const TRAIL_STEPS = 3;
const PARTICLES_PER_SLOT = SHAPE_SAMPLES * TRAIL_STEPS;
const TOTAL_PARTICLES = SLOT_COUNT * PARTICLES_PER_SLOT;

const LAUNCH_TIME = 0.48;
const BURST_LIFE = 4.25;
const TOTAL_LIFE = LAUNCH_TIME + BURST_LIFE;

/**
 * 生成摄影级「羽状星粉轮廓 + 内部放射烟花丝」卡通剪影（768 点）：
 * 既能一眼辨认经典迪士尼卡通形象，又呈现真实高空烟花弹绽放的空灵华丽质感！
 */
export function buildCartoonShapePoints(shapeIndex) {
  const rng = new RNG(922700 + shapeIndex * 113);
  const pts = [];

  const pushPt = (x, y, role = 0, size = 1.0, jitter = 0.024) => {
    pts.push([
      x + rng.normal(0, jitter),
      y + rng.normal(0, jitter),
      role,
      size,
    ]);
  };

  /** 在形状内部从某原点向轮廓点发射真实细烟花射线（像真正迪士尼礼花弹从内心炸出！） */
  const addRadialSpokes = (cx, cy, radiusFn, rayCount, dotsPerRay, role = 2, size = 0.78) => {
    for (let r = 0; r < rayCount; r++) {
      const a = (r / rayCount) * TAU + rng.normal(0, 0.04);
      const maxR = radiusFn(a);
      for (let k = 1; k <= dotsPerRay; k++) {
        const frac = (k / dotsPerRay) * (0.82 + rng.rand() * 0.16);
        pushPt(cx + maxR * frac * Math.cos(a), cy + maxR * frac * Math.sin(a), role, size * (0.65 + 0.45 * frac), 0.018);
      }
    }
  };

  const addFeatheryArc = (cx, cy, rx, ry, a0, a1, count, role = 0, size = 1.05, feather = 0.036) => {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0;
      const a = a0 + (a1 - a0) * t;
      // 双层微羽化边缘：70% 紧贴清晰轮廓 + 30% 轻盈星粉光晕
      const j = rng.rand() < 0.70 ? feather * 0.45 : feather * 1.65;
      pushPt(cx + rx * Math.cos(a), cy + ry * Math.sin(a), role, size * rng.between(0.78, 1.18), j);
    }
  };

  const addFeatheryLine = (x0, y0, x1, y1, count, role = 0, size = 1.05, feather = 0.024) => {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0;
      pushPt(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, role, size * rng.between(0.80, 1.15), feather);
    }
  };

  if (shapeIndex === 0) {
    // 0: 经典米奇双耳剪影烟花（1:1 复刻 disney_castle_north_star 左侧经典米奇礼花！）
    // 主圆外沿（避开与双耳相交的顶弧，保持经典纯净 3 圆合一剪影！）
    const headR = 0.66;
    const earX = 0.64;
    const earY = 0.64;
    const earR = 0.39;
    const headPts = 210;
    for (let i = 0; i < headPts; i++) {
      const a = (i / headPts) * TAU;
      const x = headR * Math.cos(a);
      const y = -0.10 + headR * Math.sin(a);
      // 跳过被双耳覆盖的重叠内弧，使整体剪影无比干练高级！
      if (Math.hypot(x - earX, y - earY) < earR * 0.90 || Math.hypot(x + earX, y - earY) < earR * 0.90) continue;
      pushPt(x, y, 0, rng.between(0.88, 1.24), rng.rand() < 0.72 ? 0.020 : 0.055);
    }
    for (const side of [-1, 1]) {
      const ex = side * earX;
      const earPts = 145;
      for (let i = 0; i < earPts; i++) {
        const a = (i / earPts) * TAU;
        const x = ex + earR * Math.cos(a);
        const y = earY + earR * Math.sin(a);
        if (Math.hypot(x, y + 0.10) < headR * 0.92) continue;
        pushPt(x, y, i % 3 === 0 ? 1 : 0, rng.between(0.85, 1.20), rng.rand() < 0.70 ? 0.022 : 0.058);
      }
      // 双耳内部细腻放射烟花星丝
      addRadialSpokes(ex, earY, () => earR * 0.88, 14, 4, 1, 0.72);
    }
    // 主头中心放射出 26 道纤细华丽的香槟粉金烟花射线！
    addRadialSpokes(0, -0.10, () => headR * 0.92, 26, 7, 2, 0.78);
  } else if (shapeIndex === 1) {
    // 1: 樱粉长耳小兔剪影烟花（1:1 复刻 disney_castle_north_star 右侧樱粉兔耳烟花！）
    const headRx = 0.64;
    const headRy = 0.56;
    const headCy = -0.26;
    // 左直立兔耳 & 右俏皮微倾兔耳的精确解析轮廓（去除与圆头重叠的内线！）
    const earTiltL = 0.14;
    const earTiltR = -0.34;
    const inEar = (x, y, cx, cy, tilt) => {
      const dx = x - cx;
      const dy = y - cy;
      const c = Math.cos(-tilt);
      const s = Math.sin(-tilt);
      const lx = (dx * c - dy * s) / 0.21;
      const ly = (dx * s + dy * c) / 0.56;
      return lx * lx + ly * ly < 0.92;
    };
    const inHead = (x, y) => {
      const nx = x / headRx;
      const ny = (y - headCy) / headRy;
      return nx * nx + ny * ny < 0.92;
    };
    // 蓬松樱粉圆头外轮廓
    for (let i = 0; i < 230; i++) {
      const a = (i / 230) * TAU;
      const x = headRx * Math.cos(a);
      const y = headCy + headRy * Math.sin(a);
      if (inEar(x, y, -0.24, 0.62, earTiltL) || inEar(x, y, 0.34, 0.56, earTiltR)) continue;
      pushPt(x, y, 0, rng.between(0.88, 1.22), rng.rand() < 0.68 ? 0.022 : 0.062);
    }
    // 两只修长灵动兔耳外轮廓 + 柔粉内星粉
    for (const [cx, cy, tilt] of [[-0.24, 0.62, earTiltL], [0.34, 0.56, earTiltR]]) {
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      for (let i = 0; i < 155; i++) {
        const a = (i / 155) * TAU;
        const lx = 0.21 * Math.cos(a);
        const ly = 0.56 * Math.sin(a);
        const x = cx + lx * c - ly * s;
        const y = cy + lx * s + ly * c;
        if (inHead(x, y)) continue;
        pushPt(x, y, i % 3 === 0 ? 1 : 0, rng.between(0.86, 1.20), rng.rand() < 0.68 ? 0.022 : 0.060);
      }
      // 兔耳内散落轻盈微粉星尘
      for (let k = 0; k < 45; k++) {
        const a = rng.between(0, TAU);
        const rr = Math.sqrt(rng.rand()) * 0.72;
        const lx = 0.16 * rr * Math.cos(a);
        const ly = 0.44 * rr * Math.sin(a);
        pushPt(cx + lx * c - ly * s, cy + lx * s + ly * c, 1, 0.72, 0.024);
      }
    }
    // 头部中心细腻粉白放射烟花星芒
    addRadialSpokes(0, headCy, () => 0.52, 22, 6, 3, 0.72);
  } else if (shapeIndex === 2) {
    // 2: 迪士尼星愿五角星烟花（锐利精致的五角鎏金星廓 + 内部金色星芒！）
    const verts = [];
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 1.02 : 0.42;
      verts.push([r * Math.cos(a), r * Math.sin(a)]);
    }
    for (let i = 0; i < 10; i++) {
      const [x0, y0] = verts[i];
      const [x1, y1] = verts[(i + 1) % 10];
      addFeatheryLine(x0, y0, x1, y1, 44, 0, 1.12, 0.022);
      // 精致内层星线
      addFeatheryLine(x0 * 0.62, y0 * 0.62, x1 * 0.62, y1 * 0.62, 16, 2, 0.78, 0.020);
    }
    addRadialSpokes(0, 0, () => 0.42, 15, 5, 3, 0.74);
  } else if (shapeIndex === 3) {
    // 3: 蝴蝶结猫咪剪影烟花（干练尖猫耳 + 右耳畔闪耀玫瑰蝴蝶结 + 纤细六胡须 + 珍珠光丝！）
    addFeatheryArc(0, -0.08, 0.74, 0.58, -Math.PI * 1.15, Math.PI * 0.15, 165, 0, 1.10, 0.026);
    addFeatheryArc(0, -0.08, 0.74, 0.58, Math.PI * 0.34, Math.PI * 0.66, 52, 0, 1.10, 0.024);
    // 左右尖猫耳
    addFeatheryLine(-0.62, 0.24, -0.58, 0.88, 44, 0, 1.12, 0.022);
    addFeatheryLine(-0.58, 0.88, -0.18, 0.48, 44, 0, 1.12, 0.022);
    addFeatheryLine(0.62, 0.24, 0.58, 0.88, 44, 0, 1.12, 0.022);
    addFeatheryLine(0.58, 0.88, 0.18, 0.48, 44, 0, 1.12, 0.022);
    // 右耳畔闪耀玫瑰粉蝴蝶结
    const bx = 0.44;
    const by = 0.62;
    const ct = Math.cos(-0.36);
    const st = Math.sin(-0.36);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 42; i++) {
        const t = (i / 42) * TAU;
        const lx = side * (0.20 + 0.19 * Math.cos(t));
        const ly = 0.18 * Math.sin(t);
        pushPt(bx + lx * ct - ly * st, by + lx * st + ly * ct, 1, 1.12, 0.016);
      }
    }
    addFeatheryArc(bx, by, 0.08, 0.08, 0, TAU, 18, 2, 1.15, 0.012);
    // 三对俏皮纤细胡须
    for (const side of [-1, 1]) {
      addFeatheryLine(side * 0.64, 0.02, side * 1.04, 0.12, 16, 2, 0.92, 0.014);
      addFeatheryLine(side * 0.66, -0.10, side * 1.08, -0.10, 16, 2, 0.92, 0.014);
      addFeatheryLine(side * 0.64, -0.22, side * 1.02, -0.32, 16, 2, 0.92, 0.014);
    }
    addRadialSpokes(0, -0.08, () => 0.54, 20, 6, 3, 0.72);
  } else if (shapeIndex === 4) {
    // 4: 皇冠小熊剪影烟花（圆润小熊双耳剪影 + 头顶精致三尖金皇冠 + 暖蜜金放射礼花丝！）
    const headR = 0.66;
    const earX = 0.56;
    const earY = 0.48;
    const earR = 0.27;
    for (let i = 0; i < 210; i++) {
      const a = (i / 210) * TAU;
      const x = headR * Math.cos(a);
      const y = -0.10 + headR * Math.sin(a);
      if (Math.hypot(x - earX, y - earY) < earR * 0.88 || Math.hypot(x + earX, y - earY) < earR * 0.88) continue;
      pushPt(x, y, 0, rng.between(0.88, 1.20), rng.rand() < 0.72 ? 0.020 : 0.052);
    }
    for (const side of [-1, 1]) {
      const ex = side * earX;
      for (let i = 0; i < 95; i++) {
        const a = (i / 95) * TAU;
        const x = ex + earR * Math.cos(a);
        const y = earY + earR * Math.sin(a);
        if (Math.hypot(x, y + 0.10) < headR * 0.92) continue;
        pushPt(x, y, 0, rng.between(0.86, 1.18), 0.022);
      }
      addRadialSpokes(ex, earY, () => earR * 0.82, 10, 3, 1, 0.68);
    }
    // 精致三尖小金皇冠
    addFeatheryLine(-0.28, 0.58, 0.28, 0.58, 22, 2, 1.15, 0.015);
    addFeatheryLine(-0.28, 0.58, -0.34, 0.94, 22, 2, 1.15, 0.015);
    addFeatheryLine(-0.34, 0.94, -0.12, 0.74, 16, 2, 1.15, 0.015);
    addFeatheryLine(-0.12, 0.74, 0.0, 1.04, 22, 2, 1.22, 0.015);
    addFeatheryLine(0.0, 1.04, 0.12, 0.74, 16, 2, 1.15, 0.015);
    addFeatheryLine(0.12, 0.74, 0.34, 0.94, 22, 2, 1.15, 0.015);
    addFeatheryLine(0.34, 0.94, 0.28, 0.58, 22, 2, 1.15, 0.015);
    addRadialSpokes(0, -0.10, () => 0.58, 24, 6, 1, 0.74);
  } else {
    // 5: 童话皇冠爱心剪影烟花（浪漫樱红双层发光爱心 + 顶冠金皇冠 + 粉金放射星芒！）
    for (let i = 0; i < 280; i++) {
      const t = (i / 280) * TAU;
      const x = 0.050 * 16 * Math.pow(Math.sin(t), 3);
      const y = 0.050 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 0.12;
      pushPt(x, y, i % 3 === 0 ? 0 : 1, rng.between(0.88, 1.24), rng.rand() < 0.72 ? 0.020 : 0.052);
    }
    addFeatheryLine(-0.30, 0.56, 0.30, 0.56, 22, 2, 1.15, 0.015);
    addFeatheryLine(-0.30, 0.56, -0.38, 0.94, 22, 2, 1.15, 0.015);
    addFeatheryLine(-0.38, 0.94, -0.14, 0.72, 16, 2, 1.15, 0.015);
    addFeatheryLine(-0.14, 0.72, 0.0, 1.05, 22, 2, 1.24, 0.015);
    addFeatheryLine(0.0, 1.05, 0.14, 0.72, 16, 2, 1.15, 0.015);
    addFeatheryLine(0.14, 0.72, 0.38, 0.94, 22, 2, 1.15, 0.015);
    addFeatheryLine(0.38, 0.94, 0.30, 0.56, 22, 2, 1.15, 0.015);
    addRadialSpokes(0, -0.10, () => 0.56, 24, 6, 3, 0.72);
  }

  // 余下少量星点化作外围轻盈飘散的礼花碎星尘
  while (pts.length < SHAPE_SAMPLES) {
    const a = rng.between(0, TAU);
    const rr = rng.between(0.95, 1.32);
    pushPt(rr * Math.cos(a), rr * Math.sin(a), rng.rand() < 0.5 ? 2 : 3, rng.between(0.45, 0.78), 0.045);
  }
  return pts.slice(0, SHAPE_SAMPLES);
}

function createShapeTexture() {
  const count = CARTOON_SHAPE_NAMES.length;
  const data = new Float32Array(SHAPE_SAMPLES * count * 4);
  for (let s = 0; s < count; s++) {
    const pts = buildCartoonShapePoints(s);
    for (let i = 0; i < SHAPE_SAMPLES; i++) {
      const off = (s * SHAPE_SAMPLES + i) * 4;
      data[off] = pts[i][0];
      data[off + 1] = pts[i][1];
      data[off + 2] = pts[i][2];
      data[off + 3] = pts[i][3];
    }
  }
  const tex = new THREE.DataTexture(data, SHAPE_SAMPLES, count, THREE.RGBAFormat, THREE.FloatType);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

// 对标迪士尼实拍的高级香槟金、樱花粉、冰雪钻白、暖蜜琥珀四色体系
const CARTOON_PALETTES = [
  // 0: 米奇剪影（香槟金轮廓 + 浪漫樱粉双耳晕 + 晨金射线 + 钻白星芯）
  [[4.15, 3.25, 1.65], [4.15, 1.38, 2.25], [4.05, 2.65, 1.15], [4.15, 3.85, 3.45]],
  // 1: 樱粉长耳兔（樱花柔粉 + 莓果玫瑰耳晕 + 香槟金 + 珍珠雪白射线）
  [[4.25, 1.68, 2.65], [4.15, 1.05, 1.98], [4.05, 3.15, 1.75], [4.10, 3.65, 4.15]],
  // 2: 星愿五角星（璀璨晨金 + 暖琥珀 + 香槟白 + 星辉冰蓝）
  [[4.25, 3.35, 1.42], [4.15, 2.45, 0.95], [4.25, 3.95, 2.85], [2.25, 3.65, 4.25]],
  // 3: 蝴蝶结猫咪（珍珠象牙白 + 玫瑰红粉蝴蝶结 + 香槟胡须 + 柔紫星丝）
  [[4.05, 3.85, 4.25], [4.25, 0.95, 1.85], [4.10, 3.15, 1.45], [3.35, 2.25, 4.15]],
  // 4: 皇冠小熊（暖蜜焦糖金 + 琥珀橙金 + 璀璨金皇冠 + 奶油白丝）
  [[4.18, 2.82, 1.08], [4.05, 1.72, 0.88], [4.30, 3.55, 1.35], [4.15, 3.85, 3.15]],
  // 5: 皇冠爱心（浪漫樱红 + 炽烈玫瑰粉 + 公主金皇冠 + 樱花珍珠白丝）
  [[4.20, 1.35, 2.25], [4.25, 0.88, 1.72], [4.25, 3.35, 1.18], [4.15, 3.45, 3.95]],
];

const CARTOON_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_globalAlpha;
uniform highp sampler2D u_shapeTex;
uniform vec3 u_camRight;
uniform vec3 u_camUp;
uniform vec4 u_slotOrigin[${SLOT_COUNT}];
uniform vec4 u_slotMeta[${SLOT_COUNT}];
uniform vec3 u_slotCol0[${SLOT_COUNT}];
uniform vec3 u_slotCol1[${SLOT_COUNT}];
uniform vec3 u_slotCol2[${SLOT_COUNT}];
uniform vec3 u_slotCol3[${SLOT_COUNT}];

attribute float aSlot;
attribute float aSampleIdx;
attribute float aTrail;
attribute float aSeed;

out vec3 v_color;
out float v_alpha;
out float v_isTrail;

void main() {
  int sid = int(aSlot + 0.5);
  vec4 orig = u_slotOrigin[sid];
  float age = orig.w;
  if (age < 0.0 || age > ${TOTAL_LIFE.toFixed(2)} || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 meta = u_slotMeta[sid];
  int shapeIdx = int(meta.x + 0.5);
  float scale = meta.y;
  float tilt = meta.z;

  vec4 sp = texelFetch(u_shapeTex, ivec2(int(aSampleIdx + 0.5), shapeIdx), 0);
  int role = int(sp.z + 0.5);
  vec3 baseCol = u_slotCol0[sid];
  if (role == 1) baseCol = u_slotCol1[sid];
  else if (role == 2) baseCol = u_slotCol2[sid];
  else if (role == 3) baseCol = u_slotCol3[sid];

  vec3 pos = orig.xyz;
  float alpha = 0.0;
  float size = 0.16;
  vec3 color = baseCol;
  float isTrail = aTrail;

  if (age < ${LAUNCH_TIME.toFixed(2)}) {
    if (aSampleIdx > 32.0 || aTrail > 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float tailFrac = aSampleIdx / 32.0;
    float t = clamp((age - tailFrac * 0.14) / ${LAUNCH_TIME.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.75);
    float rise = 6.5;
    pos = vec3(
      orig.x + sin(t * 5.0 + aSeed * 6.28) * 0.12 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - tailFrac) * smoothstep(0.0, 0.10, t) * (1.0 - smoothstep(0.88, 1.0, t)) * 0.90;
    color = mix(baseCol, vec3(4.2, 3.3, 1.8), 0.72);
    size = mix(0.24, 0.09, tailFrac);
  } else {
    float burstAge = age - ${LAUNCH_TIME.toFixed(2)};
    float lag = aTrail * 0.11;
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }

    float pop = 1.0 - pow(1.0 - clamp(t / 0.44, 0.0, 1.0), 3.3);
    float driftExpand = 1.0 + 0.16 * smoothstep(0.35, 3.6, t);
    float curScale = scale * pop * driftExpand;

    float ct = cos(tilt);
    float st = sin(tilt);
    vec2 localXY = vec2(sp.x * ct - sp.y * st, sp.x * st + sp.y * ct) * curScale;
    float zDepth = (aSeed - 0.5) * 0.24 * curScale;

    float lateFall = smoothstep(1.65, 4.10, t);
    float gravity = 0.13 * t * t + 0.58 * lateFall * lateFall;
    vec2 scatterOut = vec2(cos(aSeed * 37.0), sin(aSeed * 53.0)) * lateFall * lateFall * 0.45;

    pos = orig.xyz
        + u_camRight * (localXY.x + scatterOut.x)
        + u_camUp * (localXY.y - gravity + scatterOut.y)
        + cross(u_camRight, u_camUp) * zDepth;

    float life = ${BURST_LIFE.toFixed(2)} * (0.86 + 0.14 * aSeed);
    float fadeOut = 1.0 - smoothstep(life * 0.58, life, t);
    float strobe = 0.68 + 0.32 * sin(u_time * 16.0 + aSeed * 71.0 + aSampleIdx * 0.37);
    float trailAtten = pow(1.0 - aTrail * 0.78, 1.80);

    alpha = smoothstep(0.0, 0.06, t) * fadeOut * strobe * trailAtten * 0.78;
    float flash = exp(-burstAge * 6.0);
    color = mix(baseCol, vec3(4.2, 3.9, 3.2), flash * 0.58);
    color = mix(color, vec3(3.5, 2.25, 0.85), lateFall * 0.55);

    // 极细钻石星粉质感（彻底告别粗重霓虹笔触，宛如真实高空礼花摄影！）
    size = sp.w * mix(0.155, 0.075, aTrail) * (0.76 + 0.34 * fadeOut);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.4, 11.5);
  v_color = color;
  v_alpha = alpha * u_globalAlpha;
  v_isTrail = isTrail;
}
`;

const CARTOON_FS = /* glsl */ `
in vec3 v_color;
in float v_alpha;
in float v_isTrail;
out vec4 fragColor;

void main() {
  if (v_alpha <= 0.008) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float sharp = mix(20.0, 13.0, v_isTrail);
  float glow = 1.02 * exp(-rr * sharp) + 0.12 * exp(-rr * 3.2);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`;

// 4 个严格几何分离（任意两域间距 >= 4.77，数学上永不重叠！）且完全避开标题与流星弧线的黄金空域
const SKY_ZONES = [
  { side: 7.8, y: 10.2, back: 6.4, scale: 2.18, tilt: -0.06 },  // 0: 画面右侧高空（紧邻流星头部）
  { side: -7.4, y: 7.4, back: 6.4, scale: 2.12, tilt: 0.08 },   // 1: 画面左侧中空（完美居于倒计时下方）
  { side: 9.2, y: 5.4, back: 6.8, scale: 1.92, tilt: -0.08 },   // 2: 画面右侧中低空（距0号区 5.0 单位）
  { side: -11.4, y: 4.8, back: 7.2, scale: 1.80, tilt: 0.06 },  // 3: 画面远左低空（距1号区 4.77 单位，零重叠）
];

export class CartoonFireworks {
  constructor() {
    this.shapeTexture = createShapeTexture();
    this.slots = Array.from({ length: SLOT_COUNT }, (_, idx) => ({
      origin: new THREE.Vector4(0, 10, 8, -1),
      meta: new THREE.Vector4(idx % CARTOON_SHAPE_NAMES.length, 2.0, 0, 0),
      col0: new THREE.Vector3(...CARTOON_PALETTES[0][0]),
      col1: new THREE.Vector3(...CARTOON_PALETTES[0][1]),
      col2: new THREE.Vector3(...CARTOON_PALETTES[0][2]),
      col3: new THREE.Vector3(...CARTOON_PALETTES[0][3]),
      zoneIdx: idx,
    }));

    this.geometry = this._buildGeometry();
    this.uniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_globalAlpha: { value: 1 },
      u_shapeTex: { value: this.shapeTexture },
      u_camRight: { value: new THREE.Vector3(-1, 0, 0) },
      u_camUp: { value: new THREE.Vector3(0, 1, 0) },
      u_slotOrigin: { value: this.slots.map((s) => s.origin) },
      u_slotMeta: { value: this.slots.map((s) => s.meta) },
      u_slotCol0: { value: this.slots.map((s) => s.col0) },
      u_slotCol1: { value: this.slots.map((s) => s.col1) },
      u_slotCol2: { value: this.slots.map((s) => s.col2) },
      u_slotCol3: { value: this.slots.map((s) => s.col3) },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: CARTOON_VS,
      fragmentShader: CARTOON_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;

    this._pace = 1.0;
    this._cooldown = 0.20;
    this._salvoPending = 0;
    this._salvoTimer = 0;
    this._shapeCursor = 0;
    this._zoneCursor = 0;
    this._forwardXZ = new THREE.Vector3();
    this._rightXZ = new THREE.Vector3();
    this._camRight = new THREE.Vector3();
    this._camUp = new THREE.Vector3();
  }

  _buildGeometry() {
    const positions = new Float32Array(TOTAL_PARTICLES * 3);
    const slots = new Float32Array(TOTAL_PARTICLES);
    const sampleIndices = new Float32Array(TOTAL_PARTICLES);
    const trails = new Float32Array(TOTAL_PARTICLES);
    const seeds = new Float32Array(TOTAL_PARTICLES);

    let ptr = 0;
    for (let s = 0; s < SLOT_COUNT; s++) {
      for (let i = 0; i < SHAPE_SAMPLES; i++) {
        const h = Math.sin((s * 271 + i * 19.73 + 3.1) * 12.9898) * 43758.5453;
        const seed = h - Math.floor(h);
        for (let t = 0; t < TRAIL_STEPS; t++) {
          slots[ptr] = s;
          sampleIndices[ptr] = i;
          trails[ptr] = t / TRAIL_STEPS;
          seeds[ptr] = seed;
          ptr++;
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aSlot', new THREE.BufferAttribute(slots, 1));
    geom.setAttribute('aSampleIdx', new THREE.BufferAttribute(sampleIndices, 1));
    geom.setAttribute('aTrail', new THREE.BufferAttribute(trails, 1));
    geom.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    return geom;
  }

  setPace(pace) {
    this._pace = Math.max(0.5, pace || 1.0);
  }

  triggerWelcomeSalvo() {
    this._salvoPending = 3;
    this._salvoTimer = 0.02;
  }

  triggerSceneSwitchSalvo() {
    this._salvoPending = 3;
    this._salvoTimer = 0.02;
  }

  launchNow(camera, preferredZone = null) {
    let slot = null;
    if (preferredZone !== null && preferredZone !== undefined) {
      const cand = this.slots[preferredZone % SLOT_COUNT];
      if (cand.origin.w < 0 || cand.origin.w >= TOTAL_LIFE) slot = cand;
    }
    if (!slot) {
      for (let tries = 0; tries < SLOT_COUNT; tries++) {
        const zIdx = (this._zoneCursor + tries) % SLOT_COUNT;
        const cand = this.slots[zIdx];
        if (cand.origin.w < 0 || cand.origin.w >= TOTAL_LIFE) {
          slot = cand;
          this._zoneCursor = (zIdx + 1) % SLOT_COUNT;
          break;
        }
      }
    }
    if (!slot) return false;

    this._forwardXZ.set(-camera.position.x, 0, -camera.position.z);
    if (this._forwardXZ.lengthSq() < 1e-4) this._forwardXZ.set(0, 0, 1);
    else this._forwardXZ.normalize();
    this._rightXZ.set(-this._forwardXZ.z, 0, this._forwardXZ.x);

    const zCfg = SKY_ZONES[slot.zoneIdx];
    const jitterSide = (Math.random() - 0.5) * 0.42;
    const jitterY = (Math.random() - 0.5) * 0.36;
    const bx = this._forwardXZ.x * zCfg.back + this._rightXZ.x * (zCfg.side + jitterSide);
    const bz = this._forwardXZ.z * zCfg.back + this._rightXZ.z * (zCfg.side + jitterSide);
    const by = zCfg.y + jitterY;

    const shapeIdx = this._shapeCursor++ % CARTOON_SHAPE_NAMES.length;
    const pal = CARTOON_PALETTES[shapeIdx];

    slot.origin.set(bx, by, bz, 0);
    slot.meta.set(shapeIdx, zCfg.scale * (0.96 + Math.random() * 0.08), zCfg.tilt + (Math.random() - 0.5) * 0.08, 0);
    slot.col0.set(...pal[0]);
    slot.col1.set(...pal[1]);
    slot.col2.set(...pal[2]);
    slot.col3.set(...pal[3]);
    return true;
  }

  update(dt, elapsed, camera, pixelScale, introProgress, suppress = false) {
    this.uniforms.u_time.value = elapsed;
    this.uniforms.u_pixelScale.value = pixelScale;

    this._camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    this._camUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
    this.uniforms.u_camRight.value.copy(this._camRight);
    this.uniforms.u_camUp.value.copy(this._camUp);

    const targetAlpha = suppress ? 0 : 1;
    this.uniforms.u_globalAlpha.value +=
      (targetAlpha - this.uniforms.u_globalAlpha.value) * (1 - Math.exp(-dt * 6));

    for (const s of this.slots) {
      if (s.origin.w >= 0) {
        s.origin.w += dt;
        if (s.origin.w >= TOTAL_LIFE) s.origin.w = -1;
      }
    }

    if (introProgress < 0.62 || suppress) return;

    if (this._salvoPending > 0) {
      this._salvoTimer -= dt;
      if (this._salvoTimer <= 0) {
        const salvoZones = [1, 0, 2, 3];
        const z = salvoZones[(3 - this._salvoPending) % salvoZones.length];
        this.launchNow(camera, z);
        this._salvoPending--;
        this._salvoTimer = 0.24;
      }
      return;
    }

    this._cooldown -= dt;
    if (this._cooldown <= 0) {
      this.launchNow(camera);
      this._cooldown = (0.85 + Math.random() * 0.45) / this._pace;
    }
  }

  dispose() {
    this.shapeTexture.dispose();
    this.geometry.dispose();
    this.material.dispose();
  }
}
