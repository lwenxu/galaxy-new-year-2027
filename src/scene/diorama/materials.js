import * as THREE from 'three';

/**
 * 迪士尼星愿城堡 · Dream Lights 梦幻星灯夜景着色器体系（GLSL ES 3.00）
 * 彻底告别「灰白塑料粘土模型感」，还原迪士尼夜间灯光秀的深邃奢华质感：
 * - matType 0: 炽暖黄金拱门大厅与哥特彩窗（温暖宫廷烛火 + 精致尖拱黑金窗棂）
 * - matType 1: 皇家深海宝石蓝石板尖塔（深邃午夜蓝影 -> 丝绒钴蓝 -> 冰晶月光脊 + 细腻星灯露珠微闪）
 * - matType 2: 跨湖六孔夜色古石桥（深暮蓝灰月光石砌 + 拱腹深邃阴影 + 桥岸渐隐融入夜雾，告别灰白板条！）
 * - matType 3: 迪士尼夜色星光城堡塔墙（深邃暮蓝暗面 + 温润月光香槟受光面 + 底部黄金庭院洗墙光 + 纤细深框哥特尖拱彩窗！）
 * - matType 4: 璀璨鎏金钟盘、宝针与雕饰
 * - groundMode 3: 辽阔深邃暗夜镜湖（高清晰柔和拉丝倒映六孔桥洞、暖金拱门、象牙高塔、蓝宝石尖塔与烟花彩波！）
 */

const CORE_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;

attribute vec3 aColor;
attribute vec4 aMatParams; // x: matType(0..5), y: freq, z: gain, w: phase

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

  float h = clamp((wp.y - 0.05) / 11.8, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.10, h + 0.06, front * 1.12);
  vRevealLead = sin(clamp(appear, 0.0, 1.0) * 3.14159265) * (1.0 - smoothstep(0.76, 0.94, u_intro));

  vec3 pos = position;
  if (u_intro < 0.999) pos.y -= (1.0 - appear) * 0.18;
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

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  return 0.62 * vNoise(p) + 0.38 * vNoise(p * 2.13 + vec2(7.1, 3.4));
}

