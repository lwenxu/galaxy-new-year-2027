import * as THREE from 'three';
import { TAU, lerp } from '../builders/common.js';
import { createGeometryBatch, createFiligreeBatch } from './geometryUtils.js';

/**
 * 经典纤长迪士尼灰姑娘/星愿城堡（精确还原 disney_castle_north_star 经典黄金比例！）
 * 彻底告别肥矮方盒与 17 顶交通锥帽子：
 * - 前景横跨静谧镜湖的「六孔月光拱桥」+ 12 盏暖金桥灯
 * - 优雅紧致的城堡石基 + 4 座圆形角楼堡垒 + 中央炽暖哥特尖拱大门 + 三连拱花窗廊
 * - 中央陡峭狭长的皇家蓝哥特山花尖顶 + 精致小巧的零点金钟（绝非丑陋大圆环！）
 * - 经典迪士尼「非对称纤长高耸塔群」：
 *   * 略偏右 (-X) 的修长象牙白主高塔 + 八角观景挑台 + 4 根环抱小尖塔 + 针状皇家蓝主尖顶 (直冲 y = 11.75!)
 *   * 略偏左 (+X) 的陡峭皇家蓝法式宫殿坡顶与纤细伴塔 (y = 9.45)
 *   * 10 座由高到低错落修长、针尖般优雅的蓝宝石童话尖塔（高径比 4.5~6.0，极具迪士尼电影美感！）
 */

export const CINDERELLA_TURRETS = [
  // [x, z, yBase, wallH, r, spireH, hasGallery, hasMiniPinnacles]
  // 1. 灵魂主角：略偏画面右侧 (-X) 的极致修长中央大主塔（总高 11.65！）
  [-0.42, 0.10, 5.25, 3.55, 0.56, 2.75, true, true],
  // 2. 经典不对称伴塔：略偏画面左侧 (+X) 的纤长副主塔（总高 9.55）
  [0.72, 0.25, 4.95, 2.25, 0.48, 2.30, true, false],
  // 3. 左中段纤长童话塔（总高 8.15）
  [1.46, -0.35, 3.35, 2.55, 0.42, 2.20, true, false],
  // 4. 右中段修长尖塔（总高 7.55）
  [-1.38, -0.45, 3.25, 2.25, 0.44, 2.02, true, false],
  // 5. 左前景经典圆柱角楼堡垒（总高 6.55）
  [2.78, -1.10, 0.90, 3.25, 0.58, 2.35, true, false],
  // 6. 右前景经典圆柱角楼堡垒（总高 6.20）
  [-2.78, -1.10, 0.90, 3.10, 0.58, 2.18, true, false],
  // 7. 左内侧悬挑童话小尖塔（总高 7.15）
  [2.12, -0.78, 3.55, 1.75, 0.34, 1.82, false, false],
  // 8. 右内侧悬挑童话小尖塔（总高 6.85）
  [-2.02, -0.68, 3.45, 1.65, 0.34, 1.72, false, false],
  // 9. 最左翼城墙矮角楼（总高 5.35）
  [3.42, -0.10, 0.90, 2.60, 0.44, 1.80, false, false],
  // 10. 最右翼城墙矮角楼（总高 5.15）
  [-3.42, -0.10, 0.90, 2.50, 0.44, 1.72, false, false],
  // 11. 后左立体景深塔（360° 观赏完整）
  [1.42, 1.48, 3.45, 2.55, 0.46, 2.15, true, false],
  // 12. 后右立体景深塔
  [-1.58, 1.45, 3.45, 2.45, 0.46, 2.05, true, false],
  // 13. 后外角楼双塔
  [2.68, 1.38, 0.90, 3.15, 0.54, 2.05, false, false],
  [-2.68, 1.38, 0.90, 3.15, 0.54, 2.05, false, false],
];

