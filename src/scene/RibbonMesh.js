import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../config/scenes.js';
import { TAU, lerp, smooth } from './builders/common.js';

const RIBBON_VS = /* glsl */ `
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  p.y += 0.055 * sin(u_time * 1.15 + aProgress * 9.0);

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.1), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`;

const RIBBON_FS = /* glsl */ `
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.16, 0.80, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.82);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 160.0 - u_time * 1.9);
  float envelope = smoothstep(0.0, 0.04, v_progress) * (1.0 - smoothstep(0.94, 1.0, v_progress));
  float depth = 0.56 + 0.44 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.16);
  float c2 = fract(u_time * 0.16 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 30.0 : 10.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 30.0 : 10.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.052 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.18 + vec3(0.09, 0.07, 0.04)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;

/** 依据当前 3D 融合场景定制专属流光金绸路径 */
function sceneRibbonCurves(styleId) {
  if (styleId === 'castle') {
    // 方案 B：城堡主尖塔双螺旋冲顶光带 + 天际气球飘带
    return [
      {
        samples: 420,
        point: (t) => {
          const r = lerp(3.85, 0.42, Math.pow(t, 0.85)) + 0.25 * Math.sin(t * Math.PI * 2);
          const a = TAU * 2.4 * t + 0.4;
          return [r * Math.cos(a), lerp(2.2, 10.35, t), 1.15 + r * Math.sin(a)];
        },
        width: (t) => 0.24 * (0.35 + 0.65 * Math.sin(t * Math.PI)),
      },
      {
        samples: 420,
        point: (t) => {
          const r = lerp(3.65, 0.36, Math.pow(t, 0.85)) + 0.22 * Math.sin(t * Math.PI * 2);
          const a = TAU * 2.4 * t + Math.PI + 0.4;
          return [r * Math.cos(a), lerp(2.4, 10.25, t), 1.15 + r * Math.sin(a)];
        },
        width: (t) => 0.18 * (0.35 + 0.65 * Math.sin(t * Math.PI)),
      },
    ];
  }

  if (styleId === 'temple') {
    // 方案 C：环绕天坛祈年殿三重蓝瓦的双道盛世祥云金绸
    return [
      {
        samples: 420,
        point: (t) => {
          const r = lerp(5.75, 3.35, t) + 0.45 * Math.sin(t * Math.PI * 3.0);
          const a = 0.35 + t * Math.PI * 1.48;
          const y = lerp(4.05, 7.85, t) + 0.50 * Math.sin(t * Math.PI * 2.5);
          return [r * Math.cos(a), y, r * Math.sin(a)];
        },
        width: (t) => 0.26 * (0.3 + 0.7 * Math.sin(t * Math.PI)),
      },
      {
        samples: 420,
        point: (t) => {
          const r = lerp(5.75, 3.35, t) + 0.45 * Math.sin(t * Math.PI * 3.0);
          const a = Math.PI + 0.35 + t * Math.PI * 1.48;
          const y = lerp(4.05, 7.85, t) + 0.50 * Math.sin(t * Math.PI * 2.5);
          return [r * Math.cos(a), y, r * Math.sin(a)];
        },
        width: (t) => 0.26 * (0.3 + 0.7 * Math.sin(t * Math.PI)),
      },
    ];
  }

  // 方案 A（默认 bridge）：左右双盛唐飞檐琼楼盘旋金绸（保留中景蝶舞星流的轻盈通透感）
  return [
    {
      samples: 360,
      point: (t) => {
        const r = lerp(3.45, 0.95, t);
        const a = TAU * 2.0 * t + 0.5;
        return [8.25 + r * Math.cos(a), lerp(1.5, 9.2, t), 1.25 + r * Math.sin(a)];
      },
      width: (t) => 0.20 * (0.3 + 0.7 * Math.sin(t * Math.PI)),
    },
    {
      samples: 360,
      point: (t) => {
        const r = lerp(3.45, 0.95, t);
        const a = -TAU * 2.0 * t + Math.PI - 0.5;
        return [-8.25 + r * Math.cos(a), lerp(1.5, 9.2, t), 1.25 + r * Math.sin(a)];
      },
      width: (t) => 0.20 * (0.3 + 0.7 * Math.sin(t * Math.PI)),
    },
  ];
}

export class RibbonMesh {
  constructor(initialTheme, initialSceneStyle = DEFAULT_SCENE_STYLE) {
    this.sceneStyle = resolveSceneStyle(initialSceneStyle).id;
    this.geometry = this._buildGeometry(this.sceneStyle);
    this.uniforms = {
      u_time: { value: 0 },
      u_scatter: { value: 0 },
      u_intro: { value: 0 },
      u_ribbonColor: { value: new THREE.Vector3(...initialTheme.ribbonColor) },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: RIBBON_VS,
      fragmentShader: RIBBON_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
  }

  setSceneStyle(styleId) {
    const resolved = resolveSceneStyle(styleId).id;
    if (resolved === this.sceneStyle) return;
    this.sceneStyle = resolved;
    const nextGeom = this._buildGeometry(resolved);
    this.mesh.geometry = nextGeom;
    this.geometry.dispose();
    this.geometry = nextGeom;
  }

  _buildGeometry(styleId) {
    const curves = sceneRibbonCurves(styleId);
    const positions = [];
    const edges = [];
    const progresses = [];
    const indices = [];

    for (const curve of curves) {
      const offset = positions.length / 3;
      const samples = curve.samples;
      for (let i = 0; i < samples; i++) {
        const t = i / (samples - 1);
        const [x, y, z] = curve.point(t);
        const w = curve.width(t);
        const lenXZ = Math.max(0.001, Math.hypot(x, z));
        const nx = x / lenXZ;
        const nz = z / lenXZ;
        for (const side of [-1, 1]) {
          positions.push(x - side * w * 0.22 * nx, y + side * w, z - side * w * 0.22 * nz);
          edges.push(side);
          progresses.push(t);
        }
      }
      for (let i = 0; i < samples - 1; i++) {
        const b = offset + i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('aEdge', new THREE.Float32BufferAttribute(edges, 1));
    geom.setAttribute('aProgress', new THREE.Float32BufferAttribute(progresses, 1));
    geom.setIndex(indices);
    return geom;
  }

  update(elapsed, scatterFactor, ribbonColor, introProgress = 1) {
    this.uniforms.u_time.value = elapsed;
    this.uniforms.u_scatter.value = scatterFactor;
    this.uniforms.u_intro.value = introProgress;
    this.uniforms.u_ribbonColor.value.copy(ribbonColor);
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