void main() {
  float h = clamp((vWorldPos.y - 0.05) / 11.8, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.09, h + 0.05, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.03, 0.34, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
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
  float fresnel = pow(1.0 - ndotv, 2.5);
  float softRim = pow(1.0 - ndotv, 1.4);

  // 富有戏剧对比度的迪士尼夜秀布光（深邃紫蓝夜影 + 柔和银金斜侧月光 + 温暖庭院洗墙光）
  vec3 keyDir = normalize(vec3(-0.48, 0.56, -0.68));
  vec3 backRimDir = normalize(vec3(0.45, 0.35, 0.82));
  float keyLight = clamp(dot(N, keyDir), 0.0, 1.0);
  float fireworkRim = pow(clamp(dot(N, backRimDir), 0.0, 1.0), 1.6) * fresnel;

  // 中轴城门与庭院向上晕染的温暖黄金洗墙光
  float courtDist = length(vec2(vWorldPos.x * 0.58, max(0.0, vWorldPos.y - 1.35) * 0.44));
  float courtGlow = exp(-courtDist * 0.62);
  // 建筑根部与层间环境光遮蔽（增添深沉立体厚重感，告别轻飘白塑料！）
  float baseAO = smoothstep(0.85, 2.05, vWorldPos.y) * 0.35 + 0.65;

  vec3 themeGold = u_palette[0];
  vec3 themeAccent = u_palette[1];
  vec3 themeTint = mix(vec3(1.0), normalize(themeGold * 0.62 + themeAccent * 0.38 + vec3(0.60)) * 1.52, 0.16);

  int matType = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;
  vec3 base = vColor * themeTint;

  vec3 col = base * 0.25;

  if (matType == 0) {
    // 0: 城堡炽暖黄金迎宾拱门内厅与哥特花窗（由中心暖白向边缘琥珀金过渡 + 精致暗金菱形窗棂）
    float gx = abs(sin(vUv.x * 3.14159265 * freq));
    float gy = abs(sin(vUv.y * 3.14159265 * max(3.0, freq * 0.7)));
    float mullion = smoothstep(0.08, 0.22, gx) * smoothstep(0.08, 0.22, gy);
    float centerHot = exp(-pow((vUv.x - 0.5) * 2.1, 2.0) - pow((vUv.y - 0.36) * 1.9, 2.0));
    float flicker = 0.92 + 0.08 * sin(u_time * 3.2 + phase);
    vec3 ironFrame = vec3(0.14, 0.08, 0.05);
    vec3 warmCore = mix(base * 0.85, vec3(2.35, 1.65, 0.68), centerHot * 0.72) * flicker;
    col = mix(ironFrame, warmCore, 0.24 + 0.76 * mullion);
  } else if (matType == 1) {
    // 1: 迪士尼皇家深海蓝宝石石板瓦尖塔（深邃午夜蓝影 -> 丝绒钴蓝 -> 晶莹月光蓝边 + Dream Lights 挂灯微闪！）
    float tileCols = 0.68 + 0.32 * cos(vUv.x * 6.2831853 * freq);
    float rowF = fract(vUv.y * 20.0);
    float shingle = 0.66 + 0.34 * smoothstep(0.06, 0.32, rowF);
    float eaveWarm = exp(-vUv.y * 5.8);

    // 塔顶冰晶仙灯微闪（像迪士尼 Dream Lights 覆满尖塔的细碎星钻）
    vec2 gUv = vec2(vUv.x * freq * 1.8, vUv.y * 28.0);
    vec2 gF = fract(gUv) - 0.5;
    float s = hash21(floor(gUv) + phase);
    float fairyTwinkle = step(0.84, s) * exp(-dot(gF, gF) * 44.0) * (0.45 + 0.55 * sin(u_time * 4.2 + s * 45.0));

    vec3 H = normalize(keyDir + V);
    float glazeSpec = pow(max(dot(N, H), 0.0), 28.0) * 0.55;

    vec3 deepMidnight = vec3(0.025, 0.055, 0.19);
    vec3 royalCobalt = base * 0.88;
    vec3 litBlue = mix(deepMidnight, royalCobalt, 0.26 + 0.74 * keyLight);
    litBlue += vec3(0.18, 0.42, 0.95) * softRim * 0.38;

    col = litBlue * tileCols * shingle;
    col += vec3(0.45, 0.72, 1.35) * glazeSpec;
    col += vec3(1.25, 0.86, 0.36) * eaveWarm * 0.26;
    col += vec3(1.85, 1.52, 0.92) * fresnel * 0.44;
    col += vec3(2.45, 2.35, 2.65) * fairyTwinkle * 0.92;
  } else if (matType == 2) {
    // 2: 跨湖六孔夜色古石桥（深邃月光青灰石砌 + 拱腹深暗水影 + 两侧自然渐隐融入深蓝夜岸！）
    float sideFade = 1.0 - smoothstep(9.2, 13.8, abs(vWorldPos.x));
    float brickY = floor(vWorldPos.y * 6.0);
    float brickX = vWorldPos.x * 2.5 + mod(brickY, 2.0) * 0.5;
    float mortar = smoothstep(0.05, 0.14, abs(fract(brickX) - 0.5) * 2.0)
                 * smoothstep(0.05, 0.15, abs(fract(vWorldPos.y * 6.0) - 0.5) * 2.0);
    float stoneTex = 0.72 + 0.28 * fbm2(vWorldPos.xy * 3.0 + vec2(vWorldPos.z * 2.0));
    float waterShadow = smoothstep(0.02, 0.55, vWorldPos.y) * 0.55 + 0.45;
    float parapetRim = smoothstep(0.86, 1.04, vWorldPos.y);

    // 路灯局部暖金光晕洒在桥面上
    float lampPool = pow(max(0.0, cos(vWorldPos.x * 0.92)), 10.0) * smoothstep(11.6, 1.5, abs(vWorldPos.x));

    vec3 darkBridge = vec3(0.032, 0.048, 0.115);
    vec3 moonStone = base * stoneTex * (0.76 + 0.24 * mortar) * waterShadow;
    col = mix(darkBridge, moonStone, (0.20 + 0.48 * keyLight) * sideFade);
    col += vec3(1.15, 0.72, 0.28) * (courtGlow * 0.34 + lampPool * 0.18) * sideFade;
    col += vec3(0.62, 0.74, 1.08) * parapetRim * 0.18 * sideFade;
    col += vec3(0.72, 0.85, 1.25) * fresnel * 0.22 * sideFade;
  } else if (matType == 3) {
    // 3: 迪士尼夜色星光城堡塔墙（深邃暮蓝暗面 + 温润月光象牙高光 + 城堡梦幻投影星灯微芒 + 精致深框哥特尖拱彩窗！）
    float stoneH = clamp((vWorldPos.y - 0.9) / 8.0, 0.0, 1.0);
    float tex = 0.78 + 0.22 * fbm2(vWorldPos.xy * 3.4 + vec2(vWorldPos.z * 2.5));
    float ashlar = mix(0.80 + 0.20 * smoothstep(0.06, 0.24, abs(sin(vWorldPos.y * 15.0))), 1.0, smoothstep(0.32, 0.65, stoneH));
    float flute = 0.86 + 0.14 * cos(vUv.x * 6.2831853 * freq);

    // 深邃优雅的迪士尼夜幕对比：暗部呈丝绒暮夜靛蓝，亮部呈优雅月光象牙香槟！
    vec3 shadowIndigo = vec3(0.052, 0.070, 0.185);
    vec3 lowerWarm = base * vec3(0.54, 0.50, 0.56);
    vec3 upperPearl = base * vec3(0.86, 0.84, 0.94);
    vec3 litStone = mix(lowerWarm, upperPearl, smoothstep(0.10, 0.72, stoneH)) * tex * ashlar * flute * baseAO;

    float lightMix = clamp(0.18 + 0.68 * keyLight + 0.24 * softRim, 0.0, 1.0);
    col = mix(shadowIndigo, litStone, lightMix);

    // 底部庭院暖金洗墙光 + 烟花在塔身轮廓勾勒出的粉金边缘辉光！
    col += vec3(1.22, 0.74, 0.30) * courtGlow * (0.34 + 0.24 * (1.0 - stoneH));
    col += mix(vec3(1.25, 0.96, 0.62), vec3(0.75, 0.95, 1.48), stoneH) * fresnel * 0.55;
    col += vec3(1.35, 0.72, 1.15) * fireworkRim * 0.45;

    // 极微细的暖金石晶微闪（如精细大理石月光晶体，绝不显粗糙白点）
    vec2 dUv = vec2(vUv.x * freq * 3.2, vUv.y * 28.0);
    vec2 dF = fract(dUv) - 0.5;
    float dSeed = hash21(floor(dUv) + phase);
    float wallGlint = step(0.93, dSeed) * exp(-dot(dF, dF) * 76.0) * (0.45 + 0.55 * sin(u_time * 3.6 + dSeed * 40.0));
    col += vec3(2.10, 1.75, 1.10) * wallGlint * 0.42;

    // 纤细精致的深石框哥特窄拱暖窗（彻底告别生硬白五边形！）
    if (freq >= 5.5) {
      vec2 wGrid = vec2(vUv.x * freq * 0.5, vUv.y * 2.4);
      vec2 wId = floor(wGrid);
      vec2 wF = fract(wGrid) - vec2(0.5, 0.48);
      float archEdge = 0.24 - pow(abs(wF.x) / 0.068, 1.7) * 0.14;
      bool inFrame = abs(wF.x) < 0.082 && wF.y > -0.22 && wF.y < archEdge + 0.03;
      bool inGlass = abs(wF.x) < 0.056 && wF.y > -0.19 && wF.y < archEdge;
      float winOn = step(0.46, hash21(wId + phase)) * smoothstep(0.14, 0.26, vUv.y) * (1.0 - smoothstep(0.78, 0.90, vUv.y));
      if (inFrame && winOn > 0.5) {
        col *= 0.35; // 深邃石窗框凹槽阴影
      }
      if (inGlass && winOn > 0.5) {
        float mull = smoothstep(0.008, 0.018, abs(wF.x)) * smoothstep(0.01, 0.024, abs(wF.y + 0.02));
        vec3 amberGlass = mix(vec3(1.65, 0.92, 0.28), vec3(2.45, 1.88, 0.92), exp(-dot(wF, wF) * 28.0));
        col = mix(vec3(0.18, 0.12, 0.10), amberGlass, 0.35 + 0.65 * mull);
      }
      float winHalo = exp(-dot(wF * vec2(8.5, 4.2), wF * vec2(8.5, 4.2))) * 0.20 * winOn;
      col += vec3(1.35, 0.82, 0.32) * winHalo;
    }
  } else if (matType == 4) {
    // 4: 璀璨鎏金钟盘框、雕花饰线与塔尖宝针
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 32.0);
    col = base * (0.45 + 0.55 * keyLight + 0.45 * softRim) + vec3(2.6, 2.2, 1.4) * spec * 0.72;
  } else {
    // 5: 皇家深蓝珐琅钟面
    col = base * (0.42 + 0.38 * keyLight + 0.46 * softRim);
  }

  col += vec3(2.2, 1.65, 0.72) * vRevealLead * 0.68;
  fragColor = vec4(col * gain, 1.0);
}
`;

// 极细精雅的流光金丝饰边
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

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float h = clamp((wp.y - 0.05) / 11.8, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.08, h + 0.06, front * 1.12);
  float scatterVis = 1.0 - smoothstep(0.02, 0.34, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  float shimmer = 0.82 + 0.18 * sin(u_time * 2.5 + aPhase * 6.0);
  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.7 + u_palette[1] * 0.3 + vec3(0.5)) * 1.48, 0.16);
  vColor = aColor * themeTint * shimmer;
  vAlpha = appear * scatterVis * countdownVis;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FILIGREE_FS = /* glsl */ `
