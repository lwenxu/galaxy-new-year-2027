import * as THREE from 'three';

/**
 * 江南不夜水乡 · 电影级夜景着色器体系（GLSL ES 3.00）
 * 深度对标实拍江南除夕水乡夜景：深邃暮蓝月影、温润青黛瓦面、沉稳暗木廊柱、炽暖琥珀雕花窗棂、
 * 喜庆朱红宫灯、深幽镜面暗波运河（亮部如碎金流火，暗部如墨玉倒影，让画舫、荷灯与锦鲤如宝石般跃出！）
 */

const CORE_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;

attribute vec3 aColor;
attribute vec4 aMatParams; // x: matType(0..7), y: freq, z: gain, w: phase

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

  float distFront = clamp((wp.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((wp.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.14, waveKey + 0.06, front * 1.15);
  vRevealLead = sin(clamp(appear, 0.0, 1.0) * 3.14159265) * (1.0 - smoothstep(0.78, 0.96, u_intro));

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

float canalCenterX_glsl(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

void main() {
  float distFront = clamp((vWorldPos.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((vWorldPos.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.14, waveKey + 0.06, front * 1.15);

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
  vec3 viewVec = cameraPosition - vWorldPos;
  float camDist = length(viewVec);
  vec3 V = viewVec / max(camDist, 0.0001);
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.5);
  float softRim = pow(1.0 - ndotv, 1.5);

  // 富有戏剧明暗对比的江南除夕夜秀布光（深邃冷月青影 + 局部临河灯火橙暖反照！）
  vec3 moonDir = normalize(vec3(-0.38, 0.76, -0.52));
  float moonLight = clamp(dot(N, moonDir), 0.0, 1.0);
  float upLight = clamp(-N.y * 0.55 + 0.45, 0.0, 1.0);

  float cDist = abs(vWorldPos.x - canalCenterX_glsl(vWorldPos.z));
  float canalBankGlow = exp(-max(0.0, cDist - 5.2) * 0.22) * exp(-max(0.0, vWorldPos.y - 0.8) * 0.32);
  float bridgeWarmth = exp(-length(vec2(vWorldPos.x * 0.14, vWorldPos.z * 0.22)) * 1.05) * 0.32;
  float baseAO = smoothstep(0.0, 1.45, vWorldPos.y) * 0.38 + 0.62;

  vec3 themeGold = u_palette[0];
  vec3 themeAccent = u_palette[1];
  vec3 themeTint = mix(vec3(1.0), normalize(themeGold * 0.68 + themeAccent * 0.32 + vec3(0.55)) * 1.42, 0.14);

  int matType = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;
  vec3 base = vColor * themeTint;

  vec3 col = base * 0.18;
  float emissiveKeep = 0.0;

  if (matType == 0) {
    // 0: 江南雕花木格暖窗（深邃紫檀木外框 + 中式细密方格与步步锦窗棂 + 暖橙琥珀烛火，绝非苍白黄灯箱！）
    float majorX = smoothstep(0.04, 0.11, abs(sin(vUv.x * 3.14159265 * max(2.0, floor(freq * 0.35)))));
    float fineX = smoothstep(0.06, 0.18, abs(sin(vUv.x * 3.14159265 * freq * 1.25)));
    float fineY = smoothstep(0.06, 0.20, abs(sin(vUv.y * 3.14159265 * max(4.0, freq * 0.72))));
    float lattice = (0.18 + 0.82 * fineX * fineY) * (0.12 + 0.88 * majorX);

    // 厚重雅致的深木窗框与下槛裙板（底部木裙板 + 顶部过梁阴影，立刻拥有真实古建木窗质感！）
    float frameX = smoothstep(0.03, 0.08, vUv.x) * smoothstep(0.03, 0.08, 1.0 - vUv.x);
    float frameY = smoothstep(0.10, 0.18, vUv.y) * smoothstep(0.05, 0.12, 1.0 - vUv.y);
    float frameMask = frameX * frameY;

    float seedVar = 0.68 + 0.44 * hash21(vec2(floor(phase * 13.7), floor(vWorldPos.y * 0.65)));
    float warmthShift = hash21(vec2(phase * 5.3, vWorldPos.z * 0.25));
    float flicker = 0.92 + 0.08 * sin(u_time * (2.5 + warmthShift * 2.2) + phase * 6.0);
    // 烛光在窗心下方最炽暖，向顶部檐下柔和渐暗
    float candleGrad = exp(-pow((vUv.y - 0.38) * 1.65, 2.0)) * (0.72 + 0.28 * exp(-pow((vUv.x - 0.5) * 1.8, 2.0)));

    vec3 darkMahogany = vec3(0.062, 0.026, 0.016);
    vec3 deepAmber = vec3(1.52, 0.58, 0.12);
    vec3 candleGold = vec3(2.42, 1.48, 0.46);
    vec3 warmInner = mix(deepAmber, candleGold, clamp(candleGrad * 0.78 + warmthShift * 0.22, 0.0, 1.0)) * seedVar * flicker;
    col = mix(darkMahogany, warmInner, lattice * frameMask);
    emissiveKeep = 0.78;
  } else if (matType == 1) {
    // 1: 江南深墨黛瓦飞檐屋顶（深邃青黑小青瓦 + 清晰瓦垄冷月高光 + 檐底暖橙红灯反照！）
    float tileCols = 0.60 + 0.40 * cos(vUv.x * 6.2831853 * freq);
    float rowF = fract(vUv.y * 18.0);
    float shingle = 0.66 + 0.34 * smoothstep(0.08, 0.35, rowF);
    float eaveWarm = exp(-vUv.y * 4.8);

    vec3 H = normalize(moonDir + V);
    float glazeSpec = pow(max(dot(N, H), 0.0), 26.0) * 0.34;

    vec3 deepInk = vec3(0.016, 0.026, 0.056);
    vec3 slateTile = base * (0.34 + 0.66 * moonLight);
    col = mix(deepInk, slateTile, 0.24 + 0.76 * moonLight) * tileCols * shingle;
    col += vec3(0.24, 0.38, 0.66) * (glazeSpec + softRim * 0.18);
    col += vec3(1.25, 0.48, 0.14) * eaveWarm * (0.20 + 0.38 * canalBankGlow);
    col += vec3(0.85, 0.58, 0.28) * fresnel * 0.18;
  } else if (matType == 2) {
    // 2: 沧桑江南青石拱桥与石阶驳岸（深暮青灰条石砌缝 + 明显灰缝雕刻阴影 + 桥洞金波暖反光！）
    float brickY = floor(vWorldPos.y * 4.4);
    float brickX = (vWorldPos.x + vWorldPos.z * 0.6) * 1.95 + mod(brickY, 2.0) * 0.5;
    float mortar = smoothstep(0.04, 0.16, abs(fract(brickX) - 0.5) * 2.0)
                 * smoothstep(0.05, 0.18, abs(fract(vWorldPos.y * 4.4) - 0.5) * 2.0);
    float stoneTex = 0.66 + 0.34 * fbm2(vWorldPos.xy * 2.8 + vec2(vWorldPos.z * 1.9));
    // 靠近水面的深色青苔湿石阴影，让石桥厚重真实！
    float wetBase = smoothstep(0.0, 0.95, vWorldPos.y) * 0.54 + 0.46;

    vec3 deepStone = vec3(0.022, 0.032, 0.062);
    vec3 moonStone = base * stoneTex * (0.64 + 0.36 * mortar) * wetBase;
    col = mix(deepStone, moonStone, 0.20 + 0.58 * moonLight);
    // 桥洞底部与桥栏承接来自水面与红灯笼的暖橙反光
    col += vec3(1.08, 0.52, 0.16) * (upLight * 0.20 + canalBankGlow * 0.22 + bridgeWarmth * 0.28);
    col += vec3(0.42, 0.54, 0.78) * fresnel * 0.18;
  } else if (matType == 3) {
    // 3: 江南夜色粉墙与马头墙（深暮靛蓝暗面 + 柔和冷月粉墙亮面 + 远景自动点亮万家暖窗！）
    float plasterTex = 0.76 + 0.24 * fbm2(vWorldPos.xy * 2.5 + vec2(vWorldPos.z * 1.8));
    float dampBase = smoothstep(0.0, 1.35, vWorldPos.y) * 0.36 + 0.64;
    vec3 twilightShadow = vec3(0.026, 0.042, 0.088);
    vec3 moonPlaster = base * plasterTex * dampBase * baseAO;
    col = mix(twilightShadow, moonPlaster, 0.16 + 0.58 * moonLight + 0.12 * softRim);
    // 临河红灯在粉墙根部轻柔晕染的暖橙光影（克制而富有层次）
    col += vec3(1.10, 0.50, 0.16) * (canalBankGlow * 0.24 + bridgeWarmth * 0.16);
    col += vec3(0.36, 0.48, 0.76) * fresnel * 0.16;

    if (freq >= 5.5) {
      vec2 wGrid = vec2(vUv.x * freq * 0.58, vUv.y * max(2.0, freq * 0.30));
      vec2 wId = floor(wGrid);
      vec2 wF = fract(wGrid) - vec2(0.5, 0.5);
      float winRnd = hash21(wId + vec2(phase * 3.7, floor(vWorldPos.z * 0.3)));
      float winMask = step(0.22, winRnd)
                    * smoothstep(0.10, 0.18, vUv.y) * (1.0 - smoothstep(0.84, 0.94, vUv.y));
      bool inFrame = abs(wF.x) < 0.30 && abs(wF.y) < 0.30;
      bool inGlass = abs(wF.x) < 0.23 && abs(wF.y) < 0.23;
      if (inFrame && winMask > 0.5) {
        col *= 0.22;
      }
      if (inGlass && winMask > 0.5) {
        float mX = smoothstep(0.02, 0.06, abs(sin(wF.x * 26.0)));
        float mY = smoothstep(0.02, 0.06, abs(sin(wF.y * 22.0)));
        float flick = 0.88 + 0.12 * sin(u_time * 3.1 + winRnd * 28.0);
        vec3 winCol = mix(vec3(1.75, 0.72, 0.16), vec3(2.55, 1.65, 0.56), winRnd) * flick;
        col = mix(vec3(0.10, 0.045, 0.02), winCol, 0.24 + 0.76 * mX * mY);
        emissiveKeep = 0.80;
      } else if (winMask > 0.5) {
        float halo = exp(-dot(wF * vec2(4.2, 4.0), wF * vec2(4.2, 4.0))) * 0.20;
        col += vec3(1.28, 0.60, 0.16) * halo;
      }
    }
  } else if (matType == 4) {
    // 4: 沉稳古旧紫檀朱漆木廊柱、美人靠、画舫船体（深沉典雅，告别浅黄木盒！）
    float grain = 0.84 + 0.16 * sin(vUv.y * 26.0 + vUv.x * 8.0);
    vec3 ebonyWood = vec3(0.024, 0.010, 0.008);
    col = mix(ebonyWood, base * grain, 0.22 + 0.52 * moonLight);
    col += vec3(1.18, 0.48, 0.14) * (canalBankGlow * 0.24 + softRim * 0.22);
  } else if (matType == 5) {
    if (freq > 4.0) {
      // 5a: 乌篷船弯曲黑竹编篷（深炭黑竹篾编织 + 船头灯笼微暖底光）
      float ribs = 0.66 + 0.34 * cos(vUv.x * 6.2831853 * freq);
      float weave = 0.86 + 0.14 * cos(vUv.y * 44.0);
      vec3 deepBamboo = vec3(0.014, 0.018, 0.032);
      col = mix(deepBamboo, base * ribs * weave, 0.26 + 0.62 * moonLight);
      col += vec3(1.32, 0.62, 0.18) * upLight * 0.30;
      col += vec3(0.38, 0.52, 0.82) * fresnel * 0.28;
    } else {
      // 5b: 远山如黛水墨层峦（深邃靛蓝夜山 + 山麓万家城火柔雾！）
      float ridgeH = clamp((vWorldPos.y - 2.0) / 18.0, 0.0, 1.0);
      vec3 hillFoot = vec3(0.088, 0.062, 0.066);
      vec3 hillPeak = vec3(0.012, 0.024, 0.056);
      col = mix(hillFoot, hillPeak, smoothstep(0.0, 0.78, ridgeH));
      col += vec3(0.04, 0.07, 0.14) * fresnel * 0.28;
      emissiveKeep = 0.36;
    }
  } else if (matType == 6) {
    // 6: 繁花古树苍劲暗铜树干与枝桠
    float bark = 0.72 + 0.28 * fbm2(vUv * vec2(8.0, 14.0));
    col = base * bark * (0.28 + 0.52 * moonLight);
    col += vec3(1.35, 0.62, 0.48) * fresnel * 0.38;
  } else {
    // 7: 随船喜庆红花灯 & 游弋发光朱金锦鲤鱼灯（透光炽红橙金，在深暗墨玉水面上熠熠生辉！）
    float pulse = 0.90 + 0.10 * sin(u_time * 4.5 + phase * 6.0);
    float ribs = 0.80 + 0.20 * cos(vUv.x * 6.2831853 * max(4.0, freq));
    float centerGlow = exp(-pow((vUv.y - 0.48) * 2.1, 2.0));
    vec3 coreCol = mix(base, vec3(2.95, 1.55, 0.34), centerGlow * 0.54) * ribs * pulse;
    col = coreCol + vec3(2.35, 0.52, 0.14) * fresnel * 0.48;
    emissiveKeep = 0.92;
  }

  // 电影级江南水乡大气透视夜雾（远方建筑自然融进暮蓝琥珀夜雾，唯万家灯火穿透薄雾闪耀！）
  float fogT = clamp((camDist - 24.0) / 106.0, 0.0, 1.0);
  float fogFactor = smoothstep(0.0, 1.0, fogT) * 0.88;
  float horizonGlow = exp(-max(0.0, vWorldPos.y - 1.5) * 0.14);
  vec3 nightFogCol = mix(vec3(0.015, 0.028, 0.064), vec3(0.105, 0.064, 0.044), horizonGlow * 0.66);
  col = mix(col, nightFogCol, fogFactor * (1.0 - emissiveKeep));

  col += vec3(2.15, 1.42, 0.54) * vRevealLead * 0.52;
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
  float distFront = clamp((wp.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((wp.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.12, waveKey + 0.06, front * 1.15);
  float scatterVis = 1.0 - smoothstep(0.02, 0.34, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float camDist = length(cameraPosition - wp.xyz);
  float distFade = 1.0 - smoothstep(28.0, 108.0, camDist) * 0.78;
  float shimmer = 0.84 + 0.16 * sin(u_time * 2.4 + aPhase * 6.0);
  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.72 + u_palette[1] * 0.28 + vec3(0.5)) * 1.42, 0.15);
  vColor = aColor * themeTint * shimmer;
  vAlpha = appear * scatterVis * countdownVis * distFade;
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

// 柔美通透的粉金/暖玉水晶荷花河灯着色器（如真莲花绢灯浮于墨玉水面，绝无生硬刺眼白线！）
const GLASS_VS = /* glsl */ `
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;

attribute vec3 aColor;
attribute vec4 aMatParams;

out vec3 vNormal;
out vec3 vWorldPos;
out vec2 vUv;
out vec3 vColor;
out float vAlpha;

void main() {
  vec3 pos = position;
  float bob = sin(u_time * 1.65 + aMatParams.w * 2.4) * 0.022;
  pos.y += bob;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vColor = aColor;

  float appear = smoothstep(0.08, 0.56, u_intro);
  float scatterVis = 1.0 - smoothstep(0.02, 0.36, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.36, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  vAlpha = appear * scatterVis * countdownVis * aMatParams.z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const GLASS_FS = /* glsl */ `
in vec3 vNormal;
in vec3 vWorldPos;
in vec2 vUv;
in vec3 vColor;
in float vAlpha;

out vec4 fragColor;

void main() {
  if (vAlpha <= 0.005) discard;
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 1.6);
  // 花心暖金烛光向粉红莲瓣尖温柔晕开
  float coreWarm = exp(-vUv.y * 3.4);
  float tipRose = smoothstep(0.35, 0.95, vUv.y);
  vec3 petalCol = mix(vec3(2.25, 1.35, 0.42), vColor * 1.35, tipRose);
  vec3 col = petalCol * (0.58 + 0.68 * fresnel) + vec3(2.45, 1.65, 0.52) * coreWarm * 0.52;
  fragColor = vec4(col * vAlpha * 0.72, vAlpha);
}
`;

// 深邃墨玉镜面运河水面着色器（深暗清透夜水基底 + 精致锐利拉丝红金波光，绝不发黄过曝！）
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

float canalRipple(vec2 p, float t) {
  float v = 0.0;
  float a = 0.52;
  vec2 q = vec2(p.x * 0.55, p.y * 4.2);
  for (int i = 0; i < 4; i++) {
    v += a * noise(q + vec2(t * (0.14 + float(i) * 0.06), -t * (0.34 + float(i) * 0.14)));
    q = q * 2.08 + vec2(11.3, 6.7);
    a *= 0.48;
  }
  return v;
}

float canalCenterX_w(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

float canalHalfW_w(float z) {
  if (z <= 0.0) return mix(5.65, 6.05, smoothstep(0.0, 28.0, abs(z)));
  if (z <= 55.0) return mix(5.65, 3.85, smoothstep(0.0, 55.0, z));
  return mix(3.85, 3.05, smoothstep(55.0, 115.0, z));
}

void main() {
  float floorVis = smoothstep(0.0, 0.42, u_intro)
    * (1.0 - smoothstep(0.02, 0.50, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.42, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (floorVis <= 0.005) discard;

  vec2 xz = vWorldPos.xz;
  float z = xz.y;
  float cx = canalCenterX_w(z);
  float hw = canalHalfW_w(z);
  float dx = xz.x - cx;

  float inCanal = 1.0 - smoothstep(hw - 0.12, hw + 0.85, abs(dx));
  float zFade = smoothstep(-46.0, -32.0, z) * (1.0 - smoothstep(82.0, 114.0, z));
  if (inCanal * zFade <= 0.005) discard;

  float fbm = canalRipple(xz * 1.05, u_time);
  // 清晰锐利的横向镜波断续条纹（暗水底与亮金波形成强烈电影对比，绝不糊成一片黄！）
  float rippleStreak = pow(smoothstep(0.42, 0.88, fbm), 2.8);
  float microGlint = pow(smoothstep(0.70, 0.95, canalRipple(xz * 2.6 + vec2(3.1, 4.7), u_time * 1.15)), 3.6);
  float warpX = (fbm - 0.5) * 0.72;

  // 深邃克制的墨玉夜水底映（为纯粒子星桥、纯粒子画舫乌篷船、纯粒子荷灯锦鲤提供深幽镜面衬底！）
  vec3 col = vec3(0.003, 0.008, 0.022) * (0.65 + 0.50 * fbm);

  // 1. 紧贴两岸的微弱红金水波暗映（绝不抢纯粒子倒影主戏！）
  float distFromBank = max(0.0, hw - abs(dx + warpX * 0.32));
  float bankBand = exp(-distFromBank * 1.45);
  float lanternPulse = 0.50 + 0.50 * pow(0.5 + 0.5 * cos(z * 1.55 + warpX * 0.7), 3.0);
  vec3 bankWarm = mix(vec3(0.45, 0.20, 0.05), vec3(0.62, 0.12, 0.05), lanternPulse * 0.58);
  col += bankWarm * bankBand * (0.08 + 0.48 * rippleStreak + 0.36 * microGlint);

  // 2. 主星桥下方柔光波纹底衬
  float bridgeReflZ = exp(-pow((z + 3.8) / 4.2, 2.0)) + exp(-pow((z - 3.6) / 3.8, 2.0)) * 0.5;
  float bridgeSpan = exp(-pow((dx + warpX * 0.28) / 4.6, 2.0));
  col += vec3(0.48, 0.24, 0.07) * bridgeReflZ * bridgeSpan * (0.05 + 0.38 * rippleStreak + 0.34 * microGlint);

  // 3. 河心冷月青蓝镜面微光
  float centerMoon = exp(-pow((dx + warpX * 0.42) / (hw * 0.68), 2.0));
  col += vec3(0.06, 0.13, 0.28) * centerMoon * (0.14 + 0.30 * rippleStreak);
  col += vec3(0.58, 0.34, 0.12) * centerMoon * microGlint * 0.28;

  float farGlow = smoothstep(42.0, 102.0, z);
  col = mix(col, vec3(0.11, 0.07, 0.04), farGlow * 0.38);

  float alpha = inCanal * zFade * floorVis;
  fragColor = vec4(col * alpha, alpha);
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

  const glowGlass = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: sharedUniforms,
    vertexShader: GLASS_VS,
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
    blending: THREE.AdditiveBlending,
  });

  return {
    sharedUniforms,
    groundUniforms,
    solidArch,
    filigreeLine,
    glowGlass,
    ground,
    fountainArc,
    dispose() {
      solidArch.dispose();
      filigreeLine.dispose();
      glowGlass.dispose();
      ground.dispose();
      fountainArc.dispose();
    },
  };
}
