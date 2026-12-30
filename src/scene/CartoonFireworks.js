import * as THREE from 'three';
import { TAU, RNG } from './builders/common.js';

/**
 * 迪士尼夜空 · 卡通人物粒子烟花秀（100% GPU 纹理采样 + 相机朝向广告牌，60 FPS 零重绘！）
 * 在烟花绽放的瞬间于城堡夜空精准拼出 6 种高辨识度、超级可爱的发光卡通形象与童话符号：
 *  0: 蝴蝶结微笑米奇/米妮（经典双圆耳 + 蝴蝶结 + 弯弯笑眼 + 甜美微笑）
 *  1: 蝴蝶结微笑猫咪（尖耳 + 蝴蝶结 + 三根俏皮胡须 + 星星眼）
 *  2: 元气长耳小兔（俏皮微弯双长耳 + 粉红内耳 + 开心笑眼 + 小兔嘴）
 *  3: 皇冠微笑小熊（圆润小熊耳 + 迷你金皇冠 + 暖蜜鼻吻 + 腮红微笑）
 *  4: 微笑星愿小星星（圆润五角星萌脸 + 闪烁笑眼 + 满天小星尘）
 *  5: 童话皇冠翼心（双层玫瑰金爱心 + 公主三尖皇冠 + 梦幻羽翼）
 */

export const CARTOON_SHAPE_NAMES = ['mickey', 'kitty', 'bunny', 'bear', 'starFace', 'crownHeart'];

const SLOT_COUNT = 4;
const SHAPE_SAMPLES = 768;
const TRAIL_STEPS = 3;
const PARTICLES_PER_SLOT = SHAPE_SAMPLES * TRAIL_STEPS;
const TOTAL_PARTICLES = SLOT_COUNT * PARTICLES_PER_SLOT;

const LAUNCH_TIME = 0.48;
const BURST_LIFE = 4.15;
const TOTAL_LIFE = LAUNCH_TIME + BURST_LIFE;

