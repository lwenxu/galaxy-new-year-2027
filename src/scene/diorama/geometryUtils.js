import * as THREE from 'three';
import { TAU, lerp, RNG } from '../builders/common.js';

/**
 * 1. 精细金丝建筑线雕收集器（生成单个极高速 THREE.LineSegments BufferGeometry）
 * 用于雕刻所有飞檐翘角瓦垄、桥拱栏杆雕花、哥特尖塔肋骨、摩天轮镂空桁架、热气球金丝菱格、
 * 汉白玉栏杆望柱、牌楼弯曲飞檐与琉璃莲瓣脉络！
 */
export function createFiligreeBatch() {
  const positions = [];
  const colors = [];
  const phases = [];

  function addLine(p0, p1, color, phase = 0) {
    positions.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2]);
    colors.push(color[0], color[1], color[2], color[0], color[1], color[2]);
    phases.push(phase, phase);
  }

  function addPolyline(pts, color, closed = false, phase = 0) {
    for (let i = 0; i < pts.length - 1; i++) {
      addLine(pts[i], pts[i + 1], color, phase + i * 0.08);
    }
    if (closed && pts.length > 2) {
      addLine(pts[pts.length - 1], pts[0], color, phase);
    }
  }

  function addCircle(cx, cy, cz, r, segs, color, phase = 0, a0 = 0, aSpan = TAU) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (aSpan * i) / segs;
      pts.push([cx + r * Math.cos(a), cy, cz + r * Math.sin(a)]);
    }
    addPolyline(pts, color, false, phase);
  }

  /** 八角盛唐飞檐翘角线雕（8 道反宇大脊 + 8 条凹曲檐口金线 + 48 道精致瓦垄肋！） */
  function addFlyingEaveFiligree(cx, baseY, cz, topR, eaveR, roofH, tipLift, sides, ridgeCol, tileCol, phase = 0) {
    for (let s = 0; s < sides; s++) {
      const a0 = (s / sides) * TAU + Math.PI / sides;
      const a1 = ((s + 1) / sides) * TAU + Math.PI / sides;

      // 主大脊翘角曲线
      const ridgePts = [];
      for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const r = lerp(topR, eaveR * 1.16, t);
        const drop = Math.pow(t, 0.72) * roofH;
        const upturn = Math.pow(Math.max(0, t - 0.50) / 0.50, 2.0) * tipLift;
        ridgePts.push([cx + r * Math.cos(a0), baseY + roofH - drop + upturn + 0.03, cz + r * Math.sin(a0)]);
      }
      addPolyline(ridgePts, ridgeCol, false, phase + s);

      // 檐口凹曲金弧（连接两个翘角尖）
      const eavePts = [];
      for (let ei = 0; ei <= 8; ei++) {
        const u = ei / 8;
        const corner = Math.pow(Math.abs(u * 2 - 1), 1.85);
        const r = eaveR * (0.94 + 0.22 * corner);
        const px = lerp(r * Math.cos(a0), r * Math.cos(a1), u);
        const pz = lerp(r * Math.sin(a0), r * Math.sin(a1), u);
        const py = baseY + tipLift * (0.28 + 0.72 * corner) + 0.02;
        eavePts.push([cx + px, py, cz + pz]);
      }
      addPolyline(eavePts, ridgeCol, false, phase + s + 0.5);

      // 每坡 6 道细密瓦垄曲线
      for (let rib = 1; rib <= 5; rib++) {
        const u = rib / 6;
        const corner = Math.pow(Math.abs(u * 2 - 1), 1.85);
        const ribPts = [];
        for (let k = 0; k <= 7; k++) {
          const t = k / 7;
          const r = lerp(topR, eaveR * (0.94 + 0.22 * corner), t);
          const px = lerp(r * Math.cos(a0), r * Math.cos(a1), u);
          const pz = lerp(r * Math.sin(a0), r * Math.sin(a1), u);
          const drop = Math.pow(t, 0.72) * roofH;
          const upturn = Math.pow(Math.max(0, t - 0.50) / 0.50, 2.0) * tipLift * (0.28 + 0.72 * corner);
          ribPts.push([cx + px, baseY + roofH - drop + upturn + 0.02, cz + pz]);
        }
        addPolyline(ribPts, tileCol, false, phase + s + rib * 0.1);
      }
    }
  }

  /** 皇家圆顶攒尖屋瓦檐口与轻盈金脊（零 CAD 横向网格！瓦棱由着色器精细渲染，线雕仅勾勒檐口与精雅金脊） */
  function addConicalRoofFiligree(cx, baseY, cz, profileFn, radialRibs, rings, ribCol, eaveCol, phase = 0) {
    if (radialRibs > 0) {
      for (let i = 0; i < radialRibs; i++) {
        const a = (i / radialRibs) * TAU;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const pts = [];
        for (let k = 0; k <= 8; k++) {
          const u = k / 8;
          const [r, y] = profileFn(u);
          pts.push([cx + (r + 0.025) * cosA, baseY + y + 0.015, cz + (r + 0.025) * sinA]);
        }
        addPolyline(pts, ribCol, false, phase + i * 0.05);
      }
    }
    const ringCount = Math.max(1, rings);
    for (let j = 0; j < ringCount; j++) {
      const u = j === 0 ? 0 : j / ringCount;
      const [r, y] = profileFn(u);
      const col = j === 0 ? eaveCol : ribCol;
      addCircle(cx, baseY + y + 0.02, cz, r + 0.03, Math.max(32, radialRibs || 48), col, phase + j * 0.3);
    }
  }

  /** 精雕中国传统三间四柱三楼弯曲飞檐牌楼（无任何方块！全曲面翘角飞檐金雕！） */
  function addPailouFiligree(px, pz, yaw, goldCol, crimsonCol, phase = 0) {
    const cY = Math.cos(yaw);
    const sY = Math.sin(yaw);
    const toW = (lx, ly, lz) => [px + lx * cY - lz * sY, ly, pz + lx * sY + lz * cY];

    // 四根朱红双线雕柱 + 柱础
    for (const cx of [-1.52, -0.56, 0.56, 1.52]) {
      const h = Math.abs(cx) < 0.9 ? 3.05 : 2.46;
      for (const dx of [-0.055, 0.055]) {
        addLine(toW(cx + dx, 0.14, 0), toW(cx + dx, h, 0), crimsonCol, phase);
      }
      addLine(toW(cx - 0.10, 0.16, 0), toW(cx + 0.10, 0.16, 0), goldCol, phase);
    }
    // 双层雕花额枋与雀替斗拱
    for (const y of [2.08, 2.26, 2.38]) {
      addLine(toW(-1.62, y, 0), toW(1.62, y, 0), goldCol, phase);
    }
    for (const y of [2.72, 2.88]) {
      addLine(toW(-0.68, y, 0), toW(0.68, y, 0), goldCol, phase);
    }
    // 额枋间细密竖格斗拱
    for (let x = -1.48; x <= 1.48; x += 0.18) {
      addLine(toW(x, 2.08, 0), toW(x, 2.38, 0), goldCol, phase + x);
    }
    for (let x = -0.54; x <= 0.54; x += 0.18) {
      addLine(toW(x, 2.72, 0), toW(x, 2.88, 0), goldCol, phase + x);
    }

    // 三个真正优雅上翘的曲面庑殿飞檐金顶！
    const roofs = [
      { cx: 0, hw: 1.05, y0: 2.94, h: 0.56, lift: 0.24 },
      { cx: -1.16, hw: 0.68, y0: 2.42, h: 0.44, lift: 0.20 },
      { cx: 1.16, hw: 0.68, y0: 2.42, h: 0.44, lift: 0.20 },
    ];
    for (const rf of roofs) {
      // 屋脊弧线（两端翘起）
      const ridge = [];
      const eaveF = [];
      const eaveB = [];
      for (let k = 0; k <= 10; k++) {
        const u = (k / 10) * 2 - 1; // -1..1
        const up = Math.pow(Math.abs(u), 2.2) * rf.lift;
        ridge.push(toW(rf.cx + u * rf.hw * 0.78, rf.y0 + rf.h + up * 0.65, 0));
        eaveF.push(toW(rf.cx + u * rf.hw * 1.12, rf.y0 + up, -0.34));
        eaveB.push(toW(rf.cx + u * rf.hw * 1.12, rf.y0 + up, 0.34));
      }
      addPolyline(ridge, goldCol, false, phase);
      addPolyline(eaveF, goldCol, false, phase + 0.3);
      addPolyline(eaveB, goldCol, false, phase + 0.6);
      // 瓦垄细线连接屋脊与前后檐口
      for (let k = 0; k <= 10; k += 2) {
        addLine(ridge[k], eaveF[k], goldCol, phase + k * 0.1);
        addLine(ridge[k], eaveB[k], goldCol, phase + k * 0.1);
      }
    }
  }

  /** 琉璃金莲锐利花瓣金丝勾边与花脉线雕 */
  function addLotusFiligree(lx, ly, lz, scale, rimCol, veinCol, phase = 0) {
    const layers = [
      { count: 8, tilt: 0.42, len: 1.15 * scale, w: 0.44 * scale, yOff: 0.16 * scale },
      { count: 10, tilt: 0.80, len: 1.55 * scale, w: 0.54 * scale, yOff: 0.08 * scale },
      { count: 12, tilt: 1.14, len: 1.88 * scale, w: 0.62 * scale, yOff: 0.02 * scale },
    ];
    layers.forEach((layer, li) => {
      const aShift = li * (Math.PI / layer.count);
      for (let p = 0; p < layer.count; p++) {
        const ang = (p / layer.count) * TAU + aShift;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const ptAt = (u, v) => {
          const widthEnv = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.22, 0.55);
          const cup = (1 - v * v) * 0.20 * scale * Math.sin(u * Math.PI);
          const r = u * layer.len * Math.sin(layer.tilt) + cup * 0.35;
          const y = u * layer.len * Math.cos(layer.tilt) - Math.pow(u, 2.3) * 0.24 * scale * layer.tilt + cup;
          const lat = v * layer.w * widthEnv;
          return [lx + r * cosA - lat * sinA, ly + layer.yOff + Math.max(0.02, y), lz + r * sinA + lat * cosA];
        };
        const leftEdge = [];
        const rightEdge = [];
        const midVein = [];
        for (let k = 0; k <= 8; k++) {
          const u = k / 8;
          leftEdge.push(ptAt(u, -1));
          rightEdge.push(ptAt(u, 1));
          midVein.push(ptAt(u, 0));
        }
        addPolyline(leftEdge, rimCol, false, phase + p * 0.2);
        addPolyline(rightEdge, rimCol, false, phase + p * 0.2);
        addPolyline(midVein, veinCol, false, phase + p * 0.2);
      }
    });
  }

  function build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
    g.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));
    g.computeBoundingSphere();
    return g;
  }

  return {
    addLine,
    addPolyline,
    addCircle,
    addFlyingEaveFiligree,
    addConicalRoofFiligree,
    addPailouFiligree,
    addLotusFiligree,
    build,
  };
}

