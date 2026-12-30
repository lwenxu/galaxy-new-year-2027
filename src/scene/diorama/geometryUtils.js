import * as THREE from 'three';
import { TAU, lerp, clamp, RNG } from '../builders/common.js';

/**
 * 几何体收集器与合并工具：
 * 为任意 Three.js BufferGeometry 注入 aColor(vec3) 与 aMatParams(vec4)，
 * 并将同材质的所有静物/分部件高效合并为单个 Draw Call，确保 60 FPS！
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

  /** 两点之间构建光滑圆柱连杆（栏杆、柱子、塔桅、花枝、支架） */
  function addTubeSegment(p0, p1, r0, r1, segs, color, matType, freq, gain, phase = 0) {
    const v0 = new THREE.Vector3(...p0);
    const v1 = new THREE.Vector3(...p1);
    const dir = new THREE.Vector3().subVectors(v1, v0);
    const len = dir.length();
    if (len < 1e-4) return;
    const g = new THREE.CylinderGeometry(r1, r0, len, segs, 1, false);
    const mid = new THREE.Vector3().addVectors(v0, v1).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const m = new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1));
    push(g, color, matType, freq, gain, phase, m);
    g.dispose();
  }

  /** 沿 3D 样条曲线生成光滑立体管道（巨龙身躯、盘曲花枝、桥拱栏杆、灯链） */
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
        const c = Math.cos(a);
        const s = Math.sin(a);
        const nx = c * N.x + s * B.x;
        const ny = c * N.y + s * B.y;
        const nz = c * N.z + s * B.z;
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

  /** 构建盛唐八角飞檐翘角立体屋顶（8 道显著反宇上翘大脊 + 凹弧屋坡 + 檐口描金！） */
  function addFlyingEaveRoof(cx, baseY, cz, topR, eaveR, roofH, tipLift, sides, color, ridgeColor, phase = 0) {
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
        const t = ri / radialSteps; // 0=顶, 1=檐口
        for (let ei = 0; ei <= edgeSteps; ei++) {
          const u = ei / edgeSteps; // 0..1 两道翼角大脊之间
          const corner = Math.pow(Math.abs(u * 2 - 1), 1.85);
          const r = lerp(topR, eaveR * (0.94 + 0.22 * corner), Math.pow(t, 0.94));
          const x0 = r * Math.cos(a0);
          const z0 = r * Math.sin(a0);
          const x1 = r * Math.cos(a1);
          const z1 = r * Math.sin(a1);
          const px = lerp(x0, x1, u);
          const pz = lerp(z0, z1, u);
          const drop = Math.pow(t, 0.72) * roofH;
          const upturn = Math.pow(Math.max(0, t - 0.50) / 0.50, 2.0) * tipLift * (0.28 + 0.72 * corner);
          const py = baseY + roofH - drop + upturn;

          positions.push(cx + px, py, cz + pz);
          uvs.push(u, 1.0 - t); // uv.y = 0 在檐口，自动触发金檐高光！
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
    push(g, color, 1, 20, 0.92, phase);
    g.dispose();

    // 8 道耀眼立体鎏金翘角大脊
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * TAU + Math.PI / sides;
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const r = lerp(topR, eaveR * 1.16, t);
        const drop = Math.pow(t, 0.72) * roofH;
        const upturn = Math.pow(Math.max(0, t - 0.50) / 0.50, 2.0) * tipLift;
        pts.push([cx + r * Math.cos(a), baseY + roofH - drop + upturn + 0.03, cz + r * Math.sin(a)]);
      }
      addCurveTube(pts, (t) => lerp(0.038, 0.068, t), 12, 5, ridgeColor, 4, 8, 1.15, phase + s);
    }
  }

  /** 构建标志性立体圆鼓暖红宫灯（深绯红透光丝绸灯体 + 暖金灯芯 + 上下鎏金盖，红得喜庆绝不泛白！） */
  function addSolidLantern(cx, cy, cz, scale = 0.5, phase = 0) {
    const profile = [];
    for (let i = 0; i <= 10; i++) {
      const v = i / 10;
      const r = scale * (0.18 + 0.34 * Math.sin(Math.PI * v));
      const y = (v - 0.5) * scale * 0.96;
      profile.push(new THREE.Vector2(r, y));
    }
    const body = new THREE.LatheGeometry(profile, 14);
    const m = new THREE.Matrix4().makeTranslation(cx, cy, cz);
    push(body, [1.55, 0.16, 0.05], 3, 10, 1.12, phase, m);
    body.dispose();

    addCylinder(scale * 0.24, scale * 0.28, scale * 0.12, 12, [cx, cy + scale * 0.50, cz], [1.65, 1.12, 0.32], 4, 6, 1.05, false, phase);
    addCylinder(scale * 0.26, scale * 0.20, scale * 0.12, 12, [cx, cy - scale * 0.50, cz], [1.65, 1.12, 0.32], 4, 6, 1.05, false, phase);
    addCylinder(scale * 0.035, scale * 0.09, scale * 0.44, 8, [cx, cy - scale * 0.76, cz], [1.55, 0.28, 0.08], 4, 6, 0.95, false, phase);
  }

  /** 构建单朵 3D 立体琉璃金莲（深粉琉璃通透杯瓣 + 锐利鎏金花缘 + 璀璨金蕊，瓣瓣清晰不发白！） */
  function addSolidLotus(lx, ly, lz, scale = 1.0, phase = 0) {
    const layers = [
      { count: 8, tilt: 0.42, len: 1.15 * scale, w: 0.44 * scale, yOff: 0.16 * scale, col: [1.18, 0.34, 0.54] },
      { count: 10, tilt: 0.80, len: 1.55 * scale, w: 0.54 * scale, yOff: 0.08 * scale, col: [0.95, 0.22, 0.42] },
      { count: 12, tilt: 1.14, len: 1.88 * scale, w: 0.62 * scale, yOff: 0.02 * scale, col: [0.76, 0.16, 0.34] },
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
        push(g, layer.col, 3, 4, 0.88, phase + p * 0.3);
        g.dispose();
      }
    });

    // 金光璀璨莲蓬花蕊（适度高亮，衬托外圈粉金莲瓣）
    addSphere(0.36 * scale, 14, 10, [lx, ly + 0.34 * scale, lz], [2.15, 1.48, 0.42], 4, 8, 1.25, 0.72, phase);
  }

  /** 合并所有收集的几何体为单个高性能 BufferGeometry */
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
    addTubeSegment,
    addCurveTube,
    addFlyingEaveRoof,
    addSolidLantern,
    addSolidLotus,
    build,
  };
}

