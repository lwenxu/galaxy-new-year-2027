import * as THREE from 'three';
import { TAU, lerp, RNG } from '../builders/common.js';
import { SCENE_STYLES } from '../../config/scenes.js';
import { createGeometryBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 B · 星穹梦幻嘉年华 · 跨年烟花盛典城堡（深蓝宝石暗调 + 璀璨金丝滤光版）
 */
export function createCastleDiorama(materials) {
  const group = new THREE.Group();
  const solid = createGeometryBatch();
  const rng = new RNG(302702);

  const [wheelCx, wheelCy, wheelCz] = SCENE_STYLES.castle.animCenterA;
  const [caroCx, caroCy, caroCz] = SCENE_STYLES.castle.animCenterB;

  // 电影级夜空低过曝宝石色系（暗夜石墙 + 深皇家蓝瓦 + 温润香槟金 + 饱满彩色热气球）
  const CASTLE_MASONRY = [0.46, 0.42, 0.56];
  const CHAMPAGNE_DARK = [0.95, 0.68, 0.28];
  const GOLD_BRIGHT = [1.85, 1.32, 0.45];
  const SAPPHIRE_ROOF = [0.16, 0.42, 1.32];
  const ROSE_GOLD = [1.45, 0.48, 0.85];
  const WARM_LIT = [1.75, 1.05, 0.32];
  const PEARL_HORSE = [1.18, 1.05, 1.02];

  const castleZ = 1.05;

  // =========================================================================
  // 1. 中心主体：多尖塔皇家宝石蓝香槟金童话城堡（matType = 6 夜空哥特石砌 + 暖光拱窗）
  // =========================================================================
  solid.addBox(6.9, 3.05, 3.25, [0, 1.68, castleZ], CASTLE_MASONRY, 6, 12, 0.92);
  solid.addBox(4.0, 2.65, 2.55, [0, 4.45, castleZ + 0.1], CASTLE_MASONRY, 6, 9, 0.96);
  // 城墙顶鎏金女墙腰线与细齿城垛
  solid.addBox(7.08, 0.18, 3.42, [0, 3.24, castleZ], GOLD_BRIGHT, 4, 8, 0.96);
  solid.addBox(4.18, 0.18, 2.72, [0, 5.78, castleZ + 0.1], GOLD_BRIGHT, 4, 8, 0.98);

  // 迎宾护城桥与两侧发光路灯（温润暗金石面，绝不发白）
  solid.addBox(2.25, 0.24, 2.75, [0, 0.16, -1.75], [0.58, 0.44, 0.28], 2, 8, 0.85);
  for (const sx of [-1.18, 1.18]) {
    solid.addBox(0.12, 0.42, 2.75, [sx, 0.42, -1.75], CHAMPAGNE_DARK, 4, 6, 0.95);
    solid.addCylinder(0.035, 0.045, 1.12, 6, [sx, 0.90, -2.85], GOLD_BRIGHT, 4, 4, 1.02);
    solid.addSphere(0.12, 10, 8, [sx, 1.52, -2.85], WARM_LIT, 3, 6, 1.25);
  }

  // 主城门经典半圆童话拱门（半圆金拱 + 双侧鎏金门柱 + 暖橙门洞！）
  solid.addBox(1.52, 1.12, 0.16, [0, 0.72, castleZ - 1.59], [1.45, 0.68, 0.16], 3, 4, 1.08);
  {
    const archFill = new THREE.CircleGeometry(0.76, 20, 0, Math.PI);
    const fm = new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, 1.28, castleZ - 1.66);
    solid.push(archFill, [1.55, 0.76, 0.18], 3, 4, 1.12, 0, fm);
    archFill.dispose();

    const archRim = new THREE.TorusGeometry(0.80, 0.082, 8, 22, Math.PI);
    const rm = new THREE.Matrix4().makeTranslation(0, 1.28, castleZ - 1.66);
    solid.push(archRim, GOLD_BRIGHT, 4, 6, 1.22, 0, rm);
    archRim.dispose();
  }
  solid.addCylinder(0.085, 0.095, 1.14, 8, [-0.80, 0.72, castleZ - 1.66], GOLD_BRIGHT, 4, 6, 1.15);
  solid.addCylinder(0.085, 0.095, 1.14, 8, [0.80, 0.72, castleZ - 1.66], GOLD_BRIGHT, 4, 6, 1.15);

  // 城堡正中零点大钟（深邃午夜蓝表盘 + 璀璨金框与指针！）
  const clockZ = castleZ - 1.22;
  const clockY = 4.68;
  solid.addTorus(0.58, 0.075, 8, 28, [0, clockY, clockZ], GOLD_BRIGHT, 4, 6, 1.28, 0);
  {
    const dial = new THREE.CircleGeometry(0.52, 24);
    const m = new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, clockY, clockZ - 0.02);
    solid.push(dial, [0.22, 0.28, 0.62], 4, 12, 0.95, 0, m);
    dial.dispose();
  }
  for (let hr = 0; hr < 12; hr++) {
    const a = (hr / 12) * TAU;
    solid.addSphere(0.032, 5, 4, [0.40 * Math.cos(a), clockY + 0.40 * Math.sin(a), clockZ - 0.04], GOLD_BRIGHT, 4, 4, 1.45);
  }
  solid.addTubeSegment([0, clockY, clockZ - 0.05], [-0.05, clockY + 0.30, clockZ - 0.05], 0.03, 0.02, 5, GOLD_BRIGHT, 4, 4, 1.55);
  solid.addTubeSegment([0, clockY, clockZ - 0.05], [0.04, clockY + 0.40, clockZ - 0.05], 0.024, 0.015, 5, GOLD_BRIGHT, 4, 4, 1.55);

  // 13 座立体童话塔楼 + 深邃皇家宝石蓝星光尖锥屋顶！
  const addTurret = (tx, tz, yBase, wallH, r, spireH, phase) => {
    const roofY = yBase + wallH;
    solid.addCylinder(r, r * 1.04, wallH, 16, [tx, yBase + wallH * 0.5, tz], CASTLE_MASONRY, 6, 8, 0.94, false, phase);
    solid.addCylinder(r * 1.15, r * 1.02, 0.22, 16, [tx, roofY - 0.05, tz], GOLD_BRIGHT, 4, 8, 1.05, false, phase);
    const profile = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const rad = r * 1.22 * Math.pow(1 - u, 1.16);
      profile.push(new THREE.Vector2(Math.max(0.01, rad), u * spireH));
    }
    const roof = new THREE.LatheGeometry(profile, 20);
    const m = new THREE.Matrix4().makeTranslation(tx, roofY + 0.04, tz);
    solid.push(roof, SAPPHIRE_ROOF, 1, 22, 1.05, phase, m);
    roof.dispose();
    solid.addCylinder(0.018, 0.042, 0.55, 6, [tx, roofY + spireH + 0.22, tz], GOLD_BRIGHT, 4, 4, 1.25);
    solid.addSphere(0.085, 8, 6, [tx, roofY + spireH + 0.10, tz], GOLD_BRIGHT, 4, 4, 1.35);
  };

  addTurret(0, castleZ + 0.15, 5.55, 2.25, 0.88, 2.75, 1.0);
  addTurret(1.45, castleZ - 0.15, 4.45, 2.05, 0.58, 2.25, 2.0);
  addTurret(-1.45, castleZ - 0.15, 4.45, 2.05, 0.58, 2.25, 3.0);
  addTurret(2.58, castleZ - 0.48, 2.95, 2.35, 0.60, 2.15, 4.0);
  addTurret(-2.58, castleZ - 0.48, 2.95, 2.35, 0.60, 2.15, 5.0);
  addTurret(3.65, castleZ - 1.10, 0.25, 3.55, 0.66, 2.05, 6.0);
  addTurret(-3.65, castleZ - 1.10, 0.25, 3.55, 0.66, 2.05, 7.0);
  addTurret(3.30, castleZ + 1.55, 0.25, 3.85, 0.62, 2.05, 8.0);
  addTurret(-3.30, castleZ + 1.55, 0.25, 3.85, 0.62, 2.05, 9.0);
  addTurret(1.18, castleZ + 1.38, 3.95, 1.95, 0.50, 1.95, 10.0);
  addTurret(-1.18, castleZ + 1.38, 3.95, 1.95, 0.50, 1.95, 11.0);
  addTurret(4.45, castleZ - 0.25, 0.25, 2.65, 0.50, 1.65, 12.0);
  addTurret(-4.45, castleZ - 0.25, 0.25, 2.65, 0.50, 1.65, 13.0);

  // =========================================================================
  // 2. 左翼 (+X)：实时旋转星光摩天轮（精细金粉轮圈 + 18 个宝石色垂直悬垂座舱）
  // =========================================================================
  const wheelR = 3.82;
  const wheelYaw = 0.22;
  const wheelRoot = new THREE.Group();
  wheelRoot.position.set(wheelCx, wheelCy, wheelCz);
  wheelRoot.rotation.y = wheelYaw;
  group.add(wheelRoot);

  {
    const cosW = Math.cos(wheelYaw);
    const sinW = Math.sin(wheelYaw);
    const toW = (lx, ly, lz) => [wheelCx + lx * cosW - lz * sinW, wheelCy + ly, wheelCz + lx * sinW + lz * cosW];
    for (const [bx, bz] of [[-2.2, -1.05], [2.2, -1.05], [-2.2, 1.05], [2.2, 1.05]]) {
      solid.addTubeSegment(toW(bx, -wheelCy + 0.12, bz), toW(0, 0, bz * 0.42), 0.09, 0.075, 6, CHAMPAGNE_DARK, 4, 6, 0.96);
    }
    solid.addTubeSegment(toW(-2.35, -wheelCy + 0.35, -1.05), toW(2.35, -wheelCy + 0.35, -1.05), 0.07, 0.07, 6, GOLD_BRIGHT, 4, 6, 0.98);
    solid.addSphere(0.38, 12, 10, [wheelCx, wheelCy, wheelCz], GOLD_BRIGHT, 4, 8, 1.28);
  }

  const wheelSpinGroup = new THREE.Group();
  wheelRoot.add(wheelSpinGroup);
  {
    const wb = createGeometryBatch();
    for (const dz of [-0.28, 0.28]) {
      wb.addTorus(wheelR, 0.068, 8, 64, [0, 0, dz], GOLD_BRIGHT, 4, 12, 1.12, 0);
      wb.addTorus(wheelR * 0.90, 0.048, 6, 64, [0, 0, dz * 0.85], ROSE_GOLD, 4, 12, 1.05, 0);
    }
    wb.addTorus(wheelR * 0.56, 0.046, 6, 48, [0, 0, 0], ROSE_GOLD, 4, 10, 1.05, 0);
    wb.addTorus(wheelR * 0.24, 0.048, 6, 36, [0, 0, 0], GOLD_BRIGHT, 4, 8, 1.18, 0);

    for (let s = 0; s < 24; s++) {
      const a = (s / 24) * TAU;
      const aNext = ((s + 0.5) / 24) * TAU;
      const dz = s % 2 === 0 ? -0.22 : 0.22;
      wb.addTubeSegment([0, 0, dz * 0.5], [wheelR * Math.cos(a), wheelR * Math.sin(a), dz], 0.028, 0.022, 5, s % 2 === 0 ? CHAMPAGNE_DARK : ROSE_GOLD, 4, 4, 1.05);
      wb.addTubeSegment(
        [wheelR * 0.90 * Math.cos(a), wheelR * 0.90 * Math.sin(a), 0],
        [wheelR * Math.cos(aNext), wheelR * Math.sin(aNext), 0],
        0.022,
        0.022,
        4,
        GOLD_BRIGHT,
        4,
        4,
        1.02
      );
    }
    const wheelMesh = new THREE.Mesh(wb.build(), materials.solidArch);
    wheelMesh.renderOrder = 1;
    wheelSpinGroup.add(wheelMesh);
  }

  const cabinColors = [
    [1.65, 1.05, 0.28], // 琥珀金
    [1.55, 0.36, 0.78], // 玫瑰红
    [0.28, 1.18, 1.75], // 宝石蓝
    [1.08, 0.42, 1.78], // 魅惑紫
  ];
  const cabins = [];
  const cabinGeoms = [];
  for (let c = 0; c < 18; c++) {
    const a = (c / 18) * TAU;
    const holder = new THREE.Group();
    holder.position.set(wheelR * Math.cos(a), wheelR * Math.sin(a), 0);

    const cb = createGeometryBatch();
    cb.addCylinder(0.024, 0.024, 0.24, 5, [0, -0.12, 0], GOLD_BRIGHT, 4, 4, 1.02);
    cb.addCylinder(0.18, 0.26, 0.14, 10, [0, -0.26, 0], GOLD_BRIGHT, 4, 6, 1.08);
    cb.addSphere(0.28, 10, 8, [0, -0.50, 0], cabinColors[c % 4], 3, 8, 1.08, 1.05, c);
    const cg = cb.build();
    cabinGeoms.push(cg);
    const cm = new THREE.Mesh(cg, materials.solidArch);
    cm.renderOrder = 1;
    holder.add(cm);
    wheelSpinGroup.add(holder);
    cabins.push({ holder, phase: c * 0.7 });
  }

  // =========================================================================
  // 3. 右前景 (-X, -Z)：实时旋转的华丽梦幻旋转木马（深金暗底衬托 8 匹清晰立体骏马！）
  // =========================================================================
  const caroR = 3.15;
  solid.addCylinder(caroR * 1.14, caroR * 1.18, 0.24, 36, [caroCx, caroCy + 0.12, caroCz], [0.58, 0.36, 0.16], 2, 18, 0.82);
  solid.addCylinder(caroR * 1.02, caroR * 1.06, 0.28, 36, [caroCx, caroCy + 0.38, caroCz], [0.72, 0.48, 0.18], 2, 18, 0.86);
  solid.addTorus(caroR * 1.06, 0.055, 6, 48, [caroCx, caroCy + 0.52, caroCz], GOLD_BRIGHT, 4, 12, 1.15);

  const caroSpinGroup = new THREE.Group();
  caroSpinGroup.position.set(caroCx, caroCy, caroCz);
  group.add(caroSpinGroup);

  const canopyBaseY = 3.55;
  const canopyH = 1.95;
  {
    const cb = createGeometryBatch();
    // 深邃华贵中柱（衬托外圈白金骏马立体剪影！）
    cb.addCylinder(0.56, 0.64, 3.15, 16, [0, 2.08, 0], [0.52, 0.32, 0.14], 0, 12, 0.82);
    const roofProfile = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const rad = lerp(caroR * 1.14, 0.08, Math.pow(u, 0.92));
      const y = canopyH * Math.pow(u, 0.85);
      roofProfile.push(new THREE.Vector2(rad, y));
    }
    const tent = new THREE.LatheGeometry(roofProfile, 24);
    const tm = new THREE.Matrix4().makeTranslation(0, canopyBaseY, 0);
    cb.push(tent, [0.95, 0.52, 0.24], 1, 24, 0.94, 0.5, tm);
    tent.dispose();

    cb.addCylinder(caroR * 1.14, caroR * 1.14, 0.34, 32, [0, canopyBaseY - 0.14, 0], [0.85, 0.52, 0.22], 2, 16, 0.95, true);
    cb.addTorus(caroR * 1.14, 0.062, 8, 48, [0, canopyBaseY + 0.02, 0], GOLD_BRIGHT, 4, 12, 1.18);
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * TAU;
      cb.addSphere(0.082, 6, 6, [caroR * 1.14 * Math.cos(a), canopyBaseY - 0.30, caroR * 1.14 * Math.sin(a)], k % 2 === 0 ? WARM_LIT : ROSE_GOLD, 3, 4, 1.28);
    }
    cb.addCylinder(0.03, 0.12, 0.65, 8, [0, canopyBaseY + canopyH + 0.25, 0], GOLD_BRIGHT, 4, 4, 1.25);
    cb.addSphere(0.16, 10, 8, [0, canopyBaseY + canopyH + 0.55, 0], GOLD_BRIGHT, 4, 4, 1.45);

    for (let h = 0; h < 8; h++) {
      const a = (h / 8) * TAU;
      cb.addCylinder(0.032, 0.032, 3.05, 6, [caroR * 0.74 * Math.cos(a), 2.02, caroR * 0.74 * Math.sin(a)], GOLD_BRIGHT, 4, 4, 1.05);
    }
    const caroStaticMesh = new THREE.Mesh(cb.build(), materials.solidArch);
    caroStaticMesh.renderOrder = 1;
    caroSpinGroup.add(caroStaticMesh);
  }

  const buildHorseGeom = (saddleCol, idx) => {
    const hb = createGeometryBatch();
    hb.addCurveTube([[0, 0, -0.46], [0, 0.02, 0], [0, 0.04, 0.44]], (t) => 0.19 + 0.07 * Math.sin(t * Math.PI), 10, 8, PEARL_HORSE, 4, 6, 1.05, idx);
    hb.addCylinder(0.24, 0.24, 0.34, 10, [0, 0.06, 0], saddleCol, 4, 6, 1.15);
    hb.addCurveTube([[0, 0.06, 0.38], [0, 0.40, 0.54], [0, 0.72, 0.64]], (t) => lerp(0.15, 0.10, t), 8, 7, PEARL_HORSE, 4, 6, 1.08, idx);
    hb.addCurveTube([[0, 0.72, 0.64], [0, 0.62, 0.88]], (t) => lerp(0.11, 0.06, t), 6, 7, PEARL_HORSE, 4, 4, 1.10, idx);
    hb.addCurveTube([[0, 0.78, 0.56], [0, 0.46, 0.40], [0, 0.18, 0.28]], (t) => 0.055, 7, 5, GOLD_BRIGHT, 4, 4, 1.25);
    hb.addCurveTube([[0, 0.06, -0.48], [0, -0.14, -0.76], [0, -0.42, -0.88]], (t) => lerp(0.08, 0.03, t), 8, 5, GOLD_BRIGHT, 4, 4, 1.25);
    hb.addTubeSegment([0.11, -0.06, 0.34], [0.11, -0.34, 0.62], 0.055, 0.038, 5, PEARL_HORSE, 4, 4, 1.05);
    hb.addTubeSegment([0.11, -0.34, 0.62], [0.11, -0.62, 0.52], 0.038, 0.035, 5, GOLD_BRIGHT, 4, 4, 1.18);
    hb.addTubeSegment([-0.11, -0.06, 0.34], [-0.11, -0.40, 0.50], 0.055, 0.038, 5, PEARL_HORSE, 4, 4, 1.05);
    hb.addTubeSegment([-0.11, -0.40, 0.50], [-0.11, -0.72, 0.42], 0.038, 0.035, 5, GOLD_BRIGHT, 4, 4, 1.18);
    hb.addTubeSegment([0.11, -0.06, -0.38], [0.11, -0.68, -0.62], 0.058, 0.036, 5, PEARL_HORSE, 4, 4, 1.05);
    hb.addTubeSegment([-0.11, -0.06, -0.38], [-0.11, -0.68, -0.54], 0.058, 0.036, 5, PEARL_HORSE, 4, 4, 1.05);
    return hb.build();
  };

  const horseGeomEven = buildHorseGeom(ROSE_GOLD, 0);
  const horseGeomOdd = buildHorseGeom(SAPPHIRE_ROOF, 1);
  const horses = [];
  for (let h = 0; h < 8; h++) {
    const a = (h / 8) * TAU;
    const hr = caroR * 0.74;
    const mesh = new THREE.Mesh(h % 2 === 0 ? horseGeomEven : horseGeomOdd, materials.solidArch);
    mesh.position.set(hr * Math.cos(a), 1.56, hr * Math.sin(a));
    mesh.rotation.y = -a;
    mesh.renderOrder = 1;
    caroSpinGroup.add(mesh);
    horses.push({ mesh, baseY: 1.56, phase: h * Math.PI * 0.75 });
  }

  // =========================================================================
  // 4. 夜空飘浮的 9 盏饱和宝石色金丝花纹热气球（深彩球囊 + 锐利亮金纵筋与腰带！）
  // =========================================================================
  const balloonSpecs = [
    { x: 13.0, y: 8.6, z: -0.2, s: 1.15, col: [1.18, 0.76, 0.22] }, // 左外侧古金气球（彻底避开左上角标题！）
    { x: 4.8, y: 11.4, z: 2.0, s: 0.92, col: [1.35, 0.24, 0.22] }, // 城堡左上珊瑚红气球
    { x: 12.6, y: 5.5, z: 1.2, s: 0.76, col: [0.76, 0.30, 1.42] }, // 左低紫罗兰气球
    { x: -9.4, y: 9.9, z: -0.4, s: 1.28, col: [1.28, 0.32, 0.68] }, // 右上玫瑰粉金大气球
    { x: -6.7, y: 11.2, z: 2.2, s: 0.88, col: [0.22, 0.62, 1.45] }, // 右上皇家蓝气球
    { x: -11.6, y: 7.4, z: 1.1, s: 0.90, col: [0.20, 0.98, 0.82] }, // 右中翡翠青气球
    { x: -7.5, y: 8.2, z: 2.6, s: 0.76, col: [0.85, 0.32, 1.45] }, // 右后魅惑紫气球
    { x: 3.4, y: 10.6, z: 4.8, s: 0.76, col: [0.26, 0.92, 1.38] }, // 后景左远冰蓝气球
    { x: -4.4, y: 10.7, z: 5.0, s: 0.80, col: [1.25, 0.78, 0.28] }, // 后景右远香槟金气球
  ];

  const balloons = [];
  const balloonGeoms = [];
  balloonSpecs.forEach((b, bi) => {
    const bb = createGeometryBatch();
    const profile = [];
    for (let i = 0; i <= 14; i++) {
      const v = i / 14;
      const rad = b.s * (0.20 + 0.88 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.72)), 0.82));
      const y = -b.s * 0.65 + v * b.s * 1.98;
      profile.push(new THREE.Vector2(rad, y));
    }
    const env = new THREE.LatheGeometry(profile, 24);
    bb.push(env, b.col, 3, 12, 0.95, bi * 1.2);
    env.dispose();

    bb.addSphere(0.16 * b.s, 8, 6, [0, -0.68 * b.s, 0], WARM_LIT, 3, 4, 1.35);
    for (let r = 0; r < 4; r++) {
      const ra = (r / 4) * TAU + Math.PI / 4;
      bb.addTubeSegment(
        [0.24 * b.s * Math.cos(ra), -0.66 * b.s, 0.24 * b.s * Math.sin(ra)],
        [0.18 * b.s * Math.cos(ra), -1.04 * b.s, 0.18 * b.s * Math.sin(ra)],
        0.015,
        0.015,
        4,
        GOLD_BRIGHT,
        4,
        4,
        1.02
      );
    }
    bb.addCylinder(0.22 * b.s, 0.18 * b.s, 0.34 * b.s, 10, [0, -1.20 * b.s, 0], [0.85, 0.50, 0.18], 2, 8, 0.92);

    const bg = bb.build();
    balloonGeoms.push(bg);
    const bm = new THREE.Mesh(bg, materials.solidArch);
    bm.position.set(b.x, b.y, b.z);
    bm.renderOrder = 1;
    group.add(bm);
    balloons.push({ mesh: bm, base: [b.x, b.y, b.z], phase: bi * 1.15 });
  });

  const solidMesh = new THREE.Mesh(solid.build(), materials.solidArch);
  solidMesh.renderOrder = 1;
  group.add(solidMesh);

  // =========================================================================
  // 5. 城堡前护城河双对称晶莹水弧喷泉（纤细丝滑，绝不发白成雾！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [3.48, 0.28, -2.05], arcs: 72, spreadR: 2.85, minH: 2.4, maxH: 4.5, width: 0.024, water: true },
      { origin: [-3.48, 0.28, -2.05], arcs: 72, spreadR: 2.85, minH: 2.4, maxH: 4.5, width: 0.024, water: true },
    ],
    882028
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
    groundMode: 1,
    update(elapsed) {
      const wheelAngle = elapsed * 0.24;
      wheelSpinGroup.rotation.z = wheelAngle;
      for (const c of cabins) {
        c.holder.rotation.z = -wheelAngle + Math.sin(elapsed * 1.7 + c.phase) * 0.045;
      }
      caroSpinGroup.rotation.y = elapsed * 0.38;
      for (const h of horses) {
        h.mesh.position.y = h.baseY + 0.26 * Math.sin(elapsed * 2.6 + h.phase);
      }
      for (const b of balloons) {
        b.mesh.position.y = b.base[1] + 0.34 * Math.sin(elapsed * 0.72 + b.phase);
        b.mesh.position.x = b.base[0] + 0.22 * Math.sin(elapsed * 0.40 + b.phase * 1.3);
        b.mesh.rotation.y = Math.sin(elapsed * 0.35 + b.phase) * 0.18;
      }
    },
    dispose() {
      solidMesh.geometry.dispose();
      wheelSpinGroup.children[0]?.geometry?.dispose();
      for (const g of cabinGeoms) g.dispose();
      caroSpinGroup.children[0]?.geometry?.dispose();
      horseGeomEven.dispose();
      horseGeomOdd.dispose();
      for (const g of balloonGeoms) g.dispose();
      fountainGeom.dispose();
      floorGeom.dispose();
    },
  };
}
