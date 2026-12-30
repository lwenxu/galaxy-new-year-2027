import * as THREE from 'three';

/**
 * 2027 元旦新年 3D 电影级星河光雕着色器体系（GLSL ES 3.00）
 * 彻底告别「廉价塑料建模」与「生硬 CAD 线框网格」，融合顶级艺术级夜景材质：
 * 1. solidArch   : 7 类程序化工艺级夜景建筑材质（暖窗盛唐木阁 / 皇家蓝金琉璃瓦棱与星芒 / 玉石古桥 /
 *                  童话月光珍珠石墙与哥特彩窗 / 天坛汉白玉浮雕坛 / 旋转木马香槟粉金折扇丝帐 / 苍劲金铜树干）
 * 2. filigreeLine: 克制精雅的流光金丝轮廓雕花（专用于飞檐反宇、桥栏花格、摩天轮蕾丝、热气球金经、牌楼飞檐）
 * 3. glowGlass   : 轻盈半透宝石琉璃（前景通透粉金脉纹莲花 / 宝石热气球 / 写意双龙赤金仙带与白鹤光翼）
 * 4. ground      : FBM 高频夜湖碎金倒影 / 湿润镜面星尘旋涡广场 / 域扭曲写意蓝金星河旋流
 * 5. fountainArc : 纤细如发的非遗打铁花流光金弧与晶莹音乐喷泉水丝
 */

const CORE_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;

attribute vec3 aColor;
attribute vec4 aMatParams; // x: matType(0..6), y: freq, z: gain, w: phase

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;
out vec4 vMatParams;
out float vRevealLead;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vColor = aColor;
  vMatParams = aMatParams;

  float h = clamp((wp.y - 0.1) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.10, h + 0.06, front * 1.12);
  vRevealLead = sin(clamp(appear, 0.0, 1.0) * 3.14159265) * (1.0 - smoothstep(0.76, 0.94, u_intro));

  vec3 pos = position;
  if (u_intro < 0.999) pos.y -= (1.0 - appear) * 0.22;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const CORE_FS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform vec3 u_palette[5];
