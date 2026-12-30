import * as THREE from 'three';
import { TAU, lerp, RNG } from '../builders/common.js';
import { createGeometryBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 C · 盛世祈年星穹 · 万象更新大典（深皇家琉璃蓝 + 温润月影汉白玉 + 精雕龙鳞版）
 */
export function createTempleDiorama(materials) {
  const group = new THREE.Group();
  const solid = createGeometryBatch();
  const rng = new RNG(302703);

  // 严格控制的宫廷级深邃夜景色彩（月影润白汉白玉 + 皇家深蓝琉璃瓦）
  const WHITE_JADE = [0.84, 0.78, 0.70];
  const MARBLE_RAIL = [1.02, 0.94, 0.82];
  const GOLD = [1.35, 0.90, 0.24];
  const GOLD_BRIGHT = [1.95, 1.38, 0.42];
  const ROYAL_BLUE = [0.12, 0.32, 1.18];
  const DOUGONG_TEAL = [0.18, 0.88, 0.76];
  const CRIMSON_HALL = [1.05, 0.13, 0.08];
  const WARM_DOOR = [1.28, 0.42, 0.14];
  const PLUM_ROSE = [1.38, 0.22, 0.44];
  const PLUM_LIGHT = [1.62, 0.58, 0.78];
  const CRANE_WHITE = [1.55, 1.48, 1.42];

  // =========================================================================
  // 1. 三层汉白玉祈谷坛（月影雕刻明暗分明，三层同心圆台与栏杆清晰立现！）
  // =========================================================================
  const altarTiers = [
    { r: 7.20, y0: 0.14, h: 0.78, posts: 44 },
    { r: 5.82, y0: 0.92, h: 0.78, posts: 36 },
    { r: 4.48, y0: 1.70, h: 0.78, posts: 28 },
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

  altarTiers.forEach((tier) => {
    const yTop = tier.y0 + tier.h;
    solid.addCylinder(tier.r, tier.r + 0.08, tier.h, 48, [0, tier.y0 + tier.h * 0.5, 0], WHITE_JADE, 2, 24, 0.86);
    // 台沿深金细线区隔三层圆台
    solid.addTorus(tier.r + 0.02, 0.046, 6, 64, [0, yTop - 0.02, 0], GOLD_BRIGHT, 4, 12, 1.05);

    const halfGap = 1.22 / tier.r;
    const cardinals = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    for (let s = 0; s < 4; s++) {
      const a0 = cardinals[s] + halfGap;
      const a1 = cardinals[s] + Math.PI / 2 - halfGap;
      const railTop = [];
      const railMid = [];
      for (let k = 0; k <= 12; k++) {
        const a = lerp(a0, a1, k / 12);
        railTop.push([tier.r * Math.cos(a), yTop + 0.48, tier.r * Math.sin(a)]);
        railMid.push([tier.r * Math.cos(a), yTop + 0.22, tier.r * Math.sin(a)]);
      }
      solid.addCurveTube(railTop, 0.045, 16, 5, MARBLE_RAIL, 2, 6, 0.96);
      solid.addCurveTube(railMid, 0.032, 16, 4, WHITE_JADE, 2, 6, 0.84);
    }

    for (let p = 0; p < tier.posts; p++) {
      const a = -Math.PI + (p / tier.posts) * TAU;
      if (isStairGap(a, tier.r)) continue;
      const px = tier.r * Math.cos(a);
      const pz = tier.r * Math.sin(a);
      solid.addCylinder(0.048, 0.058, 0.62, 6, [px, yTop + 0.31, pz], MARBLE_RAIL, 2, 4, 0.96);
      solid.addSphere(0.066, 6, 6, [px, yTop + 0.65, pz], GOLD_BRIGHT, 4, 4, 1.15);
    }
  });

  // 四向石阶与正前鎏金丹陛御道
  const buildStairs = (dirA, isFront) => {
    const cosD = Math.cos(dirA);
    const sinD = Math.sin(dirA);
    const w = isFront ? 2.42 : 1.85;
    const steps = 12;
    for (let s = 0; s < steps; s++) {
      const u = s / steps;
      const r = lerp(7.55, 4.48, u);
      const y = 0.14 + u * 2.34;
      solid.addBox(w, 0.22, 0.34, [r * cosD, y + 0.11, r * sinD], WHITE_JADE, 2, 6, 0.88, -dirA + Math.PI / 2);
      if (isFront) {
        solid.addBox(0.88, 0.24, 0.36, [r * cosD, y + 0.13, r * sinD], GOLD, 4, 8, 1.12, -dirA + Math.PI / 2);
      }
    }
    const rx = -sinD;
    const rz = cosD;
    for (const side of [-1, 1]) {
      const hw = w * 0.52 * side;
      solid.addTubeSegment(
        [7.65 * cosD + hw * rx, 0.58, 7.65 * sinD + hw * rz],
        [4.42 * cosD + hw * rx, 2.98, 4.42 * sinD + hw * rz],
        0.065,
        0.065,
        6,
        MARBLE_RAIL,
        2,
        6,
        0.98
      );
    }
  };
  buildStairs(-Math.PI / 2, true);
  buildStairs(Math.PI / 2, false);
  buildStairs(0, false);
  buildStairs(Math.PI, false);

  solid.addBox(2.75, 0.14, 4.0, [0, 0.08, -9.55], WHITE_JADE, 2, 8, 0.84);
  solid.addBox(1.06, 0.16, 4.0, [0, 0.10, -9.55], GOLD, 4, 10, 1.05);
  for (const sx of [-1.42, 1.42]) {
    solid.addTubeSegment([sx, 0.62, -7.6], [sx, 0.62, -11.4], 0.055, 0.055, 6, MARBLE_RAIL, 2, 6, 0.96);
    for (const lz of [-8.4, -10.4]) {
      solid.addCylinder(0.06, 0.07, 1.15, 6, [sx, 0.60, lz], MARBLE_RAIL, 2, 4, 0.95);
      solid.addSolidLantern(sx, 1.28, lz, 0.34, lz);
    }
  }

  // =========================================================================
  // 2. 前景左右对称双座鎏金牌楼（深朱红柱 + 鎏金飞檐顶 + 暖红宫灯）
  // =========================================================================
  const buildPailou = (px, pz, yaw) => {
    const cY = Math.cos(yaw);
    const sY = Math.sin(yaw);
    const toW = (lx, ly, lz) => [px + lx * cY - lz * sY, ly, pz + lx * sY + lz * cY];

    for (const cx of [-1.52, -0.56, 0.56, 1.52]) {
      const h = Math.abs(cx) < 0.9 ? 3.15 : 2.52;
      solid.addTubeSegment(toW(cx, 0.14, 0), toW(cx, h, 0), 0.11, 0.095, 8, CRIMSON_HALL, 4, 4, 1.05);
      solid.addBox(0.32, 0.24, 0.32, toW(cx, 0.22, 0), WHITE_JADE, 2, 4, 0.90, yaw);
    }
    solid.addTubeSegment(toW(-1.66, 2.28, 0), toW(1.66, 2.28, 0), 0.11, 0.11, 6, GOLD_BRIGHT, 4, 6, 1.12);
    solid.addTubeSegment(toW(-0.68, 2.86, 0), toW(0.68, 2.86, 0), 0.11, 0.11, 6, GOLD_BRIGHT, 4, 6, 1.18);

    const roofs = [
      { cx: 0, w: 1.85, y: 3.18, h: 0.52 },
      { cx: -1.16, w: 1.18, y: 2.66, h: 0.42 },
      { cx: 1.16, w: 1.18, y: 2.66, h: 0.42 },
    ];
    for (const rf of roofs) {
      solid.addBox(rf.w, rf.h * 0.42, 0.72, toW(rf.cx, rf.y, 0), GOLD, 1, 14, 1.02, yaw);
      solid.addTubeSegment(toW(rf.cx - rf.w * 0.56, rf.y + rf.h * 0.34, 0), toW(rf.cx + rf.w * 0.56, rf.y + rf.h * 0.34, 0), 0.065, 0.065, 6, GOLD_BRIGHT, 4, 6, 1.24);
    }
    const [l1x, l1y, l1z] = toW(-1.08, 1.82, -0.08);
    const [l2x, l2y, l2z] = toW(1.08, 1.82, -0.08);
    solid.addSolidLantern(l1x, l1y, l1z, 0.40, px);
    solid.addSolidLantern(l2x, l2y, l2z, 0.40, px + 1.5);
  };
  buildPailou(4.25, -6.35, 0.28);
  buildPailou(-4.25, -6.35, -0.28);

  // =========================================================================
  // 3. 中心主体：天坛祈年殿（深朱红大殿 + 三重无暇皇家深蓝琉璃攒尖顶 + 翠金斗拱）
  // =========================================================================
  solid.addCylinder(3.18, 3.22, 1.92, 32, [0, 3.44, 0], WARM_DOOR, 0, 24, 0.96);
  for (let p = 0; p < 12; p++) {
    const a = (p / 12) * TAU;
    solid.addCylinder(0.11, 0.12, 1.96, 8, [3.26 * Math.cos(a), 3.46, 3.26 * Math.sin(a)], CRIMSON_HALL, 4, 4, 1.05);
  }
  solid.addCylinder(3.32, 3.30, 0.36, 32, [0, 4.42, 0], DOUGONG_TEAL, 0, 28, 0.96);

  const roofTiers = [
    { y0: 4.46, h: 1.18, rBot: 4.55, rTop: 2.98, friezeH: 0.60, friezeR: 2.94, isTop: false },
    { y0: 6.08, h: 1.14, rBot: 3.74, rTop: 2.26, friezeH: 0.56, friezeR: 2.22, isTop: false },
    { y0: 7.58, h: 1.78, rBot: 2.98, rTop: 0.22, friezeH: 0, friezeR: 0, isTop: true },
  ];

  roofTiers.forEach((tier, ti) => {
    const profile = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const curveR = lerp(tier.rBot, tier.rTop, Math.pow(u, 0.85));
      const sag = Math.sin(u * Math.PI) * (tier.isTop ? 0.18 : 0.12);
      const r = curveR - sag * 0.45;
      const y = Math.pow(u, 0.92) * tier.h - sag * 0.34 + (u < 0.08 ? 0.06 * (1 - u / 0.08) : 0);
      profile.push(new THREE.Vector2(Math.max(0.02, r), y));
    }
    const roofGeom = new THREE.LatheGeometry(profile, 64);
    const m = new THREE.Matrix4().makeTranslation(0, tier.y0, 0);
    // 细腻 64 道皇家深蓝琉璃筒瓦 + 针尖星尘微闪，彻底告别方块感！
    solid.push(roofGeom, ROYAL_BLUE, 1, 64 - ti * 8, 1.05, ti * 1.3, m);
    roofGeom.dispose();

    solid.addTorus(tier.rBot, 0.064, 8, 64, [0, tier.y0 + 0.04, 0], GOLD_BRIGHT, 4, 16, 1.18);

    if (tier.friezeH > 0) {
      solid.addCylinder(tier.friezeR, tier.friezeR + 0.04, tier.friezeH, 32, [0, tier.y0 + tier.h + tier.friezeH * 0.32, 0], DOUGONG_TEAL, 0, 28, 0.96);
      solid.addTorus(tier.friezeR + 0.05, 0.048, 6, 48, [0, tier.y0 + tier.h + 0.06, 0], GOLD_BRIGHT, 4, 12, 1.10);
    }
  });

  // 正前「祈年殿」鎏金蓝底竖匾
  solid.addBox(0.84, 1.08, 0.14, [0, 7.36, -2.34], GOLD_BRIGHT, 4, 6, 1.24);
  solid.addBox(0.62, 0.86, 0.16, [0, 7.36, -2.36], ROYAL_BLUE, 1, 12, 1.12);

  // 殿顶鎏金宝顶
  solid.addSphere(0.36, 14, 10, [0, 9.48, 0], GOLD_BRIGHT, 4, 8, 1.32, 1.15);
  solid.addCylinder(0.05, 0.22, 0.45, 12, [0, 9.86, 0], GOLD_BRIGHT, 4, 6, 1.38);

  // =========================================================================
  // 4. 左右对称盘旋的精雕双金龙（带锯齿龙脊鳍、龙鳞纹理、绯红祥云丝带与威严龙首！）
  // =========================================================================
  const dragonGroup = new THREE.Group();
  group.add(dragonGroup);
  const dragonGeoms = [];

  for (let d = 0; d < 2; d++) {
    const side = d === 0 ? 1 : -1;
    const db = createGeometryBatch();
    const spinePts = [];
    const ribbonPts = [];
    for (let k = 0; k <= 20; k++) {
      const s = k / 20;
      const ang = side > 0 ? lerp(-0.18, 0.56, s) : lerp(Math.PI + 0.18, Math.PI - 0.56, s);
      const r = lerp(6.65, 4.15, s) + 0.72 * Math.sin(s * Math.PI * 3.0);
      const y = lerp(4.05, 8.45, s) + 0.62 * Math.sin(s * Math.PI * 2.4);
      const x = r * Math.cos(ang);
      const z = r * Math.sin(ang) * 0.68 + 0.55;
      spinePts.push([x, y, z]);
      ribbonPts.push([x + side * 0.28, y - 0.34, z - 0.18]);
    }
    // 古金鳞甲龙身（matType=4 细密鳞纹 + 立体暗影，拒绝平涂黄面条！）
    db.addCurveTube(spinePts, (t) => (t > 0.88 ? lerp(0.24, 0.32, (t - 0.88) / 0.12) : 0.07 + 0.21 * Math.sin(Math.pow(t, 0.65) * Math.PI * 0.92)), 48, 10, GOLD, 4, 24, 1.05, d * 2);
    // 沿龙脊雕刻 22 枚犀利流光背鳍刺！
    const spineCurve = new THREE.CatmullRomCurve3(spinePts.map((p) => new THREE.Vector3(...p)));
    for (let sp = 1; sp <= 22; sp++) {
      const t = sp / 24;
      const p = spineCurve.getPointAt(t);
      const finH = 0.24 + 0.18 * Math.sin(t * Math.PI);
      db.addTubeSegment([p.x, p.y + 0.12, p.z], [p.x + side * 0.14, p.y + 0.12 + finH, p.z + 0.06], 0.055, 0.012, 4, GOLD_BRIGHT, 4, 6, 1.32);
    }
    // 伴随龙身的深朱红祥云飘带
    db.addCurveTube(ribbonPts, (t) => 0.13 * Math.sin(t * Math.PI), 36, 6, CRIMSON_HALL, 3, 8, 1.05, d * 2);

    const head = spinePts[spinePts.length - 1];
    db.addSphere(0.32, 12, 10, head, GOLD, 4, 8, 1.18, 0.88);
    // 威严神龙吻部 + 上翘龙鼻 + 炯炯赤金龙睛 + 鬃毛
    db.addTubeSegment(head, [head[0] - side * 0.42, head[1] - 0.06, head[2] - 0.14], 0.21, 0.15, 8, GOLD_BRIGHT, 4, 6, 1.18);
    db.addSphere(0.11, 8, 6, [head[0] - side * 0.44, head[1] + 0.02, head[2] - 0.16], GOLD_BRIGHT, 4, 4, 1.32);
    db.addSphere(0.065, 6, 6, [head[0] - side * 0.18, head[1] + 0.09, head[2] - 0.25], [2.4, 0.35, 0.15], 3, 4, 1.45);
    for (const hs of [-1, 1]) {
      db.addCurveTube(
        [head, [head[0] + side * 0.24, head[1] + 0.42, head[2] + hs * 0.20], [head[0] + side * 0.46, head[1] + 0.78, head[2] + hs * 0.26]],
        (t) => lerp(0.055, 0.016, t),
        8,
        5,
        GOLD_BRIGHT,
        4,
        4,
        1.32
      );
      db.addCurveTube(
        [[head[0] - side * 0.38, head[1] - 0.08, head[2] + hs * 0.12], [head[0] - side * 0.78, head[1] - 0.30, head[2] + hs * 0.38]],
        0.020,
        8,
        4,
        GOLD_BRIGHT,
        4,
        4,
        1.28
      );
    }

    // 4 朵精雕金红祥云涡旋
    for (let c = 0; c < 4; c++) {
      const idx = 3 + c * 4;
      const cp = spinePts[idx];
      const cloudPts = [];
      for (let j = 0; j <= 10; j++) {
        const u = j / 10;
        const a = u * TAU * 1.35;
        const sr = 0.65 * (1 - u * 0.65);
        cloudPts.push([cp[0] + side * (0.45 + sr * Math.cos(a)), cp[1] - 0.25 + sr * Math.sin(a) * 0.65, cp[2] + 0.15]);
      }
      db.addCurveTube(cloudPts, (t) => lerp(0.088, 0.032, t), 16, 6, c % 2 === 0 ? GOLD_BRIGHT : CRIMSON_HALL, 4, 6, 1.08);
    }

    const dg = db.build();
    dragonGeoms.push(dg);
    const dm = new THREE.Mesh(dg, materials.solidArch);
    dm.renderOrder = 1;
    dragonGroup.add(dm);
  }

  // =========================================================================
  // 5. 殿顶双瑞鹤振翅翱翔
  // =========================================================================
  const createCraneWing = (side) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.12);
    shape.bezierCurveTo(side * 0.42, 0.26, side * 0.95, 0.16, side * 1.28, -0.18);
    shape.bezierCurveTo(side * 0.92, -0.26, side * 0.48, -0.24, 0, -0.16);
    shape.closePath();
    const g = new THREE.ShapeGeometry(shape, 8);
    g.rotateX(-Math.PI * 0.5);
    const b = createGeometryBatch();
    b.push(g, CRANE_WHITE, 5, 8, 1.15, side);
    g.dispose();
    return b.build();
  };
  const craneLWG = createCraneWing(1);
  const craneRWG = createCraneWing(-1);
  const craneBodyGeom = (() => {
    const b = createGeometryBatch();
    b.addCurveTube([[0, 0, -0.52], [0, 0.04, 0.08], [0, 0.18, 0.58], [0, 0.24, 0.88]], (t) => (t > 0.82 ? 0.025 : 0.085 * Math.sin(t * Math.PI) + 0.04), 12, 6, CRANE_WHITE, 4, 6, 1.18);
    return b.build();
  })();

  const cranes = [];
  for (let i = 0; i < 2; i++) {
    const holder = new THREE.Group();
    const body = new THREE.Mesh(craneBodyGeom, materials.solidArch);
    const lw = new THREE.Mesh(craneLWG, materials.solidArch);
    const rw = new THREE.Mesh(craneRWG, materials.solidArch);
    body.renderOrder = 1;
    lw.renderOrder = 1;
    rw.renderOrder = 1;
    holder.add(body, lw, rw);
    group.add(holder);
    cranes.push({
      holder,
      lw,
      rw,
      angle0: i === 0 ? -Math.PI * 0.34 : -Math.PI * 0.66,
      radius: 2.55 + i * 0.48,
      baseY: 8.95 + i * 0.34,
      speed: 0.22,
      phase: i * Math.PI,
    });
  }

  // =========================================================================
  // 6. 两侧探出红梅报春枝桠（精致五瓣小梅花，绝无大葡萄球！）+ 4 盏饱和红宫灯
  // =========================================================================
  const buildPlumBranch = (side) => {
    const sx = side * 12.8;
    const sz = -1.5;
    const boughs = [
      [[sx, 3.1, sz], [sx - side * 2.1, 4.4, sz - 0.5], [sx - side * 4.2, 5.4, sz - 0.85]],
      [[sx - side * 0.3, 2.5, sz - 0.4], [sx - side * 2.3, 3.2, sz - 1.1], [sx - side * 3.8, 3.85, sz - 1.45]],
      [[sx - side * 1.4, 4.0, sz - 0.3], [sx - side * 2.8, 5.9, sz - 0.25]],
    ];
    for (const pts of boughs) {
      solid.addCurveTube(pts, (t) => lerp(0.11, 0.028, t), 14, 6, [0.45, 0.24, 0.10], 4, 6, 0.92);
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      for (let b = 0; b < 18; b++) {
        const pt = curve.getPointAt((b + 0.5) / 18);
        const bx = pt.x + rng.normal(0, 0.24);
        const by = pt.y + rng.normal(0, 0.22);
        const bz = pt.z + rng.normal(0, 0.14);
        const s = rng.between(0.085, 0.13);
        for (let pet = 0; pet < 5; pet++) {
          const pa = (pet / 5) * TAU + b;
          const col = (b + pet) % 2 === 0 ? PLUM_ROSE : PLUM_LIGHT;
          solid.addSphere(s * 0.68, 5, 4, [bx + s * Math.cos(pa), by + s * Math.sin(pa), bz], col, 5, 4, 0.95, 0.82, b);
        }
        solid.addSphere(s * 0.38, 5, 4, [bx, by, bz - 0.03], GOLD_BRIGHT, 4, 4, 1.25);
      }
    }
    solid.addSolidLantern(sx - side * 2.15, 2.85, sz - 0.9, 0.52, side * 1.2);
    solid.addSolidLantern(sx - side * 3.55, 3.15, sz - 1.35, 0.44, side * 2.6);
  };
  buildPlumBranch(1);
  buildPlumBranch(-1);

  const solidMesh = new THREE.Mesh(solid.build(), materials.solidArch);
  solidMesh.renderOrder = 1;
  group.add(solidMesh);

  // =========================================================================
  // 7. 祈谷坛四角纤细丝滑非遗打铁花金雨（width=0.026，清晰灿烂不遮坛体！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [7.45, 0.48, -3.45], arcs: 96, spreadR: 4.85, minH: 3.2, maxH: 5.9, width: 0.026 },
      { origin: [-7.45, 0.48, -3.45], arcs: 96, spreadR: 4.85, minH: 3.2, maxH: 5.9, width: 0.026 },
      { origin: [7.15, 0.48, 3.85], arcs: 52, spreadR: 3.85, minH: 2.6, maxH: 4.8, width: 0.024 },
      { origin: [-7.15, 0.48, 3.85], arcs: 52, spreadR: 3.85, minH: 2.6, maxH: 4.8, width: 0.024 },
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
      dragonGroup.rotation.y = 0.08 * Math.sin(elapsed * 0.42);
      for (const c of cranes) {
        const a = c.angle0 + elapsed * c.speed;
        const x = c.radius * Math.cos(a);
        const z = c.radius * Math.sin(a);
        const y = c.baseY + 0.22 * Math.sin(elapsed * 1.55 + c.phase);
        c.holder.position.set(x, y, z);
        c.holder.lookAt(c.radius * Math.cos(a + 0.12), y, c.radius * Math.sin(a + 0.12));
        const flap = 0.48 * Math.sin(elapsed * 4.4 + c.phase);
        c.lw.rotation.z = flap;
        c.rw.rotation.z = -flap;
      }
    },
    dispose() {
      solidMesh.geometry.dispose();
      for (const g of dragonGeoms) g.dispose();
      craneBodyGeom.dispose();
      craneLWG.dispose();
      craneRWG.dispose();
      fountainGeom.dispose();
      floorGeom.dispose();
    },
  };
}
