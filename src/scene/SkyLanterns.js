import * as THREE from 'three';
import { TAU, RNG } from './builders/common.js';

/**
 * 魔发奇缘 / 迪士尼孔明灯海系统（100% GPU 驱动，零 CPU 每帧开销）
 * - 三层电影景深：近景大光斑虚化天灯 + 中景环绕城堡缓缓升腾的清晰孔明灯 + 远景漫天祈愿灯海
 * - 摄影级孔明灯 SDF 着色器：上圆下收纸灯廓形、底部炽亮烛焰、暖蜜琥珀灯身、细纸灯骨与隐约金色太阳星徽、暖金光晕
 */

const TOTAL_LANTERNS = 440;

const LANTERN_VS = /* glsl */ `
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_globalAlpha;
uniform float u_density;
uniform vec3 u_palette[5];

attribute vec4 aMeta;  // x: size, y: riseSpeed, z: phase, w: layer(0=近景虚化, 1=中景环绕, 2=远景灯海)
attribute float aRank; // 0..1 用于按场景密度优雅增减灯数

out float v_phase;
out float v_layer;
out float v_alpha;
out vec3 v_tint;

void main() {
  // 根据当前篇章天灯密度动态控制可见数量（tangled 满载 440 盏，disney ~330 盏，carnival ~280 盏）
  float visibleThreshold = clamp(u_density * 0.76, 0.45, 1.0);
  if (aRank > visibleThreshold || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float introFade = smoothstep(0.10, 0.78, u_intro);
  float scatterFade = 1.0 - smoothstep(0.05, 0.65, u_scatter) * 0.65;
  float countdownFade = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.36, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float size = aMeta.x;
  float speed = aMeta.y;
  float phase = aMeta.z;
  float layer = aMeta.w;

  // 优雅的垂直循环升腾 + 柔和夜风摇曳（远景灯海聚焦在低中空形成魔发奇缘地平线灯河！）
  float minY = layer < 0.5 ? 1.2 : (layer < 1.5 ? 1.2 : 1.4);
  float spanY = layer < 0.5 ? 12.5 : (layer < 1.5 ? 13.5 : 10.5);
  float yLocal = mod(position.y - minY + u_time * speed, spanY);
  float hNorm = yLocal / spanY;

  vec3 pos = position;
  pos.y = minY + yLocal;
  float swayAmp = layer < 0.5 ? 0.62 : (layer < 1.5 ? 0.78 : 0.95);
  pos.x += sin(u_time * 0.48 + phase) * swayAmp + sin(u_time * 0.21 + phase * 1.7) * 0.35;
  pos.z += cos(u_time * 0.37 + phase * 0.83) * swayAmp * 0.65;

  // 底部柔现、顶部渐隐融入星海
  float edgeFade = smoothstep(0.0, 0.12, hNorm) * (1.0 - smoothstep(0.82, 1.0, hNorm));
  float alpha = introFade * scatterFade * countdownFade * edgeFade * u_globalAlpha;
  if (alpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float px = size * u_pixelScale / max(clip.w, 0.1);
  float maxPx = layer < 0.5 ? 74.0 : (layer < 1.5 ? 46.0 : 24.0);
  gl_PointSize = clamp(px, 3.0, maxPx);

  // 保留孔明灯标志性的温暖蜜金-琥珀纸光，同时柔和吸收 18% 当前主题色氛围
  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.75 + u_palette[1] * 0.25 + vec3(0.5)) * 1.48, 0.16);
  v_tint = themeTint;
  v_phase = phase;
  v_layer = layer;
  v_alpha = alpha;
}
`;

