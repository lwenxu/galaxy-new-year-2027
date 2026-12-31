/**
 * 2027 元旦新年 · 江南不夜水乡（星桥花树 · 万家灯火通明）场景配置
 * 3 大可切换江南新春夜游篇章：
 * - bridge   : 万家灯火（默认，兼容 ?style=bridge：星桥花树 · 乌篷画舫 · 荷花锦鲤 · 无尽古镇 · 漫天孔明灯与烟花）
 * - lanterns : 千灯天河（900 盏漫天孔明灯海 + 临水近景赏灯夜游 + 柔美铁树银花）
 * - gala     : 烟火江南（登高远眺一望无际万家灯火全城 + 跨年盛世漫天烟花压轴）
 */

export const SCENE_STYLES = {
  bridge: {
    id: 'bridge',
    name: '万家灯火',
    shortName: '星桥',
    subtitle: '星桥花树 · 乌篷画舫 · 一望无际万家灯火',
    starHeight: 24.5,
    starScale: 0.32,
    skySpriteMode: 0,
    lanternDensity: 1.0,
    fireworkPace: 1.0,
    cartoonPace: 0,
    animCenterA: [0, 4.2, 0],
    animCenterB: [0, 0.2, -6.5],
    camera: {
      desktopDist: 22.0,
      portraitDist: 27.6,
      pitch: 0.215,
      targetYDesktop: 4.10,
      targetYPortrait: 4.25,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 8.2, 2.0],
  },
  lanterns: {
    id: 'lanterns',
    name: '千灯天河',
    shortName: '天灯',
    subtitle: '漫天孔明灯海 · 画舫摇橹 · 河灯锦鲤',
    starHeight: 24.5,
    starScale: 0.30,
    skySpriteMode: 0,
    lanternDensity: 1.48,
    fireworkPace: 0.78,
    cartoonPace: 0,
    animCenterA: [0, 4.2, 0],
    animCenterB: [0, 0.2, -6.5],
    camera: {
      desktopDist: 20.6,
      portraitDist: 26.2,
      pitch: 0.195,
      targetYDesktop: 4.25,
      targetYPortrait: 4.40,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 8.5, 2.0],
  },
  gala: {
    id: 'gala',
    name: '烟火江南',
    shortName: '烟火',
    subtitle: '登高瞰水乡 · 漫天盛世烟花 · 跨年压轴',
    starHeight: 25.0,
    starScale: 0.34,
    skySpriteMode: 0,
    lanternDensity: 0.88,
    fireworkPace: 1.48,
    cartoonPace: 0,
    animCenterA: [0, 4.2, 0],
    animCenterB: [0, 0.2, -6.5],
    camera: {
      desktopDist: 24.0,
      portraitDist: 29.4,
      pitch: 0.265,
      targetYDesktop: 4.25,
      targetYPortrait: 4.40,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 9.2, 6.0],
  },
};

export const SCENE_STYLE_ORDER = ['bridge', 'lanterns', 'gala'];
export const DEFAULT_SCENE_STYLE = 'bridge';

export function resolveSceneStyle(styleId) {
  if (styleId === 'disney' || styleId === 'castle') return SCENE_STYLES.bridge;
  if (styleId === 'tangled') return SCENE_STYLES.lanterns;
  if (styleId === 'carnival' || styleId === 'temple') return SCENE_STYLES.gala;
  return SCENE_STYLES[styleId] || SCENE_STYLES[DEFAULT_SCENE_STYLE];
}
