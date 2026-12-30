import * as THREE from 'three';
import { TAU, clamp, lerp, smooth, RNG } from '../builders/common.js';
import { createGeometryBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 A · 星桥花树 · 千灯莲影盛唐夜（电影级深金暗调 + 锐利鎏金流光版）
 */
export function createBridgeDiorama(materials) {
  const group = new THREE.Group();
  const solid = createGeometryBatch();
  const rng = new RNG(302701);

  // 严格控制的电影级夜景 PBR 吸光基色（绝不过曝发白！）
  const GOLD_ROOF = [0.62, 0.36, 0.10];
  const GOLD_RIDGE = [1.78, 1.24, 0.36];
  const GOLD_STONE = [0.62, 0.44, 0.22];
  const WARM_WINDOW = [1.38, 0.76, 0.18];
  const PILLAR_CRIMSON = [0.95, 0.14, 0.08];
  const BARK_DARK = [0.36, 0.20, 0.08];
  const BLOSSOM_ROSE = [1.15, 0.28, 0.48];
  const BLOSSOM_SOFT = [1.45, 0.64, 0.78];

  // =========================================================================
  // 1. 千灯鎏金星河玉桥（深暖玉石拱桥 + 锐利鎏金拱券栏杆 + 26 盏饱和朱红宫灯）
  // =========================================================================
  const HALF_SPAN = 6.45;
  const HALF_W = 1.25;
  const deckY = (x) => 0.78 + 3.72 * Math.pow(Math.cos(clamp(Math.abs(x) / HALF_SPAN, 0, 1) * Math.PI * 0.5), 1.38);
  const vaultY = (x) => {
    const u = clamp(Math.abs(x) / 4.95, 0, 1);
    return u >= 1 ? 0.22 : 0.25 + 3.45 * Math.pow(Math.cos(u * Math.PI * 0.5), 1.14);
  };

  {
    const segs = 40;
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const x = lerp(-HALF_SPAN, HALF_SPAN, u);
      const yt = deckY(x);
      const yb = Math.min(yt - 0.34, vaultY(x));
      positions.push(x, yt, -HALF_W, x, yt, HALF_W);
      uvs.push(u * 4, 0, u * 4, 1);
      positions.push(x, yb, HALF_W, x, yb, -HALF_W);
      uvs.push(u * 4, 0, u * 4, 1);
      positions.push(x, yt, -HALF_W, x, yb, -HALF_W);
      uvs.push(u * 4, 1, u * 4, 0);
      positions.push(x, yb, HALF_W, x, yt, HALF_W);
      uvs.push(u * 4, 0, u * 4, 1);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 8;
      const b = (i + 1) * 8;
      indices.push(a + 0, b + 0, a + 1, b + 0, b + 1, a + 1);
      indices.push(a + 2, b + 2, a + 3, b + 2, b + 3, a + 3);
      indices.push(a + 4, a + 5, b + 4, a + 5, b + 5, b + 4);
      indices.push(a + 6, a + 7, b + 6, a + 7, b + 7, b + 6);
    }
    const bridgeGeom = new THREE.BufferGeometry();
    bridgeGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    bridgeGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    bridgeGeom.setIndex(indices);
    bridgeGeom.computeVertexNormals();
    solid.push(bridgeGeom, GOLD_STONE, 2, 16, 0.88, 0.2);
    bridgeGeom.dispose();
  }

  solid.addBox(2.2, 1.02, 3.05, [5.35, 0.50, 0], GOLD_STONE, 2, 8, 0.84);
  solid.addBox(2.2, 1.02, 3.05, [-5.35, 0.50, 0], GOLD_STONE, 2, 8, 0.84);

  for (const sideZ of [-HALF_W, HALF_W]) {
    const railTopPts = [];
    const railMidPts = [];
    const archRimPts = [];
    const chainPts = [];
    for (let i = 0; i <= 28; i++) {
      const x = lerp(-HALF_SPAN, HALF_SPAN, i / 28);
      const y = deckY(x);
      railTopPts.push([x, y + 0.60, sideZ]);
      railMidPts.push([x, y + 0.28, sideZ]);
      archRimPts.push([x, Math.min(y - 0.34, vaultY(x)) - 0.02, sideZ]);
      chainPts.push([x, y + 1.50, sideZ]);
    }
    solid.addCurveTube(railTopPts, 0.048, 42, 6, GOLD_RIDGE, 4, 8, 1.08);
    solid.addCurveTube(railMidPts, 0.032, 42, 5, GOLD_STONE, 4, 8, 0.90);
    solid.addCurveTube(archRimPts, 0.062, 42, 6, GOLD_RIDGE, 4, 8, 1.25);
    solid.addCurveTube(chainPts, 0.022, 42, 5, GOLD_RIDGE, 4, 6, 1.05);

    for (let p = 0; p < 25; p++) {
      const x = lerp(-HALF_SPAN + 0.2, HALF_SPAN - 0.2, p / 24);
      const y = deckY(x);
      solid.addCylinder(0.048, 0.056, 0.72, 6, [x, y + 0.36, sideZ], GOLD_STONE, 2, 4, 0.95);
      solid.addSphere(0.068, 8, 6, [x, y + 0.74, sideZ], GOLD_RIDGE, 4, 4, 1.18);
    }

    for (let k = 0; k < 13; k++) {
      const x = lerp(-5.95, 5.95, (k + 0.5) / 13);
      const y = deckY(x);
      const poleTop = y + 1.50;
      solid.addCylinder(0.024, 0.030, 0.92, 6, [x, y + 1.04, sideZ], GOLD_RIDGE, 4, 4, 0.96);
      solid.addSolidLantern(x, poleTop - 0.36, sideZ * 1.06, 0.48, k * 0.65 + sideZ);
    }
  }

  // =========================================================================
  // 2. 左右对称双座 · 三层盛唐飞檐琼楼（古铜金瓦 + 深棕花窗暖烛 + 朱柱金檐）
  // =========================================================================
  const buildTangPavilion = (cx, cz, seedShift) => {
    solid.addCylinder(3.05, 3.24, 0.48, 8, [cx, 0.24, cz], GOLD_STONE, 2, 12, 0.80);
    solid.addCylinder(2.68, 2.84, 0.58, 8, [cx, 0.77, cz], GOLD_STONE, 2, 12, 0.86);
    solid.addTorus(2.74, 0.048, 6, 32, [cx, 1.32, cz], GOLD_RIDGE, 4, 8, 1.05);

    const tiers = [
      { y0: 1.14, wallH: 1.78, wallR: 2.15, eaveR: 3.38, roofH: 1.28, lift: 0.64, lScale: 0.34 },
      { y0: 3.74, wallH: 1.56, wallR: 1.65, eaveR: 2.78, roofH: 1.16, lift: 0.58, lScale: 0.30 },
      { y0: 6.06, wallH: 1.30, wallR: 1.18, eaveR: 2.24, roofH: 1.52, lift: 0.55, lScale: 0.27 },
    ];

    tiers.forEach((tier, ti) => {
      const roofBaseY = tier.y0 + tier.wallH;
      solid.addCylinder(tier.wallR, tier.wallR, tier.wallH, 8, [cx, tier.y0 + tier.wallH * 0.5, cz], WARM_WINDOW, 0, 16, 0.96, false, seedShift + ti);
      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * TAU + Math.PI / 8;
        const px = cx + (tier.wallR + 0.06) * Math.cos(a);
        const pz = cz + (tier.wallR + 0.06) * Math.sin(a);
        solid.addCylinder(0.072, 0.082, tier.wallH, 6, [px, tier.y0 + tier.wallH * 0.5, pz], PILLAR_CRIMSON, 4, 4, 0.95);
      }
      solid.addTorus(tier.wallR + 0.28, 0.045, 6, 24, [cx, tier.y0 + 0.42, cz], GOLD_RIDGE, 4, 6, 1.05);

      const topR = ti === 2 ? 0.14 : tier.wallR * 0.78;
      solid.addFlyingEaveRoof(cx, roofBaseY, cz, topR, tier.eaveR, tier.roofH, tier.lift, 8, GOLD_ROOF, GOLD_RIDGE, seedShift + ti);

      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * TAU + Math.PI / 8;
        const tipR = tier.eaveR * 1.11;
        const tipY = roofBaseY + tier.lift * 0.76 - 0.24;
        solid.addSolidLantern(cx + tipR * Math.cos(a), tipY, cz + tipR * Math.sin(a), tier.lScale, s * 0.8 + seedShift);
      }
    });

    solid.addSphere(0.30, 12, 10, [cx, 9.02, cz], GOLD_RIDGE, 4, 6, 1.25, 1.2);
    solid.addCylinder(0.025, 0.16, 0.88, 10, [cx, 9.58, cz], GOLD_RIDGE, 4, 6, 1.32);
  };

  buildTangPavilion(8.35, 1.30, 1.0);
  buildTangPavilion(-8.35, 1.30, 4.0);

  // =========================================================================
  // 3. 左右外侧 · 虬曲苍劲繁花古树（深铜弯枝 + 精致细碎五瓣粉樱小花簇，告别棉花糖大球！）
  // =========================================================================
  const buildBlossomTree = (side) => {
    const bx = side * 12.6;
    const bz = -0.65;
    // 苍劲虬曲树干与多叉主枝
    solid.addCurveTube(
      [
        [bx + side * 0.4, 0.12, bz + 0.25],
        [bx - side * 0.15, 1.50, bz + 0.10],
        [bx - side * 0.82, 3.05, bz - 0.12],
        [bx - side * 1.55, 4.40, bz - 0.28],
      ],
      (t) => lerp(0.36, 0.11, t),
      16,
      7,
      BARK_DARK,
      4,
      6,
      0.92
    );

    const boughs = [
      [[bx - side * 0.8, 3.0, bz - 0.1], [bx - side * 2.1, 4.1, bz - 0.55], [bx - side * 3.4, 5.1, bz - 0.85]],
      [[bx - side * 1.1, 3.5, bz - 0.1], [bx - side * 1.85, 5.1, bz + 0.25], [bx - side * 2.4, 6.4, bz + 0.45]],
      [[bx - side * 0.7, 3.2, bz], [bx - side * 0.85, 5.1, bz - 0.25], [bx - side * 0.95, 6.7, bz - 0.35]],
      [[bx - side * 0.5, 2.8, bz + 0.1], [bx + side * 0.25, 4.3, bz + 0.25], [bx + side * 0.85, 5.6, bz + 0.15]],
      [[bx - side * 1.2, 3.3, bz - 0.2], [bx - side * 2.6, 3.6, bz - 0.75], [bx - side * 3.6, 4.0, bz - 1.05]],
      [[bx - side * 1.4, 4.2, bz - 0.2], [bx - side * 2.4, 5.6, bz - 0.45], [bx - side * 3.2, 6.2, bz - 0.55]],
    ];

    for (const pts of boughs) {
      solid.addCurveTube(pts, (t) => lerp(0.13, 0.032, t), 12, 5, BARK_DARK, 4, 4, 0.90);
      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
      // 沿枝梢点缀 26 簇小巧精致的立体粉金小花朵（半径仅 0.12~0.20，通透如水墨繁花！）
      for (let f = 0; f < 26; f++) {
        const t = 0.28 + 0.72 * rng.rand();
        const cp = curve.getPointAt(t);
        const fx = cp.x + rng.normal(0, 0.42);
        const fy = cp.y + rng.normal(0, 0.32);
        const fz = cp.z + rng.normal(0, 0.34);
        const fScale = rng.between(0.10, 0.18);
        const col = rng.rand() < 0.55 ? BLOSSOM_ROSE : BLOSSOM_SOFT;
        for (let pet = 0; pet < 5; pet++) {
          const pa = (pet / 5) * TAU + f;
          solid.addSphere(fScale * 0.62, 5, 4, [fx + fScale * 0.85 * Math.cos(pa), fy + fScale * 0.85 * Math.sin(pa), fz], col, 5, 4, 0.85, 0.82, f);
        }
        solid.addSphere(fScale * 0.35, 5, 4, [fx, fy, fz - 0.03], GOLD_RIDGE, 4, 4, 1.15);
      }
    }

    solid.addSolidLantern(bx - side * 2.65, 3.45, bz - 0.75, 0.54, side * 1.2);
    solid.addSolidLantern(bx - side * 0.55, 3.05, bz - 0.45, 0.48, side * 2.7);
  };
  buildBlossomTree(1);
  buildBlossomTree(-1);

  // =========================================================================
  // 4. 前景巨型琉璃粉金莲花 + 10 盏河灯（仅单层精细雕瓣，绝不叠加发白！）
  // =========================================================================
  solid.addSolidLotus(1.55, 0.08, -5.45, 1.32, 0.5);

  const miniLotuses = [
    [-4.85, -6.35, 0.46],
    [-2.35, -4.45, 0.38],
    [-7.25, -5.15, 0.46],
    [-6.15, -3.05, 0.34],
    [6.15, -5.85, 0.46],
    [4.45, -4.05, 0.38],
    [7.65, -3.35, 0.36],
    [-0.95, -2.55, 0.30],
    [0.65, 2.55, 0.34],
    [-1.45, 4.15, 0.32],
  ];
  miniLotuses.forEach(([mx, mz, ms], idx) => {
    solid.addSolidLotus(mx, 0.05, mz, ms, idx * 0.7);
  });

  const solidMesh = new THREE.Mesh(solid.build(), materials.solidArch);
  solidMesh.renderOrder = 1;
  group.add(solidMesh);

  // =========================================================================
  // 5. 20 只实时沿 S 形星河轨迹振翅上升的 3D 立体发光金蝶！
  // =========================================================================
  const butterflyCurve = (s) => {
    const x = 1.55 * (1 - smooth(s / 0.52)) + Math.sin(s * 9.4) * (0.65 + 0.95 * Math.sin(s * Math.PI)) - 0.25 * s;
    const y = 1.05 + 10.1 * Math.pow(s, 0.92);
    const z = lerp(-5.45, 2.25, smooth(s / 0.92)) + Math.cos(s * 7.6) * 0.68 * Math.sin(s * Math.PI);
    return new THREE.Vector3(x, y, z);
  };

  const createWingGeom = (side) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(side * 0.22, 0.28, side * 0.62, 0.42, side * 0.66, 0.14);
    shape.bezierCurveTo(side * 0.64, -0.02, side * 0.32, -0.06, side * 0.24, -0.08);
    shape.bezierCurveTo(side * 0.48, -0.14, side * 0.44, -0.44, side * 0.18, -0.36);
    shape.bezierCurveTo(side * 0.08, -0.30, side * 0.03, -0.16, 0, -0.08);
    shape.closePath();
    const g = new THREE.ShapeGeometry(shape, 8);
    g.rotateX(-Math.PI * 0.5);
    const batch = createGeometryBatch();
    batch.push(g, [1.85, 1.32, 0.48], 3, 4, 1.15, side);
    g.dispose();
    return batch.build();
  };
  const leftWingGeom = createWingGeom(1);
  const rightWingGeom = createWingGeom(-1);

  const butterflies = [];
  const bfGroup = new THREE.Group();
  for (let i = 0; i < 20; i++) {
    const holder = new THREE.Group();
    const lw = new THREE.Mesh(leftWingGeom, materials.glowGlass);
    const rw = new THREE.Mesh(rightWingGeom, materials.glowGlass);
    lw.renderOrder = 2;
    rw.renderOrder = 2;
    holder.add(lw, rw);
    const scale = rng.between(0.45, 0.80);
    holder.scale.setScalar(scale);
    bfGroup.add(holder);
    butterflies.push({
      holder,
      lw,
      rw,
      u0: i / 20,
      speed: 0.048 + (i % 4) * 0.005,
      phase: rng.between(0, TAU),
      baseScale: scale,
    });
  }
  group.add(bfGroup);

  // =========================================================================
  // 6. 桥墩两侧纤细如丝的非遗打铁花金雨（width=0.028，根根金丝弧线分明！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [4.75, 0.42, -2.35], arcs: 96, spreadR: 4.85, minH: 3.1, maxH: 5.8, width: 0.028 },
      { origin: [-4.75, 0.42, -2.35], arcs: 96, spreadR: 4.85, minH: 3.1, maxH: 5.8, width: 0.028 },
    ],
    882027
  );
  const fountainMesh = new THREE.Mesh(fountainGeom, materials.fountainArc);
  fountainMesh.renderOrder = 2;
  group.add(fountainMesh);

  // 7. 深墨夜色河面实时波光倒影
  const waterGeom = new THREE.PlaneGeometry(46, 42, 1, 1);
  waterGeom.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeom, materials.ground);
  waterMesh.position.y = 0.02;
  waterMesh.renderOrder = 0;
  group.add(waterMesh);

  const tmpNext = new THREE.Vector3();

  return {
    group,
    groundMode: 0,
    update(elapsed) {
      for (const b of butterflies) {
        const s = (b.u0 + elapsed * b.speed) % 1;
        const pos = butterflyCurve(s);
        tmpNext.copy(butterflyCurve(Math.min(0.999, s + 0.015)));
        b.holder.position.copy(pos);
        b.holder.lookAt(tmpNext);
        const fade = smooth(s / 0.07) * (1 - smooth((s - 0.88) / 0.12));
        b.holder.scale.setScalar(Math.max(0.001, b.baseScale * fade));
        const flap = 0.78 * Math.sin(elapsed * 11.5 + b.phase);
        b.lw.rotation.z = flap;
        b.rw.rotation.z = -flap;
      }
    },
    dispose() {
      solidMesh.geometry.dispose();
      leftWingGeom.dispose();
      rightWingGeom.dispose();
      fountainGeom.dispose();
      waterGeom.dispose();
    },
  };
}
