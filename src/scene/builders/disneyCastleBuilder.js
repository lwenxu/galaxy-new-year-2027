import { TAU, lerp, smooth, createParticleEmitter } from './common.js';
import { CINDERELLA_TURRETS } from '../diorama/disneyDiorama.js';

/**
 * 迪士尼星愿城堡 · 精雅流光星尘与仙尘弧线粒子层（彻底零噪点、零雪花静噪！）
 * 城堡的典雅月光象牙石墙与皇家蓝石板尖塔由 disneyDiorama 电影级着色器呈现，
 * 粒子层专注演绎真正令人惊艳的「迪士尼魔法光尘」：
 * 1. 横跨最高主尖塔上空的经典「迪士尼金色流星仙尘大弧线」（左起优雅划过主塔尖至右侧亮星！）
 * 2. 城堡 14 座修长蓝宝石尖塔檐口与尖顶的纤细钻光星尘（克制高贵，如月光下的精灵碎钻）
 * 3. 六孔月光石桥 8 盏温暖路灯柔光晕 + 拱门暖金厅光微芒
 * 4. 静谧暗夜镜湖上的细腻水平碎金水波倒影粒子 + 深空繁星点点
 */

/** 经典的迪士尼标志性金色飞星大弧线参数方程（+X=屏幕左，-X=屏幕右） */
export function disneyArcPoint(t) {
  // 从画面左侧中上 (+5.8, 7.6) 优雅腾空，最高处刚好优雅掠过主塔顶 (-0.42, 12.15)，滑向右侧星头 (-4.15, 10.75)！
  const x = lerp(5.85, -4.15, t);
  const arch = Math.sin(Math.pow(t, 0.86) * Math.PI);
  const y = lerp(7.55, 10.65, t) + arch * 3.05;
  const z = lerp(1.65, 0.55, t) + Math.sin(t * Math.PI) * 0.45;
  return [x, y, z];
}

