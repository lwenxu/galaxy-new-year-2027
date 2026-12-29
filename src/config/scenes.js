/**
 * 2027 元旦新年 3 大融合主题 3D 星河场景配置
 * - bridge : 方案 A · 星桥花树（千灯古桥 × 盛唐飞檐琼楼 × 繁花打铁花 × 琉璃金莲光蝶）
 * - castle : 方案 B · 星穹城堡（梦幻城堡 × 旋转摩天轮 × 旋转木马 × 星穹热气球嘉年华）
 * - temple : 方案 C · 祈年盛典（天坛祈年殿 × 三层汉白玉丹陛牌楼 × 双龙瑞鹤 × 打铁花红梅）
 */

export const SCENE_STYLES = {
  bridge: {
    id: 'bridge',
    name: '星桥花树',
    shortName: '星桥',
    subtitle: '千灯古桥 · 飞檐琼楼 · 莲蝶',
    starHeight: 11.45,
    starScale: 0.36,
    skySpriteMode: 0, // 0 = 祈福孔明灯
    animCenterA: [0, 0, 0],
    animCenterB: [0, 0, 0],
    camera: {
      desktopDist: 25.8,
      portraitDist: 34.0,
      pitch: 0.24,
      targetYDesktop: 4.55,
      targetYPortrait: 4.95,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 5.2, 0],
  },
  castle: {
    id: 'castle',
    name: '星穹城堡',
    shortName: '城堡',
    subtitle: '梦幻城堡 · 摩天轮 · 木马气球',
    starHeight: 10.55,
    starScale: 1.15,
    skySpriteMode: 1, // 1 = 跨年星穹梦幻光球与彩星
    animCenterA: [8.45, 4.75, 0.55], // 左侧星光摩天轮轮轴中心 (+X 在相机视角左侧)
    animCenterB: [-7.45, 0.15, -1.65], // 右前景旋转木马转轴中心 (-X,-Z 在相机视角右前景)
    camera: {
      desktopDist: 26.8,
      portraitDist: 35.2,
      pitch: 0.22,
      targetYDesktop: 4.75,
      targetYPortrait: 5.05,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 10.45, 0.9],
  },
  temple: {
    id: 'temple',
    name: '祈年盛典',
    shortName: '天坛',
    subtitle: '天坛祈年殿 · 双龙瑞鹤 · 铁花',
    starHeight: 10.02,
    starScale: 0.76,
    skySpriteMode: 0, // 0 = 祈福孔明灯
    animCenterA: [0, 6.2, 0], // 双龙与瑞鹤绕殿中心
    animCenterB: [0, 2.5, 0],
    camera: {
      desktopDist: 25.2,
      portraitDist: 32.8,
      pitch: 0.27,
      targetYDesktop: 4.65,
      targetYPortrait: 4.95,
      yaw: -Math.PI / 2,
    },
    crownBurst: [0, 9.6, 0],
  },
};

export const SCENE_STYLE_ORDER = ['bridge', 'castle', 'temple'];
export const DEFAULT_SCENE_STYLE = 'bridge';

export function resolveSceneStyle(styleId) {
  return SCENE_STYLES[styleId] || SCENE_STYLES[DEFAULT_SCENE_STYLE];
}