/**
 * 2. 深绒暗核 / 半透琉璃网格合并收集器
 */
export function createGeometryBatch() {
  const parts = [];

  function push(geom, color, matType = 0, freq = 8, gain = 1.0, phase = 0, matrix = null) {
    const g = geom.index ? geom.toNonIndexed() : geom.clone();
    if (matrix) g.applyMatrix4(matrix);
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    const pos = g.getAttribute('position');
    const count = pos.count;
    if (!g.getAttribute('uv')) {
      const uvs = new Float32Array(count * 2);
      for (let i = 0; i < count; i++) {
        uvs[i * 2] = pos.getX(i) * 0.35 + pos.getZ(i) * 0.35;
        uvs[i * 2 + 1] = pos.getY(i) * 0.35;
      }
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }
    const colors = new Float32Array(count * 3);
    const params = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      colors[i * 3] = color[0];
      colors[i * 3 + 1] = color[1];
      colors[i * 3 + 2] = color[2];
      params[i * 4] = matType;
      params[i * 4 + 1] = freq;
      params[i * 4 + 2] = gain;
      params[i * 4 + 3] = phase;
    }
    g.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    g.setAttribute('aMatParams', new THREE.BufferAttribute(params, 4));
    parts.push(g);
  }

  function addBox(w, h, d, pos, color, matType, freq, gain, rotY = 0, phase = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Matrix4().makeRotationY(rotY).setPosition(pos[0], pos[1], pos[2]);
    push(g, color, matType, freq, gain, phase, m);
    g.dispose();
  }

  function addCylinder(rTop, rBot, h, segs, pos, color, matType, freq, gain, openEnded = false, phase = 0) {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, segs, 1, openEnded);
    const m = new THREE.Matrix4().makeTranslation(pos[0], pos[1], pos[2]);
    push(g, color, matType, freq, gain, phase, m);
    g.dispose();
  }

  function addTorus(R, tube, radSegs, tubSegs, pos, color, matType, freq, gain, rotX = Math.PI / 2, phase = 0) {
    const g = new THREE.TorusGeometry(R, tube, radSegs, tubSegs);
    const m = new THREE.Matrix4().makeRotationX(rotX).setPosition(pos[0], pos[1], pos[2]);
    push(g, color, matType, freq, gain, phase, m);
    g.dispose();
  }

  function addSphere(r, wSegs, hSegs, pos, color, matType, freq, gain, scaleY = 1, phase = 0) {
    const g = new THREE.SphereGeometry(r, wSegs, hSegs);
    const m = new THREE.Matrix4().makeScale(1, scaleY, 1).setPosition(pos[0], pos[1], pos[2]);
    push(g, color, matType, freq, gain, phase, m);
    g.dispose();
  }

  function addCurveTube(points, radiusFn, tubularSegs, radialSegs, color, matType, freq, gain, phase = 0) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const frames = curve.computeFrenetFrames(tubularSegs, false);
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= tubularSegs; i++) {
      const t = i / tubularSegs;
      const pt = curve.getPointAt(t);
      const N = frames.normals[i];
      const B = frames.binormals[i];
      const r = typeof radiusFn === 'function' ? radiusFn(t) : radiusFn;
      for (let j = 0; j <= radialSegs; j++) {
        const a = (j / radialSegs) * TAU;
        const nx = Math.cos(a) * N.x + Math.sin(a) * B.x;
        const ny = Math.cos(a) * N.y + Math.sin(a) * B.y;
        const nz = Math.cos(a) * N.z + Math.sin(a) * B.z;
        positions.push(pt.x + r * nx, pt.y + r * ny, pt.z + r * nz);
        normals.push(nx, ny, nz);
        uvs.push(j / radialSegs, t);
      }
    }
    const stride = radialSegs + 1;
    for (let i = 0; i < tubularSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * stride + j;
        const b = (i + 1) * stride + j;
        const c = (i + 1) * stride + (j + 1);
        const d = i * stride + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    push(g, color, matType, freq, gain, phase);
    g.dispose();
  }

  /** 深绒八角飞檐暗核屋面（遮挡后方建筑，表面精致纹理交由上层金丝线雕呈现！） */
  function addFlyingEaveCore(cx, baseY, cz, topR, eaveR, roofH, tipLift, sides, color, phase = 0) {
    const radialSteps = 10;
    const edgeSteps = 6;
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let s = 0; s < sides; s++) {
      const a0 = (s / sides) * TAU + Math.PI / sides;
      const a1 = ((s + 1) / sides) * TAU + Math.PI / sides;
      const baseIndex = positions.length / 3;
      for (let ri = 0; ri <= radialSteps; ri++) {
        const t = ri / radialSteps;
        for (let ei = 0; ei <= edgeSteps; ei++) {
          const u = ei / edgeSteps;
          const corner = Math.pow(Math.abs(u * 2 - 1), 1.85);
          const r = lerp(topR, eaveR * (0.94 + 0.22 * corner), Math.pow(t, 0.94));
          const px = lerp(r * Math.cos(a0), r * Math.cos(a1), u);
          const pz = lerp(r * Math.sin(a0), r * Math.sin(a1), u);
          const drop = Math.pow(t, 0.72) * roofH;
          const upturn = Math.pow(Math.max(0, t - 0.50) / 0.50, 2.0) * tipLift * (0.28 + 0.72 * corner);
          positions.push(cx + px, baseY + roofH - drop + upturn, cz + pz);
          uvs.push(u, 1.0 - t);
        }
      }
      const stride = edgeSteps + 1;
      for (let ri = 0; ri < radialSteps; ri++) {
        for (let ei = 0; ei < edgeSteps; ei++) {
          const a = baseIndex + ri * stride + ei;
          const b = baseIndex + (ri + 1) * stride + ei;
          const c = baseIndex + (ri + 1) * stride + (ei + 1);
          const d = baseIndex + ri * stride + (ei + 1);
          indices.push(a, b, d, b, c, d);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    push(g, color, 1, 20, 0.85, phase);
    g.dispose();
  }

  /** 通透琉璃莲瓣曲面（搭配 glowGlass 材质与 addLotusFiligree 金丝描边！） */
  function addCrystalLotusPetals(lx, ly, lz, scale = 1.0, phase = 0) {
    const layers = [
      { count: 8, tilt: 0.42, len: 1.15 * scale, w: 0.44 * scale, yOff: 0.16 * scale, col: [1.35, 0.36, 0.62] },
      { count: 10, tilt: 0.80, len: 1.55 * scale, w: 0.54 * scale, yOff: 0.08 * scale, col: [1.15, 0.24, 0.48] },
      { count: 12, tilt: 1.14, len: 1.88 * scale, w: 0.62 * scale, yOff: 0.02 * scale, col: [0.92, 0.18, 0.38] },
    ];
    const uSteps = 7;
    const vSteps = 4;
    layers.forEach((layer, li) => {
      const aShift = li * (Math.PI / layer.count);
      for (let p = 0; p < layer.count; p++) {
        const ang = (p / layer.count) * TAU + aShift;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const positions = [];
        const uvs = [];
        const indices = [];
        for (let ui = 0; ui <= uSteps; ui++) {
          const u = ui / uSteps;
          const widthEnv = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.22, 0.55);
          for (let vi = 0; vi <= vSteps; vi++) {
            const v = (vi / vSteps) * 2 - 1;
            const cup = (1 - v * v) * 0.20 * scale * Math.sin(u * Math.PI);
            const r = u * layer.len * Math.sin(layer.tilt) + cup * 0.35;
            const y = u * layer.len * Math.cos(layer.tilt) - Math.pow(u, 2.3) * 0.24 * scale * layer.tilt + cup;
            const lat = v * layer.w * widthEnv;
            positions.push(lx + r * cosA - lat * sinA, ly + layer.yOff + Math.max(0.02, y), lz + r * sinA + lat * cosA);
            uvs.push((v + 1) * 0.5, u);
          }
        }
        const stride = vSteps + 1;
        for (let ui = 0; ui < uSteps; ui++) {
          for (let vi = 0; vi < vSteps; vi++) {
            const a = ui * stride + vi;
            const b = (ui + 1) * stride + vi;
            const c = (ui + 1) * stride + (vi + 1);
            const d = ui * stride + (vi + 1);
            indices.push(a, b, d, b, c, d);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(indices);
        g.computeVertexNormals();
        push(g, layer.col, 0, 4, 0.44, phase + p * 0.3);
        g.dispose();
      }
    });
  }

  /** 牌楼真曲面鎏金庑殿飞檐实体顶（搭配 matType=1 皇家金瓦材质，与朱红雕柱清晰凸显于汉白玉坛前！） */
  function addCurvedPailouCore(px, pz, yaw, goldRoofCol, crimsonCol, phase = 0) {
    const cY = Math.cos(yaw);
    const sY = Math.sin(yaw);
    const toW = (lx, ly, lz) => [px + lx * cY - lz * sY, ly, pz + lx * sY + lz * cY];

    // 四根朱红圆柱 + 鎏金额枋
    for (const cx of [-1.52, -0.56, 0.56, 1.52]) {
      const h = Math.abs(cx) < 0.9 ? 3.05 : 2.46;
      const [wx, wy, wz] = toW(cx, 0.14 + h * 0.5, 0);
      addCylinder(0.085, 0.095, h, 10, [wx, wy, wz], crimsonCol, 0, 6, 0.95, false, phase);
    }
    const [b1x, b1y, b1z] = toW(0, 2.24, 0);
    addBox(3.26, 0.24, 0.20, [b1x, b1y, b1z], [0.92, 0.22, 0.10], 0, 12, 0.95, -yaw, phase);
    const [b2x, b2y, b2z] = toW(0, 2.82, 0);
    addBox(1.36, 0.22, 0.20, [b2x, b2y, b2z], [0.92, 0.22, 0.10], 0, 8, 0.95, -yaw, phase);

    // 三个真正优雅上翘的曲面鎏金庑殿屋面（matType=1 琉璃瓦棱）
    const roofs = [
      { cx: 0, hw: 1.08, y0: 2.94, h: 0.58, lift: 0.24, depth: 0.42 },
      { cx: -1.16, hw: 0.72, y0: 2.42, h: 0.46, lift: 0.20, depth: 0.36 },
      { cx: 1.16, hw: 0.72, y0: 2.42, h: 0.46, lift: 0.20, depth: 0.36 },
    ];
    for (const rf of roofs) {
      const uSegs = 12;
      const vSegs = 6;
      for (const sideZ of [-1, 1]) {
        const positions = [];
        const uvs = [];
        const indices = [];
        for (let ui = 0; ui <= uSegs; ui++) {
          const u = (ui / uSegs) * 2 - 1;
          const up = Math.pow(Math.abs(u), 2.15) * rf.lift;
          for (let vi = 0; vi <= vSegs; vi++) {
            const t = vi / vSegs; // 0=ridge, 1=eave
            const halfSpan = lerp(rf.hw * 0.78, rf.hw * 1.14, t);
            const lx = rf.cx + u * halfSpan;
            const lz = sideZ * t * rf.depth;
            const sag = Math.sin(t * Math.PI) * 0.08;
            const ly = rf.y0 + rf.h * (1 - Math.pow(t, 0.85)) - sag + up * lerp(0.55, 1.0, t);
            const [wx, wy, wz] = toW(lx, ly, lz);
            positions.push(wx, wy, wz);
            uvs.push(ui / uSegs, 1.0 - t);
          }
        }
        const stride = vSegs + 1;
        for (let ui = 0; ui < uSegs; ui++) {
          for (let vi = 0; vi < vSegs; vi++) {
            const a = ui * stride + vi;
            const b = (ui + 1) * stride + vi;
            const c = (ui + 1) * stride + (vi + 1);
            const d = ui * stride + (vi + 1);
            indices.push(a, b, d, b, c, d);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(indices);
        g.computeVertexNormals();
        push(g, goldRoofCol, 1, 18, 1.05, phase);
        g.dispose();
      }
    }
  }

  /** 沿 3D 曲线生成轻盈流光仙带（双龙赤金气韵丝带） */
  function addFlowRibbon(points, widthFn, segs, color, phase = 0) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const pt = curve.getPointAt(t);
      const w = typeof widthFn === 'function' ? widthFn(t) : widthFn;
      positions.push(pt.x, pt.y + w, pt.z, pt.x, pt.y - w, pt.z);
      normals.push(0, 0, -1, 0, 0, -1);
      uvs.push(0, t, 1, t);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    push(g, color, 2, 6, 0.78, phase);
    g.dispose();
  }

  function build() {
    let totalVerts = 0;
    for (const g of parts) totalVerts += g.getAttribute('position').count;
    const pos = new Float32Array(totalVerts * 3);
    const norm = new Float32Array(totalVerts * 3);
    const uv = new Float32Array(totalVerts * 2);
    const col = new Float32Array(totalVerts * 3);
    const mat = new Float32Array(totalVerts * 4);

    let offset = 0;
    for (const g of parts) {
      const pAttr = g.getAttribute('position');
      const nAttr = g.getAttribute('normal');
      const uAttr = g.getAttribute('uv');
      const cAttr = g.getAttribute('aColor');
      const mAttr = g.getAttribute('aMatParams');
      const c = pAttr.count;
      pos.set(pAttr.array, offset * 3);
      norm.set(nAttr.array, offset * 3);
      uv.set(uAttr.array, offset * 2);
      col.set(cAttr.array, offset * 3);
      mat.set(mAttr.array, offset * 4);
      offset += c;
      g.dispose();
    }
    parts.length = 0;

    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    merged.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    merged.setAttribute('aMatParams', new THREE.BufferAttribute(mat, 4));
    merged.computeBoundingSphere();
    return merged;
  }

  return {
    push,
    addBox,
    addCylinder,
    addTorus,
    addSphere,
    addCurveTube,
    addFlyingEaveCore,
    addCrystalLotusPetals,
    addCurvedPailouCore,
    addFlowRibbon,
    build,
  };
}

/**
 * 3. 构建非遗打铁花 / 音乐喷泉纤细丝滑流光抛物线束
 */
export function buildFountainArcsGeometry(fountains, seed = 772027) {
  const rng = new RNG(seed);
  const positions = [];
  const uvs = [];
  const arcTs = [];
  const arcSeeds = [];
  const arcSpeeds = [];
  const arcColors = [];
  const indices = [];
  const segs = 22;

  for (const f of fountains) {
    const [ox, oy, oz] = f.origin;
    const count = f.arcs ?? 108;
    const spreadR = f.spreadR ?? 4.85;
    const minH = f.minH ?? 2.9;
    const maxH = f.maxH ?? 5.8;
    const ribbonW = f.width ?? 0.022;
    const isWater = Boolean(f.water);

    for (let i = 0; i < count; i++) {
      const az = (i / count) * TAU + rng.normal(0, 0.07);
      const radialFrac = 0.22 + 0.78 * Math.pow(rng.rand(), 0.65);
      const reach = spreadR * radialFrac * rng.between(0.84, 1.18);
      const peakH = lerp(maxH, minH, radialFrac * 0.52) * rng.between(0.82, 1.16);
      const cosA = Math.cos(az);
      const sinA = Math.sin(az);
      const sideX = -sinA;
      const sideZ = cosA;

      const arcSeed = rng.rand();
      const arcSpeed = rng.between(0.45, 0.85);
      const col = isWater
        ? rng.rand() < 0.65
          ? [0.68, 1.48, 2.25]
          : [1.55, 1.32, 0.82]
        : rng.rand() < 0.72
          ? [1.85, 1.05, 0.24]
          : [1.75, 0.52, 0.14];

      const baseVert = positions.length / 3;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const r = reach * t;
        const y = Math.max(0.05, oy + peakH * (2.65 * t - 2.35 * t * t));
        const px = ox + r * cosA;
        const pz = oz + r * sinA;
        const w = ribbonW * (0.45 + 0.85 * Math.sin(t * Math.PI));

        for (const side of [-1, 1]) {
          const tilt = (i % 2 === 0 ? 1 : -1) * 0.35;
          positions.push(px + side * sideX * w, y + side * w * tilt, pz + side * sideZ * w);
          uvs.push(t, side > 0 ? 1 : 0);
          arcTs.push(t);
          arcSeeds.push(arcSeed);
          arcSpeeds.push(arcSpeed);
          arcColors.push(col[0], col[1], col[2]);
        }
      }

      for (let s = 0; s < segs; s++) {
        const b = baseVert + s * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('aArcT', new THREE.Float32BufferAttribute(arcTs, 1));
  g.setAttribute('aArcSeed', new THREE.Float32BufferAttribute(arcSeeds, 1));
  g.setAttribute('aArcSpeed', new THREE.Float32BufferAttribute(arcSpeeds, 1));
  g.setAttribute('aArcColor', new THREE.Float32BufferAttribute(arcColors, 3));
  g.setIndex(indices);
  g.computeBoundingSphere();
  return g;
}