/**
 * 构建非遗打铁花 / 音乐喷泉连续抛物线流光丝带束（每个喷口 80+ 道绚烂弧形光轨！）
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

  const segs = 20;

  for (const f of fountains) {
    const [ox, oy, oz] = f.origin;
    const count = f.arcs ?? 84;
    const spreadR = f.spreadR ?? 4.6;
    const minH = f.minH ?? 2.8;
    const maxH = f.maxH ?? 5.6;
    const ribbonW = f.width ?? 0.085;
    const isWater = Boolean(f.water);

    for (let i = 0; i < count; i++) {
      // 黄金角均匀分布四周，保证任意视角都呈丰满伞形火瀑！
      const az = (i / count) * TAU + rng.normal(0, 0.08);
      const radialFrac = 0.25 + 0.75 * Math.pow(rng.rand(), 0.65);
      const reach = spreadR * radialFrac * rng.between(0.82, 1.18);
      const peakH = lerp(maxH, minH, radialFrac * 0.52) * rng.between(0.82, 1.16);
      const cosA = Math.cos(az);
      const sinA = Math.sin(az);
      // 丝带横向宽展垂直于抛物线平面 + 略微面向前方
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
        const t = s / segs; // 0=喷口, 1=落地尾端
        const r = reach * t;
        // 真实抛物线：4 * peakH * t * (1 - 0.82 * t)
        const y = Math.max(0.05, oy + peakH * (2.65 * t - 2.35 * t * t));
        const px = ox + r * cosA;
        const pz = oz + r * sinA;
        const w = ribbonW * (0.45 + 0.85 * Math.sin(t * Math.PI));

        for (const side of [-1, 1]) {
          // 交叉双面丝带（交替倾角，确保从正面与侧面都有丰满厚度）
          const tilt = (i % 2 === 0 ? 1 : -1) * 0.35;
          positions.push(
            px + side * sideX * w,
            y + side * w * tilt,
            pz + side * sideZ * w
          );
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