/** 构建带优雅拱洞的横跨镜湖六孔石桥（ExtrudeGeometry，每个桥孔清晰透空倒映湖水！） */
function addSixArchBridge(core, wire, STONE_COL, GOLD_WIRE) {
  const halfSpan = 13.6;
  const deckY = 1.02;
  const bridgeZ = -2.28;
  const depth = 0.92;

  const shape = new THREE.Shape();
  shape.moveTo(-halfSpan, 0.0);
  shape.lineTo(-halfSpan, deckY - 0.14);
  shape.quadraticCurveTo(0, deckY + 0.16, halfSpan, deckY - 0.14);
  shape.lineTo(halfSpan, 0.0);

  // 从右向左雕刻 6 个清晰对称的半圆石桥拱洞！
  const archCenters = [9.2, 5.6, 2.0, -2.0, -5.6, -9.2];
  const archR = 1.18;
  for (const ax of archCenters) {
    shape.lineTo(ax + archR, 0.0);
    shape.absarc(ax, 0.0, archR, 0, Math.PI, false);
    shape.lineTo(ax - archR, 0.0);
  }
  shape.lineTo(-halfSpan, 0.0);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
    curveSegments: 16,
  });
  const m = new THREE.Matrix4().makeTranslation(0, -0.02, bridgeZ - depth * 0.5);
  core.push(extrude, STONE_COL, 2, 14, 0.92, 0.2, m);
  extrude.dispose();

  // 石桥顶石护栏压顶与中段迎宾平台
  core.addBox(2.45, 0.20, 1.35, [0, deckY + 0.08, bridgeZ], STONE_COL, 2, 8, 0.95);
  // 石桥沿线极细暖金檐线 + 6 座半圆拱券鎏金描边（赋予石桥极高星灯精致度，告别灰板条！）
  const deckPts = [];
  for (let i = 0; i <= 36; i++) {
    const u = i / 36;
    const x = lerp(-halfSpan, halfSpan, u);
    const y = deckY + 0.08 - 0.22 * Math.pow(x / halfSpan, 2);
    deckPts.push([x, y + 0.02, bridgeZ - depth * 0.52]);
  }
  wire.addPolyline(deckPts, [1.28, 0.96, 0.52], false, 0.1);
  for (const ax of archCenters) {
    const archRim = [];
    for (let k = 0; k <= 14; k++) {
      const a = (k / 14) * Math.PI;
      archRim.push([ax + (archR + 0.04) * Math.cos(a), (archR + 0.04) * Math.sin(a), bridgeZ - depth * 0.53]);
    }
    wire.addPolyline(archRim, [1.18, 0.88, 0.44], false, ax);
  }

  const lampXs = [-10.8, -7.4, -3.8, -1.25, 1.25, 3.8, 7.4, 10.8];
  for (const lx of lampXs) {
    const ly = deckY + 0.06 - 0.22 * Math.pow(lx / halfSpan, 2);
    core.addCylinder(0.028, 0.038, 0.58, 6, [lx, ly + 0.29, bridgeZ - depth * 0.44], [0.22, 0.20, 0.28], 4, 4, 0.85);
    wire.addLine([lx, ly, bridgeZ - depth * 0.44], [lx, ly + 0.58, bridgeZ - depth * 0.44], GOLD_WIRE);
  }
  // 桥孔之间增加精致的欧式棱形分水桥墩立柱（增强石桥 3D 雕刻立体度！）
  for (const px of [-11.0, -7.4, -3.8, 0.0, 3.8, 7.4, 11.0]) {
    const ph = deckY + 0.04 - 0.22 * Math.pow(px / halfSpan, 2);
    core.addBox(0.32, ph, 0.32, [px, ph * 0.5, bridgeZ - depth * 0.50], STONE_COL, 2, 6, 0.96, Math.PI / 4);
  }
}

