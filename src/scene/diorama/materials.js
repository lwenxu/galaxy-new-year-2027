import * as THREE from 'three';

/**
 * 2027 元旦新年 3D 实景流光建筑电影级夜景着色器套件（GLSL ES 3.00）
 * 核心美学法则（对标概念图 A/B/C）：
 * - 80% 建筑体积保持深邃温润的夜色暗调（古铜金、子夜宝石蓝、宫墙朱红、月影汉白玉），绝不过曝发白；
 * - 仅在檐角金脊、窗格暖光、灯笼内芯、琉璃花瓣边沿、金丝花纹与菲涅耳轮廓线上触发 HDR 泛光！
 */

const ARCH_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;

attribute vec3 aColor;
attribute vec4 aMatParams; // x: matType(0..6), y: patternFreq, z: emissiveGain, w: phase

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;
out vec4 vMatParams;
out float vRevealLead;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vColor = aColor;
  vMatParams = aMatParams;

  float h = clamp((worldPos.y - 0.1) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.10, h + 0.06, front * 1.12);
  vRevealLead = sin(clamp(appear, 0.0, 1.0) * 3.14159265) * (1.0 - smoothstep(0.76, 0.94, u_intro));

  vec3 pos = position;
  if (u_intro < 0.999) {
    pos.y -= (1.0 - appear) * 0.25;
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const ARCH_FS = /* glsl */ `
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
  // 1. 开场点亮 + 星云/倒计时溶解裁切
  float h = clamp((vWorldPos.y - 0.05) / 10.6, 0.0, 1.0);
  float front = smoothstep(0.08, 0.80, u_intro);
  float appear = smoothstep(h - 0.09, h + 0.05, front * 1.12);

  float scatterVis = 1.0 - smoothstep(0.04, 0.42, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.45, u_countdown) * (1.0 - u_countdownRestore)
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

  // 电影级夜空三维打光：清冷月光侧光 + 暖金灯火底光 + 立体暗部对比
  vec3 keyDir = normalize(vec3(0.38, 0.68, -0.62));
  vec3 rimDir = normalize(vec3(-0.55, 0.35, 0.72));
  float ndotl = max(dot(N, keyDir), 0.0);
  float backRim = max(dot(N, rimDir), 0.0);
  float keyLight = 0.24 + 0.76 * ndotl;
  float upBounce = clamp(-N.y * 0.55 + 0.45, 0.0, 1.0);

  // 柔和主题氛围染色（保留 82% 真实建筑色彩，叠加 18% 主题氛围）
  vec3 themeGold = u_palette[0];
  vec3 themeAccent = u_palette[1];
  vec3 themeTint = mix(vec3(1.0), normalize(themeGold * 0.65 + themeAccent * 0.35 + vec3(0.55)) * 1.48, 0.18);

  int matType = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;

  vec3 baseCol = vColor * themeTint;
  vec3 col = baseCol * keyLight;

  if (matType == 0) {
    // 0: 盛唐暖光雕花木窗 / 天坛朱红大殿格扇门（深棕木框 + 温暖透光烛火窗格）
    float gx = abs(sin(vUv.x * 3.14159265 * freq));
    float gy = abs(sin(vUv.y * 3.14159265 * max(3.0, freq * 0.55)));
    float fineX = abs(sin(vUv.x * 3.14159265 * freq * 3.0));
    float fineY = abs(sin(vUv.y * 3.14159265 * max(6.0, freq * 1.4)));
    float frame = smoothstep(0.16, 0.28, gx) * smoothstep(0.16, 0.28, gy);
    float lattice = 0.58 + 0.42 * smoothstep(0.18, 0.35, fineX) * smoothstep(0.18, 0.35, fineY);
    float candle = 0.85 + 0.15 * sin(u_time * 3.2 + phase + vWorldPos.x * 1.2);
    vec3 darkWood = baseCol * 0.16 + vec3(0.08, 0.03, 0.01);
    vec3 warmPaper = (baseCol * 0.92 + vec3(0.42, 0.18, 0.02)) * lattice * candle;
    col = mix(darkWood, warmPaper, frame) * (0.65 + 0.35 * keyLight);
    col += vec3(1.15, 0.72, 0.22) * fresnel * 0.38;
  } else if (matType == 1) {
    // 1: 皇家蓝琉璃瓦顶 / 盛唐鎏金瓦顶 / 城堡宝石蓝星光尖塔（细腻筒瓦棱 + 锐利金檐，绝无马赛克块！）
    float tileFlutes = 0.52 + 0.48 * pow(abs(cos(vUv.x * 3.14159265 * freq)), 2.8);
    float tileCourses = 0.78 + 0.22 * smoothstep(0.08, 0.28, abs(sin(vUv.y * 3.14159265 * 14.0)));
    float spec = pow(max(dot(reflect(-keyDir, N), V), 0.0), 22.0);
    // 极细针尖级星光微尘（连续高频点阵，绝不出现方格马赛克！）
    vec2 gUv = vec2(vUv.x * freq * 3.2, vUv.y * 36.0);
    vec2 gId = floor(gUv);
    vec2 gF = fract(gUv) - 0.5;
    float seed = hash21(gId + phase);
    float pinprick = step(0.86, seed) * exp(-dot(gF, gF) * 42.0) * (0.45 + 0.55 * sin(u_time * 4.2 + seed * 38.0));
    // 檐口极细耀眼鎏金边线
    float eaveGold = smoothstep(0.91, 0.99, 1.0 - vUv.y);

    col = baseCol * tileFlutes * tileCourses * (0.34 + 0.66 * keyLight);
    col += (baseCol * 0.55 + vec3(0.35, 0.45, 0.75)) * spec * 0.65;
    col += vec3(1.65, 1.18, 0.36) * eaveGold * 0.85;
    col += vec3(2.4, 2.05, 1.35) * pinprick * 0.95;
    col += vec3(1.25, 0.92, 0.42) * fresnel * 0.42;
  } else if (matType == 2) {
    // 2: 汉白玉祈谷坛 / 玉石月桥 / 雕花石栏（立体月影明暗雕刻层次，绝不发白过曝！）
    float panelX = smoothstep(0.06, 0.16, abs(sin(vUv.x * 3.14159265 * freq)));
    float panelY = smoothstep(0.08, 0.20, abs(sin(vUv.y * 3.14159265 * 3.0)));
    float relief = 0.58 + 0.42 * panelX * panelY;
    float goldBead = smoothstep(0.88, 0.98, abs(vUv.y * 2.0 - 1.0));
    float shade = 0.26 + 0.68 * ndotl + 0.18 * backRim + 0.16 * upBounce;
    col = baseCol * relief * shade;
    col += vec3(1.25, 0.88, 0.32) * goldBead * 0.48;
    col += vec3(1.15, 0.88, 0.48) * fresnel * 0.45;
  } else if (matType == 3) {
    // 3: 透光琉璃花瓣 / 暖红宫灯 / 彩色热气球（深邃宝石半透肌理 + 炽亮纤细金边与底部内焰！）
    float gores = 0.62 + 0.38 * pow(abs(cos(vUv.x * 3.14159265 * freq)), 2.2);
    float goldRib = smoothstep(0.94, 0.995, abs(cos(vUv.x * 3.14159265 * freq)));
    float innerFire = exp(-pow((vUv.y - 0.24) * 2.4, 2.0));
    float flicker = 0.92 + 0.08 * sin(u_time * 5.2 + phase * 3.7);
    float band = smoothstep(0.93, 0.99, 1.0 - abs(vUv.y - 0.52) * 16.0) * step(8.0, freq);
    float petalEdge = smoothstep(0.84, 0.98, abs(vUv.x * 2.0 - 1.0)) * step(freq, 5.5);

    col = baseCol * gores * (0.42 + 0.58 * keyLight) * (0.72 + 0.48 * innerFire) * flicker;
    col += vec3(1.55, 0.88, 0.22) * innerFire * 0.38 * flicker;
    col += vec3(2.25, 1.62, 0.62) * (goldRib * 0.72 + band * 0.95 + petalEdge * 0.95);
    col += (baseCol * 0.55 + vec3(1.35, 0.85, 0.42)) * fresnel * 0.85;
  } else if (matType == 4) {
    // 4: 鎏金龙鳞 / 飞檐大脊 / 摩天轮桁架 / 珍珠骏马（细腻鳞甲/拉丝金属高光 + 清晰明暗立体感！）
    float scalePat = 0.72 + 0.28 * sin(vUv.x * 3.14159265 * freq) * sin(vUv.y * 3.14159265 * freq * 1.4);
    float sheen = 0.82 + 0.18 * sin(vUv.x * 10.0 + vUv.y * 8.0 - u_time * 2.2 + phase);
    float spec = pow(max(dot(reflect(-keyDir, N), V), 0.0), 24.0);
    float shade = 0.32 + 0.68 * ndotl + 0.22 * backRim;
    col = baseCol * shade * scalePat * sheen;
    col += vec3(2.15, 1.68, 0.85) * spec * 0.78;
    col += vec3(1.45, 0.98, 0.36) * fresnel * 0.62;
  } else if (matType == 5) {
    // 5: 红梅与繁花小花瓣 / 瑞鹤洁白羽翼（柔润通透丝绸质感，绝不白成一团！）
    float vein = 0.72 + 0.28 * abs(cos(vUv.x * 9.0 + vUv.y * 7.0));
    col = baseCol * vein * (0.42 + 0.58 * keyLight);
    col += (baseCol * 0.45 + vec3(1.05, 0.68, 0.58)) * fresnel * 0.58;
  } else {
    // 6: 梦幻城堡深邃夜空石砌城墙 + 璀璨哥特暖光拱窗 + 细密星光石砖（绝非白格子！）
    // 错缝砖石暗纹
    float row = floor(vUv.y * 22.0);
    float brickX = smoothstep(0.04, 0.12, abs(fract(vUv.x * freq * 1.2 + mod(row, 2.0) * 0.5) - 0.5));
    float brickY = smoothstep(0.05, 0.14, abs(fract(vUv.y * 22.0) - 0.5));
    float stone = 0.72 + 0.28 * brickX * brickY;
    // 优雅排布的哥特尖拱暖光小窗
    vec2 wCell = vec2(fract(vUv.x * freq * 0.55) - 0.5, fract(vUv.y * 3.8) - 0.48);
    float archW = abs(wCell.x) < 0.13 && wCell.y > -0.26 && wCell.y < (0.20 - abs(wCell.x) * 1.25) ? 1.0 : 0.0;
    float winLit = archW * step(0.28, hash21(floor(vec2(vUv.x * freq * 0.55, vUv.y * 3.8)) + phase));
    // 墙壁上细密星光微尘
    vec2 sId = floor(vec2(vUv.x * freq * 3.0, vUv.y * 28.0));
    vec2 sF = fract(vec2(vUv.x * freq * 3.0, vUv.y * 28.0)) - 0.5;
    float sSeed = hash21(sId + phase);
    float wallGlint = step(0.87, sSeed) * exp(-dot(sF, sF) * 38.0);

    col = baseCol * stone * (0.34 + 0.66 * keyLight);
    col += vec3(1.95, 1.38, 0.58) * winLit * (0.85 + 0.15 * sin(u_time * 3.0 + phase));
    col += vec3(1.75, 1.85, 2.25) * wallGlint * 0.72;
    col += vec3(1.35, 1.05, 0.62) * fresnel * 0.52;
  }

  col += vec3(2.4, 1.65, 0.62) * vRevealLead * 0.75;
  fragColor = vec4(col * gain, 1.0);
}
`;

// 夜空水面 / 湿润彩虹广场 / 天坛星穹宇宙底座着色器（深邃丝绒底色 + 锐利鎏金波纹倒影！）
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

void main() {
  float floorVis = smoothstep(0.0, 0.42, u_intro)
    * (1.0 - smoothstep(0.02, 0.52, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.45, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (floorVis <= 0.005) discard;

  vec2 xz = vWorldPos.xz;
  float dist = length(xz);
  float outerFade = 1.0 - smoothstep(10.8, 22.0, dist);
  if (outerFade <= 0.005) discard;

  vec3 col = vec3(0.0);

  if (u_groundMode < 0.5) {
    // ===== 方案 A：深墨夜色星河水面 + 锐利摇曳金红倒影 + 莲花清雅金涟漪 =====
    float wave1 = sin(xz.y * 5.8 + u_time * 2.0 + sin(xz.x * 1.35) * 1.6);
    float wave2 = sin(xz.y * 11.4 - u_time * 2.8 + xz.x * 1.1);
    float shimmer = pow(max(0.0, 0.5 + 0.5 * (wave1 * 0.65 + wave2 * 0.35)), 2.6);

    col = vec3(0.012, 0.022, 0.052);

    // 1. 拱桥与红灯笼在水面的碎金+暖红倒影波带
    float bridgeSpan = exp(-pow(xz.x / 6.0, 4.0));
    float bridgeReflZ = exp(-pow((xz.y + 3.4) / 3.8, 2.0));
    col += vec3(0.78, 0.46, 0.14) * bridgeSpan * bridgeReflZ * (0.22 + 0.95 * shimmer);
    col += vec3(0.85, 0.16, 0.08) * bridgeSpan * exp(-pow((xz.y + 2.6) / 2.2, 2.0)) * (0.18 + 0.45 * shimmer);

    // 2. 左右双盛唐琼楼的温润金色垂向倒影
    float pavRefl = (exp(-pow((xz.x - 8.35) / 2.5, 2.0)) + exp(-pow((xz.x + 8.35) / 2.5, 2.0)))
                  * exp(-pow((xz.y + 2.2) / 4.6, 2.0));
    col += vec3(0.95, 0.55, 0.16) * pavRefl * (0.26 + 0.95 * shimmer);

    // 3. 打铁花火瀑在水面激起的小范围金色反光
    float fireGlow = exp(-length(xz - vec2(4.75, -2.35)) * 0.68) + exp(-length(xz - vec2(-4.75, -2.35)) * 0.68);
    col += vec3(1.15, 0.68, 0.18) * fireGlow * (0.35 + 0.65 * shimmer);

    // 4. 外侧繁花古树绯粉倒影
    float treeRefl = (exp(-pow((xz.x - 12.0) / 2.3, 2.0)) + exp(-pow((xz.x + 12.0) / 2.3, 2.0)))
                   * exp(-pow((xz.y + 3.0) / 3.4, 2.0));
    col += vec3(0.78, 0.24, 0.38) * treeRefl * (0.22 + 0.55 * shimmer);

    // 5. 前景琉璃金莲同心细金水波纹！
    float dLotus = length(xz - vec2(1.55, -5.45));
    float lotusRipple = pow(max(0.0, cos(dLotus * 5.8 - u_time * 2.2)), 10.0) * exp(-dLotus * 0.28) * smoothstep(0.9, 1.8, dLotus);
    col += vec3(1.45, 0.95, 0.42) * lotusRipple * 0.85;
    col += vec3(0.92, 0.32, 0.48) * exp(-dLotus * 0.72) * 0.42;
  } else if (u_groundMode < 1.5) {
    // ===== 方案 B：深邃镜面夜景广场 + 精致彩虹鎏金星系旋涡 =====
    vec2 p = xz - vec2(0.0, -3.75);
    float r = length(p);
    float ang = atan(p.y, p.x);
    col = vec3(0.015, 0.016, 0.038);

    // 精致细锐的同心彩虹金星旋涡光环
    float spiral = sin(r * 4.8 - ang * 2.0 - u_time * 1.35);
    float ringLines = pow(max(0.0, 0.5 + 0.5 * spiral), 8.0) * exp(-r * 0.16);
    float coreGlow = exp(-r * 0.95);
    vec3 rainbow = 0.55 + 0.45 * cos(ang * 2.0 + r * 0.9 - u_time * 0.65 + vec3(0.0, 2.1, 4.2));
    vec3 goldMix = mix(vec3(1.55, 1.12, 0.42), rainbow * 1.55, smoothstep(1.4, 5.2, r) * 0.65);
    col += goldMix * ringLines * 1.15;
    col += vec3(1.65, 1.18, 0.52) * coreGlow * 0.78;

    // 地面建筑柔和湿面倒影
    float wheelRefl = exp(-pow((xz.x - 8.45) / 3.2, 2.0)) * exp(-pow((xz.y + 1.2) / 3.6, 2.0));
    float caroRefl = exp(-pow((xz.x + 7.45) / 3.2, 2.0)) * exp(-pow((xz.y + 2.2) / 3.4, 2.0));
    col += vec3(0.75, 0.42, 0.62) * wheelRefl * 0.32;
    col += vec3(0.88, 0.58, 0.22) * caroRefl * 0.36;
  } else {
    // ===== 方案 C：天坛祈年盛典 · 细锐皇家金蓝星轨环流底座 =====
    float r = length(xz);
    float ang = atan(xz.y, xz.x);
    col = vec3(0.010, 0.020, 0.052);

    float ringMask = smoothstep(6.2, 7.8, r) * (1.0 - smoothstep(11.0, 18.5, r));
    float goldStream = pow(max(0.0, 0.5 + 0.5 * sin(r * 3.6 - ang * 2.0 - u_time * 0.85)), 9.0);
    float blueStream = pow(max(0.0, 0.5 + 0.5 * sin(r * 4.4 + ang * 3.0 - u_time * 0.65)), 8.0);
    col += vec3(1.55, 1.02, 0.32) * goldStream * ringMask * 0.95;
    col += vec3(0.28, 0.68, 1.65) * blueStream * ringMask * 0.78;

    float road = exp(-pow(xz.x / 1.35, 2.0)) * smoothstep(-6.8, -9.0, xz.y) * (1.0 - smoothstep(-13.5, -16.5, xz.y));
    col += vec3(1.05, 0.72, 0.26) * road * 0.42;
  }

  fragColor = vec4(col * outerFade * floorVis, outerFade * floorVis);
}
`;

// 非遗打铁花 / 城堡音乐喷泉：纤细如发丝的丝滑抛物线流光金雨着色器（绝不发白成糊！）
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

  // 极细发光丝线剖面（让根根金丝弧线分明可见，不堆叠成白光团！）
  float crossCore = exp(-pow((vUv.y - 0.5) * 5.2, 2.0));

  float p1 = fract(vArcT - u_time * vArcSpeed + vArcSeed);
  float p2 = fract(vArcT - u_time * vArcSpeed * 0.78 + vArcSeed * 2.13 + 0.5);
  float streak1 = smoothstep(0.0, 0.12, p1) * pow(1.0 - p1, 2.4);
  float streak2 = smoothstep(0.0, 0.14, p2) * pow(1.0 - p2, 2.6) * 0.65;
  float continuousArc = 0.12 * (1.0 - vArcT * 0.65);

  // 喷口处衰减以避免几十根重叠过曝成白柱，中段与扇形展开段最璀璨！
  float nozzleTame = smoothstep(0.0, 0.18, vArcT) * 0.78 + 0.22;
  float env = smoothstep(0.0, 0.04, vArcT) * (1.0 - smoothstep(0.74, 1.0, vArcT));
  float tipSparkle = 0.78 + 0.22 * sin(u_time * 22.0 + vArcSeed * 60.0 + vArcT * 18.0);

  float intensity = (continuousArc + (streak1 + streak2) * 0.72) * crossCore * env * nozzleTame;
  vec3 hotTip = mix(vArcColor, vec3(2.2, 1.65, 0.75), streak1 * 0.35);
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

  const solidArch = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: {
      ...sharedUniforms,
      u_opacityScale: { value: 1.0 },
    },
    vertexShader: ARCH_VS,
    fragmentShader: ARCH_FS,
    transparent: false,
    depthTest: true,
    depthWrite: true,
    side: THREE.DoubleSide,
  });

  const glowGlass = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: {
      ...sharedUniforms,
      u_opacityScale: { value: 0.72 },
    },
    vertexShader: ARCH_VS,
    fragmentShader: ARCH_FS,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });

  const groundUniforms = {
    ...sharedUniforms,
    u_groundMode: { value: 0 },
  };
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
    solidArch,
    glowGlass,
    ground,
    fountainArc,
    dispose() {
      solidArch.dispose();
      glowGlass.dispose();
      ground.dispose();
      fountainArc.dispose();
    },
  };
}
