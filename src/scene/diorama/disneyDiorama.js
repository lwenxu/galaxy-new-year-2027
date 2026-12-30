import * as THREE from 'three';
import { DISNEY_TURRETS } from '../builders/disneyCastleBuilder.js';
import { createGeometryBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 迪士尼星愿城堡 · 静默午夜深空遮挡核 + 镜湖水面 + 护城河晶莹水弧
 * 设计核心：
 * - 城堡建筑主体完全由 disneyCastleBuilder 的十几万颗璀璨星尘粒子呈现，绝不显露任何塑料建模或 CAD 线框！
 * - 内部微缩 0.94× 的深空夜蓝静默遮挡体（depthMask）仅写入深度缓冲：既消除前后塔楼透视穿帮，
 *   又让后方绽放的漫天大烟花清晰勾勒出迪士尼城堡的童话剪影！
 */
export function createDisneyDiorama(materials, styleId = 'disney') {
  const group = new THREE.Group();
  const mask = createGeometryBatch();
  const castleZ = 0.20;
  const SILHOUETTE = [0.008, 0.012, 0.032]; // 与夜空浑然一体的极暗深空剪影

  // 1. 微缩 0.94× 的静默城堡深度遮挡核（纯剪影，零漫反射、零线框、零塑料感！）
  mask.addBox(7.05, 2.86, 3.05, [0, 1.62, castleZ], SILHOUETTE, 0, 1, 1.0);
  mask.addBox(2.40, 3.32, 0.56, [0, 1.88, castleZ - 1.44], SILHOUETTE, 0, 1, 1.0);
  mask.addBox(4.40, 2.58, 2.40, [0, 4.40, castleZ + 0.08], SILHOUETTE, 0, 1, 1.0);
  mask.addBox(1.90, 2.46, 0.48, [0, 4.42, castleZ - 1.04], SILHOUETTE, 0, 1, 1.0);

  for (const [tx, tz, yBase, wallH, r, spireH] of DISNEY_TURRETS) {
    const rCore = r * 0.92;
    mask.addCylinder(rCore, rCore * 1.02, wallH, 16, [tx, yBase + wallH * 0.5, tz], SILHOUETTE, 0, 1, 1.0);
    const roofY = yBase + wallH;
    const profile = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      profile.push(new THREE.Vector2(Math.max(0.01, r * 1.14 * Math.pow(1 - u, 1.18)), u * spireH * 0.98));
    }
    const cone = new THREE.LatheGeometry(profile, 18);
    const m = new THREE.Matrix4().makeTranslation(tx, roofY, tz);
    mask.push(cone, SILHOUETTE, 0, 1, 1.0, 0, m);
    cone.dispose();
  }

  const maskMesh = new THREE.Mesh(mask.build(), materials.depthMask);
  maskMesh.renderOrder = 1;
  group.add(maskMesh);

  // 2. 护城河对称晶莹水瀑喷泉（纤细如发丝的晶莹星水弧）
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [2.85, 0.22, -2.35], arcs: 84, spreadR: 2.55, minH: 2.2, maxH: 4.4, width: 0.019, water: true },
      { origin: [-2.85, 0.22, -2.35], arcs: 84, spreadR: 2.55, minH: 2.2, maxH: 4.4, width: 0.019, water: true },
    ],
    styleId === 'tangled' ? 882041 : 882040
  );
  const fountainMesh = new THREE.Mesh(fountainGeom, materials.fountainArc);
  fountainMesh.renderOrder = 2;
  group.add(fountainMesh);

  // 3. 摄影级暗夜镜湖水面（倒映城堡金光、漫天烟花与暖金孔明灯，零生硬霓虹圆环！）
  const waterGeom = new THREE.PlaneGeometry(44, 40, 1, 1);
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
      maskMesh.geometry.dispose();
      fountainGeom.dispose();
      waterGeom.dispose();
    },
  };
}