uniform float u_opacityScale;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;
in vec4 vMatParams;
in float vRevealLead;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float h = clamp((vWorldPos.y - 0.05) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.09, h + 0.05, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.03, 0.36, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.40, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  float vis = appear * scatterVis * countdownVis * u_opacityScale;
  if (vis < 0.04) discard;
  if (vis < 0.98) {
    float n = hash21(floor(gl_FragCoord.xy * 0.5) + floor(u_time * 8.0));
    if (n > vis) discard;
  }

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.6);
  float softRim = pow(1.0 - ndotv, 1.45);
  // 轻柔的月光斜照 + 底部暖光漫反射（有立体体积感，但绝非廉价漫反射大塑料！）
  vec3 moonDir = normalize(vec3(0.32, 0.72, -0.62));
  float moon = 0.45 + 0.55 * clamp(dot(N, moonDir), 0.0, 1.0);
  float uplight = smoothstep(0.65, -0.45, N.y) * 0.32 + exp(-max(0.0, vWorldPos.y) * 0.24) * 0.26;

  vec3 themeGold = u_palette[0];
  vec3 themeAccent = u_palette[1];
  vec3 themeTint = mix(vec3(1.0), normalize(themeGold * 0.65 + themeAccent * 0.35 + vec3(0.55)) * 1.48, 0.18);

  int matType = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;
  vec3 base = vColor * themeTint;

  vec3 col = base * (0.20 + 0.35 * softRim);

  if (matType == 0) {
    // 0: 盛唐琼楼 / 天坛朱红大殿：沉木雕梁 + 细密温暖宫灯花窗透光
    float gx = abs(sin(vUv.x * 3.14159265 * freq));
    float gy = abs(sin(vUv.y * 3.14159265 * max(3.0, freq * 0.46)));
    float fineX = abs(sin(vUv.x * 3.14159265 * freq * 3.0));
    float fineY = abs(sin(vUv.y * 3.14159265 * max(6.0, freq * 1.4)));
    float pane = smoothstep(0.16, 0.30, gx) * smoothstep(0.16, 0.30, gy);
    float grille = 0.44 + 0.56 * smoothstep(0.18, 0.36, fineX) * smoothstep(0.18, 0.36, fineY);
    float candle = 0.88 + 0.12 * sin(u_time * 3.0 + phase + vWorldPos.x * 1.1);
    vec3 darkTimber = base * 0.10 + vec3(0.03, 0.01, 0.005);
    vec3 warmGlow = (base * 0.82 + vec3(0.42, 0.16, 0.02)) * grille * candle;
    col = mix(darkTimber, warmGlow, pane);
    col += vec3(1.22, 0.78, 0.24) * fresnel * 0.42;
  } else if (matType == 1) {
    // 1: 皇家琉璃瓦（天坛宝石蓝琉璃 / 城堡星辉蓝尖塔 / 盛唐鎏金瓦）：
    //    纯着色器渲染超精细陶瓷圆筒瓦棱 + 鱼鳞层瓦 + 月光釉面高光 + 星尘微闪（零 CAD 网格线！）
    float tileWave = 0.5 + 0.5 * cos(vUv.x * 6.2831853 * freq);
    float flute = 0.46 + 0.54 * pow(tileWave, 1.8);
    float tileSpec = pow(tileWave, 9.0) * (0.35 + 0.65 * moon);
    float rowPos = fract(vUv.y * 16.0);
    float courseShade = 0.74 + 0.26 * smoothstep(0.04, 0.28, rowPos);
    float courseLip = smoothstep(0.90, 0.99, rowPos) * 0.18;

    // 屋檐底部向上晕染的暖金色斗拱/灯光漫反射
    float eaveBounce = exp(-vUv.y * 6.5);
    float eaveGoldRim = smoothstep(0.94, 0.995, 1.0 - vUv.y);

    // 屋瓦上如星尘洒落的针尖钻闪
    vec2 gUv = vec2(vUv.x * freq * 1.8, vUv.y * 28.0);
    vec2 gF = fract(gUv) - 0.5;
    float s = hash21(floor(gUv) + phase);
    float glint = step(0.84, s) * exp(-dot(gF, gF) * 44.0) * (0.45 + 0.55 * sin(u_time * 3.8 + s * 45.0));

    // 陶瓷釉面镜面微反光（模拟真实夜空下的湿润琉璃瓦光泽！）
    vec3 H = normalize(moonDir + V);
    float glazeSpec = pow(max(dot(N, H), 0.0), 22.0) * (0.45 + 0.55 * tileWave);

    col = base * flute * courseShade * (0.44 + 0.46 * moon + 0.34 * softRim);
    col += (base * 1.15 + vec3(0.28, 0.42, 0.75)) * (tileSpec * 0.28 + glazeSpec * 0.55 + courseLip);
    col += vec3(1.35, 0.92, 0.36) * eaveBounce * 0.24;
    col += vec3(1.95, 1.42, 0.50) * eaveGoldRim * 0.85;
    col += vec3(2.35, 2.15, 1.75) * glint * 0.95;
    col += (base * 0.75 + vec3(0.68, 0.64, 0.52)) * fresnel * 0.52;
  } else if (matType == 2) {
    // 2: 盛唐暖玉拱桥与石台：深邃夜色浮雕玉石 + 清晰石砌纹理 + 水面金波微光
    float px = smoothstep(0.05, 0.18, abs(sin(vUv.x * 3.14159265 * freq)));
    float py = smoothstep(0.07, 0.20, abs(sin(vUv.y * 3.14159265 * 4.0)));
    float relief = 0.48 + 0.52 * px * py;
    float edgeGlow = smoothstep(0.88, 0.99, abs(vUv.y * 2.0 - 1.0));
    col = base * relief * (0.28 + 0.32 * moon + 0.40 * softRim);
    col += vec3(1.18, 0.72, 0.22) * uplight * 0.42;
    col += vec3(1.65, 1.18, 0.48) * edgeGlow * 0.55;
    col += (base * 0.55 + vec3(0.95, 0.76, 0.44)) * fresnel * 0.65;
  } else if (matType == 3) {
    // 3: 童话星穹城堡深暮银蓝石砌墙（深邃夜蓝月光石影 + 精细石雕柱肋 + 炽暖尖拱彩窗 + 漫墙霜钻星闪！）
    float hGrad = clamp((vWorldPos.y - 0.2) / 7.5, 0.0, 1.0);
    vec3 lowerStone = vec3(0.26, 0.24, 0.40);
    vec3 upperStone = vec3(0.32, 0.38, 0.68);
    vec3 stoneTint = mix(lowerStone, upperStone, hGrad);

    // 立体哥特壁柱深沟阴影 + 细密石砌横缝（告别平滑褐墙！）
    float pilaster = 0.62 + 0.38 * pow(abs(cos(vUv.x * 3.14159265 * freq)), 2.2);
    float ashlar = 0.78 + 0.22 * smoothstep(0.06, 0.24, abs(sin(vUv.y * 3.14159265 * 14.0)));

    // 纤细优雅的尖拱哥特暖光彩窗（带深色尖拱窗楣与温暖光晕）
    vec2 wGrid = vec2(vUv.x * max(4.0, freq * 0.58), vUv.y * 3.2);
    vec2 wId = floor(wGrid);
    vec2 wF = fract(wGrid) - vec2(0.5, 0.46);
    float archTop = 0.23 - abs(wF.x) * 1.45;
    float inWin = (abs(wF.x) < 0.092 && wF.y > -0.24 && wF.y < archTop) ? 1.0 : 0.0;
    float winHalo = exp(-dot(wF * vec2(5.0, 2.8), wF * vec2(5.0, 2.8))) * 0.24;
    float winLit = step(0.26, hash21(wId + phase));
    float winPulse = 0.88 + 0.12 * sin(u_time * 2.4 + hash21(wId) * 18.0);

    // 童话城堡石墙表面璀璨密集的冰蓝+香槟星光霜闪
    vec2 sGrid = vec2(vUv.x * freq * 4.2, vUv.y * 30.0);
    vec2 sF = fract(sGrid) - 0.5;
    float sSeed = hash21(floor(sGrid) + phase);
    float dust = step(0.76, sSeed) * exp(-dot(sF, sF) * 38.0) * (0.45 + 0.55 * sin(u_time * 3.8 + sSeed * 38.0));

    col = base * stoneTint * pilaster * ashlar * (0.34 + 0.36 * moon + 0.54 * softRim);
    col += vec3(1.05, 0.62, 0.24) * uplight * 0.26;
    col += vec3(2.45, 1.66, 0.64) * inWin * winLit * winPulse;
    col += vec3(1.38, 0.86, 0.34) * winHalo * winLit;
    col += vec3(1.95, 2.10, 2.55) * dust * 0.96;
    col += vec3(1.25, 1.32, 1.68) * fresnel * 0.72;
  } else if (matType == 4) {
    // 4: 天坛月光汉白玉雕花祈谷坛（高对比精雕玉石栏板与明暗层深，告别平涂亮泥筒！）
    float colFlute = 0.58 + 0.42 * smoothstep(0.08, 0.32, abs(sin(vUv.x * 3.14159265 * freq)));
    float tierBand = 0.68 + 0.32 * smoothstep(0.10, 0.34, abs(sin(vUv.y * 3.14159265 * 3.0)));
    float baseShadow = smoothstep(0.0, 0.35, vUv.y);
    float topRim = smoothstep(0.84, 0.99, vUv.y);
    vec3 jadeBase = base * vec3(1.04, 1.00, 0.94);
    col = jadeBase * colFlute * tierBand * (0.28 + 0.34 * moon + 0.44 * softRim) * (0.62 + 0.38 * baseShadow);
    col += vec3(1.28, 0.92, 0.42) * uplight * 0.32;
    col += vec3(1.52, 1.40, 1.18) * topRim * 0.48;
    col += vec3(1.48, 1.35, 1.08) * fresnel * 0.64;
  } else if (matType == 5) {
    // 5: 旋转木马香槟金 × 玫瑰奶油巴洛克折扇丝绒帐顶（内部透出暖金吊灯光晕，零蜘蛛网线框！）
    float stripeIdx = floor(fract(vUv.x * freq * 0.5) * 2.0);
    float pleat = 0.78 + 0.22 * pow(abs(cos(vUv.x * 3.14159265 * freq)), 1.6);
    vec3 creamGold = vec3(1.08, 0.88, 0.56);
    vec3 roseGold = vec3(0.96, 0.46, 0.58);
    vec3 tentCol = mix(creamGold, roseGold, stripeIdx) * themeTint;
    float eaveBand = smoothstep(0.82, 0.97, 1.0 - vUv.y);
    float ribLine = smoothstep(0.92, 0.995, abs(cos(vUv.x * 3.14159265 * freq)));
    float innerLantern = 0.52 + 0.48 * exp(-vUv.y * 1.8);
    col = tentCol * pleat * (0.42 + 0.36 * innerLantern + 0.34 * softRim);
    col += vec3(2.05, 1.48, 0.54) * (eaveBand * 0.72 + ribLine * 0.32);
    col += vec3(1.65, 1.22, 0.58) * fresnel * 0.48;
  } else {
    // 6: 苍劲鎏金古树枝干 / 皇家蓝竖匾底板（沉稳深绒内芯 + 锐利鎏金边缘光）
    float bark = 0.82 + 0.18 * sin(vUv.x * 18.0 + vUv.y * 12.0 + phase);
    col = base * bark * (0.36 + 0.36 * moon + 0.48 * softRim);
    col += vec3(1.72, 1.18, 0.42) * fresnel * 0.65;
  }

  col += vec3(2.2, 1.55, 0.55) * vRevealLead * 0.72;
  fragColor = vec4(col * gain, 1.0);
}
`;

// 静默深空深度遮挡体着色器（仅写入深度缓冲，消除纯粒子城堡的透视重影并衬托后方烟花剪影，绝不显露任何多边形建模！）
const DEPTH_MASK_FS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;

in vec3 vWorldPos;
in vec3 vColor;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float h = clamp((vWorldPos.y - 0.05) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.09, h + 0.05, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.02, 0.32, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  float vis = appear * scatterVis * countdownVis;
  if (vis < 0.04) discard;
  if (vis < 0.98) {
    float n = hash21(floor(gl_FragCoord.xy * 0.5) + floor(u_time * 8.0));
    if (n > vis) discard;
  }
  // 极深邃夜蓝微晕（融入夜空，完全看不出任何实体几何感，仅提供纯净 3D 遮挡！）
  vec3 tint = mix(vec3(0.014, 0.012, 0.028), vec3(0.008, 0.014, 0.036), h);
  fragColor = vec4(tint, 1.0);
}
`;

