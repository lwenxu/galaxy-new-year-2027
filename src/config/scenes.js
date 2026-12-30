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
    starHeight: 10.95,
    starScale: 1.05,
    skySpriteMode: 0,
    lanternDensity: 1.0,
    fireworkPace: 1.0,
    cartoonPace: 1.0,
    animCenterA: [0, 5.2, 0.25],
    animCenterB: [0, 0.2, -2.35],
    camera: {
      desktopDist: 19.2,
      portraitDist: 26.8,
      pitch: 0.12,
      targetYDesktop: 5.95,
      targetYPortrait: 5.90,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 10.85, 0.3],
  },
  tangled: {
    id: 'tangled',
    name: '天灯祈愿',
    shortName: '天灯',
    subtitle: '千盏孔明灯海 · 粉金城堡 · 梦境烟花',
    starHeight: 10.95,
    starScale: 0.96,
    skySpriteMode: 0,
    lanternDensity: 1.48,
    fireworkPace: 0.82,
    cartoonPace: 0.88,
    animCenterA: [0, 5.2, 0.25],
    animCenterB: [0, 0.2, -2.35],
    camera: {
      desktopDist: 19.5,
      portraitDist: 27.2,
      pitch: 0.11,
      targetYDesktop: 5.90,
      targetYPortrait: 5.85,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 10.85, 0.3],
  },
  carnival: {
    id: 'carnival',
    name: '狂欢烟花',
    shortName: '狂欢',
    subtitle: '漫天卡通烟花 · 幻彩城堡 · 跨年压轴',
    starHeight: 10.95,
    starScale: 1.18,
    skySpriteMode: 1,
    lanternDensity: 0.85,
    fireworkPace: 1.45,
    cartoonPace: 1.38,
    animCenterA: [0, 5.2, 0.25],
    animCenterB: [0, 0.2, -2.35],
    camera: {
      desktopDist: 19.4,
      portraitDist: 27.0,
      pitch: 0.12,
      targetYDesktop: 6.00,
      targetYPortrait: 5.95,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 10.85, 0.3],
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
