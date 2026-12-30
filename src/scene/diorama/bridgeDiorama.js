import * as THREE from 'three';
import { TAU, clamp, lerp, smooth, RNG } from '../builders/common.js';
import { createGeometryBatch, createFiligreeBatch, buildFountainArcsGeometry } from './geometryUtils.js';

/**
 * 方案 A · 星桥花树 · 千灯莲影盛唐夜（工艺级夜色光雕版）
 * - 拱桥与双座三层盛唐飞檐琼楼：釉面琉璃瓦着色器 + 暖光花窗殿宇 + 极细反宇飞檐金线雕
 * - 繁花古树：苍劲弯曲的暗金铜色树干与多叉粗细枝桠（枝繁叶茂清晰透空）+ 精致五瓣樱花 SDF 精灵
 * - 前景巨型半透粉金脉纹水晶莲花（通透不过曝）+ 20 只立体振翅光蝶 + 126 道发丝打铁花 + FBM 金波湖面
 */
export function createBridgeDiorama(materials) {
  const group = new THREE.Group();
  const core = createGeometryBatch();
  const glass = createGeometryBatch();
  const wire = createFiligreeBatch();
  const rng = new RNG(302701);

  const GOLD_ROOF = [0.58, 0.34, 0.10];
  const WARM_STONE = [0.34, 0.24, 0.13];
  const WARM_HALL = [1.08, 0.58, 0.15];
  const BARK_BRONZE = [0.34, 0.20, 0.08];
  const GOLD_WIRE = [1.88, 1.32, 0.42];
  const GOLD_SOFT = [1.08, 0.72, 0.22];
  const LOTUS_RIM = [1.95, 1.12, 0.78];
  const LOTUS_VEIN = [1.18, 0.42, 0.62];

  // =========================================================================
  // 1. 千灯鎏金星河玉桥（暖玉石拱体 + 极细千道雕花金丝拱券与栏杆线雕）
  // =========================================================================
  const HALF_SPAN = 6.45;
  const HALF_W = 1.22;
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
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    core.push(g, WARM_STONE, 2, 18, 0.86, 0.2);
    g.dispose();
  }

  // 桥墩暖玉石基
  core.addBox(2.05, 0.96, 2.90, [5.35, 0.48, 0], WARM_STONE, 2, 8, 0.80);
  core.addBox(2.05, 0.96, 2.90, [-5.35, 0.48, 0], WARM_STONE, 2, 8, 0.80);

  // 桥面横向石阶细金线 + 双侧精雕栏杆、拱券双线、25 根望柱、高挑灯架与连贯灯链！
  for (let s = 0; s <= 32; s++) {
    const x = lerp(-HALF_SPAN + 0.15, HALF_SPAN - 0.15, s / 32);
    const y = deckY(x) + 0.02;
    wire.addLine([x, y, -HALF_W], [x, y, HALF_W], GOLD_SOFT, s * 0.15);
  }
  for (const sideZ of [-HALF_W, HALF_W]) {
    const deckLine = [];
    const midRail = [];
    const topRail = [];
    const vaultLine = [];
    const vaultInner = [];
    const chainLine = [];
    for (let i = 0; i <= 40; i++) {
      const x = lerp(-HALF_SPAN, HALF_SPAN, i / 40);
      const yt = deckY(x);
      const yb = Math.min(yt - 0.34, vaultY(x));
      deckLine.push([x, yt + 0.02, sideZ]);
      midRail.push([x, yt + 0.30, sideZ]);
      topRail.push([x, yt + 0.62, sideZ]);
      vaultLine.push([x, yb - 0.01, sideZ]);
      vaultInner.push([x, yb + 0.14, sideZ]);
      chainLine.push([x, yt + 1.48, sideZ]);
    }
    wire.addPolyline(deckLine, GOLD_WIRE, false, 0.1);
    wire.addPolyline(midRail, GOLD_SOFT, false, 0.2);
    wire.addPolyline(topRail, GOLD_WIRE, false, 0.3);
    wire.addPolyline(vaultLine, GOLD_WIRE, false, 0.4);
    wire.addPolyline(vaultInner, GOLD_SOFT, false, 0.5);
    wire.addPolyline(chainLine, GOLD_WIRE, false, 0.6);

    for (let p = 0; p < 25; p++) {
      const x = lerp(-HALF_SPAN + 0.2, HALF_SPAN - 0.2, p / 24);
      const y = deckY(x);
      wire.addLine([x, y, sideZ], [x, y + 0.74, sideZ], GOLD_WIRE, p * 0.2);
      if (p < 24) {
        const xm = lerp(-HALF_SPAN + 0.2, HALF_SPAN - 0.2, (p + 0.5) / 24);
        const ym = deckY(xm);
        wire.addLine([xm, ym + 0.04, sideZ], [xm, ym + 0.60, sideZ], GOLD_SOFT, p * 0.2);
        wire.addLine([x, y + 0.30, sideZ], [xm, ym + 0.60, sideZ], GOLD_SOFT, p * 0.2);
        const xn = lerp(-HALF_SPAN + 0.2, HALF_SPAN - 0.2, (p + 1) / 24);
        wire.addLine([xm, ym + 0.60, sideZ], [xn, deckY(xn) + 0.30, sideZ], GOLD_SOFT, p * 0.2);
      }
    }
    for (let k = 0; k < 13; k++) {
      const x = lerp(-5.95, 5.95, (k + 0.5) / 13);
      const y = deckY(x);
      wire.addLine([x, y + 0.60, sideZ], [x, y + 1.48, sideZ], GOLD_WIRE, k * 0.3);
    }
  }

  // =========================================================================
  // 2. 左右对称双座 · 三层盛唐飞檐琼楼（琉璃瓦面 + 暖光花窗 + 飞檐反宇金线）
  // =========================================================================
  const buildTangPavilion = (cx, cz, seedShift) => {
    core.addCylinder(2.85, 3.02, 0.44, 8, [cx, 0.22, cz], WARM_STONE, 2, 12, 0.82);
    core.addCylinder(2.52, 2.66, 0.56, 8, [cx, 0.72, cz], WARM_STONE, 2, 12, 0.86);
    wire.addCircle(cx, 0.46, cz, 2.92, 8, GOLD_SOFT, seedShift, Math.PI / 8);
    wire.addCircle(cx, 1.02, cz, 2.58, 8, GOLD_WIRE, seedShift, Math.PI / 8);
    wire.addCircle(cx, 1.38, cz, 2.62, 8, GOLD_WIRE, seedShift, Math.PI / 8);

    const tiers = [
      { y0: 1.02, wallH: 1.82, wallR: 2.08, eaveR: 3.32, roofH: 1.30, lift: 0.64 },
      { y0: 3.68, wallH: 1.58, wallR: 1.62, eaveR: 2.74, roofH: 1.18, lift: 0.58 },
      { y0: 6.02, wallH: 1.30, wallR: 1.16, eaveR: 2.22, roofH: 1.52, lift: 0.55 },
    ];

    tiers.forEach((tier, ti) => {
      const roofBaseY = tier.y0 + tier.wallH;
      core.addCylinder(tier.wallR, tier.wallR, tier.wallH, 8, [cx, tier.y0 + tier.wallH * 0.5, cz], WARM_HALL, 0, 16, 0.92, false, seedShift + ti);
      wire.addCircle(cx, tier.y0 + 0.42, cz, tier.wallR + 0.28, 16, GOLD_WIRE, seedShift + ti);
      wire.addCircle(cx, roofBaseY, cz, tier.wallR + 0.14, 16, GOLD_WIRE, seedShift + ti);
      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * TAU + Math.PI / 8;
        const px = cx + (tier.wallR + 0.08) * Math.cos(a);
        const pz = cz + (tier.wallR + 0.08) * Math.sin(a);
        wire.addLine([px, tier.y0, pz], [px, roofBaseY, pz], GOLD_WIRE, seedShift + s);
      }

      const topR = ti === 2 ? 0.12 : tier.wallR * 0.78;
      core.addFlyingEaveCore(cx, roofBaseY, cz, topR, tier.eaveR, tier.roofH, tier.lift, 8, GOLD_ROOF, seedShift + ti);
      wire.addFlyingEaveFiligree(cx, roofBaseY, cz, topR, tier.eaveR, tier.roofH, tier.lift, 8, GOLD_WIRE, [0.82, 0.54, 0.16], seedShift + ti);
    });

    wire.addLine([cx, 8.75, cz], [cx, 10.02, cz], GOLD_WIRE, seedShift);
    wire.addCircle(cx, 8.95, cz, 0.26, 12, GOLD_WIRE, seedShift);
    wire.addCircle(cx, 9.25, cz, 0.16, 12, GOLD_WIRE, seedShift);
    wire.addCircle(cx, 9.52, cz, 0.09, 10, GOLD_WIRE, seedShift);
  };

  buildTangPavilion(8.35, 1.30, 1.0);
  buildTangPavilion(-8.35, 1.30, 4.0);

  // =========================================================================
  // 3. 左右外侧苍劲鎏金繁花古树：弯曲盘结的粗细树干与多叉主枝（清晰穿插于错落粉樱云间！）
  // =========================================================================
  const buildTreeBranches = (side) => {
    const bx = side * 12.95;
    const bz = -0.65;
    // 盘根错节的弯曲古树主干（matType = 6，暗铜树皮 + 柔和鎏金树边）
    const trunk = [
      [bx + side * 0.55, 0.08, bz + 0.24],
      [bx + side * 0.05, 1.25, bz + 0.12],
      [bx - side * 0.65, 2.45, bz - 0.05],
      [bx - side * 1.10, 3.60, bz - 0.18],
      [bx - side * 1.65, 4.55, bz - 0.28],
    ];
    core.addCurveTube(trunk, (t) => lerp(0.32, 0.10, t), 16, 8, BARK_BRONZE, 6, 8, 0.88, side);
    wire.addPolyline(trunk, GOLD_SOFT, false, side);

    // 7 条舒展弯曲的二级主枝（真实圆润渐细枝干 + 细梢金线，让花簇间有呼吸感与枝干穿插！）
    const boughs = [
      { pts: [[bx - side * 0.85, 2.95, bz - 0.10], [bx - side * 2.05, 3.65, bz - 0.48], [bx - side * 3.35, 4.05, bz - 0.85]], r0: 0.14, r1: 0.032 },
      { pts: [[bx - side * 1.15, 3.65, bz - 0.18], [bx - side * 2.35, 4.65, bz - 0.42], [bx - side * 3.45, 5.25, bz - 0.68]], r0: 0.13, r1: 0.028 },
      { pts: [[bx - side * 1.35, 4.15, bz - 0.20], [bx - side * 2.05, 5.35, bz + 0.15], [bx - side * 2.45, 6.25, bz + 0.35]], r0: 0.11, r1: 0.025 },
      { pts: [[bx - side * 0.90, 3.40, bz - 0.08], [bx - side * 0.85, 5.05, bz - 0.22], [bx - side * 0.80, 6.50, bz - 0.32]], r0: 0.12, r1: 0.026 },
      { pts: [[bx - side * 0.55, 2.85, bz + 0.06], [bx + side * 0.15, 4.15, bz + 0.20], [bx + side * 0.72, 5.35, bz + 0.18]], r0: 0.12, r1: 0.026 },
      { pts: [[bx - side * 0.75, 2.75, bz + 0.15], [bx - side * 1.45, 3.85, bz + 0.65], [bx - side * 1.95, 4.75, bz + 0.95]], r0: 0.10, r1: 0.024 },
      { pts: [[bx - side * 0.35, 2.15, bz + 0.10], [bx + side * 0.42, 3.05, bz - 0.15], [bx + side * 0.98, 3.85, bz - 0.35]], r0: 0.10, r1: 0.022 },
    ];
    for (const b of boughs) {
      core.addCurveTube(b.pts, (t) => lerp(b.r0, b.r1, t), 10, 6, BARK_BRONZE, 6, 6, 0.82, side + b.r0);
      wire.addPolyline(b.pts, GOLD_SOFT, false, side + b.pts[2][1]);
    }
  };
  buildTreeBranches(1);
  buildTreeBranches(-1);

  // =========================================================================
  // 4. 前景巨型半透水晶粉金莲花 + 10 盏河灯（轻盈通透玫瑰石英瓣，花蕊克制绝不过曝！）
  // =========================================================================
  glass.addCrystalLotusPetals(1.55, 0.08, -5.45, 1.32, 0.5);
  wire.addLotusFiligree(1.55, 0.08, -5.45, 1.32, LOTUS_RIM, LOTUS_VEIN, 0.5);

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
    glass.addCrystalLotusPetals(mx, 0.05, mz, ms, idx * 0.7);
    wire.addLotusFiligree(mx, 0.05, mz, ms, LOTUS_RIM, LOTUS_VEIN, idx * 0.7);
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
  // 5. 20 只实时沿 S 形星河轨迹振翅上升的通透光蝶（透明琉璃翼 + 金丝脉纹）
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
    batch.push(g, [2.15, 1.52, 0.58], 3, 4, 0.92, side);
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
  // 6. 桥墩两侧极细丝滑非遗打铁花金雨（126 道舒展发丝金弧！）
  // =========================================================================
  const fountainGeom = buildFountainArcsGeometry(
    [
      { origin: [4.75, 0.42, -2.35], arcs: 126, spreadR: 5.35, minH: 3.3, maxH: 6.2, width: 0.022 },
      { origin: [-4.75, 0.42, -2.35], arcs: 126, spreadR: 5.35, minH: 3.3, maxH: 6.2, width: 0.022 },
    ],
    882027
  );
  const fountainMesh = new THREE.Mesh(fountainGeom, materials.fountainArc);
  fountainMesh.renderOrder = 2;
  group.add(fountainMesh);

  // 7. 摄影级 FBM 细碎金鳞波光水面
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
      coreMesh.geometry.dispose();
      wireLines.geometry.dispose();
      glassMesh.geometry.dispose();
      leftWingGeom.dispose();
      rightWingGeom.dispose();
      fountainGeom.dispose();
      waterGeom.dispose();
    },
  };
}