const LANTERN_FS = /* glsl */ `
uniform float u_time;

in float v_phase;
in float v_layer;
in float v_alpha;
in vec3 v_tint;

out vec4 fragColor;

void main() {
  if (v_alpha <= 0.005) discard;

  // 轻微随风摇摆倾斜角度
  float tilt = sin(u_time * 1.15 + v_phase * 2.1) * 0.095;
  float ct = cos(tilt);
  float st = sin(tilt);
  vec2 raw = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(raw.x * ct - raw.y * st, -(raw.x * st + raw.y * ct)); // +Y 朝上

  // 真实孔明灯上圆润、下微收的暖灯廓形
  float widthProfile = mix(0.32, 0.52, smoothstep(-0.62, 0.36, p.y));
  float domeNarrow = 1.0 - 0.28 * pow(max(0.0, (p.y - 0.25) / 0.48), 2.0);
  float halfW = max(0.08, widthProfile * domeNarrow);
  float ax = p.x / halfW;
  float ay = (p.y - 0.02) / 0.62;

  // 超椭圆光滑纸灯主体（近景虚化层边缘更柔和）
  float bodyDist = pow(abs(ax), 2.55) + pow(abs(ay), 2.75);
  float edgeSoft = v_layer < 0.5 ? 0.26 : 0.13;
  float bodyMask = 1.0 - smoothstep(1.0 - edgeSoft, 1.0 + edgeSoft * 0.8, bodyDist);

  // 细腻竖向灯纸折痕与底部纤细竹圈
  float paperRibs = 0.86 + 0.14 * cos(ax * 5.2);
  float bottomRim = exp(-pow((p.y + 0.56) * 26.0, 2.0)) * step(abs(p.x), 0.34);

  // 隐约浮现的迪士尼星愿太阳微徽（仅中近景灯面隐约可见，细节极佳！）
  vec2 crestP = vec2(p.x, p.y - 0.08);
  float crestR = length(crestP);
  float crestAng = atan(crestP.y, crestP.x);
  float sunStar = smoothstep(0.20, 0.14, crestR + 0.05 * cos(crestAng * 8.0)) * (1.0 - smoothstep(0.09, 0.06, crestR));
  float crestTint = (v_layer < 1.5) ? (1.0 - sunStar * 0.26) : 1.0;

  // 底部炽暖烛芯火焰 + 从下向上渐变的蜜金-橘红透光灯面
  vec2 flamePos = vec2(0.0, -0.34);
  float flameDist2 = dot(p - flamePos, p - flamePos);
  float flameCore = exp(-flameDist2 * 30.0);
  float flameGlow = exp(-flameDist2 * 5.2);

  float hGrad = clamp((p.y + 0.60) / 1.24, 0.0, 1.0);
  vec3 bottomHoney = vec3(3.35, 1.92, 0.56);
  vec3 topAmber = vec3(1.88, 0.58, 0.15);
  vec3 paperCol = mix(bottomHoney, topAmber, pow(hGrad, 0.82)) * paperRibs * crestTint;
  vec3 flameCol = vec3(4.2, 3.15, 1.45) * flameCore * 0.85 + vec3(2.85, 1.55, 0.38) * flameGlow * 0.45;

  // 柔和温暖的大气焦外光晕（近景大灯更有浪漫 bokeh 质感）
  float haloFalloff = v_layer < 0.5 ? 2.4 : 3.6;
  float haloAmt = v_layer < 0.5 ? 0.52 : (v_layer < 1.5 ? 0.38 : 0.46);
  float halo = exp(-dot(p, p) * haloFalloff) * haloAmt;

  // 轻柔自然的烛火呼吸微闪
  float flicker = 0.88 + 0.12 * sin(u_time * (3.6 + fract(v_phase * 2.7) * 2.4) + v_phase * 7.3);

  vec3 col = (paperCol + flameCol) * bodyMask
           + vec3(1.35, 0.72, 0.24) * bottomRim * 0.55
           + vec3(2.15, 0.96, 0.24) * halo;

  // 近景大灯略降亮度以免遮挡城堡，远景灯海星点温暖柔和
  float layerGain = v_layer < 0.5 ? 0.68 : (v_layer < 1.5 ? 0.88 : 0.80);
  fragColor = vec4(col * v_tint * flicker * layerGain * v_alpha, 1.0);
}
`;

