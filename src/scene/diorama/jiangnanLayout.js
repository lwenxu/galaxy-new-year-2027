import { clamp, lerp, smooth } from '../builders/common.js';

/**
 * 江南不夜水乡 · 共享运河河道与建筑空间拓扑
 * 统一坐标约定（默认相机在 -Z 朝向 +Z 远眺绵延水乡）：
 * - +X = 屏幕左侧，-X = 屏幕右侧
 * - -Z = 近景运河（乌篷船 / 画舫 / 河灯 / 临水长廊）
 * -  Z = 0 为主景「星桥」（单孔石拱桥）与左右双座三层飞檐琼楼
 * - +Z = 向地平线绵延至 z = +118 的一望无际江南古镇与万家灯火
 */

/** 蜿蜒运河中心线 X(z) */
export function canalCenterX(z) {
  if (z <= 0) {
    return Math.sin(z * 0.042) * 0.92 * smooth(Math.abs(z) / 22);
  }
  const bendA = Math.sin((z - 1.5) * 0.046) * 2.95 * smooth(z / 26);
  const bendB = Math.sin((z - 14.0) * 0.022) * 2.15 * smooth((z - 12) / 48);
  return bendA + bendB;
}

/** 运河中心线导数 dX/dz（供船只精确顺流转向） */
export function canalSlopeX(z) {
  const dz = 0.25;
  return (canalCenterX(z + dz) - canalCenterX(z - dz)) / (2 * dz);
}

/** 运河半宽（近景开阔映月、远景自然收束增强纵深透视） */
export function canalHalfWidth(z) {
  if (z <= 0) {
    return lerp(5.65, 6.05, smooth(Math.abs(z) / 28));
  }
  if (z <= 55) {
    return lerp(5.65, 3.85, smooth(z / 55));
  }
  return lerp(3.85, 3.05, smooth((z - 55) / 60));
}

/** 主景星桥（z = 0）几何参数 */
export const HERO_BRIDGE = {
  z: 0,
  halfSpan: 7.05,
  archR: 3.30,
  archCenterY: 0.14,
  deckCrownY: 4.18,
  deckEndY: 1.72,
  depth: 2.15,
};

/** 拱桥桥面高度曲线（局部 x 坐标） */
export function stoneBridgeDeckY(localX, cfg = HERO_BRIDGE) {
  const u = clamp(Math.abs(localX) / cfg.halfSpan, 0, 1);
  return cfg.deckEndY + (cfg.deckCrownY - cfg.deckEndY) * Math.pow(Math.cos(u * Math.PI * 0.5), 1.32);
}

/** 沿运河由近及远的 5 座江南石拱桥配置（含镜头后方南桥，360° 旋转无穿帮） */
export const CANAL_BRIDGES = [
  { ...HERO_BRIDGE, id: 'hero', isHero: true },
  {
    id: 'mid1',
    isHero: false,
    z: 27.5,
    halfSpan: 5.75,
    archR: 2.58,
    archCenterY: 0.10,
    deckCrownY: 3.36,
    deckEndY: 1.46,
    depth: 1.65,
  },
  {
    id: 'mid2',
    isHero: false,
    z: 55.5,
    halfSpan: 4.85,
    archR: 2.12,
    archCenterY: 0.08,
    deckCrownY: 2.82,
    deckEndY: 1.24,
    depth: 1.35,
  },
  {
    id: 'far3',
    isHero: false,
    z: 83.5,
    halfSpan: 4.25,
    archR: 1.78,
    archCenterY: 0.06,
    deckCrownY: 2.42,
    deckEndY: 1.10,
    depth: 1.15,
  },
  {
    id: 'south',
    isHero: false,
    z: -33.5,
    halfSpan: 6.35,
    archR: 2.75,
    archCenterY: 0.10,
    deckCrownY: 3.55,
    deckEndY: 1.52,
    depth: 1.70,
  },
];

/** 主景左右双座三层飞檐琼楼位置 */
export const HERO_PAVILIONS = [
  { cx: 8.15, cz: 1.65, seed: 1.0 },
  { cx: -8.15, cz: 1.65, seed: 4.2 },
];

/** 远景四座多檐飞角古塔（错落立于绵延水乡两侧与远山坡地） */
export const DISTANT_PAGODAS = [
  { cx: 20.5, baseY: 2.15, cz: 25.5, tiers: 5, scale: 1.08, seed: 11.2 },
  { cx: -21.2, baseY: 2.05, cz: 27.5, tiers: 5, scale: 1.05, seed: 17.6 },
  { cx: 15.8, baseY: 3.55, cz: 62.5, tiers: 5, scale: 1.02, seed: 23.4 },
  { cx: -16.8, baseY: 3.70, cz: 66.0, tiers: 5, scale: 1.04, seed: 31.8 },
  { cx: 34.5, baseY: 4.65, cz: 49.0, tiers: 4, scale: 0.92, seed: 41.0 },
  { cx: -35.5, baseY: 4.85, cz: 52.0, tiers: 4, scale: 0.92, seed: 49.5 },
];

/** 主桥两侧繁花古树位置（优雅护持于双琼楼外侧，彻底不遮挡三层飞檐琼楼！） */
export const BLOSSOM_TREES = [
  { side: 1, bx: 13.45, bz: -1.10 },
  { side: -1, bx: -13.45, bz: -1.10 },
  { side: 1, bx: 11.40, bz: 6.20 },
  { side: -1, bx: -11.40, bz: 6.20 },
];

/** 轻盈飘逸的江南星桥丝带曲线（微弱点缀于水面与桥穹之上，不抢建筑主戏） */
export function jiangnanRibbonPoint(t) {
  const z = lerp(-8.5, 14.0, t);
  const cx = canalCenterX(z);
  const x = cx + Math.sin(t * Math.PI * 2.2) * 2.15 * Math.sin(t * Math.PI);
  const y = 1.15 + Math.sin(t * Math.PI) * 5.2 + t * 2.4;
  return [x, y, z];
}