/** 构建中央标志性陡峭狭长皇家蓝哥特山花尖顶（带精致小钟盘与尖拱三连花窗！） */
function addFrontGothicGable(core, wire, IVORY, SAPPHIRE, GOLD, WARM_GLASS, GOLD_WIRE) {
  const zFront = -1.52;
  // 1. 门楼主体（内置深凹温暖尖拱大门 + 二层三连哥特花窗）
  // 左右门墩与顶部过梁围合出真实深邃的尖拱主门洞
  core.addBox(0.72, 2.55, 0.92, [-1.02, 2.18, zFront + 0.44], IVORY, 3, 4, 0.94);
  core.addBox(0.72, 2.55, 0.92, [1.02, 2.18, zFront + 0.44], IVORY, 3, 4, 0.94);
  core.addBox(2.76, 1.28, 0.94, [0, 3.36, zFront + 0.44], IVORY, 3, 4, 0.96);

  // 炽暖发光尖拱主门内厅（真正内凹于门洞中，映照出迪士尼童话金光大厅！）
  {
    const archShape = new THREE.Shape();
    archShape.moveTo(-0.68, 0);
    archShape.lineTo(-0.68, 0.95);
    archShape.quadraticCurveTo(-0.66, 1.62, 0, 1.92);
    archShape.quadraticCurveTo(0.66, 1.62, 0.68, 0.95);
    archShape.lineTo(0.68, 0);
    archShape.closePath();
    const archG = new THREE.ShapeGeometry(archShape, 16);
    const m = new THREE.Matrix4().makeTranslation(0, 0.94, zFront + 0.08);
    core.push(archG, WARM_GLASS, 0, 8, 1.18, 0.4, m);
    archG.dispose();

    // 精雅双层哥特尖拱金饰边线
    const archPts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const x = lerp(-0.74, 0.74, t);
      const u = Math.abs(x) / 0.74;
      const y = 0.94 + 0.95 + (1 - Math.pow(u, 1.55)) * 1.02;
      archPts.push([x, y, zFront - 0.03]);
    }
    wire.addPolyline(archPts, GOLD_WIRE);
    wire.addLine([-0.74, 0.94, zFront - 0.03], [-0.74, 1.89, zFront - 0.03], GOLD_WIRE);
    wire.addLine([0.74, 0.94, zFront - 0.03], [0.74, 1.89, zFront - 0.03], GOLD_WIRE);
  }

  // 二层门楼正中三连暖光哥特尖拱廊窗（y = 2.95 .. 3.72）
  for (const wx of [-0.52, 0, 0.52]) {
    const isMid = wx === 0;
    const hw = isMid ? 0.22 : 0.16;
    const hh = isMid ? 0.64 : 0.50;
    const winShape = new THREE.Shape();
    winShape.moveTo(-hw, 0);
    winShape.lineTo(-hw, hh * 0.62);
    winShape.quadraticCurveTo(-hw * 0.9, hh * 0.92, 0, hh);
    winShape.quadraticCurveTo(hw * 0.9, hh * 0.92, hw, hh * 0.62);
    winShape.lineTo(hw, 0);
    winShape.closePath();
    const wg = new THREE.ShapeGeometry(winShape, 10);
    const wm = new THREE.Matrix4().makeTranslation(wx, 2.98, zFront - 0.04);
    core.push(wg, WARM_GLASS, 0, 6, 1.08, wx, wm);
    wg.dispose();
  }

  // 2. 标志性陡峭狭长皇家蓝三角哥特尖顶山花（y = 3.85 .. 6.25 — 还原 disney_castle_north_star 正面最核心识别点！）
  {
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-0.98, 0);
    gableShape.lineTo(0, 2.38);
    gableShape.lineTo(0.98, 0);
    gableShape.closePath();
    const gableG = new THREE.ExtrudeGeometry(gableShape, {
      depth: 1.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 1,
    });
    const gm = new THREE.Matrix4().makeTranslation(0, 3.86, zFront - 0.04);
    core.push(gableG, SAPPHIRE, 1, 16, 1.04, 1.2, gm);
    gableG.dispose();

    // 精致细金双坡山花描边与尖顶宝针
    wire.addPolyline([[-1.00, 3.86, zFront - 0.07], [0, 6.28, zFront - 0.07], [1.00, 3.86, zFront - 0.07]], GOLD_WIRE);
    wire.addLine([0, 6.28, zFront - 0.07], [0, 6.86, zFront - 0.07], GOLD_WIRE);
    core.addSphere(0.065, 8, 6, [0, 6.86, zFront - 0.07], GOLD, 4, 4, 1.15);
  }

  // 3. 嵌于蓝色山花中央的华丽金丝玫瑰小钟（深皇家蓝表盘 + 精雕金丝花环与指针，典雅精致！）
  {
    const cy = 4.46;
    const cz = zFront - 0.08;
    const dialG = new THREE.CircleGeometry(0.25, 24);
    const dm = new THREE.Matrix4().makeTranslation(0, cy, cz);
    core.push(dialG, [0.10, 0.22, 0.62], 5, 6, 1.0, 0.5, dm);
    dialG.dispose();

    const ringPts = [];
    const innerPts = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * TAU;
      ringPts.push([0.28 * Math.cos(a), cy + 0.28 * Math.sin(a), cz - 0.01]);
      innerPts.push([0.21 * Math.cos(a), cy + 0.21 * Math.sin(a), cz - 0.01]);
    }
    wire.addPolyline(ringPts, GOLD_WIRE);
    wire.addPolyline(innerPts, [1.35, 1.02, 0.44]);
    for (let h = 0; h < 12; h++) {
      const a = (h / 12) * TAU;
      wire.addLine([0.21 * Math.cos(a), cy + 0.21 * Math.sin(a), cz - 0.01], [0.28 * Math.cos(a), cy + 0.28 * Math.sin(a), cz - 0.01], GOLD_WIRE);
    }
    wire.addLine([0, cy, cz - 0.02], [-0.04, cy + 0.14, cz - 0.02], GOLD_WIRE);
    wire.addLine([0, cy, cz - 0.02], [0.02, cy + 0.19, cz - 0.02], GOLD_WIRE);
    // 钟盘上方精致尖拱金饰眉线
    wire.addPolyline([[-0.68, 3.92, cz - 0.01], [0, 5.76, cz - 0.01], [0.68, 3.92, cz - 0.01]], [1.28, 0.96, 0.46]);
  }
}