export class SkyLanterns {
  constructor(initialTheme) {
    this.geometry = this._buildGeometry();
    const paletteUniform = initialTheme.palette.map((c) => new THREE.Vector3(c[0], c[1], c[2]));
    this.uniforms = {
      u_time: { value: 0 },
      u_pixelScale: { value: 500 },
      u_intro: { value: 0 },
      u_scatter: { value: 0 },
      u_countdown: { value: -1 },
      u_countdownRestore: { value: 0 },
      u_globalAlpha: { value: 1 },
      u_density: { value: 1.0 },
      u_palette: { value: paletteUniform },
    };

    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: this.uniforms,
      vertexShader: LANTERN_VS,
      fragmentShader: LANTERN_FS,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
  }

  _buildGeometry() {
    const rng = new RNG(202788);
    const positions = new Float32Array(TOTAL_LANTERNS * 3);
    const meta = new Float32Array(TOTAL_LANTERNS * 4);
    const ranks = new Float32Array(TOTAL_LANTERNS);

    let idx = 0;
    const pushLantern = (x, y, z, size, speed, layer, rank) => {
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
      meta[idx * 4] = size;
      meta[idx * 4 + 1] = speed;
      meta[idx * 4 + 2] = rng.between(0, TAU);
      meta[idx * 4 + 3] = layer;
      ranks[idx] = rank;
      idx++;
    };

    // 1. 近景大光斑虚化框景孔明灯（22 盏：优雅守候在画面最左右两侧边缘，营造电影级魔发奇缘大景深！）
    for (let i = 0; i < 22; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * rng.between(8.4, 13.8);
      const z = rng.between(-8.8, -3.6);
      const y = rng.between(1.6, 11.8);
      pushLantern(x, y, z, rng.between(0.66, 0.98), rng.between(0.28, 0.48), 0, i / 22);
    }

    // 2. 中景 U 形弧线环绕城堡升腾的温暖孔明灯（148 盏：从远岸与城堡双翼低空温柔涌起，上方留白衬托大烟花！）
    for (let i = 0; i < 148; i++) {
      let x;
      let z;
      let y;
      if (i < 118) {
        const side = i % 2 === 0 ? 1 : -1;
        const distOut = rng.between(4.6, 14.2);
        x = side * distOut;
        z = rng.between(-2.4, 9.2);
        // U 形优美弧度分布：离城堡越远高度越高，中间留出洁净深蓝夜空衬托金色流星大弧线
        y = rng.between(1.4, 5.2 + distOut * 0.48);
      } else {
        // 城堡塔楼附近点缀 30 盏静谧飘浮的许愿天灯
        const side = i % 2 === 0 ? 1 : -1;
        x = side * rng.between(2.2, 5.2);
        z = rng.between(1.8, 7.5);
        y = rng.between(4.5, 11.2);
      }
      pushLantern(x, y, z, rng.between(0.38, 0.64), rng.between(0.30, 0.56), 1, i / 148);
    }

    // 3. 远景地平线漫天祈愿灯河（270 盏：沿城堡左右低空远岸成群升起，宛如星河灯潮！）
    for (let i = 0; i < 270; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const distOut = rng.between(3.8, 22.0);
      const x = side * distOut;
      const z = rng.between(6.5, 22.0);
      const y = rng.between(1.5, 6.4 + distOut * 0.34);
      pushLantern(x, y, z, rng.between(0.24, 0.46), rng.between(0.22, 0.44), 2, i / 270);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('aMeta', new THREE.BufferAttribute(meta, 4));
    geom.setAttribute('aRank', new THREE.BufferAttribute(ranks, 1));
    return geom;
  }

  setDensity(density) {
    this.uniforms.u_density.value = density;
  }

  setLerpedTheme(paletteVectors) {
    const pal = this.uniforms.u_palette.value;
    for (let i = 0; i < 5; i++) {
      pal[i].copy(paletteVectors[i]);
    }
  }

  update(elapsed, pixelScale, introProgress, scatterFactor, countdown = -1, countdownRestore = 0, suppress = false) {
    const u = this.uniforms;
    u.u_time.value = elapsed;
    u.u_pixelScale.value = pixelScale;
    u.u_intro.value = introProgress;
    u.u_scatter.value = scatterFactor;
    u.u_countdown.value = countdown;
    u.u_countdownRestore.value = countdownRestore;
    u.u_globalAlpha.value = suppress ? 0 : 1;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
