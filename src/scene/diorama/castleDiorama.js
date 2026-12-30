import * as THREE from 'three';
import { TAU, lerp } from '../builders/common.js';
import { SCENE_STYLES } from '../../config/scenes.js';
import { createGeometryBatch, createFiligreeBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 B · 星穹梦幻嘉年华 · 跨年烟花盛典城堡（月光童话石砌 + 星辉宝石蓝尖塔 + 巴洛克香槟玫瑰旋转木马版）
 * 彻底消除黑盒 CAD 线框与蜘蛛网锥顶：
 * - 城堡：月光珍珠薰衣草童话石墙（matType=3，底部宫廷琥珀暖光 + 尖拱哥特彩窗 + 星粉霜闪）+ 13 座纯着色器宝石蓝琉璃尖塔（零 CAD 横网格！）+ 环绕主尖塔的双条流光仙带
 * - 摩天轮：纤细蕾丝金粉桁架线雕 + 18 个垂直悬垂通透宝石琉璃座舱（与粒子 100% 同步旋转！）
 * - 旋转木马：香槟金 × 玫瑰奶油折扇丝绒巴洛克帐顶（matType=5）+ 扇贝灯饰花边 + 彩旗牵绳 + 8 匹高密珍珠星尘水晶骏马
 * - 热气球：9 盏通透宝石琉璃热气球 + 16 道精细金丝经纬与吊篮
 */
export function createCastleDiorama(materials) {
  const group = new THREE.Group();
  const core = createGeometryBatch();
  const glass = createGeometryBatch();
  const wire = createFiligreeBatch();

  const [wheelCx, wheelCy, wheelCz] = SCENE_STYLES.castle.animCenterA;
  const [caroCx, caroCy, caroCz] = SCENE_STYLES.castle.animCenterB;

  const CASTLE_STONE = [0.68, 0.68, 0.92];
  const SAPPHIRE_ROOF = [0.22, 0.46, 1.38];
  const WARM_STONE = [0.42, 0.32, 0.22];
  const GOLD_WIRE = [1.88, 1.38, 0.54];
  const GOLD_SOFT = [1.14, 0.84, 0.38];
  const ROSE_WIRE = [1.82, 0.72, 1.28];
  const castleZ = 1.05;

  // =========================================================================
  // 1. 中心主体：月光珍珠童话城堡（零方格 CAD 网格！精雕城墙、哥特山花、13 座宝石蓝琉璃尖塔！）
  // =========================================================================
  core.addBox(6.8, 3.02, 3.2, [0, 1.66, castleZ], CASTLE_STONE, 3, 10, 0.94);
  core.addBox(3.9, 2.62, 2.5, [0, 4.44, castleZ + 0.1], CASTLE_STONE, 3, 8, 0.96);
  // 城堡正中前凸哥特门楼与二层钟楼凸台（打破扁平方盒感，赋予丰富建筑进深！）
  core.addBox(2.45, 3.32, 0.72, [0, 1.82, castleZ - 1.56], CASTLE_STONE, 3, 6, 0.96);
  core.addBox(2.05, 2.45, 0.58, [0, 4.52, castleZ - 1.10], CASTLE_STONE, 3, 5, 0.98);

  // 克制精雅的檐口金饰线与城垛女儿墙（绝不画满墙方格 CAD 竖线！）
  const addParapetTrim = (bx, yTop, bz, w, d) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    wire.addPolyline([[bx - hw, yTop, bz - hd], [bx + hw, yTop, bz - hd], [bx + hw, yTop, bz + hd], [bx - hw, yTop, bz + hd]], GOLD_WIRE, true);
    wire.addPolyline([[bx - hw, yTop - 0.14, bz - hd], [bx + hw, yTop - 0.14, bz - hd]], GOLD_SOFT);
    const merlons = Math.round(w * 1.5);
    for (let i = 0; i < merlons; i += 2) {
      const x0 = lerp(bx - hw, bx + hw, i / merlons);
      const x1 = lerp(bx - hw, bx + hw, (i + 1) / merlons);
      wire.addPolyline([[x0, yTop, bz - hd - 0.01], [x0, yTop + 0.18, bz - hd - 0.01], [x1, yTop + 0.18, bz - hd - 0.01], [x1, yTop, bz - hd - 0.01]], GOLD_WIRE);
    }
  };
  addParapetTrim(0, 3.18, castleZ, 6.84, 3.24);
  addParapetTrim(0, 5.76, castleZ + 0.1, 3.94, 2.54);

  // 钟楼上方精雕三角形哥特尖顶山花（Gable Pediment）
  {
    const gz = castleZ - 1.40;
    wire.addPolyline([[-1.04, 5.76, gz], [0, 6.68, gz], [1.04, 5.76, gz]], GOLD_WIRE);
    wire.addPolyline([[-0.84, 5.76, gz - 0.01], [0, 6.46, gz - 0.01], [0.84, 5.76, gz - 0.01]], GOLD_SOFT);
    wire.addLine([0, 6.68, gz], [0, 7.18, gz], GOLD_WIRE);
  }

  // 迎宾月光金桥 + 优雅栏杆路灯
  core.addBox(2.20, 0.18, 2.85, [0, 0.12, -1.80], WARM_STONE, 2, 8, 0.84);
  for (const sx of [-1.12, 1.12]) {
    wire.addLine([sx, 0.22, -0.45], [sx, 0.22, -3.15], GOLD_WIRE);
    wire.addLine([sx, 0.56, -0.45], [sx, 0.56, -3.15], GOLD_WIRE);
    for (let z = -0.55; z >= -3.10; z -= 0.50) {
      wire.addLine([sx, 0.22, z], [sx, 0.56, z], GOLD_SOFT);
    }
    wire.addLine([sx, 0.56, -3.05], [sx, 1.42, -3.05], GOLD_WIRE);
  }

  // 主城门暖光半圆童话拱门（温暖透光大厅 + 多层哥特金拱门框！）
  {
    const gateZ = castleZ - 1.94;
    core.addBox(1.48, 1.14, 0.12, [0, 0.72, gateZ + 0.05], [1.35, 0.62, 0.14], 0, 6, 1.02);
    const archPts1 = [];
    const archPts2 = [];
    for (let i = 0; i <= 20; i++) {
      const a = (i / 20) * Math.PI;
      archPts1.push([0.76 * Math.cos(a), 1.24 + 0.84 * Math.sin(a), gateZ]);
      archPts2.push([0.94 * Math.cos(a), 1.24 + 1.02 * Math.sin(a), gateZ - 0.02]);
    }
    wire.addPolyline(archPts1, GOLD_WIRE);
    wire.addPolyline(archPts2, GOLD_SOFT);
    wire.addLine([-0.76, 0.16, gateZ], [-0.76, 1.24, gateZ], GOLD_WIRE);
    wire.addLine([0.76, 0.16, gateZ], [0.76, 1.24, gateZ], GOLD_WIRE);
    wire.addLine([-0.94, 0.16, gateZ - 0.02], [-0.94, 1.24, gateZ - 0.02], GOLD_SOFT);
    wire.addLine([0.94, 0.16, gateZ - 0.02], [0.94, 1.24, gateZ - 0.02], GOLD_SOFT);
    // 门楼上方小三角尖楣
    wire.addPolyline([[-1.12, 3.48, gateZ - 0.01], [0, 4.10, gateZ - 0.01], [1.12, 3.48, gateZ - 0.01]], GOLD_WIRE);
  }

  // 城堡正中零点星光大钟（深皇家蓝珐琅钟盘 + 玫瑰金丝刻度 + 指向 2027 零点的指针！）
  {
    const cz = castleZ - 1.42;
    const cy = 4.86;
    const dialG = new THREE.CircleGeometry(0.56, 32);
    const dm = new THREE.Matrix4().makeTranslation(0, cy, cz + 0.02);
    core.push(dialG, [0.12, 0.24, 0.68], 6, 8, 1.0, 0.5, dm);
    dialG.dispose();

    const circlePts = (r, segs) => {
      const p = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * TAU;
        p.push([r * Math.cos(a), cy + r * Math.sin(a), cz]);
      }
      return p;
    };
    wire.addPolyline(circlePts(0.58, 32), GOLD_WIRE);
    wire.addPolyline(circlePts(0.46, 32), GOLD_SOFT);
    for (let h = 0; h < 12; h++) {
      const a = (h / 12) * TAU;
      wire.addLine([0.46 * Math.cos(a), cy + 0.46 * Math.sin(a), cz], [0.58 * Math.cos(a), cy + 0.58 * Math.sin(a), cz], GOLD_WIRE);
    }
    wire.addLine([0, cy, cz - 0.02], [-0.06, cy + 0.30, cz - 0.02], GOLD_WIRE);
    wire.addLine([0, cy, cz - 0.02], [0.04, cy + 0.42, cz - 0.02], GOLD_WIRE);
  }

  // 13 座童话塔楼 + 皇家星辉宝石蓝尖塔（纯着色器瓦棱与星粉高光，零 CAD 横向网格线！）
  const addTurret = (tx, tz, yBase, wallH, r, spireH, phase) => {
    const roofY = yBase + wallH;
    core.addCylinder(r, r * 1.03, wallH, 20, [tx, yBase + wallH * 0.5, tz], CASTLE_STONE, 3, 6, 0.94, false, phase);
    wire.addCircle(tx, roofY, tz, r * 1.12, 24, GOLD_WIRE, phase);
    wire.addCircle(tx, roofY - 0.14, tz, r * 1.04, 24, GOLD_SOFT, phase);

    const spireFn = (u) => [r * 1.24 * Math.pow(1 - u, 1.16), u * spireH];
    const profile = [];
    for (let i = 0; i <= 12; i++) {
      const [rad, y] = spireFn(i / 12);
      profile.push(new THREE.Vector2(Math.max(0.01, rad), y));
    }
    const roof = new THREE.LatheGeometry(profile, 28);
    const m = new THREE.Matrix4().makeTranslation(tx, roofY + 0.03, tz);
    core.push(roof, SAPPHIRE_ROOF, 1, 24, 1.02, phase, m);
    roof.dispose();

    // 仅勾勒金檐圈 + 纤细镀金尖塔针，彻底告别蓝白线框圆锥！
    wire.addCircle(tx, roofY + 0.04, tz, r * 1.26, 28, GOLD_WIRE, phase);
    wire.addLine([tx, roofY + spireH, tz], [tx, roofY + spireH + 0.62, tz], GOLD_WIRE, phase);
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

  // 环绕童话主尖塔优雅飘舞的星尘流光仙带（呼应 fusion_b 城堡空中的飘逸金纱！）
  {
    const ribbonA = [];
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      const a = lerp(-0.5, 4.4, t);
      const r = lerp(2.8, 0.85, t) + 0.35 * Math.sin(t * Math.PI * 2);
      ribbonA.push([r * Math.cos(a), lerp(5.4, 10.2, t), castleZ + 0.5 + r * Math.sin(a) * 0.65]);
    }
    glass.addFlowRibbon(ribbonA, (t) => 0.08 + 0.14 * Math.sin(t * Math.PI), 36, [1.85, 1.42, 0.68], 0.8);
  }

  // =========================================================================
  // 2. 左翼 (+X)：极致纤细的蕾丝星光摩天轮（全金粉线雕桁架 + 18 个通透水晶彩色座舱！）
  // =========================================================================
  const wheelR = 3.75;
  const wheelYaw = 0.22;
  const wheelRoot = new THREE.Group();
  wheelRoot.position.set(wheelCx, wheelCy, wheelCz);
  wheelRoot.rotation.y = -wheelYaw;
  group.add(wheelRoot);

  {
    const cosW = Math.cos(wheelYaw);
    const sinW = Math.sin(wheelYaw);
    const toW = (lx, ly, lz) => [wheelCx + lx * cosW - lz * sinW, wheelCy + ly, wheelCz + lx * sinW + lz * cosW];
    for (const [bx, bz] of [[-2.2, -1.0], [2.2, -1.0], [-2.2, 1.0], [2.2, 1.0]]) {
      wire.addLine(toW(bx, -wheelCy + 0.12, bz), toW(0, 0, bz * 0.35), GOLD_WIRE);
      wire.addLine(toW(bx * 0.92, -wheelCy + 0.12, bz), toW(0, -0.12, bz * 0.35), GOLD_SOFT);
    }
    wire.addLine(toW(-2.35, -wheelCy + 0.35, -1.0), toW(2.35, -wheelCy + 0.35, -1.0), GOLD_WIRE);
  }

  const wheelSpinGroup = new THREE.Group();
  wheelRoot.add(wheelSpinGroup);
  {
    const ww = createFiligreeBatch();
    const ringXY = (rad, z, segs, col) => {
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * TAU;
        pts.push([rad * Math.cos(a), rad * Math.sin(a), z]);
      }
      ww.addPolyline(pts, col);
    };
    for (const dz of [-0.26, 0.26]) {
      ringXY(wheelR, dz, 72, GOLD_WIRE);
      ringXY(wheelR * 0.92, dz * 0.85, 72, ROSE_WIRE);
    }
    ringXY(wheelR * 0.62, 0, 56, ROSE_WIRE);
    ringXY(wheelR * 0.30, 0, 40, GOLD_WIRE);
    ringXY(wheelR * 0.12, 0, 24, GOLD_WIRE);

    const spokes = 32;
    for (let s = 0; s < spokes; s++) {
      const a = (s / spokes) * TAU;
      const aN = ((s + 0.5) / spokes) * TAU;
      const a2 = ((s + 1) / spokes) * TAU;
      const dz = s % 2 === 0 ? -0.24 : 0.24;
      ww.addLine([0, 0, dz * 0.4], [wheelR * Math.cos(a), wheelR * Math.sin(a), dz], s % 2 === 0 ? GOLD_WIRE : ROSE_WIRE, s * 0.1);
      ww.addLine([wheelR * 0.92 * Math.cos(a), wheelR * 0.92 * Math.sin(a), 0], [wheelR * Math.cos(aN), wheelR * Math.sin(aN), 0], GOLD_SOFT, s * 0.1);
      ww.addLine([wheelR * Math.cos(aN), wheelR * Math.sin(aN), 0], [wheelR * 0.92 * Math.cos(a2), wheelR * 0.92 * Math.sin(a2), 0], GOLD_SOFT, s * 0.1);
      ww.addLine([wheelR * Math.cos(a), wheelR * Math.sin(a), -0.26], [wheelR * Math.cos(a), wheelR * Math.sin(a), 0.26], GOLD_SOFT, s * 0.1);
    }
    const wheelLines = new THREE.LineSegments(ww.build(), materials.filigreeLine);
    wheelLines.renderOrder = 2;
    wheelSpinGroup.add(wheelLines);
  }

  const cabinColors = [
    [1.85, 1.18, 0.34],
    [1.75, 0.42, 0.92],
    [0.34, 1.32, 1.95],
    [1.22, 0.48, 1.95],
  ];
  const cabins = [];
  const cabinGeoms = [];
  for (let c = 0; c < 18; c++) {
    const a = (c / 18) * TAU;
    const holder = new THREE.Group();
    holder.position.set(wheelR * Math.cos(a), wheelR * Math.sin(a), 0);

    const gb = createGeometryBatch();
    gb.addSphere(0.25, 10, 8, [0, -0.46, 0], cabinColors[c % 4], 1, 6, 0.92, 1.1, c);
    const cg = gb.build();
    cabinGeoms.push(cg);
    const cm = new THREE.Mesh(cg, materials.glowGlass);
    cm.renderOrder = 2;

    const cw = createFiligreeBatch();
    cw.addLine([0, 0, 0], [0, -0.22, 0], GOLD_WIRE);
    cw.addCircle(0, -0.28, 0, 0.22, 10, GOLD_WIRE);
    cw.addCircle(0, -0.62, 0, 0.20, 10, GOLD_WIRE);
    const cwg = cw.build();
    cabinGeoms.push(cwg);
    const cl = new THREE.LineSegments(cwg, materials.filigreeLine);
    cl.renderOrder = 2;

    holder.add(cm, cl);
    wheelSpinGroup.add(holder);
    cabins.push({ holder, phase: c * 0.7 });
  }

  // =========================================================================
  // 3. 右前景 (-X, -Z)：华丽巴洛克梦幻旋转木马（香槟玫瑰丝绒折扇帐顶 + 彩旗牵绳 + 星尘骏马！）
  // =========================================================================
  const caroR = 3.15;
  core.addCylinder(caroR * 1.12, caroR * 1.16, 0.24, 40, [caroCx, caroCy + 0.12, caroCz], [0.40, 0.28, 0.16], 2, 18, 0.84);
  core.addCylinder(caroR * 1.02, caroR * 1.05, 0.26, 40, [caroCx, caroCy + 0.36, caroCz], [0.50, 0.36, 0.20], 2, 18, 0.88);
  wire.addCircle(caroCx, caroCy + 0.24, caroCz, caroR * 1.14, 48, GOLD_SOFT);
  wire.addCircle(caroCx, caroCy + 0.50, caroCz, caroR * 1.04, 48, GOLD_WIRE);

  const caroSpinGroup = new THREE.Group();
  caroSpinGroup.position.set(caroCx, caroCy, caroCz);
  group.add(caroSpinGroup);

  const canopyBaseY = 3.55;
  const canopyH = 1.95;
  const caroGeoms = [];
  {
    const cc = createGeometryBatch();
    const cw = createFiligreeBatch();
    // 暖金雕花中央镜面柱（内部透出暖金花窗光晕）
    cc.addCylinder(0.54, 0.60, 3.05, 16, [0, 2.02, 0], [1.05, 0.64, 0.22], 0, 14, 0.92);

    // 巴洛克香槟金 × 玫瑰奶油折扇丝绒帐顶（matType = 5，彻底告别棕黑 CAD 蜘蛛网！）
    const tentFn = (u) => [lerp(caroR * 1.14, 0.08, Math.pow(u, 0.92)), canopyH * Math.pow(u, 0.86)];
    const profile = [];
    for (let i = 0; i <= 10; i++) {
      const [rad, y] = tentFn(i / 10);
      profile.push(new THREE.Vector2(rad, y));
    }
    const tent = new THREE.LatheGeometry(profile, 32);
    const tm = new THREE.Matrix4().makeTranslation(0, canopyBaseY, 0);
    cc.push(tent, [1.0, 0.86, 0.68], 5, 16, 0.96, 0.5, tm);
    tent.dispose();

    // 华丽巴洛克金色檐口压边圈 + 16 瓣扇贝灯饰花边 + 8 条欢庆彩旗牵绳（无横向 CAD 网格！）
    cw.addCircle(0, canopyBaseY + 0.04, 0, caroR * 1.15, 64, GOLD_WIRE);
    const scallopPts = [];
    for (let k = 0; k <= 64; k++) {
      const a = (k / 64) * TAU;
      const drop = 0.20 + 0.16 * Math.abs(Math.sin(a * 8));
      scallopPts.push([caroR * 1.14 * Math.cos(a), canopyBaseY - drop, caroR * 1.14 * Math.sin(a)]);
    }
    cw.addPolyline(scallopPts, GOLD_WIRE, true);
    const peakY = canopyBaseY + canopyH + 0.68;
    cw.addLine([0, canopyBaseY + canopyH, 0], [0, peakY, 0], GOLD_WIRE);
    for (let f = 0; f < 8; f++) {
      const a = (f / 8) * TAU;
      const bunting = [];
      for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const r = u * caroR * 1.24;
        const sag = Math.sin(u * Math.PI) * 0.22;
        bunting.push([r * Math.cos(a), lerp(peakY - 0.10, canopyBaseY + 0.18, u) - sag, r * Math.sin(a)]);
      }
      cw.addPolyline(bunting, f % 2 === 0 ? GOLD_WIRE : ROSE_WIRE, false, f);
    }

    // 8 根纤细鎏金木马旋转柱
    for (let h = 0; h < 8; h++) {
      const a = (h / 8) * TAU;
      const hx = caroR * 0.74 * Math.cos(a);
      const hz = caroR * 0.74 * Math.sin(a);
      cw.addLine([hx, 0.48, hz], [hx, canopyBaseY, hz], GOLD_WIRE, h * 0.3);
    }

    const cg = cc.build();
    const wg = cw.build();
    caroGeoms.push(cg, wg);
    const cm = new THREE.Mesh(cg, materials.solidArch);
    cm.renderOrder = 1;
    const cl = new THREE.LineSegments(wg, materials.filigreeLine);
    cl.renderOrder = 2;
    caroSpinGroup.add(cm, cl);
  }

  // =========================================================================
  // 4. 夜空飘浮的 9 盏通透宝石琉璃热气球（半透彩晶球囊 + 16 道精雕金丝经纬花纹！）
  // =========================================================================
  const balloonSpecs = [
    { x: 13.0, y: 8.6, z: -0.2, s: 1.15, col: [1.55, 0.98, 0.28] },
    { x: 4.8, y: 11.4, z: 2.0, s: 0.92, col: [1.65, 0.32, 0.28] },
    { x: 12.6, y: 5.5, z: 1.2, s: 0.76, col: [0.95, 0.38, 1.75] },
    { x: -9.4, y: 9.9, z: -0.4, s: 1.28, col: [1.62, 0.42, 0.88] },
    { x: -6.7, y: 11.2, z: 2.2, s: 0.88, col: [0.28, 0.78, 1.78] },
    { x: -11.6, y: 7.4, z: 1.1, s: 0.90, col: [0.26, 1.28, 1.05] },
    { x: -7.5, y: 8.2, z: 2.6, s: 0.76, col: [1.05, 0.40, 1.78] },
    { x: 3.4, y: 10.6, z: 4.8, s: 0.76, col: [0.34, 1.18, 1.72] },
    { x: -4.4, y: 10.7, z: 5.0, s: 0.80, col: [1.55, 0.98, 0.36] },
  ];

  const balloons = [];
  const balloonGeoms = [];
  balloonSpecs.forEach((b, bi) => {
    const gb = createGeometryBatch();
    const bw = createFiligreeBatch();
    const envFn = (v) => [
      b.s * (0.20 + 0.88 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.72)), 0.82)),
      -b.s * 0.65 + v * b.s * 1.98,
    ];
    const profile = [];
    for (let i = 0; i <= 14; i++) {
      const [rad, y] = envFn(i / 14);
      profile.push(new THREE.Vector2(rad, y));
    }
    const env = new THREE.LatheGeometry(profile, 24);
    gb.push(env, b.col, 1, 12, 0.92, bi * 1.2);
    env.dispose();

    for (let m = 0; m < 16; m++) {
      const a = (m / 16) * TAU;
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const [rad, y] = envFn(k / 10);
        pts.push([(rad + 0.015) * Math.cos(a), y, (rad + 0.015) * Math.sin(a)]);
      }
      bw.addPolyline(pts, m % 2 === 0 ? GOLD_WIRE : GOLD_SOFT, false, bi + m * 0.1);
    }
    for (const v of [0.24, 0.54, 0.78]) {
      const [rad, y] = envFn(v);
      bw.addCircle(0, y, 0, rad + 0.02, 24, GOLD_WIRE, bi + v);
    }
    for (let r = 0; r < 4; r++) {
      const ra = (r / 4) * TAU + Math.PI / 4;
      bw.addLine([0.24 * b.s * Math.cos(ra), -0.65 * b.s, 0.24 * b.s * Math.sin(ra)], [0.18 * b.s * Math.cos(ra), -1.04 * b.s, 0.18 * b.s * Math.sin(ra)], GOLD_WIRE);
    }
    bw.addCircle(0, -1.04 * b.s, 0, 0.20 * b.s, 12, GOLD_WIRE);
    bw.addCircle(0, -1.32 * b.s, 0, 0.16 * b.s, 12, GOLD_SOFT);

    const gg = gb.build();
    const wg = bw.build();
    balloonGeoms.push(gg, wg);
    const holder = new THREE.Group();
    const gm = new THREE.Mesh(gg, materials.glowGlass);
    gm.renderOrder = 2;
    const gl = new THREE.LineSegments(wg, materials.filigreeLine);
    gl.renderOrder = 2;
    holder.add(gm, gl);
    holder.position.set(b.x, b.y, b.z);
    group.add(holder);
    balloons.push({ holder, base: [b.x, b.y, b.z], phase: bi * 1.15 });
  });

  const coreMesh = new THREE.Mesh(core.build(), materials.solidArch);
  coreMesh.renderOrder = 1;
  group.add(coreMesh);

  const wireLines = new THREE.LineSegments(wire.build(), materials.filigreeLine);
  wireLines.renderOrder = 2;
  group.add(wireLines);

  const glassMesh = new THREE.Mesh(glass.build(), materials.glowGlass);
  glassMesh.renderOrder = 2;
  group.add(glassMesh);

  // =========================================================================
  // 5. 城堡前护城河双对称晶莹水弧喷泉（96 道极细晶莹水丝！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [3.48, 0.28, -2.05], arcs: 96, spreadR: 3.15, minH: 2.5, maxH: 4.8, width: 0.020, water: true },
      { origin: [-3.48, 0.28, -2.05], arcs: 96, spreadR: 3.15, minH: 2.5, maxH: 4.8, width: 0.020, water: true },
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
      wheelSpinGroup.rotation.z = -wheelAngle;
      for (const c of cabins) {
        c.holder.rotation.z = wheelAngle + Math.sin(elapsed * 1.7 + c.phase) * 0.045;
      }
      caroSpinGroup.rotation.y = elapsed * 0.36;
      for (const b of balloons) {
        b.holder.position.y = b.base[1] + 0.34 * Math.sin(elapsed * 0.72 + b.phase);
        b.holder.position.x = b.base[0] + 0.22 * Math.sin(elapsed * 0.40 + b.phase * 1.3);
        b.holder.rotation.y = Math.sin(elapsed * 0.35 + b.phase) * 0.16;
      }
    },
    dispose() {
      coreMesh.geometry.dispose();
      wireLines.geometry.dispose();
      glassMesh.geometry.dispose();
      wheelSpinGroup.children[0]?.geometry?.dispose();
      for (const g of cabinGeoms) g.dispose();
      for (const g of caroGeoms) g.dispose();
      for (const g of balloonGeoms) g.dispose();
      fountainGeom.dispose();
      floorGeom.dispose();
    },
  };
}
