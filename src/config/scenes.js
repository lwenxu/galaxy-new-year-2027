/**
 * 2027 元旦新年 · 迪士尼星愿城堡与卡通烟花孔明灯粒子夜秀配置
 * 3 大紧凑华丽的迪士尼夜秀篇章（全部采用纯高密粒子城堡 + 孔明灯海 + 卡通人物烟花秀）：
 * - disney   : 星愿盛典（默认：经典迪士尼宝石蓝金粒子城堡 + 漫天孔明灯 + 卡通人物烟花大秀）
 * - tangled  : 天灯祈愿（魔发奇缘风格千盏暖金孔明灯海环绕粉金城堡 + 柔美垂柳与卡通烟花）
 * - carnival : 狂欢烟花（零点跨年压轴：最高密度卡通人物烟花 + 交叉扇面礼花 + 幻彩投影粒子城堡）
 */

export const SCENE_STYLES = {
  disney: {
    id: 'disney',
    name: '星愿盛典',
    shortName: '星愿',
    subtitle: '迪士尼城堡 · 孔明灯海 · 卡通烟花秀',
    starHeight: 10.68,
    starScale: 0.62,
    skySpriteMode: 0,
    lanternDensity: 1.0,
    fireworkPace: 1.0,
    cartoonPace: 1.0,
    animCenterA: [0, 5.2, 0.20],
    animCenterB: [0, 0.2, -2.28],
    camera: {
      desktopDist: 20.6,
      portraitDist: 28.6,
      pitch: 0.055,
      targetYDesktop: 5.15,
      targetYPortrait: 5.45,
      yaw: -Math.PI / 2,
    },
    crownBurst: [-4.15, 10.68, 0.55],
  },
  tangled: {
    id: 'tangled',
    name: '天灯祈愿',
    shortName: '天灯',
    subtitle: '千盏孔明灯海 · 暖金城堡 · 梦境烟花',
    starHeight: 10.68,
    starScale: 0.58,
    skySpriteMode: 0,
    lanternDensity: 1.48,
    fireworkPace: 0.85,
    cartoonPace: 0.92,
    animCenterA: [0, 5.2, 0.20],
    animCenterB: [0, 0.2, -2.28],
    camera: {
      desktopDist: 20.8,
      portraitDist: 28.8,
      pitch: 0.055,
      targetYDesktop: 5.15,
      targetYPortrait: 5.45,
      yaw: -Math.PI / 2,
    },
    crownBurst: [-4.15, 10.68, 0.55],
  },
  carnival: {
    id: 'carnival',
    name: '狂欢烟花',
    shortName: '狂欢',
    subtitle: '漫天卡通烟花 · 幻彩城堡 · 跨年压轴',
    starHeight: 10.68,
    starScale: 0.68,
    skySpriteMode: 1,
    lanternDensity: 0.85,
    fireworkPace: 1.42,
    cartoonPace: 1.35,
    animCenterA: [0, 5.2, 0.20],
    animCenterB: [0, 0.2, -2.28],
    camera: {
      desktopDist: 20.6,
      portraitDist: 28.6,
      pitch: 0.055,
      targetYDesktop: 5.20,
      targetYPortrait: 5.50,
      yaw: -Math.PI / 2,
    },
    crownBurst: [-4.15, 10.68, 0.55],
  },
};

export const SCENE_STYLE_ORDER = ['disney', 'tangled', 'carnival'];
export const DEFAULT_SCENE_STYLE = 'disney';

export function resolveSceneStyle(styleId) {
  if (styleId === 'castle') return SCENE_STYLES.disney;
  if (styleId === 'bridge') return SCENE_STYLES.tangled;
  if (styleId === 'temple') return SCENE_STYLES.carnival;
  return SCENE_STYLES[styleId] || SCENE_STYLES[DEFAULT_SCENE_STYLE];
}