in vec3 vColor;
in float vAlpha;
out vec4 fragColor;

void main() {
  if (vAlpha <= 0.005) discard;
  fragColor = vec4(vColor * vAlpha, 1.0);
}
`;

// 辽阔深邃暗夜镜湖水面着色器（柔和真实倒映六孔石桥、暖金拱门、象牙高塔、蓝宝石尖塔与烟花！）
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

float lakeRipple(vec2 p, float t) {
  float v = 0.0;
  float a = 0.52;
  vec2 q = vec2(p.x * 0.45, p.y * 3.6);
  for (int i = 0; i < 4; i++) {
    v += a * noise(q + vec2(t * (0.18 + float(i) * 0.08), -t * (0.34 + float(i) * 0.14)));
    q = q * 2.05 + vec2(11.3, 6.7);
    a *= 0.48;
  }
  return v;
}

void main() {
  float floorVis = smoothstep(0.0, 0.42, u_intro)
    * (1.0 - smoothstep(0.02, 0.50, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.42, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (floorVis <= 0.005) discard;

  vec2 xz = vWorldPos.xz;
  float dist = length(xz);
  float outerFade = 1.0 - smoothstep(14.5, 26.0, dist);
  if (outerFade <= 0.005) discard;

  float fbm = lakeRipple(xz * 1.12, u_time);
  float rippleBand = 0.36 + 0.96 * pow(smoothstep(0.34, 0.84, fbm), 2.1);
  float microGlint = pow(smoothstep(0.66, 0.94, lakeRipple(xz * 2.5 + vec2(2.7, 5.1), u_time * 1.2)), 3.4);
  float warpX = (fbm - 0.5) * 0.78;

  // 深邃静谧皇家蓝湖底
  vec3 col = vec3(0.008, 0.018, 0.052) * (0.65 + 0.55 * fbm);
  float frontLake = smoothstep(-1.4, -2.5, xz.y);

  // 1. 暖金主拱门在湖面的温暖拉丝倒影
  float portalRefl = exp(-pow((xz.x + warpX * 0.28) / 0.82, 2.0)) * exp(-pow((xz.y + 4.8) / 4.2, 2.0));
  col += vec3(1.28, 0.78, 0.30) * portalRefl * frontLake * (0.28 + 0.96 * rippleBand + 0.82 * microGlint);

  // 2. 纤长城堡主塔群的月光象牙与蓝宝石拉丝倒影
  float castleBody = exp(-pow((xz.x + warpX * 0.38) / 2.6, 2.0)) * exp(-pow((xz.y + 5.8) / 4.8, 2.0));
  col += vec3(0.46, 0.48, 0.68) * castleBody * frontLake * (0.20 + 0.55 * rippleBand);
  float spireBlue = exp(-pow((xz.x + 0.35 + warpX * 0.42) / 1.85, 2.0)) * exp(-pow((xz.y + 8.6) / 4.2, 2.0));
  col += vec3(0.18, 0.46, 1.18) * spireBlue * frontLake * (0.18 + 0.68 * rippleBand);

  // 3. 左右大烟花与孔明灯的绚丽暖粉/金/蓝倒影
  float leftShow = exp(-pow((xz.x - 6.8 + warpX * 0.65) / 4.2, 2.0)) * exp(-pow((xz.y + 6.2) / 5.2, 2.0));
  float rightShow = exp(-pow((xz.x + 6.8 + warpX * 0.65) / 4.2, 2.0)) * exp(-pow((xz.y + 6.2) / 5.2, 2.0));
  col += vec3(0.95, 0.48, 0.52) * leftShow * frontLake * (0.14 + 0.64 * rippleBand + 0.52 * microGlint);
  col += vec3(1.05, 0.64, 0.34) * rightShow * frontLake * (0.14 + 0.64 * rippleBand + 0.52 * microGlint);

  // 4. 六孔石桥沿线 8 盏路灯的温暖倒影水柱
  float lampWave = pow(max(0.0, cos((xz.x + warpX * 0.22) * 0.92)), 18.0)
                 * smoothstep(11.6, 1.4, abs(xz.x))
                 * exp(-pow((xz.y + 3.6) / 1.8, 2.0));
  col += vec3(1.38, 0.92, 0.38) * lampWave * frontLake * (0.34 + 0.88 * rippleBand);

  fragColor = vec4(col * outerFade * floorVis, outerFade * floorVis);
}
`;

const FOUNTAIN_ARC_VS = /* glsl */ `
attribute float aArcT;
attribute float aArcSeed;
attribute float aArcSpeed;
attribute vec3 aArcColor;
out float vArcT;
out vec3 vArcColor;
void main() {
  vArcT = aArcT;
  vArcColor = aArcColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FOUNTAIN_ARC_FS = /* glsl */ `
in float vArcT;
in vec3 vArcColor;
out vec4 fragColor;
void main() {
  fragColor = vec4(vArcColor * 0.0, 0.0);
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

  const groundUniforms = { ...sharedUniforms, u_groundMode: { value: 3 } };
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
    blending: THREE.AdditiveBlending,
  });

  return {
    sharedUniforms,
    groundUniforms,
    solidArch,
    filigreeLine,
    ground,
    fountainArc,
    dispose() {
      solidArch.dispose();
      filigreeLine.dispose();
      ground.dispose();
      fountainArc.dispose();
    },
  };
}