/** 采样几何图形生成统一 768 点的卡通烟花轮廓（x, y, roleColor 0..3, sizeScale） */
export function buildCartoonShapePoints(shapeIndex) {
  const rng = new RNG(902700 + shapeIndex * 97);
  const pts = [];

  const pushPt = (x, y, role = 0, size = 1.0, jitter = 0.014) => {
    pts.push([
      x + rng.normal(0, jitter),
      y + rng.normal(0, jitter),
      role,
      size,
    ]);
  };

  const addArc = (cx, cy, rx, ry, a0, a1, count, role = 0, size = 1.0, jitter = 0.013) => {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0;
      const a = a0 + (a1 - a0) * t;
      pushPt(cx + rx * Math.cos(a), cy + ry * Math.sin(a), role, size, jitter);
    }
  };

  const addLine = (x0, y0, x1, y1, count, role = 0, size = 1.0, jitter = 0.012) => {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0;
      pushPt(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, role, size, jitter);
    }
  };

  const addFilledDot = (cx, cy, rx, ry, count, role = 1, size = 0.95) => {
    for (let i = 0; i < count; i++) {
      const a = rng.between(0, TAU);
      const r = Math.sqrt(rng.rand());
      pushPt(cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a), role, size, 0.008);
    }
  };

  const addBow = (bx, by, scale, tilt = 0, role = 1) => {
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const put = (lx, ly, r = role, sz = 1.15) => {
      pushPt(bx + (lx * ct - ly * st) * scale, by + (lx * st + ly * ct) * scale, r, sz, 0.012);
    };
    // 左右蓬松蝴蝶结瓣（双层心形折环）
    for (const side of [-1, 1]) {
      for (let i = 0; i < 48; i++) {
        const t = (i / 48) * TAU;
        const lx = side * (0.24 + 0.24 * Math.cos(t));
        const ly = 0.22 * Math.sin(t) * (0.72 + 0.35 * (side * lx > 0.2 ? 1 : 0));
        put(lx, ly, role, 1.12);
      }
      // 蝴蝶结内折线与小波点
      for (let k = 0; k < 10; k++) {
        const f = 0.14 + (k / 10) * 0.24;
        put(side * f, 0, 2, 0.95);
      }
    }
    // 蝴蝶结中央圆扣
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * TAU;
      put(0.11 * Math.cos(a), 0.11 * Math.sin(a), 2, 1.25);
    }
  };

  if (shapeIndex === 0) {
    // 0: 经典蝴蝶结微笑米奇/米妮（最经典一眼即识的迪士尼烟花主角！）
    // 主圆头轮廓 (r=0.66) + 双圆耳 (r=0.41, 位于左上与右上)
    addArc(0, -0.06, 0.66, 0.64, 0, TAU, 185, 0, 1.15);
    addArc(-0.68, 0.66, 0.40, 0.40, 0, TAU, 118, 0, 1.15);
    addArc(0.68, 0.66, 0.40, 0.40, 0, TAU, 118, 0, 1.15);
    // 经典额头爱心美人尖内轮廓
    addArc(-0.22, 0.14, 0.30, 0.34, Math.PI * 0.12, Math.PI * 1.18, 34, 2, 0.82);
    addArc(0.22, 0.14, 0.30, 0.34, -Math.PI * 0.18, Math.PI * 0.88, 34, 2, 0.82);
    // 头顶闪耀玫瑰粉大蝴蝶结
    addBow(0, 0.64, 0.92, 0, 1);
    // 开心大眼 + 鼻子 + 甜甜大笑 + 腮红
    addArc(-0.20, 0.10, 0.085, 0.14, 0, TAU, 22, 3, 1.12);
    addArc(0.20, 0.10, 0.085, 0.14, 0, TAU, 22, 3, 1.12);
    addFilledDot(0, -0.09, 0.10, 0.065, 18, 1, 1.10);
    addArc(0, -0.14, 0.34, 0.24, Math.PI * 1.14, Math.PI * 1.86, 44, 1, 1.18);
    addFilledDot(-0.40, -0.14, 0.09, 0.06, 14, 1, 0.95);
    addFilledDot(0.40, -0.14, 0.09, 0.06, 14, 1, 0.95);
  } else if (shapeIndex === 1) {
    // 1: 蝴蝶结微笑猫咪（萌系猫耳 + 六根胡须 + 右耳蝴蝶结！）
    // 宽椭圆猫脸
    addArc(0, -0.06, 0.78, 0.62, 0, TAU, 200, 0, 1.15);
    // 左右尖猫耳
    addLine(-0.66, 0.34, -0.58, 0.92, 38, 0, 1.15);
    addLine(-0.58, 0.92, -0.18, 0.54, 38, 0, 1.15);
    addLine(0.66, 0.34, 0.58, 0.92, 38, 0, 1.15);
    addLine(0.58, 0.92, 0.18, 0.54, 38, 0, 1.15);
    // 内耳粉饰
    addLine(-0.56, 0.44, -0.52, 0.76, 16, 1, 0.92);
    addLine(-0.52, 0.76, -0.28, 0.54, 16, 1, 0.92);
    // 右耳旁可爱蝴蝶结
    addBow(0.46, 0.66, 0.78, -0.38, 1);
    // 俏皮三对胡须
    for (const side of [-1, 1]) {
      addLine(side * 0.64, 0.04, side * 1.06, 0.14, 18, 2, 1.02);
      addLine(side * 0.66, -0.08, side * 1.10, -0.08, 18, 2, 1.02);
      addLine(side * 0.64, -0.20, side * 1.04, -0.30, 18, 2, 1.02);
    }
    // 亮晶晶大眼 + 暖金小圆鼻 + 微笑猫嘴 + 粉腮红
    addFilledDot(-0.28, 0.06, 0.075, 0.095, 22, 3, 1.15);
    addFilledDot(0.28, 0.06, 0.075, 0.095, 22, 3, 1.15);
    addFilledDot(0, -0.07, 0.085, 0.055, 18, 2, 1.18);
    addArc(-0.10, -0.17, 0.10, 0.08, Math.PI * 1.05, Math.PI * 1.95, 16, 1, 1.05);
    addArc(0.10, -0.17, 0.10, 0.08, Math.PI * 1.05, Math.PI * 1.95, 16, 1, 1.05);
    addFilledDot(-0.44, -0.12, 0.09, 0.055, 12, 1, 0.90);
    addFilledDot(0.44, -0.12, 0.09, 0.055, 12, 1, 0.90);
  } else if (shapeIndex === 2) {
    // 2: 元气长耳微笑小兔（一对高挑灵动长耳 + 弯弯开心笑眼！）
    // 圆润小兔脸
    addArc(0, -0.26, 0.66, 0.58, 0, TAU, 185, 0, 1.15);
    // 左直立长耳 + 内耳粉线
    addArc(-0.28, 0.66, 0.20, 0.56, -Math.PI * 0.28, Math.PI * 1.28, 92, 0, 1.15);
    addArc(-0.28, 0.64, 0.10, 0.36, -Math.PI * 0.20, Math.PI * 1.20, 46, 1, 1.02);
    // 右俏皮微斜长耳 + 内耳粉线
    const tilt = -0.28;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    for (let i = 0; i < 92; i++) {
      const a = -Math.PI * 0.28 + (Math.PI * 1.56 * i) / 91;
      const lx = 0.20 * Math.cos(a);
      const ly = 0.56 * Math.sin(a);
      pushPt(0.36 + lx * ct - ly * st, 0.62 + lx * st + ly * ct, 0, 1.15);
    }
    for (let i = 0; i < 46; i++) {
      const a = -Math.PI * 0.20 + (Math.PI * 1.40 * i) / 45;
      const lx = 0.10 * Math.cos(a);
      const ly = 0.36 * Math.sin(a);
      pushPt(0.36 + lx * ct - ly * st, 0.60 + lx * st + ly * ct, 1, 1.02);
    }
    // 弯弯笑眼 ^ ^ + 粉红鼻与 Y 微笑 + 粉腮红
    addArc(-0.24, -0.18, 0.12, 0.10, Math.PI * 0.12, Math.PI * 0.88, 28, 3, 1.22);
    addArc(0.24, -0.18, 0.12, 0.10, Math.PI * 0.12, Math.PI * 0.88, 28, 3, 1.22);
    addFilledDot(0, -0.32, 0.075, 0.055, 16, 1, 1.15);
    addArc(-0.09, -0.43, 0.09, 0.07, Math.PI * 1.05, Math.PI * 1.95, 18, 1, 1.08);
    addArc(0.09, -0.43, 0.09, 0.07, Math.PI * 1.05, Math.PI * 1.95, 18, 1, 1.08);
    addFilledDot(-0.40, -0.36, 0.10, 0.065, 16, 1, 0.95);
    addFilledDot(0.40, -0.36, 0.10, 0.065, 16, 1, 0.95);
    // 颈间小蝴蝶结
    addBow(0, -0.84, 0.62, 0, 2);
  } else if (shapeIndex === 3) {
    // 3: 皇冠微笑小熊（憨萌暖金小熊 + 头顶闪耀金皇冠 + 开心笑脸！）
    addArc(0, -0.10, 0.72, 0.64, 0, TAU, 195, 0, 1.15);
    // 左右圆熊耳 + 内耳暖金弧
    addArc(-0.60, 0.48, 0.27, 0.27, 0, TAU, 82, 0, 1.15);
    addArc(0.60, 0.48, 0.27, 0.27, 0, TAU, 82, 0, 1.15);
    addArc(-0.60, 0.48, 0.14, 0.14, 0, TAU, 32, 1, 0.95);
    addArc(0.60, 0.48, 0.14, 0.14, 0, TAU, 32, 1, 0.95);
    // 头顶精致三尖小皇冠
    addLine(-0.28, 0.56, 0.28, 0.56, 26, 2, 1.18);
    addLine(-0.28, 0.56, -0.34, 0.92, 22, 2, 1.18);
    addLine(-0.34, 0.92, -0.12, 0.72, 18, 2, 1.18);
    addLine(-0.12, 0.72, 0.0, 1.02, 22, 2, 1.24);
    addLine(0.0, 1.02, 0.12, 0.72, 18, 2, 1.18);
    addLine(0.12, 0.72, 0.34, 0.92, 22, 2, 1.18);
    addLine(0.34, 0.92, 0.28, 0.56, 22, 2, 1.18);
    addFilledDot(0, 1.05, 0.055, 0.055, 10, 1, 1.30);
    // 萌系嘴吻椭圆 + 小鼻 + 微笑 + 眼睛 + 腮红
    addArc(0, -0.24, 0.28, 0.20, 0, TAU, 54, 2, 0.95);
    addFilledDot(0, -0.18, 0.085, 0.06, 16, 1, 1.15);
    addArc(0, -0.22, 0.18, 0.13, Math.PI * 1.12, Math.PI * 1.88, 28, 1, 1.12);
    addFilledDot(-0.27, 0.08, 0.075, 0.085, 22, 3, 1.18);
    addFilledDot(0.27, 0.08, 0.075, 0.085, 22, 3, 1.18);
    addFilledDot(-0.46, -0.14, 0.10, 0.065, 14, 1, 0.95);
    addFilledDot(0.46, -0.14, 0.10, 0.065, 14, 1, 0.95);
  } else if (shapeIndex === 4) {
    // 4: 微笑星愿小星星（圆润 Q 萌五角星卡通人物 + 闪烁大眼与幸福笑脸！）
    const starPts = 360;
    for (let i = 0; i < starPts; i++) {
      const a = (i / starPts) * TAU + Math.PI / 2;
      // 圆润饱满的卡通五角星极坐标方程
      const r = 0.72 + 0.30 * Math.cos(5 * (a - Math.PI / 2));
      pushPt(r * Math.cos(a), r * Math.sin(a), i % 3 === 0 ? 2 : 0, 1.16, 0.014);
    }
    // 内圈微光描边
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * TAU + Math.PI / 2;
      const r = 0.56 + 0.22 * Math.cos(5 * (a - Math.PI / 2));
      pushPt(r * Math.cos(a), r * Math.sin(a), 3, 0.82, 0.018);
    }
    // 可爱萌脸：大圆眼 + 弯弯微笑 + 粉腮红
    addFilledDot(-0.22, 0.10, 0.08, 0.105, 28, 3, 1.22);
    addFilledDot(0.22, 0.10, 0.08, 0.105, 28, 3, 1.22);
    addArc(0, -0.08, 0.26, 0.19, Math.PI * 1.10, Math.PI * 1.90, 48, 1, 1.20);
    addFilledDot(-0.38, -0.08, 0.10, 0.065, 20, 1, 1.02);
    addFilledDot(0.38, -0.08, 0.10, 0.065, 20, 1, 1.02);
  } else {
    // 5: 童话皇冠翼心（双层浪漫发光爱心 + 公主皇冠 + 舒展羽翼！）
    for (let i = 0; i < 240; i++) {
      const t = (i / 240) * TAU;
      const x = 0.048 * 16 * Math.pow(Math.sin(t), 3);
      const y = 0.048 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 0.12;
      pushPt(x, y, 1, 1.18, 0.014);
    }
    for (let i = 0; i < 130; i++) {
      const t = (i / 130) * TAU;
      const x = 0.036 * 16 * Math.pow(Math.sin(t), 3);
      const y = 0.036 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 0.12;
      pushPt(x, y, 0, 0.96, 0.015);
    }
    // 顶部三尖公主金皇冠
    addLine(-0.34, 0.56, 0.34, 0.56, 26, 2, 1.20);
    addLine(-0.34, 0.56, -0.42, 0.96, 24, 2, 1.20);
    addLine(-0.42, 0.96, -0.15, 0.74, 20, 2, 1.20);
    addLine(-0.15, 0.74, 0.0, 1.08, 26, 2, 1.28);
    addLine(0.0, 1.08, 0.15, 0.74, 20, 2, 1.20);
    addLine(0.15, 0.74, 0.42, 0.96, 24, 2, 1.20);
    addLine(0.42, 0.96, 0.34, 0.56, 24, 2, 1.20);
    // 左右舒展精灵羽翼
    for (const side of [-1, 1]) {
      addArc(side * 0.94, 0.10, 0.42, 0.24, side > 0 ? -0.45 : Math.PI - 0.8, side > 0 ? 0.85 : Math.PI + 0.45, 36, 3, 1.05);
      addArc(side * 0.88, -0.08, 0.34, 0.18, side > 0 ? -0.55 : Math.PI - 0.6, side > 0 ? 0.65 : Math.PI + 0.55, 28, 3, 0.95);
    }
  }

  // 余下预算填充为环绕卡通主角绽放的轻盈星芒礼花光环，让烟花绽放感更加华丽逼真！
  while (pts.length < SHAPE_SAMPLES) {
    const a = rng.between(0, TAU);
    const ringR = rng.between(1.06, 1.44);
    const role = rng.rand() < 0.5 ? 2 : 3;
    pushPt(ringR * Math.cos(a), ringR * Math.sin(a), role, rng.between(0.55, 0.92), 0.03);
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

// 每个卡通烟花的专属绚丽四色方案（0=主体亮轮廓, 1=蝴蝶结/腮红/主饰, 2=皇冠/金饰星环, 3=闪亮眼睛/羽翼高光）
const CARTOON_PALETTES = [
  // 0: 经典米奇/米妮（香槟金轮廓 + 玫瑰粉蝴蝶结 + 晨金 + 钻白亮眼）
  [[4.10, 3.35, 1.95], [4.15, 0.92, 2.05], [4.05, 2.75, 0.92], [3.65, 4.05, 4.35]],
  // 1: 蝴蝶结猫咪（珍珠雪白 + 莓果粉蝴蝶结 + 香槟金 + 冰雪青蓝亮眼）
  [[3.95, 3.80, 4.15], [4.25, 0.88, 1.78], [4.05, 2.95, 1.15], [1.75, 3.65, 4.25]],
  // 2: 长耳小兔（樱花粉白 + 甜蜜桃粉内耳 + 晨金 + 湛蓝亮眼）
  [[4.15, 2.95, 3.45], [4.25, 1.15, 2.15], [4.10, 3.15, 1.25], [2.15, 3.85, 4.35]],
  // 3: 皇冠小熊（暖蜜焦糖金 + 珊瑚玫瑰腮红 + 闪耀金皇冠 + 珍珠白眼）
  [[4.15, 2.68, 0.96], [4.05, 1.25, 1.38], [4.30, 3.45, 1.15], [4.15, 4.05, 3.65]],
  // 4: 微笑小星星（璀璨阳光金 + 蜜桃腮红 + 天青高光 + 极光冰蓝眼）
  [[4.25, 3.25, 0.95], [4.15, 1.35, 1.85], [1.65, 3.65, 4.25], [2.45, 4.15, 4.35]],
  // 5: 皇冠翼心（粉紫玫瑰 + 炽烈桃红心 + 皇冠鎏金 + 冰雪羽翼白）
  [[3.95, 2.05, 3.85], [4.25, 0.92, 1.88], [4.25, 3.20, 1.05], [3.45, 4.05, 4.35]],
];

const CARTOON_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_globalAlpha;
uniform highp sampler2D u_shapeTex;
uniform vec3 u_camRight;
uniform vec3 u_camUp;
uniform vec4 u_slotOrigin[${SLOT_COUNT}];  // xyz: 绽放中心, w: age
uniform vec4 u_slotMeta[${SLOT_COUNT}];    // x: shapeIdx(0..5), y: scale, z: tilt, w: unused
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
  float size = 0.24;
  vec3 color = baseCol;
  float isTrail = aTrail;

  if (age < ${LAUNCH_TIME.toFixed(2)}) {
    // 升空流光彗星（仅前 36 颗粒子作为上升拖尾）
    if (aSampleIdx > 36.0 || aTrail > 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float tailFrac = aSampleIdx / 36.0;
    float t = clamp((age - tailFrac * 0.14) / ${LAUNCH_TIME.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.75);
    float rise = 6.8;
    pos = vec3(
      orig.x + sin(t * 5.0 + aSeed * 6.28) * 0.14 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - tailFrac) * smoothstep(0.0, 0.10, t) * (1.0 - smoothstep(0.88, 1.0, t)) * 0.95;
    color = mix(baseCol, vec3(4.2, 3.3, 1.8), 0.72);
    size = mix(0.28, 0.11, tailFrac);
  } else {
    float burstAge = age - ${LAUNCH_TIME.toFixed(2)};
    float lag = aTrail * 0.13;
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }

    // 1. 快速烟花径向炸开 -> 清晰璀璨定格卡通形象 -> 柔和微扩下垂飘散！
    float pop = 1.0 - pow(1.0 - clamp(t / 0.42, 0.0, 1.0), 3.4);
    float driftExpand = 1.0 + 0.17 * smoothstep(0.35, 3.1, t);
    float curScale = scale * pop * driftExpand;

    // 轻微可爱倾斜角 + 面向相机的立体广告牌投影（无论 360° 怎么旋转都清晰正对观众！）
    float ct = cos(tilt);
    float st = sin(tilt);
    vec2 localXY = vec2(sp.x * ct - sp.y * st, sp.x * st + sp.y * ct) * curScale;
    float zDepth = (aSeed - 0.5) * 0.24 * curScale;

    // 烟花绽放末段优雅垂落与微风散逸
    float lateFall = smoothstep(1.35, 3.45, t);
    float gravity = 0.16 * t * t + 0.65 * lateFall * lateFall;
    vec2 scatterOut = vec2(cos(aSeed * 37.0), sin(aSeed * 53.0)) * lateFall * lateFall * 0.48;

    pos = orig.xyz
        + u_camRight * (localXY.x + scatterOut.x)
        + u_camUp * (localXY.y - gravity + scatterOut.y)
        + cross(u_camRight, u_camUp) * zDepth;

    // 烟花闪粉频闪 + 爆裂瞬间炽白中心光 + 末段渐变为暖金垂柳余烬（克制亮度防过曝，让表情细节纤毫毕现！）
    float life = ${BURST_LIFE.toFixed(2)} * (0.86 + 0.14 * aSeed);
    float fadeOut = 1.0 - smoothstep(life * 0.58, life, t);
    float strobe = 0.74 + 0.26 * sin(u_time * 15.5 + aSeed * 67.0 + aSampleIdx * 0.35);
    float trailAtten = pow(1.0 - aTrail * 0.76, 1.75);

    alpha = smoothstep(0.0, 0.06, t) * fadeOut * strobe * trailAtten * 0.80;
    float flash = exp(-burstAge * 6.2);
    color = mix(baseCol, vec3(4.2, 3.9, 3.2), flash * 0.62);
    color = mix(color, vec3(3.5, 2.2, 0.80), lateFall * 0.58);

    size = sp.w * mix(0.185, 0.095, aTrail) * (0.76 + 0.34 * fadeOut);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.5, 13.5);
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
  // 极细锐利的烟花钻点核心（眼睛、蝴蝶结、胡须、小皇冠每一笔都清晰可爱！）
  float sharp = mix(19.0, 12.5, v_isTrail);
  float glow = 1.02 * exp(-rr * sharp) + 0.14 * exp(-rr * 3.2);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`;

// 4 个严格几何分离、永不重叠、且避开顶星与左上标题的迪士尼城堡环绕黄金空域（1槽1域，彻底告别重叠打架！）
const SKY_ZONES = [
  { side: 7.7, y: 7.1, back: 6.4, scale: 1.88, tilt: -0.08 },   // 0: 画面右侧中空（城堡右翼旁）
  { side: -7.8, y: 6.4, back: 6.4, scale: 1.88, tilt: 0.08 },   // 1: 画面左侧中空（稳居左上标题与倒计时下方！）
  { side: 3.9, y: 11.4, back: 7.4, scale: 1.84, tilt: -0.06 },  // 2: 画面右上方高空（距0号区 > 5.7 单位，永不重叠）
  { side: -3.5, y: 12.2, back: 7.8, scale: 1.72, tilt: 0.06 },  // 3: 画面左上方高空（高于 2027 标题、左离顶星，左右对称平衡！）
];

export class CartoonFireworks {
  constructor() {
    this.shapeTexture = createShapeTexture();
    this.slots = Array.from({ length: SLOT_COUNT }, (_, idx) => ({
      origin: new THREE.Vector4(0, 10, 8, -1),
      meta: new THREE.Vector4(idx % CARTOON_SHAPE_NAMES.length, 2.2, 0, 0),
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
    this._cooldown = 0.25;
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
    // 严格 1槽1空域绑定：只有对应空域空闲的槽位才允许发射，数学上杜绝两个卡通人物重叠！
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
    const jitterSide = (Math.random() - 0.5) * 0.45;
    const jitterY = (Math.random() - 0.5) * 0.40;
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

    // 实时同步相机右向与上向基向量，确保卡通烟花始终清晰面向观众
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
        const salvoZones = [0, 1, 2, 3];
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