export function createDisneyDiorama(materials, styleId = 'disney') {
  const group = new THREE.Group();
  const core = createGeometryBatch();
  const wire = createFiligreeBatch();

  const isTangled = styleId === 'tangled';
  const isCarnival = styleId === 'carnival';

  // 迪士尼电影级夜景调色：温润象牙白石塔 + 深邃皇家钴蓝尖顶 + 暖琥珀拱门花窗 + 真金宝针
  const IVORY_CASTLE = isTangled ? [0.96, 0.88, 0.80] : isCarnival ? [0.88, 0.86, 0.98] : [0.92, 0.88, 0.86];
  const BRIDGE_STONE = [0.64, 0.61, 0.66];
  const SAPPHIRE_ROOF = isCarnival ? [0.16, 0.36, 1.18] : [0.14, 0.34, 1.06];
  const GOLD_METAL = [1.35, 1.02, 0.42];
  const WARM_GLASS = [1.48, 0.88, 0.30];
  const GOLD_WIRE = [1.72, 1.28, 0.54];

  // =========================================================================
  // 1. 前景横跨镜湖的六孔月光古石桥 + 12 盏古典暖灯柱
  // =========================================================================
  addSixArchBridge(core, wire, BRIDGE_STONE, GOLD_WIRE);

  // =========================================================================
  // 2. 紧致优雅的多层城堡主殿基座（底层城垣 + 中层法式宫殿 + 后殿景深体）
  // =========================================================================
  // 底层城堡厚重护城主垣 (y = 0.88..3.15)
  core.addBox(5.55, 2.28, 2.75, [0, 2.02, 0.08], IVORY_CASTLE, 3, 8, 0.92, 0, 0.5);
  // 底层城垛精致女儿墙腰线
  core.addBox(5.72, 0.16, 2.88, [0, 3.16, 0.08], IVORY_CASTLE, 3, 10, 0.96, 0, 0.8);

  // 中层浪漫象牙宫殿与坡屋顶 (y = 3.18..5.55)
  core.addBox(3.45, 2.38, 2.22, [0, 4.36, 0.16], IVORY_CASTLE, 3, 7, 0.98, 0, 1.4);
  // 中层左侧陡峭皇家蓝法式宫殿坡顶（与右侧最高主塔形成绝美迪士尼不对称天际线！）
  {
    const hipRoof = new THREE.ConeGeometry(1.18, 2.15, 4);
    hipRoof.rotateY(Math.PI / 4);
    const hm = new THREE.Matrix4().makeTranslation(0.88, 6.55, 0.25);
    core.push(hipRoof, SAPPHIRE_ROOF, 1, 14, 1.02, 2.2, hm);
    hipRoof.dispose();
  }

  // 中央标志性陡峭皇家蓝哥特前山花、暖光三连拱廊、炽暖大门与精致零点小钟
  addFrontGothicGable(core, wire, IVORY_CASTLE, SAPPHIRE_ROOF, GOLD_METAL, WARM_GLASS, GOLD_WIRE);

  // =========================================================================
  // 3. 14 座极致修长优雅的迪士尼非对称蓝宝石尖塔群（高径比 4.5~6.0，如童话插画般挺拔！）
  // =========================================================================
  CINDERELLA_TURRETS.forEach(([tx, tz, yBase, wallH, r, spireH, hasGallery, hasMiniPinnacles], idx) => {
    const roofY = yBase + wallH;

    // 3a. 象牙白圆柱修长塔身（下部略收、上部挺拔，matType = 3 柔和月光体积感）
    core.addCylinder(r, r * 1.04, wallH, 24, [tx, yBase + wallH * 0.5, tz], IVORY_CASTLE, 3, r > 0.48 ? 8 : 6, 0.98, false, idx * 1.1);

    // 3b. 经典的悬挑石雕挑台与八角灯笼观景廊（打破筒子单调感！）
    if (hasGallery) {
      core.addCylinder(r * 1.18, r * 0.98, 0.22, 20, [tx, roofY - 0.14, tz], IVORY_CASTLE, 3, 8, 1.02, false, idx);
      core.addCylinder(r * 1.22, r * 1.22, 0.14, 20, [tx, roofY + 0.02, tz], IVORY_CASTLE, 3, 8, 1.04, false, idx);
      wire.addCircle(tx, roofY + 0.09, tz, r * 1.23, 24, GOLD_WIRE, idx);
    } else {
      core.addCylinder(r * 1.12, r * 1.0, 0.14, 18, [tx, roofY - 0.02, tz], IVORY_CASTLE, 3, 6, 1.0, false, idx);
    }

    // 主最高塔专属：顶层灯笼暖光拱窗阁楼 + 4 根环抱小蓝尖塔（1:1 复刻灰姑娘城堡主塔冠！）
    let coneBaseY = roofY + 0.06;
    let coneBaseR = r * 1.20;
    if (hasMiniPinnacles) {
      // 暖光八角观景阁
      core.addCylinder(r * 0.78, r * 0.82, 0.62, 12, [tx, roofY + 0.36, tz], WARM_GLASS, 0, 10, 1.02, false, idx);
      core.addCylinder(r * 0.88, r * 0.84, 0.12, 12, [tx, roofY + 0.68, tz], IVORY_CASTLE, 3, 8, 1.04, false, idx);
      coneBaseY = roofY + 0.72;
      coneBaseR = r * 0.88;

      // 环抱主塔冠的 4 根极细童话小蓝针塔
      for (let p = 0; p < 4; p++) {
        const pa = (p / 4) * TAU + Math.PI / 4;
        const px = tx + r * 0.96 * Math.cos(pa);
        const pz = tz + r * 0.96 * Math.sin(pa);
        core.addCylinder(0.11, 0.12, 0.56, 10, [px, roofY + 0.28, pz], IVORY_CASTLE, 3, 4, 1.0);
        const miniCone = new THREE.ConeGeometry(0.14, 0.88, 12);
        const mm = new THREE.Matrix4().makeTranslation(px, roofY + 0.56 + 0.44, pz);
        core.push(miniCone, SAPPHIRE_ROOF, 1, 10, 1.06, idx + p, mm);
        miniCone.dispose();
        wire.addLine([px, roofY + 1.44, pz], [px, roofY + 1.72, pz], GOLD_WIRE);
      }
    }

    // 3c. 优雅凹曲的针状皇家宝石蓝尖顶（r(u) = R * (1-u)^1.42，修长飘逸，绝非肥矮三角帽！）
    const profile = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const rad = Math.max(0.012, coneBaseR * Math.pow(1 - u, 1.40));
      profile.push(new THREE.Vector2(rad, u * spireH));
    }
    const spireGeom = new THREE.LatheGeometry(profile, 28);
    const sm = new THREE.Matrix4().makeTranslation(tx, coneBaseY, tz);
    core.push(spireGeom, SAPPHIRE_ROOF, 1, 20, 1.06, idx * 0.9, sm);
    spireGeom.dispose();

    // 塔顶纤细真金宝针与微小球冠
    const tipY = coneBaseY + spireH;
    const finialH = hasMiniPinnacles ? 0.72 : 0.46;
    wire.addLine([tx, tipY, tz], [tx, tipY + finialH, tz], GOLD_WIRE, idx);
    core.addSphere(hasMiniPinnacles ? 0.068 : 0.048, 8, 6, [tx, tipY + finialH * 0.35, tz], GOLD_METAL, 4, 4, 1.2);
  });

  const coreMesh = new THREE.Mesh(core.build(), materials.solidArch);
  coreMesh.renderOrder = 1;
  group.add(coreMesh);

  const wireLines = new THREE.LineSegments(wire.build(), materials.filigreeLine);
  wireLines.renderOrder = 2;
  group.add(wireLines);

  // =========================================================================
  // 4. 静谧电影级暗夜镜湖水面（洁净柔光倒映城堡、六孔石桥、路灯、烟花与孔明灯！）
  // =========================================================================
  const waterGeom = new THREE.PlaneGeometry(52, 44, 1, 1);
  waterGeom.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeom, materials.ground);
  waterMesh.position.y = 0.02;
  waterMesh.renderOrder = 0;
  group.add(waterMesh);

  return {
    group,
    groundMode: 3,
    update() {},
    dispose() {
      coreMesh.geometry.dispose();
      wireLines.geometry.dispose();
      waterGeom.dispose();
    },
  };
}
