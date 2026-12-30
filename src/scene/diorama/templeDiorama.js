import * as THREE from 'three';
import { TAU, lerp } from '../builders/common.js';
import { createGeometryBatch, createFiligreeBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 C · 盛世祈年星穹 · 万象更新大典（皇家宝石蓝琉璃瓦 + 月光汉白玉坛 + 金顶朱柱牌楼 + 盘龙瑞鹤版）
 * 彻底告别 CAD 蓝白线框圆锥、暗棕铁丝桶与海马状直龙：
 * - 祈年殿：纯着色器渲染的皇家深蓝釉面琉璃瓦棱与星尘钻闪（零 CAD 网格线！）+ 璀璨双金檐圈 + 翠青斗拱 + 「祈年殿」蓝底金匾
 * - 祈谷坛：月光莹白汉白玉浮雕三层圆坛（matType=4）+ 精雕汉白玉栏杆 + 发光金毯丹陛御道
 * - 双牌楼：真曲面鎏金庑殿飞檐顶 + 朱红圆柱（在汉白玉坛前清晰跃然眼前！）
 * - 双神龙与双瑞鹤：经典横向 S 型大盘旋华夏神龙（昂首向殿、张口长须分叉龙角、绯金仙带 + 祥云）+ 晶莹玉白流光瑞鹤
 * - 红梅枝桠：弯曲苍劲的金铜色老梅干 + 颗颗分明的五瓣红梅与宫灯
 */
export function createTempleDiorama(materials) {
  const group = new THREE.Group();
  const core = createGeometryBatch();
  const wire = createFiligreeBatch();

  const WHITE_JADE = [0.54, 0.51, 0.46];
  const JADE_WIRE = [1.48, 1.40, 1.24];
  const JADE_SOFT = [0.88, 0.82, 0.72];
  const GOLD_WIRE = [2.02, 1.46, 0.48];
  const GOLD_ROOF = [0.84, 0.58, 0.16];
  const BLUE_GLAZE = [0.16, 0.38, 1.36];
  const TEAL_DARK = [0.12, 0.58, 0.54];
  const TEAL_WIRE = [0.40, 1.65, 1.48];
  const CRIMSON_PILLAR = [0.95, 0.16, 0.10];
  const CRIMSON_WIRE = [1.85, 0.30, 0.18];
  const HALL_WARM = [1.15, 0.36, 0.12];
  const BARK_BRONZE = [0.34, 0.20, 0.08];

  // =========================================================================
  // 1. 三层月光汉白玉祈谷坛（温润莹白汉白玉 matType=4 + 360° 精雕白玉金丝双栏与丹陛御阶！）
  // =========================================================================
  const altarTiers = [
    { r: 7.20, y0: 0.14, h: 0.78, posts: 48 },
    { r: 5.82, y0: 0.92, h: 0.78, posts: 40 },
    { r: 4.48, y0: 1.70, h: 0.78, posts: 32 },
  ];

  const isStairGap = (a, tierR) => {
    const halfGap = 1.22 / tierR;
    for (const c of [-Math.PI / 2, Math.PI / 2, 0, Math.PI, -Math.PI]) {
      let d = Math.abs(a - c);
      if (d > Math.PI) d = TAU - d;
      if (d < halfGap) return true;
    }
    return false;
  };

  altarTiers.forEach((tier, ti) => {
    const yTop = tier.y0 + tier.h;
    core.addCylinder(tier.r, tier.r + 0.06, tier.h, 56, [0, tier.y0 + tier.h * 0.5, 0], WHITE_JADE, 4, 28 - ti * 4, 0.90, false, ti);
    wire.addCircle(0, yTop + 0.01, 0, tier.r + 0.03, 64, GOLD_WIRE);

    const halfGap = 1.22 / tier.r;
    const cardinals = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    for (let s = 0; s < 4; s++) {
      const a0 = cardinals[s] + halfGap;
      const aSpan = Math.PI / 2 - halfGap * 2;
      wire.addCircle(0, yTop + 0.50, 0, tier.r, 18, JADE_WIRE, s, a0, aSpan);
      wire.addCircle(0, yTop + 0.24, 0, tier.r, 18, JADE_SOFT, s, a0, aSpan);
    }
    for (let p = 0; p < tier.posts; p++) {
      const a = -Math.PI + (p / tier.posts) * TAU;
      if (isStairGap(a, tier.r)) continue;
      const px = tier.r * Math.cos(a);
      const pz = tier.r * Math.sin(a);
      wire.addLine([px, yTop, pz], [px, yTop + 0.64, pz], JADE_WIRE, p * 0.1);
    }
  });

  // 四向汉白玉实阶 + 正前鎏金丹陛石雕御道
  const buildStairs = (dirA, isFront) => {
    const cosD = Math.cos(dirA);
    const sinD = Math.sin(dirA);
    const rx = -sinD;
    const rz = cosD;
    const hw = isFront ? 1.22 : 0.92;
    const steps = 14;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const r = lerp(7.65, 4.46, u);
      const y = 0.16 + u * 2.34;
      if (s < steps) {
        const rm = lerp(7.65, 4.46, (s + 0.5) / steps);
        const ym = 0.16 + ((s + 0.5) / steps) * 2.34;
        core.addBox(hw * 2.0, 0.24, 0.34, [rm * cosD, ym - 0.12, rm * sinD], WHITE_JADE, 4, 8, 0.88, -dirA + Math.PI / 2);
      }
      const pL = [r * cosD - hw * rx, y, r * sinD - hw * rz];
      const pR = [r * cosD + hw * rx, y, r * sinD + hw * rz];
      wire.addLine(pL, pR, isFront ? JADE_WIRE : JADE_SOFT, s * 0.1);
      if (isFront) {
        const dL = [r * cosD - 0.44 * rx, y + 0.02, r * sinD - 0.44 * rz];
        const dR = [r * cosD + 0.44 * rx, y + 0.02, r * sinD + 0.44 * rz];
        wire.addLine(dL, dR, GOLD_WIRE, s * 0.1);
      }
    }
    for (const side of [-1, 1]) {
      const off = hw * side;
      wire.addLine([7.65 * cosD + off * rx, 0.16, 7.65 * sinD + off * rz], [4.46 * cosD + off * rx, 2.50, 4.46 * sinD + off * rz], JADE_WIRE);
      wire.addLine([7.65 * cosD + off * rx, 0.64, 7.65 * sinD + off * rz], [4.46 * cosD + off * rx, 2.98, 4.46 * sinD + off * rz], JADE_WIRE);
    }
    if (isFront) {
      for (const off of [-0.44, 0.44]) {
        wire.addLine([7.65 * cosD + off * rx, 0.18, 7.65 * sinD + off * rz], [4.46 * cosD + off * rx, 2.52, 4.46 * sinD + off * rz], GOLD_WIRE);
      }
    }
  };
  buildStairs(-Math.PI / 2, true);
  buildStairs(Math.PI / 2, false);
  buildStairs(0, false);
  buildStairs(Math.PI, false);

  // 正前延伸星光汉白玉神道 (z = -7.6 .. -11.4)
  core.addBox(2.86, 0.14, 3.85, [0, 0.08, -9.52], WHITE_JADE, 4, 12, 0.84);
  for (const sx of [-1.42, 1.42]) {
    wire.addLine([sx, 0.14, -7.6], [sx, 0.14, -11.4], JADE_SOFT);
    wire.addLine([sx, 0.62, -7.6], [sx, 0.62, -11.4], JADE_WIRE);
    for (let z = -7.8; z >= -11.4; z -= 0.72) {
      wire.addLine([sx, 0.14, z], [sx, 0.70, z], JADE_WIRE);
    }
  }
  for (const sx of [-0.52, 0.52]) {
    wire.addLine([sx, 0.16, -7.6], [sx, 0.16, -11.4], GOLD_WIRE);
  }

  // =========================================================================
  // 2. 前景左右对称双座 · 真曲面金顶朱柱鎏金牌楼（清晰挺立于汉白玉坛前！）
  // =========================================================================
  core.addCurvedPailouCore(4.25, -6.35, 0.28, GOLD_ROOF, CRIMSON_PILLAR, 1.0);
  wire.addPailouFiligree(4.25, -6.35, 0.28, GOLD_WIRE, CRIMSON_WIRE, 1.0);
  core.addCurvedPailouCore(-4.25, -6.35, -0.28, GOLD_ROOF, CRIMSON_PILLAR, 2.0);
  wire.addPailouFiligree(-4.25, -6.35, -0.28, GOLD_WIRE, CRIMSON_WIRE, 2.0);

  // =========================================================================
  // 3. 中心主体：天坛祈年殿（纯着色器皇家蓝琉璃瓦棱 + 璀璨金檐圈 + 翠青斗拱 + 朱红暖殿）
  // =========================================================================
  core.addCylinder(3.16, 3.20, 1.92, 36, [0, 3.44, 0], HALL_WARM, 0, 24, 0.92);
  for (let p = 0; p < 12; p++) {
    const a = (p / 12) * TAU;
    wire.addLine([3.25 * Math.cos(a), 2.48, 3.25 * Math.sin(a)], [3.25 * Math.cos(a), 4.44, 3.25 * Math.sin(a)], CRIMSON_WIRE, p * 0.2);
  }
  core.addCylinder(3.30, 3.28, 0.36, 36, [0, 4.42, 0], TEAL_DARK, 0, 28, 0.90);
  wire.addCircle(0, 4.28, 0, 3.32, 48, TEAL_WIRE);
  wire.addCircle(0, 4.54, 0, 3.34, 48, GOLD_WIRE);

  const roofTiers = [
    { y0: 4.46, h: 1.18, rBot: 4.55, rTop: 2.98, friezeH: 0.60, friezeR: 2.94, isTop: false, tiles: 72 },
    { y0: 6.08, h: 1.14, rBot: 3.74, rTop: 2.26, friezeH: 0.56, friezeR: 2.22, isTop: false, tiles: 60 },
    { y0: 7.58, h: 1.78, rBot: 2.98, rTop: 0.22, friezeH: 0, friezeR: 0, isTop: true, tiles: 48 },
  ];

  roofTiers.forEach((tier, ti) => {
    const roofFn = (u) => {
      const curveR = lerp(tier.rBot, tier.rTop, Math.pow(u, 0.85));
      const sag = Math.sin(u * Math.PI) * (tier.isTop ? 0.18 : 0.12);
      const r = Math.max(0.02, curveR - sag * 0.45);
      const y = Math.pow(u, 0.92) * tier.h - sag * 0.34 + (u < 0.08 ? 0.06 * (1 - u / 0.08) : 0);
      return [r, y];
    };
    const profile = [];
    for (let i = 0; i <= 14; i++) {
      const [r, y] = roofFn(i / 14);
      profile.push(new THREE.Vector2(r, y));
    }
    const roofGeom = new THREE.LatheGeometry(profile, 72);
    const m = new THREE.Matrix4().makeTranslation(0, tier.y0, 0);
    // 纯着色器皇家宝石蓝琉璃瓦面（零 CAD 横竖蓝白网格！）
    core.push(roofGeom, BLUE_GLAZE, 1, tier.tiles, 1.05, ti * 1.3, m);
    roofGeom.dispose();

    // 仅在三重檐口勾勒华贵双层鎏金檐线与顶冠细金线！
    wire.addCircle(0, tier.y0 + 0.02, 0, tier.rBot + 0.05, 72, GOLD_WIRE, ti);
    wire.addCircle(0, tier.y0 + 0.12, 0, tier.rBot - 0.06, 72, [1.25, 0.92, 0.34], ti + 0.2);

    if (tier.friezeH > 0) {
      core.addCylinder(tier.friezeR, tier.friezeR + 0.04, tier.friezeH, 36, [0, tier.y0 + tier.h + tier.friezeH * 0.32, 0], TEAL_DARK, 0, 28, 0.90);
      wire.addCircle(0, tier.y0 + tier.h + 0.08, 0, tier.friezeR + 0.06, 48, TEAL_WIRE);
      wire.addCircle(0, tier.y0 + tier.h + tier.friezeH * 0.62, 0, tier.friezeR + 0.06, 48, GOLD_WIRE);
    }
  });

  // 正前「祈年殿」皇家蓝底鎏金雕框竖匾（端庄悬挂于三重檐正中，完整不被金檐横切！）
  core.addBox(0.80, 0.94, 0.12, [0, 7.12, -2.58], [0.10, 0.24, 0.88], 6, 8, 1.05);
  wire.addPolyline([[-0.42, 6.64, -2.65], [0.42, 6.64, -2.65], [0.42, 7.60, -2.65], [-0.42, 7.60, -2.65]], GOLD_WIRE, true);
  wire.addPolyline([[-0.34, 6.72, -2.66], [0.34, 6.72, -2.66], [0.34, 7.52, -2.66], [-0.34, 7.52, -2.66]], GOLD_WIRE, true);
  for (const cy of [7.34, 7.12, 6.90]) {
    wire.addLine([-0.14, cy, -2.67], [0.14, cy, -2.67], GOLD_WIRE);
    wire.addLine([0, cy + 0.08, -2.67], [0, cy - 0.08, -2.67], GOLD_WIRE);
  }

  // 殿顶鎏金宝顶葫芦
  core.addSphere(0.32, 16, 12, [0, 9.48, 0], GOLD_ROOF, 1, 16, 1.05, 1.25);
  wire.addCircle(0, 9.42, 0, 0.34, 18, GOLD_WIRE);
  wire.addCircle(0, 9.72, 0, 0.22, 18, GOLD_WIRE);
  wire.addLine([0, 9.32, 0], [0, 10.08, 0], GOLD_WIRE);

  // =========================================================================
  // 4. 经典横向大 S 盘旋华夏神龙（昂首向殿、张口长须分叉龙角 + 绯红流光仙带 + 祥云卷涡！）
  // =========================================================================
  const dragonGroup = new THREE.Group();
  group.add(dragonGroup);
  const dragonGeoms = [];

  for (let d = 0; d < 2; d++) {
    const side = d === 0 ? 1 : -1;
    const dg = createGeometryBatch();
    const dw = createFiligreeBatch();
    const spinePts = [];
    const ribbonPts = [];
    for (let k = 0; k <= 28; k++) {
      const s = k / 28; // 0=外低龙尾, 1=昂首朝向殿顶的威武龙头
      // 经典东方大 S 盘龙曲线：横向舒展摆尾，至上段猛然向内回首朝向祈年殿宝顶！
      const x = side * (lerp(6.95, 4.10, s) + 1.15 * Math.sin(s * Math.PI * 2.55) - Math.pow(s, 3.0) * 0.65);
      const y = lerp(3.85, 7.85, Math.pow(s, 0.90)) + 0.72 * Math.sin(s * Math.PI * 2.25);
      const z = lerp(-0.85, 0.65, s) + 0.95 * Math.cos(s * Math.PI * 2.2);
      spinePts.push([x, y, z]);
      ribbonPts.push([x + side * 0.28, y - 0.30, z - 0.14]);
    }

    // 飘逸绯红与鎏金双层流光仙带（glowGlass mode=2）
    dg.addFlowRibbon(spinePts, (t) => 0.14 + 0.26 * Math.sin(t * Math.PI), 44, [1.85, 1.18, 0.32], d * 2);
    dg.addFlowRibbon(ribbonPts, (t) => 0.10 + 0.24 * Math.sin(t * Math.PI), 44, [1.78, 0.22, 0.14], d * 2 + 1);

    // 威武龙脊金线 + 清晰向内回首的龙头（吻部、张口下颌、分叉鹿角、飘逸龙须与焰鬃！）
    dw.addPolyline(spinePts, GOLD_WIRE, false, d);
    const head = spinePts[spinePts.length - 1];
    // 龙头吻部指向殿心 (-side 方向)
    const snout = [head[0] - side * 0.78, head[1] + 0.08, head[2] - 0.15];
    const jaw = [head[0] - side * 0.64, head[1] - 0.26, head[2] - 0.12];
    dw.addPolyline([[head[0] + side * 0.18, head[1] + 0.22, head[2]], [head[0] - side * 0.30, head[1] + 0.24, head[2] - 0.08], snout], GOLD_WIRE);
    dw.addPolyline([[head[0] + side * 0.08, head[1] - 0.12, head[2]], [head[0] - side * 0.22, head[1] - 0.24, head[2] - 0.08], jaw], GOLD_WIRE);
    // 飘逸分叉龙角（向后上方舒展）+ 长长弯曲双龙须
    for (const hs of [-1, 1]) {
      const hornMid = [head[0] + side * 0.38, head[1] + 0.50, head[2] + hs * 0.22];
      dw.addPolyline([head, hornMid, [head[0] + side * 0.78, head[1] + 0.82, head[2] + hs * 0.34]], GOLD_WIRE);
      dw.addLine(hornMid, [hornMid[0] + side * 0.14, hornMid[1] + 0.34, hornMid[2] + hs * 0.10], GOLD_WIRE);
      dw.addPolyline([snout, [snout[0] - side * 0.38, snout[1] - 0.18, snout[2] + hs * 0.24], [snout[0] - side * 0.82, snout[1] + 0.12, snout[2] + hs * 0.42]], GOLD_WIRE);
    }
    // 4 朵精雕如意鎏金红祥云卷涡
    for (let c = 0; c < 4; c++) {
      const cp = spinePts[5 + c * 6];
      const cloudPts = [];
      for (let j = 0; j <= 14; j++) {
        const u = j / 14;
        const a = u * TAU * 1.45;
        const sr = 0.74 * (1 - u * 0.65);
        cloudPts.push([cp[0] + side * (0.38 + sr * Math.cos(a)), cp[1] - 0.20 + sr * Math.sin(a) * 0.60, cp[2] + 0.12]);
      }
      dw.addPolyline(cloudPts, c % 2 === 0 ? GOLD_WIRE : CRIMSON_WIRE, false, c);
    }

    const gg = dg.build();
    const wg = dw.build();
    dragonGeoms.push(gg, wg);
    const gm = new THREE.Mesh(gg, materials.glowGlass);
    gm.renderOrder = 2;
    const gl = new THREE.LineSegments(wg, materials.filigreeLine);
    gl.renderOrder = 2;
    dragonGroup.add(gm, gl);
  }

  // =========================================================================
  // 5. 殿顶双瑞鹤（纯净透光玉白羽翼 glowGlass mode=3，永无暗面硬边！）
  // =========================================================================
  const createCraneWing = (side) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.14);
    shape.bezierCurveTo(side * 0.42, 0.28, side * 0.96, 0.18, side * 1.26, -0.16);
    shape.bezierCurveTo(side * 0.90, -0.24, side * 0.46, -0.22, 0, -0.14);
    shape.closePath();
    const g = new THREE.ShapeGeometry(shape, 8);
    g.rotateX(-Math.PI * 0.5);
    const b = createGeometryBatch();
    b.push(g, [1.85, 1.78, 1.68], 3, 8, 0.86, side);
    g.dispose();
    return b.build();
  };
  const craneLWG = createCraneWing(1);
  const craneRWG = createCraneWing(-1);
  const craneBodyLines = (() => {
    const cw = createFiligreeBatch();
    cw.addPolyline([[0, 0, -0.56], [0, 0.04, 0.08], [0, 0.18, 0.60], [0, 0.24, 0.94]], [2.1, 1.98, 1.75]);
    return cw.build();
  })();

  const cranes = [];
  for (let i = 0; i < 2; i++) {
    const holder = new THREE.Group();
    const body = new THREE.LineSegments(craneBodyLines, materials.filigreeLine);
    const lw = new THREE.Mesh(craneLWG, materials.glowGlass);
    const rw = new THREE.Mesh(craneRWG, materials.glowGlass);
    body.renderOrder = 2;
    lw.renderOrder = 2;
    rw.renderOrder = 2;
    holder.add(body, lw, rw);
    group.add(holder);
    cranes.push({
      holder,
      lw,
      rw,
      angle0: i === 0 ? -Math.PI * 0.26 : -Math.PI * 0.74,
      radius: 2.95 + i * 0.45,
      baseY: 8.85 + i * 0.30,
      speed: 0.22,
      phase: i * Math.PI,
    });
  }

  // =========================================================================
  // 6. 两侧斜逸盘曲的苍劲古梅树（浑然一体的 S 形自然曲干，绝无生硬直角拐弯！）
  // =========================================================================
  for (const side of [1, -1]) {
    const sx = side * 12.8;
    const sz = -1.5;
    // 主干从外侧斜逸弯曲伸入画面，自然衔接主梅枝
    const mainPlum = [
      [sx + side * 2.2, 0.06, sz + 0.65],
      [sx + side * 1.1, 1.65, sz + 0.30],
      [sx - side * 0.1, 3.15, sz - 0.05],
      [sx - side * 2.1, 4.40, sz - 0.50],
      [sx - side * 4.2, 5.40, sz - 0.85],
    ];
    core.addCurveTube(mainPlum, (t) => lerp(0.24, 0.028, Math.pow(t, 0.85)), 16, 7, BARK_BRONZE, 6, 6, 0.86, side);
    wire.addPolyline(mainPlum, GOLD_WIRE, false, side);

    const subBoughs = [
      { pts: [[sx + side * 0.55, 2.35, sz + 0.10], [sx - side * 1.45, 3.05, sz - 0.78], [sx - side * 3.8, 3.85, sz - 1.45]], r0: 0.11, r1: 0.024 },
      { pts: [[sx - side * 1.35, 3.95, sz - 0.32], [sx - side * 2.15, 4.95, sz - 0.30], [sx - side * 2.8, 5.9, sz - 0.25]], r0: 0.085, r1: 0.020 },
    ];
    for (const b of subBoughs) {
      core.addCurveTube(b.pts, (t) => lerp(b.r0, b.r1, t), 10, 6, BARK_BRONZE, 6, 6, 0.86, side);
      wire.addPolyline(b.pts, GOLD_WIRE, false, side);
    }
  }

  const coreMesh = new THREE.Mesh(core.build(), materials.solidArch);
  coreMesh.renderOrder = 1;
  group.add(coreMesh);

  const wireLines = new THREE.LineSegments(wire.build(), materials.filigreeLine);
  wireLines.renderOrder = 2;
  group.add(wireLines);

  // =========================================================================
  // 7. 祈谷坛四角极细非遗打铁花金雨（前侧各 124 道舒展发丝金弧！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [7.45, 0.48, -3.45], arcs: 124, spreadR: 5.25, minH: 3.3, maxH: 6.1, width: 0.022 },
      { origin: [-7.45, 0.48, -3.45], arcs: 124, spreadR: 5.25, minH: 3.3, maxH: 6.1, width: 0.022 },
      { origin: [7.15, 0.48, 3.85], arcs: 60, spreadR: 4.05, minH: 2.7, maxH: 4.9, width: 0.020 },
      { origin: [-7.15, 0.48, 3.85], arcs: 60, spreadR: 4.05, minH: 2.7, maxH: 4.9, width: 0.020 },
    ],
    882029
  );
  const fountainMesh = new THREE.Mesh(fountainGeom, materials.fountainArc);
  fountainMesh.renderOrder = 2;
  group.add(fountainMesh);

  const floorGeom = new THREE.PlaneGeometry(46, 42, 1, 1);
  floorGeom.rotateX(-Math.PI / 2);
  const floorMesh = new THREE.Mesh(floorGeom, materials.ground);
  floorMesh.position.y = 0.02;
  floorMesh.renderOrder = 0;
  group.add(floorMesh);

  return {
    group,
    groundMode: 2,
    update(elapsed) {
      dragonGroup.position.y = 0.16 * Math.sin(elapsed * 1.45);
      dragonGroup.rotation.y = elapsed * 0.035;
      for (const c of cranes) {
        const a = c.angle0 - elapsed * c.speed;
        const x = c.radius * Math.cos(a);
        const z = c.radius * Math.sin(a);
        const y = c.baseY + 0.18 * Math.sin(elapsed * 1.35 + c.phase);
        c.holder.position.set(x, y, z);
        c.holder.lookAt(c.radius * Math.cos(a - 0.12), y, c.radius * Math.sin(a - 0.12));
        const flap = 0.44 * Math.sin(elapsed * 4.4 + c.phase);
        c.lw.rotation.z = flap;
        c.rw.rotation.z = -flap;
      }
    },
    dispose() {
      coreMesh.geometry.dispose();
      wireLines.geometry.dispose();
      for (const g of dragonGeoms) g.dispose();
      craneBodyLines.dispose();
      craneLWG.dispose();
      craneRWG.dispose();
      fountainGeom.dispose();
      floorGeom.dispose();
    },
  };
}