export function buildDisneyCastleScene(scale, styleId = 'disney') {
  const seed = styleId === 'tangled' ? 202751 : styleId === 'carnival' ? 202752 : 202750;
  const em = createParticleEmitter(scale, seed);
  const { rng, extra, n, add, addSkyAtmosphere } = em;

  const GOLD_BRIGHT = [4.20, 3.15, 1.32];
  const CHAMPAGNE = [3.85, 3.25, 2.25];
  const DIAMOND_BLUE = [1.85, 2.85, 4.35];
  const ROSE_GLINT = [3.95, 1.55, 2.35];
  const WARM_LAMP = [4.25, 2.65, 0.95];

  // =========================================================================
  // 1. 迪士尼灵魂标志：优雅划过主尖塔上空的「金色流星仙尘大弧线」（26,000 基础粒子！）
  // =========================================================================
  for (let i = 0; i < n(26000); i++) {
    // 越靠近右侧流星头部 (t->1) 越紧致炽亮，左侧尾迹 (t->0) 越蓬松如金色仙尘散开！
    const t = Math.pow(rng.rand(), 0.72);
    const [ax, ay, az] = disneyArcPoint(t);
    const isCore = rng.rand() < 0.38;
    const spread = isCore
      ? lerp(0.14, 0.025, t)
      : lerp(0.68, 0.10, Math.pow(t, 0.85)) * Math.pow(rng.rand(), 0.6);
    const px = ax + rng.normal(0, spread);
    // 仙尘微微向弧线下方飘洒，模拟真实小叮当星粉重力余韵
    const py = ay + rng.normal(-spread * 0.35, spread * 0.72);
    const pz = az + rng.normal(0, spread * 0.55);

    const fadeTail = smooth(t / 0.18);
    const headBoost = 0.75 + 0.85 * Math.pow(t, 1.8);
    const isSparkStar = !isCore && rng.rand() < 0.14;
    add(
      px,
      py,
      pz,
      isSparkStar ? 4 : 0,
      fadeTail * headBoost * (isCore ? rng.between(1.05, 1.65) : rng.between(0.45, 1.15)),
      0.16,
      isSparkStar ? rng.between(0.085, 0.16) : isCore ? rng.between(0.044, 0.082) : rng.between(0.036, 0.072),
      isSparkStar ? 10 : isCore ? 2 : 1,
      {
        rgb: isCore && t > 0.72 ? [4.35, 3.85, 2.55] : isSparkStar ? CHAMPAGNE : GOLD_BRIGHT,
        mix: 0.88,
      }
    );
  }

  // =========================================================================
  // 2. 城堡 14 座蓝宝石尖塔与檐口的精雅碎钻星尘（绝不糊墙，只点缀真精灵星芒！）
  // =========================================================================
  CINDERELLA_TURRETS.forEach(([tx, tz, yBase, wallH, r, spireH, , hasMiniPinnacles], idx) => {
    const roofY = yBase + wallH;
    const coneBaseY = hasMiniPinnacles ? roofY + 0.72 : roofY + 0.06;
    const coneBaseR = hasMiniPinnacles ? r * 0.88 : r * 1.20;
    const tipY = coneBaseY + spireH;

    // 塔檐一圈璀璨的香槟金 Dream Lights 精灵串灯 + 8 道垂落冰晶星灯丝！
    const eaveDots = n(idx === 0 ? 640 : 340);
    for (let i = 0; i < eaveDots; i++) {
      const a = (i / Math.max(1, eaveDots)) * TAU + rng.normal(0, 0.012);
      const rr = coneBaseR * 1.03;
      add(tx + rr * Math.cos(a), coneBaseY + rng.normal(0, 0.018), tz + rr * Math.sin(a), 0, rng.between(0.85, 1.48), 0.16, rng.between(0.036, 0.068), 2, {
        rgb: GOLD_BRIGHT,
        mix: 0.86,
      });
    }

    // 沿着蓝宝石尖塔 8 道优雅凹曲斜脊垂挂的 Dream Lights 冰晶星光链（秩序华贵，绝非杂乱噪点！）
    const ribCount = idx < 4 ? 8 : 6;
    const dotsPerRib = n(idx === 0 ? 110 : 62);
    for (let rib = 0; rib < ribCount; rib++) {
      const a = (rib / ribCount) * TAU;
      for (let k = 0; k < dotsPerRib; k++) {
        const u = k / Math.max(1, dotsPerRib);
        const rr = coneBaseR * Math.pow(1 - u, 1.40) + 0.025;
        const isStar = k % 7 === 0;
        add(
          tx + rr * Math.cos(a),
          coneBaseY + u * spireH,
          tz + rr * Math.sin(a),
          isStar ? 4 : 2,
          isStar ? rng.between(1.05, 1.62) : rng.between(0.45, 0.96),
          0.14,
          isStar ? rng.between(0.052, 0.095) : rng.between(0.028, 0.052),
          isStar ? 10 : 2,
          { rgb: isStar ? GOLD_BRIGHT : DIAMOND_BLUE, mix: 0.86 }
        );
      }
    }

    // 塔身顶部石廊一圈细密暖金挂灯 + 塔身少量垂落冰晶星灯点
    const galleryDots = n(idx === 0 ? 320 : 150);
    for (let i = 0; i < galleryDots; i++) {
      const a = (i / Math.max(1, galleryDots)) * TAU;
      const rr = r * 1.16;
      add(tx + rr * Math.cos(a), roofY + 0.05, tz + rr * Math.sin(a), 0, rng.between(0.75, 1.32), 0.16, rng.between(0.034, 0.062), 2, {
        rgb: CHAMPAGNE,
        mix: 0.84,
      });
    }

    // 每个尖塔宝针顶端一颗温润小星芒
    const finialH = hasMiniPinnacles ? 0.72 : 0.46;
    add(tx, tipY + finialH, tz, 4, idx === 0 ? 1.55 : 1.18, 0.14, idx === 0 ? 0.24 : 0.16, 10, {
      rgb: GOLD_BRIGHT,
      mix: 0.88,
    });
  });

  // 城堡前山花尖顶与暖金尖拱大门的 Dream Lights 璀璨星灯轮廓
  for (let i = 0; i < n(420); i++) {
    const u = rng.rand();
    const side = rng.rand() < 0.5 ? 1 : -1;
    add(side * (1 - u) * 1.0, 3.86 + u * 2.42, -1.60, 0, rng.between(0.88, 1.52), 0.16, rng.between(0.038, 0.072), 2, {
      rgb: GOLD_BRIGHT,
      mix: 0.86,
    });
  }
  add(0, 1.65, -1.48, 0, 0.96, 0.14, 0.98, 6, { rgb: WARM_LAMP, mix: 0.88 });

  // =========================================================================
  // 3. 六孔月光石桥 8 盏温暖路灯星珠 + 6 座拱券垂坠香槟金星灯串！
  // =========================================================================
  const halfSpan = 13.6;
  const deckY = 1.02;
  const bridgeZ = -2.28;
  const archCenters = [9.2, 5.6, 2.0, -2.0, -5.6, -9.2];
  for (const ax of archCenters) {
    const dots = n(220);
    for (let i = 0; i < dots; i++) {
      const a = (i / Math.max(1, dots)) * Math.PI;
      const r = 1.21;
      add(ax + r * Math.cos(a), r * Math.sin(a) + 0.02, bridgeZ - 0.50, 0, rng.between(0.68, 1.28), 0.16, rng.between(0.034, 0.062), 2, {
        rgb: GOLD_BRIGHT,
        mix: 0.86,
      });
    }
  }
  const lampXs = [-10.8, -7.4, -3.8, -1.25, 1.25, 3.8, 7.4, 10.8];
  for (const lx of lampXs) {
    const ly = deckY + 0.06 - 0.22 * Math.pow(lx / halfSpan, 2) + 0.62;
    add(lx, ly, bridgeZ - 0.42, 0, 1.65, 0.12, 0.30, 11, { rgb: WARM_LAMP, mix: 0.88 });
    add(lx, ly, bridgeZ - 0.42, 4, 1.35, 0.12, 0.18, 10, { rgb: CHAMPAGNE, mix: 0.88 });
  }

  // =========================================================================
  // 4. 静谧暗夜镜湖柔光水波倒影粒子（轻轻映衬城堡、拱桥路灯与漫天烟花，animType = 7！）
  // =========================================================================
  for (let i = 0; i < n(15000); i++) {
    const pick = rng.rand();
    let rx;
    let rz;
    let rgb;
    let gain;
    if (pick < 0.34) {
      // 中央暖金城门与高塔柔和竖向水波倒影
      rx = rng.normal(0, 1.35);
      rz = rng.between(-10.5, -2.6);
      rgb = Math.abs(rx) < 0.75 ? WARM_LAMP : CHAMPAGNE;
      gain = rng.between(0.24, 0.68) * smooth((rz + 11.2) / 8.0);
    } else if (pick < 0.62) {
      // 8 盏石桥路灯的精致水柱倒影
      const lx = lampXs[rng.int(lampXs.length)];
      rx = lx + rng.normal(0, 0.16);
      rz = rng.between(-5.8, -2.5);
      rgb = WARM_LAMP;
      gain = rng.between(0.32, 0.78) * smooth((rz + 6.2) / 3.5);
    } else {
      // 两侧辽阔镜湖上的烟花彩光与孔明灯微涟漪
      rx = rng.between(-13.5, 13.5);
      rz = rng.between(-11.5, -2.5);
      const rEdge = smooth(1 - Math.abs(rx) / 14.5);
      rgb = rng.rand() < 0.48 ? GOLD_BRIGHT : rng.rand() < 0.78 ? ROSE_GLINT : DIAMOND_BLUE;
      gain = rng.between(0.16, 0.48) * rEdge;
    }
    add(rx, 0.03 + rng.normal(0, 0.01), rz, 0, gain, 0.16, rng.between(0.042, 0.095), 0, {
      rgb,
      mix: 0.80,
      anim: [7, 1.0, 0, 0],
    });
  }

  // =========================================================================
  // 5. 深邃皇家夜空繁星点点与柔和魔法星尘
  // =========================================================================
  addSkyAtmosphere(18000, 2600, 24);

  for (let i = 0; i < n(4800); i++) {
    const r = Math.sqrt(extra.between(5.5 * 5.5, 19.0 * 19.0));
    const a = extra.between(0, TAU);
    const y = -Math.log(Math.max(1e-7, extra.rand())) * 1.45 + 1.2;
    const fade = (1 - smooth((r - 11.0) / 9.0)) * Math.exp(-y * 0.10);
    add(r * Math.cos(a), y, r * Math.sin(a), extra.pick([0, 2, 1]), fade * extra.between(0.28, 0.68), 0.16, extra.between(0.06, 0.14), 14, {
      rGen: extra,
      speed: extra.between(0.20, 0.55),
    });
  }

  return em.finish();
}
