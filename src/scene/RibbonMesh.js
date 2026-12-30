import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../config/scenes.js';
import { disneyArcPoint } from './builders/disneyCastleBuilder.js';

/**
 * 迪士尼灵魂金光飞星弧带（紧贴主尖塔上空从左向右划出的优雅金色流光彗尾！）
 */

const RIBBON_VS = /* glsl */ `
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;

void main() {
  vec3 p = position;
  p.y += 0.032 * sin(u_time * 1.2 + aProgress * 6.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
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

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.45, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.22, 0.84, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.08, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  // 纤细如丝的中心光核，越靠近右侧流星头部 (v_progress -> 1) 越炽亮锐利！
  float center = pow(max(0.0, 1.0 - abs(v_edge)), 2.2);
  float taper = smoothstep(0.0, 0.32, v_progress) * (1.0 - smoothstep(0.96, 1.0, v_progress));
  float headBright = 0.35 + 1.35 * pow(v_progress, 2.0);
  float shimmer = 0.88 + 0.12 * sin(v_progress * 90.0 - u_time * 3.2);

  // 周期性沿弧线飞驰而过的金色许愿流星高光
  float c1 = fract(u_time * 0.22);
  float d1 = v_progress - c1;
  float comet = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 8.5), 2.0)) * smoothstep(0.85, 1.0, u_intro);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 16.0, 2.0)) * (1.0 - smoothstep(0.76, 0.88, u_intro));

  float intensity = 0.22 * center * taper * headBright * shimmer * fadeScatter * reveal;
  vec3 goldCore = mix(u_ribbonColor, vec3(3.85, 3.15, 1.85), 0.55);
  vec3 col = goldCore * intensity
           + vec3(4.2, 3.5, 2.2) * (leadGlow * 0.42 + comet * 0.36) * center * fadeScatter * taper;

  fragColor = vec4(col, intensity);
}
`;

export class RibbonMesh {
  constructor(initialTheme, initialSceneStyle = DEFAULT_SCENE_STYLE) {
    this.sceneStyle = resolveSceneStyle(initialSceneStyle).id;
    this.geometry = this._buildGeometry();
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
    this.mesh.renderOrder = 3;
  }

  setSceneStyle(styleId) {
    const resolved = resolveSceneStyle(styleId).id;
    if (resolved === this.sceneStyle) return;
    this.sceneStyle = resolved;
    const nextGeom = this._buildGeometry();
    this.mesh.geometry = nextGeom;
    this.geometry.dispose();
    this.geometry = nextGeom;
  }

  _buildGeometry() {
    const samples = 360;
    const positions = [];
    const edges = [];
    const progresses = [];
    const indices = [];

    for (let i = 0; i < samples; i++) {
      const t = i / (samples - 1);
      const [x, y, z] = disneyArcPoint(t);
      const w = 0.055 + 0.145 * Math.sin(t * Math.PI) * (0.4 + 0.6 * t);
      for (const side of [-1, 1]) {
        positions.push(x, y + side * w, z);
        edges.push(side);
        progresses.push(t);
      }
    }
    for (let i = 0; i < samples - 1; i++) {
      const b = i * 2;
      indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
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