// 半透明宝石琉璃膜（前景莲花瓣 / 彩色热气球彩囊 / 双龙赤金仙带 / 瑞鹤玉白光翼）
const GLASS_FS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform vec3 u_palette[5];

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;
in vec4 vMatParams;
in float vRevealLead;

out vec4 fragColor;

void main() {
  float h = clamp((vWorldPos.y - 0.05) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.09, h + 0.05, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.03, 0.38, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.42, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  float vis = appear * scatterVis * countdownVis;
  if (vis <= 0.005) discard;

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.2);

  int mode = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;

  vec3 col = vColor;
  if (mode == 0) {
    // 0: 琉璃粉金莲花瓣（轻盈通透玫瑰石英粉 + 细脉纹 + 清晰克制的花蕊暖金，绝不过曝成白团！）
    float petalEdge = smoothstep(0.78, 0.98, abs(vUv.x * 2.0 - 1.0)) + smoothstep(0.86, 0.99, vUv.y) * 0.72;
    float veins = 0.62 + 0.38 * pow(abs(cos((vUv.x - 0.5) * 3.14159265 * 8.0)), 2.2);
    float heartGlow = exp(-vUv.y * 3.0);
    col = vColor * veins * (0.16 + 0.36 * fresnel + 0.20 * heartGlow);
    col += vec3(1.62, 0.98, 0.66) * clamp(petalEdge, 0.0, 1.0) * 0.52;
    col += vec3(1.48, 0.78, 0.32) * heartGlow * 0.16;
  } else if (mode == 1) {
    // 1: 彩色通透热气球球囊（内部热焰从底部向上渐柔透出 + 12 道隐约金筋 + 宝石光泽！）
    float gores = 0.55 + 0.45 * pow(abs(cos(vUv.x * 3.14159265 * freq)), 2.2);
    float goldRib = smoothstep(0.95, 0.998, abs(cos(vUv.x * 3.14159265 * freq)));
    float waistBand = smoothstep(0.90, 0.99, 1.0 - abs(vUv.y - 0.52) * 14.0)
                    + smoothstep(0.90, 0.99, 1.0 - abs(vUv.y - 0.24) * 16.0);
    float burner = exp(-pow((vUv.y - 0.14) * 2.5, 2.0)) * (0.88 + 0.12 * sin(u_time * 6.0 + phase));
    col = vColor * gores * (0.24 + 0.58 * fresnel + 0.42 * burner);
    col += vec3(1.95, 1.22, 0.36) * burner * 0.45;
    col += vec3(2.25, 1.65, 0.62) * clamp(goldRib * 0.85 + waistBand * 0.75, 0.0, 1.4);
  } else if (mode == 2) {
    // 2: 双龙流光赤金仙带（丝绸流光脉动）
    float flow = 0.52 + 0.48 * sin(vUv.y * 18.0 - u_time * 3.2 + phase);
    float edge = pow(1.0 - abs(vUv.x * 2.0 - 1.0), 0.75);
    col = vColor * (0.32 + 0.58 * fresnel) * flow * edge;
    col += vec3(1.75, 1.15, 0.42) * fresnel * 0.38;
  } else {
    // 3: 瑞鹤 / 光蝶柔和半透流光羽翼（无论俯仰角均轻盈晶莹，永不出现黑影锐边！）
    float plume = 0.68 + 0.32 * sin(vUv.x * 16.0 + vUv.y * 10.0 + phase);
    col = vColor * (0.48 + 0.52 * fresnel) * plume;
  }

  fragColor = vec4(col * gain * vis, 1.0);
}
`;

// 锐利流光金丝建筑线雕着色器（THREE.LineSegments：纤细星灯串珠感）
const FILIGREE_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform vec3 u_palette[5];

attribute vec3 aColor;
attribute float aPhase;

out vec3 vColor;
out float vAlpha;
out vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  float h = clamp((wp.y - 0.05) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.08, h + 0.06, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.02, 0.38, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.42, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float wave = fract(u_time * 0.16);
  float d = h - wave;
  if (d > 0.5) d -= 1.0; else if (d < -0.5) d += 1.0;
  float shimmer = 0.80 + 0.20 * sin(u_time * 2.5 + aPhase * 6.0) + exp(-pow(d * 14.0, 2.0)) * 0.40;

  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.7 + u_palette[1] * 0.3 + vec3(0.45)) * 1.48, 0.20);
  vColor = aColor * themeTint * shimmer;
  vAlpha = appear * scatterVis * countdownVis;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FILIGREE_FS = /* glsl */ `
