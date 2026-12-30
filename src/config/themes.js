/**
 * 2027 元旦新年主题预设与画质档位配置
 * 保留底层 4 组主题键名以兼容云端分享协议，配色全面重构为元旦新年美学：
 * - classicEmerald -> 锦绣赤金（默认：朱红宫灯 + 鎏金烟火）
 * - pinkGold       -> 香槟流金（跨年夜宴香槟玫瑰金）
 * - auroraIce      -> 青岚曙光（宋瓷天青 + 破晓晨金）
 * - violetNebula   -> 紫霞烟火（暮紫流霞 + 暖桃金芒）
 */

export const THEMES = {
  classicEmerald: {
    id: 'classicEmerald',
    name: '锦绣赤金',
    swatch: 'linear-gradient(135deg, #ffd87d 0%, #e03a32 100%)',
    accent: '#ffd479',
    accentSoft: 'rgba(255, 212, 121, 0.25)',
    palette: [
      [2.95, 2.10, 0.76], // 0: 鎏金主光（灯骨、华盖、金绸）
      [3.05, 0.34, 0.24], // 1: 朱红宫灯丝绸主色（与鎏金灯骨形成鲜明对比）
      [3.42, 3.08, 2.52], // 2: 暖玉象牙高光
      [2.15, 0.16, 0.16], // 3: 沉绛漆红内影
      [4.05, 2.48, 0.92], // 4: 璀璨礼花金红星芒
    ],
    starBody: [3.85, 2.38, 0.72],
    starCore: [10.2, 9.1, 6.6],
    skyBase: [0.009, 0.003, 0.005],
    skyGlow: [0.022, 0.007, 0.005],
    floorHaze: [0.036, 0.015, 0.007],
    ribbonColor: [3.15, 2.35, 1.12],
    textColor: '#fff2d2',
    textShadow: '0 1px 2px #000, 0 0 8px #ffd479, 0 0 22px #c83e2b',
    sparkColors: [
      [4.1, 2.85, 0.95],
      [3.8, 1.05, 0.75],
      [4.2, 3.65, 2.45],
    ],
  },
  pinkGold: {
    id: 'pinkGold',
    name: '香槟流金',
    swatch: 'linear-gradient(135deg, #fff1c9 0%, #d98d5c 100%)',
    accent: '#f9dda0',
    accentSoft: 'rgba(249, 221, 160, 0.24)',
    palette: [
      [2.92, 2.24, 1.02], // 0: 液态香槟金
      [2.48, 1.38, 1.18], // 1: 玫瑰铜金灯面
      [3.38, 3.16, 2.82], // 2: 珍珠暖白高光
      [1.62, 0.86, 0.62], // 3: 琥珀暖铜阴影
      [4.05, 3.25, 1.78], // 4: 钻金流光星芒
    ],
    starBody: [3.75, 2.65, 1.05],
    starCore: [10.0, 9.3, 7.4],
    skyBase: [0.005, 0.005, 0.010],
    skyGlow: [0.016, 0.010, 0.009],
    floorHaze: [0.032, 0.020, 0.010],
    ribbonColor: [3.12, 2.52, 1.65],
    textColor: '#fff4df',
    textShadow: '0 1px 2px #000, 0 0 8px #f8dca0, 0 0 20px #c9864c',
    sparkColors: [
      [4.1, 3.2, 1.45],
      [3.7, 2.0, 1.65],
      [4.3, 4.0, 3.4],
    ],
  },
  auroraIce: {
    id: 'auroraIce',
    name: '青岚曙光',
    swatch: 'linear-gradient(135deg, #ffd894 0%, #38baa3 100%)',
    accent: '#8cf2dc',
    accentSoft: 'rgba(140, 242, 220, 0.24)',
    palette: [
      [2.72, 2.04, 1.02], // 0: 破晓晨金（灯骨与金绸）
      [0.68, 2.28, 2.02], // 1: 宋瓷天青灯面
      [2.98, 3.32, 3.28], // 2: 晨雾月白高光
      [0.36, 1.18, 1.48], // 3: 深黛松石内影
      [3.75, 2.38, 1.25], // 4: 朝阳金珊瑚星芒
    ],
    starBody: [3.25, 2.55, 1.32],
    starCore: [9.6, 9.8, 8.5],
    skyBase: [0.003, 0.007, 0.010],
    skyGlow: [0.006, 0.015, 0.018],
    floorHaze: [0.012, 0.025, 0.028],
    ribbonColor: [2.75, 2.48, 1.68],
    textColor: '#e8fff9',
    textShadow: '0 1px 2px #000, 0 0 8px #8cf2dc, 0 0 20px #2b9488',
    sparkColors: [
      [1.45, 3.55, 3.25],
      [3.85, 2.65, 1.25],
      [3.95, 4.1, 4.0],
    ],
  },
  violetNebula: {
    id: 'violetNebula',
    name: '紫霞烟火',
    swatch: 'linear-gradient(135deg, #ffc288 0%, #c66bff 100%)',
    accent: '#f0b8ff',
    accentSoft: 'rgba(240, 184, 255, 0.24)',
    palette: [
      [2.88, 1.92, 1.14], // 0: 暖桃金灯骨
      [2.26, 0.92, 2.22], // 1: 紫霞流光灯面
      [3.22, 2.86, 3.45], // 2: 月光淡紫高光
      [1.18, 0.56, 1.95], // 3: 暮夜靛紫内影
      [3.55, 2.38, 3.65], // 4: 礼花紫金星芒
    ],
    starBody: [3.35, 2.15, 2.85],
    starCore: [9.8, 9.0, 10.2],
    skyBase: [0.007, 0.004, 0.011],
    skyGlow: [0.016, 0.007, 0.021],
    floorHaze: [0.026, 0.012, 0.030],
    ribbonColor: [2.98, 2.10, 2.65],
    textColor: '#f8e9ff',
    textShadow: '0 1px 2px #000, 0 0 8px #e8a8ff, 0 0 20px #a258ff',
    sparkColors: [
      [3.6, 2.0, 4.1],
      [3.95, 2.35, 1.35],
      [4.15, 3.85, 4.4],
    ],
  },
};

export const THEME_ORDER = ['classicEmerald', 'pinkGold', 'auroraIce', 'violetNebula'];

export const QUALITY_PRESETS = {
  low: {
    id: 'low',
    label: '流畅',
    scaleDesktop: 0.16,
    scaleMobile: 0.12,
    maxDpr: 1.0,
    maxDim: 1280,
    sizeBoost: 1.24,
  },
  medium: {
    id: 'medium',
    label: '标准',
    scaleDesktop: 0.40,
    scaleMobile: 0.26,
    maxDpr: 1.25,
    maxDim: 1600,
    sizeBoost: 1.12,
  },
  high: {
    id: 'high',
    label: '精细',
    scaleDesktop: 0.56,
    scaleMobile: 0.35,
    maxDpr: 1.5,
    maxDim: 1920,
    sizeBoost: 1.04,
  },
};