uniform float u_time;
in vec3 vColor;
in float vAlpha;
in vec3 vWorldPos;
out vec4 fragColor;

void main() {
  if (vAlpha <= 0.005) discard;
  // 细微的串灯微芒调制，让每条金线呈现细腻的珠光手工感，彻底消除冰冷 CAD 矢量线感
  float bead = 0.78 + 0.22 * sin((vWorldPos.x + vWorldPos.y * 1.3 + vWorldPos.z) * 14.0 - u_time * 1.8);
  fragColor = vec4(vColor * bead * vAlpha, 1.0);
}
`;

// 摄影级 FBM 细碎高频夜色水面倒影 & 湿润镜面广场 & 域扭曲写意蓝金星河底座
const GROUND_VS = /* glsl */ `
out vec3 vWorldPos;
out vec2 vUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GROUND_FS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_groundMode;
uniform vec3 u_palette[5];

in vec3 vWorldPos;
in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float waterFbm(vec2 p, float t) {
  float v = 0.0;
  float a = 0.52;
  vec2 q = vec2(p.x * 0.55, p.y * 2.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(q + vec2(t * (0.28 + float(i) * 0.14), -t * (0.55 + float(i) * 0.22)));
    q = q * 2.08 + vec2(13.7, 7.3);
    a *= 0.48;
  }
  return v;
}

float swirlFbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.05 + vec2(11.3, 5.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  float floorVis = smoothstep(0.0, 0.42, u_intro)
    * (1.0 - smoothstep(0.02, 0.52, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.45, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (floorVis <= 0.005) discard;

  vec2 xz = vWorldPos.xz;
  float dist = length(xz);
  float outerFade = 1.0 - smoothstep(11.5, 23.0, dist);
  if (outerFade <= 0.005) discard;

  vec3 col = vec3(0.0);

  if (u_groundMode < 0.5) {
    // ===== 方案 A：摄影级深墨湖面 + FBM 细碎金鳞倒影 + 锐利莲花水波环 =====
    float fbm = waterFbm(xz * 1.15, u_time);
    float microSpec = pow(smoothstep(0.42, 0.86, fbm), 2.4);
    float glint = pow(smoothstep(0.62, 0.92, waterFbm(xz * 2.6 + vec2(3.1, 1.7), u_time * 1.35)), 3.2);
    float reflWarp = (fbm - 0.5) * 1.65;

    col = vec3(0.010, 0.018, 0.044) * (0.75 + 0.5 * fbm);

    // 1. 拱桥与 26 盏红灯笼在水面的碎金+暖红拉丝倒影
    float bridgeSpan = exp(-pow((xz.x + reflWarp * 0.35) / 6.0, 4.0));
    float bridgeZ = exp(-pow((xz.y + 3.2 + reflWarp * 0.4) / 3.8, 2.0));
    col += vec3(0.95, 0.54, 0.14) * bridgeSpan * bridgeZ * (0.14 + 1.35 * microSpec + 1.15 * glint);
    col += vec3(0.98, 0.16, 0.06) * bridgeSpan * exp(-pow((xz.y + 2.4) / 2.4, 2.0)) * (0.12 + 0.65 * microSpec);

    // 2. 双盛唐琼楼的炽暖碎金垂向倒影列
    float pavL = exp(-pow((xz.x - 8.35 + reflWarp * 0.45) / 2.4, 2.0));
    float pavR = exp(-pow((xz.x + 8.35 + reflWarp * 0.45) / 2.4, 2.0));
    float pavZ = exp(-pow((xz.y + 2.2) / 4.8, 2.0));
    col += vec3(1.18, 0.66, 0.16) * (pavL + pavR) * pavZ * (0.16 + 1.42 * microSpec + 1.25 * glint);

    // 3. 打铁花火瀑水面倒影光辉
    float fGlow = exp(-length(xz - vec2(4.75, -2.35)) * 0.62) + exp(-length(xz - vec2(-4.75, -2.35)) * 0.62);
    col += vec3(1.45, 0.85, 0.22) * fGlow * (0.28 + 1.15 * microSpec);

    // 4. 外侧繁花古树绯粉倒影
    float tRefl = (exp(-pow((xz.x - 12.2) / 2.4, 2.0)) + exp(-pow((xz.x + 12.2) / 2.4, 2.0)))
                * exp(-pow((xz.y + 2.8) / 3.6, 2.0));
    col += vec3(0.92, 0.28, 0.46) * tRefl * (0.14 + 0.85 * microSpec);

    // 5. 前景琉璃金莲细锐扩散金涟漪
    float dLotus = length(xz - vec2(1.55, -5.45));
    float ring1 = pow(max(0.0, cos(dLotus * 5.6 - u_time * 2.1 + fbm * 1.4)), 14.0) * exp(-dLotus * 0.28) * smoothstep(1.0, 1.9, dLotus);
    col += vec3(1.65, 1.08, 0.46) * ring1 * 0.92;
    col += vec3(1.08, 0.32, 0.52) * exp(-dLotus * 0.84) * 0.32;
  } else if (u_groundMode < 1.5) {
    // ===== 方案 B：湿润镜面暗夜石砖广场 + 细腻香槟珠光彩虹星尘旋涡（告别霓虹橡胶圈！） =====
    vec2 p = xz - vec2(0.0, -3.75);
    float r = length(p);
    float ang = atan(p.y, p.x);
    float wet = waterFbm(xz * 1.6, u_time * 0.35);
    float cobble = 0.78 + 0.22 * sin(xz.x * 9.0) * sin(xz.y * 9.0);
    float wetSpec = (0.38 + 0.95 * pow(smoothstep(0.36, 0.86, wet), 2.2)) * cobble;
    float mist = swirlFbm(xz * 0.48 + vec2(u_time * 0.08, -u_time * 0.05));
    col = vec3(0.012, 0.015, 0.032) * (0.7 + 0.6 * wet);

    // 极细香槟金 + 柔彩珍珠星尘双旋臂（被 FBM 雾气自然打散，呈现出如梦似幻的星尘铺地感！）
    float warp = (mist - 0.5) * 1.35;
    float armA = pow(max(0.0, 0.5 + 0.5 * sin(r * 4.6 - ang * 2.0 + warp - u_time * 1.1)), 22.0);
    float armB = pow(max(0.0, 0.5 + 0.5 * sin(r * 7.2 - ang * 3.0 - warp * 0.8 - u_time * 0.8)), 26.0);
    float radialFade = exp(-r * 0.20) * smoothstep(0.15, 0.95, r);
    float dustSpark = pow(smoothstep(0.62, 0.96, noise(xz * 7.5 + vec2(u_time * 0.35, 0.0))), 3.5);
    float coreGlow = exp(-r * 0.92);

    vec3 pastel = 0.66 + 0.34 * cos(ang * 2.0 + r * 0.75 - u_time * 0.5 + vec3(0.0, 2.05, 4.15));
    vec3 goldTint = mix(vec3(1.65, 1.24, 0.56), pastel * 1.38, smoothstep(1.6, 5.8, r) * 0.52);
    col += goldTint * (armA * 0.95 + armB * 0.55) * radialFade * (0.55 + 0.85 * mist);
    col += goldTint * dustSpark * radialFade * 1.35;
    col += vec3(1.72, 1.26, 0.58) * coreGlow * 0.68;

    // 湿润石砖上的城堡、摩天轮、旋转木马与烟花柔光拉丝倒影
    float castleR = exp(-pow(xz.x / 4.2, 2.0)) * exp(-pow((xz.y + 1.8) / 4.8, 2.0));
    float wheelR = exp(-pow((xz.x - 8.45) / 3.4, 2.0)) * exp(-pow((xz.y + 1.6) / 4.6, 2.0));
    float caroR = exp(-pow((xz.x + 7.45) / 3.6, 2.0)) * exp(-pow((xz.y + 2.4) / 4.2, 2.0));
    col += vec3(0.46, 0.62, 1.18) * castleR * 0.44 * wetSpec;
    col += vec3(1.05, 0.52, 0.76) * wheelR * 0.44 * wetSpec;
    col += vec3(1.28, 0.84, 0.30) * caroR * 0.52 * wetSpec;
  } else if (u_groundMode < 2.5) {
    // ===== 方案 C：天坛祈年盛典 · 纤细优雅的皇家金蓝星河旋流（丝滑细腻、深邃星夜衬底！） =====
    float r = length(xz);
    float ang = atan(xz.y, xz.x);
    float softNoise = swirlFbm(vec2(cos(ang) * 1.4, sin(ang) * 1.4) + vec2(r * 0.18, u_time * 0.05));
    float fineMist = swirlFbm(xz * 0.35 + vec2(-u_time * 0.06, u_time * 0.04));
    float stardust = pow(smoothstep(0.66, 0.97, noise(xz * 7.8 + vec2(u_time * 0.18, -u_time * 0.14))), 4.2);

    col = vec3(0.006, 0.011, 0.028);

    float ringMask = smoothstep(6.9, 8.8, r) * (1.0 - smoothstep(12.0, 20.5, r));
    // 柔顺流畅的螺旋星河丝带（低扰动、高锐度细丝 + 深邃深蓝星云底晕，酷似 fusion_c！）
    float warpR = r + (softNoise - 0.5) * 0.58;
    float goldStream1 = pow(max(0.0, 0.5 + 0.5 * sin(warpR * 2.5 - ang * 2.0 - u_time * 0.48)), 22.0);
    float goldStream2 = pow(max(0.0, 0.5 + 0.5 * sin(warpR * 4.4 - ang * 1.0 - u_time * 0.32 + 1.2)), 26.0);
    float blueStream = pow(max(0.0, 0.5 + 0.5 * sin(warpR * 2.2 + ang * 2.0 - u_time * 0.38 + 2.1)), 18.0);
    float blueNebula = smoothstep(0.28, 0.85, fineMist) * 0.18;

    float flowMod = 0.45 + 0.85 * smoothstep(0.25, 0.80, fineMist);
    col += vec3(1.62, 1.08, 0.38) * (goldStream1 * 0.95 + goldStream2 * 0.55) * ringMask * flowMod;
    col += vec3(0.22, 0.56, 1.42) * (blueStream * 0.62 + blueNebula) * ringMask;
    col += vec3(2.05, 1.72, 1.12) * stardust * ringMask * 1.45;

    // 正前汉白玉神道温暖金毯反光
    float road = exp(-pow(xz.x / 1.48, 2.0)) * smoothstep(-6.6, -8.8, xz.y) * (1.0 - smoothstep(-13.8, -17.0, xz.y));
    col += vec3(1.18, 0.84, 0.32) * road * (0.28 + 0.32 * fineMist);
  } else {
    // ===== 迪士尼星愿城堡 · 摄影级暗夜护城镜湖（丝绒墨蓝波光倒映城堡金光、蓝塔、烟花与暖金孔明灯！） =====
    float fbm = waterFbm(xz * 1.22, u_time * 0.85);
    float microSpec = pow(smoothstep(0.40, 0.85, fbm), 2.3);
    float glint = pow(smoothstep(0.64, 0.93, waterFbm(xz * 2.8 + vec2(4.2, 1.9), u_time * 1.25)), 3.2);
    float warp = (fbm - 0.5) * 1.45;

    // 深丝绒皇家夜蓝镜湖底色
    col = vec3(0.008, 0.014, 0.042) * (0.65 + 0.55 * fbm);

    // 1. 城堡暖金主城门与迎宾桥在水面的炽暖碎金垂向倒影
    float gateCol = exp(-pow((xz.x + warp * 0.35) / 1.85, 2.0)) * exp(-pow((xz.y + 4.4) / 4.2, 2.0));
    col += vec3(1.25, 0.72, 0.22) * gateCol * (0.20 + 1.45 * microSpec + 1.25 * glint);

    // 2. 城堡蓝宝石与玫瑰金双翼尖塔在水面的华彩波光倒影
    float spireBand = exp(-pow((xz.x + warp * 0.5) / 5.4, 2.0)) * exp(-pow((xz.y + 3.8) / 4.8, 2.0));
    col += vec3(0.30, 0.62, 1.48) * spireBand * (0.14 + 0.92 * microSpec);
    col += vec3(1.08, 0.42, 0.78) * spireBand * exp(-pow((xz.y + 5.6) / 3.6, 2.0)) * (0.12 + 0.78 * microSpec);

    // 3. 两侧天灯海与烟花在辽阔湖面的暖琥珀星光倒影
    float sideLanterns = (exp(-pow((xz.x - 6.8 + warp * 0.6) / 3.8, 2.0)) + exp(-pow((xz.x + 6.8 + warp * 0.6) / 3.8, 2.0)))
                       * exp(-pow((xz.y + 2.6) / 5.5, 2.0));
    col += vec3(1.28, 0.68, 0.16) * sideLanterns * (0.14 + 1.15 * microSpec + 0.95 * glint);

    // 4. 城堡前护城河双喷泉水花涟漪微芒
    float fSplash = exp(-length(xz - vec2(2.85, -2.35)) * 0.72) + exp(-length(xz - vec2(-2.85, -2.35)) * 0.72);
    col += vec3(0.85, 1.38, 1.95) * fSplash * (0.24 + 0.85 * microSpec);
  }

  fragColor = vec4(col * outerFade * floorVis, outerFade * floorVis);
}
`;

// 非遗打铁花 / 城堡音乐喷泉：极细丝滑金丝抛物线火弧
const FOUNTAIN_ARC_VS = /* glsl */ `
attribute float aArcT;
attribute float aArcSeed;
attribute float aArcSpeed;
attribute vec3 aArcColor;

out float vArcT;
out float vArcSeed;
out float vArcSpeed;
out vec3 vArcColor;
out vec2 vUv;

void main() {
  vArcT = aArcT;
  vArcSeed = aArcSeed;
  vArcSpeed = aArcSpeed;
  vArcColor = aArcColor;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FOUNTAIN_ARC_FS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;

in float vArcT;
in float vArcSeed;
in float vArcSpeed;
in vec3 vArcColor;
in vec2 vUv;

out vec4 fragColor;

void main() {
  float vis = smoothstep(0.32, 0.85, u_intro)
    * (1.0 - smoothstep(0.02, 0.42, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.40, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (vis <= 0.005) discard;

  float crossCore = exp(-pow((vUv.y - 0.5) * 5.6, 2.0));
  float p1 = fract(vArcT - u_time * vArcSpeed + vArcSeed);
  float p2 = fract(vArcT - u_time * vArcSpeed * 0.78 + vArcSeed * 2.13 + 0.5);
  float streak1 = smoothstep(0.0, 0.12, p1) * pow(1.0 - p1, 2.4);
  float streak2 = smoothstep(0.0, 0.14, p2) * pow(1.0 - p2, 2.6) * 0.65;
  float continuousArc = 0.12 * (1.0 - vArcT * 0.62);

  float nozzleTame = smoothstep(0.0, 0.20, vArcT) * 0.78 + 0.22;
  float env = smoothstep(0.0, 0.04, vArcT) * (1.0 - smoothstep(0.74, 1.0, vArcT));
  float tipSparkle = 0.78 + 0.22 * sin(u_time * 22.0 + vArcSeed * 60.0 + vArcT * 18.0);

  float intensity = (continuousArc + (streak1 + streak2) * 0.80) * crossCore * env * nozzleTame;
  vec3 hotTip = mix(vArcColor, vec3(2.4, 1.82, 0.88), streak1 * 0.38);
  fragColor = vec4(hotTip * intensity * tipSparkle * vis, 1.0);
}
`;

export function createDioramaMaterials(initialTheme) {
  const paletteUniform = initialTheme.palette.map((c) => new THREE.Vector3(c[0], c[1], c[2]));

  const sharedUniforms = {
    u_time: { value: 0 },
    u_intro: { value: 0 },
    u_scatter: { value: 0 },
    u_countdown: { value: -1 },
    u_countdownRestore: { value: 0 },
    u_palette: { value: paletteUniform },
  };

  const depthMask = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: sharedUniforms,
    vertexShader: CORE_VS,
    fragmentShader: DEPTH_MASK_FS,
    transparent: false,
    depthTest: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });

  const solidArch = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...sharedUniforms, u_opacityScale: { value: 1.0 } },
    vertexShader: CORE_VS,
    fragmentShader: CORE_FS,
    transparent: false,
    depthTest: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });

  const filigreeLine = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: sharedUniforms,
    vertexShader: FILIGREE_VS,
    fragmentShader: FILIGREE_FS,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const glowGlass = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: sharedUniforms,
    vertexShader: CORE_VS,
    fragmentShader: GLASS_FS,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const groundUniforms = { ...sharedUniforms, u_groundMode: { value: 0 } };
  const ground = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: groundUniforms,
    vertexShader: GROUND_VS,
    fragmentShader: GROUND_FS,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const fountainArc = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: sharedUniforms,
    vertexShader: FOUNTAIN_ARC_VS,
    fragmentShader: FOUNTAIN_ARC_FS,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  return {
    sharedUniforms,
    groundUniforms,
    depthMask,
    solidArch,
    filigreeLine,
    glowGlass,
    ground,
    fountainArc,
    dispose() {
      depthMask.dispose();
      solidArch.dispose();
      filigreeLine.dispose();
      glowGlass.dispose();
      ground.dispose();
      fountainArc.dispose();
    },
  };
}
