import { TAU, clamp, lerp, smooth, createParticleEmitter } from './common.js';
import {
  canalCenterX,
  canalHalfWidth,
  stoneBridgeDeckY,
  HERO_BRIDGE,
  CANAL_BRIDGES,
  HERO_PAVILIONS,
  DISTANT_PAGODAS,
  BLOSSOM_TREES,
} from '../diorama/jiangnanLayout.js';

/**
 * 江南不夜水乡 · 100% 纯星光粒子光雕盛景（彻底告别生硬实体建模，回归 galaxy-christmas-tree 梦幻粒子美学！）
 * 全景由数十万颗 HDR 星光粒子在深邃夜空中编织而成：
 * 1. 主景星桥（单孔鎏金星光拱桥 + 精致栏杆望柱 + 双排 50 盏红绸宫灯链）+ 远景 4 座星光石桥
 * 2. 左右双座三层盛唐江南飞檐星光琼楼 + 远景 6 座多檐星光古塔
 * 3. 桥头 4 株鎏金枝桠繁花古树（颗颗清晰五瓣粉樱/红梅花精灵 + 悬垂花灯）
 * 4. 绵延百米、一望无际的纯粒子江南粉墙黛瓦与马头墙古镇 + 36,000 颗万家灯火通明暖窗星海！
 * 5. 10 艘 GPU 实时穿桥航行的纯粒子乌篷船 & 二层雕花彩灯画舫（船头红灯 + 船尾金波尾迹！）
 * 6. 36 盏柔美粉金纯粒子荷花河灯 + 12 条 GPU 实时摆尾游弋的纯粒子发光锦鲤鱼灯！
 * 7. 绵延百米的星河运河金红倒影波光 + 深邃璀璨夜空星海
 */

export function buildJiangnanScene(scale, styleId = 'bridge') {
  const seed = styleId === 'lanterns' ? 202791 : styleId === 'gala' ? 202792 : 202790;
  const em = createParticleEmitter(scale, seed);
  const { rng, extra, n, add, addSegment, addHangingLantern, addSkyAtmosphere } = em;

  // 地道江南除夕星光粒子 HDR 色板（与 4 套主题和谐融合）
  const GOLD = [3.15, 2.15, 0.72];
  const GOLD_BRIGHT = [4.25, 3.25, 1.38];
  const WARM_AMBER = [3.65, 1.78, 0.45];
  const HONEY_WIN = [3.95, 2.55, 0.96];
  const MOON_WALL = [1.45, 1.72, 2.35];      // 江南夜月粉墙星尘（轻盈月白青灰，勾勒马头墙剪影！）
  const SLATE_EAVE = [1.15, 1.55, 2.55];     // 黛瓦冷月瓦棱微光
  const VERMILION = [3.55, 0.48, 0.18];      // 喜庆朱红宫灯
  const SAKURA_DEEP = [2.85, 0.58, 0.98];
  const SAKURA_ROSE = [3.32, 1.05, 1.48];
  const LOTUS_PETAL = [3.55, 1.15, 1.62];
  const LOTUS_RIM = [4.25, 2.95, 1.32];
  const KOI_BODY = [3.85, 1.25, 0.24];
  const KOI_TAIL = [4.25, 2.55, 0.65];
  const WATER_GOLD = [2.75, 1.65, 0.52];
  const WATER_RED = [2.95, 0.52, 0.22];
  const WATER_BLUE = [0.62, 1.08, 2.15];

  /** 沿折线发射清晰星光线条 */
  const addPoly = (pts, countPerSeg, style) => {
    for (let i = 0; i < pts.length - 1; i++) {
      addSegment(pts[i], pts[i + 1], countPerSeg, style);
    }
  };

  // =========================================================================
  // 1. 纯粒子主景星桥（z = 0）+ 远景四座连绵星光石拱桥（28,000 基础粒子！）
  // =========================================================================
  const buildParticleBridge = (cfg) => {
    const cx = canalCenterX(cfg.z);
    const hs = cfg.halfSpan;
    const ar = cfg.archR;
    const ay = cfg.archCenterY;
    const hd = cfg.depth * 0.5;
    const hero = cfg.isHero;
    const mult = hero ? 1.0 : cfg.z > 65 ? 0.18 : cfg.z > 40 ? 0.28 : 0.44;

    // 1a. 桥面台阶与拱腹玉石星光粒子（镂空半圆桥洞让星光船只清晰穿过！）
    const bodyCount = n(Math.round(13500 * mult));
    for (let i = 0; i < bodyCount; i++) {
      const lx = rng.between(-hs, hs);
      const lz = rng.between(-hd, hd);
      const topY = stoneBridgeDeckY(lx, cfg);
      const inArch = Math.abs(lx) < ar;
      const archY = inArch ? ay + Math.sqrt(Math.max(0, ar * ar - lx * lx)) : 0.08;
      const pick = rng.rand();

      if (pick < 0.36) {
        // 桥面横向石阶棱线
        const stepGlow = 0.72 + 0.42 * Math.pow(Math.abs(Math.sin(lx * 6.5)), 4);
        add(cx + lx, topY + rng.normal(0, 0.018), cfg.z + lz, 0, rng.between(0.45, 0.92) * stepGlow, 0.20, rng.between(0.042, 0.082), 1, {
          rgb: GOLD,
          mix: 0.78,
        });
      } else if (pick < 0.78) {
        // 前后桥身立体拱墙（精确绕开半圆桥洞！）
        const sideZ = rng.rand() < 0.5 ? -hd : hd;
        const y = rng.between(archY, topY);
        const nearRim = Math.abs(y - archY) < 0.14 || Math.abs(y - topY) < 0.12;
        add(
          cx + lx,
          y,
          cfg.z + sideZ + rng.normal(0, 0.02),
          nearRim ? 0 : 2,
          nearRim ? rng.between(1.05, 1.48) : rng.between(0.32, 0.68),
          0.20,
          nearRim ? rng.between(0.048, 0.092) : rng.between(0.038, 0.072),
          nearRim ? 2 : 1,
          { rgb: nearRim ? GOLD_BRIGHT : GOLD, mix: 0.78 }
        );
      } else if (inArch) {
        // 桥洞半圆穹顶内壁（真实 3D 拱洞深度！）
        add(cx + lx, archY + rng.normal(0, 0.02), cfg.z + lz, 0, rng.between(0.50, 0.92), 0.18, rng.between(0.042, 0.082), 1, {
          rgb: WARM_AMBER,
          mix: 0.78,
        });
      }
    }

    // 1b. 桥拱双线描金轮廓、雕花石栏、望柱与双排喜庆红灯笼链！
    for (const sideZ of [-hd, hd]) {
      const wz = cfg.z + sideZ;
      // 桥拱半圆璀璨双金弧线
      const archPts = [];
      for (let k = 0; k <= 28; k++) {
        const a = (k / 28) * Math.PI;
        archPts.push([cx + ar * Math.cos(a), ay + ar * Math.sin(a), wz]);
      }
      addPoly(archPts, n(Math.round(16 * mult)), {
        rgb: GOLD_BRIGHT,
        mix: 0.84,
        gainMin: 1.05,
        gainMax: 1.52,
        sizeMin: 0.046,
        sizeMax: 0.086,
        jitter: 0.012,
      });

      // 上下护栏扶手星光弧线
      const deckPts = [];
      const railPts = [];
      const chainPts = [];
      const railH = hero ? 0.56 : 0.40;
      const chainH = hero ? 1.24 : 0.74;
      for (let i = 0; i <= 24; i++) {
        const lx = lerp(-hs, hs, i / 24);
        const y = stoneBridgeDeckY(lx, cfg);
        deckPts.push([cx + lx, y, wz]);
        railPts.push([cx + lx, y + railH, wz]);
        chainPts.push([cx + lx, y + chainH, wz]);
      }
      addPoly(deckPts, n(Math.round(14 * mult)), { rgb: GOLD, mix: 0.80, gainMin: 0.82, gainMax: 1.22, jitter: 0.012 });
      addPoly(railPts, n(Math.round(18 * mult)), { rgb: GOLD_BRIGHT, mix: 0.84, gainMin: 0.98, gainMax: 1.42, jitter: 0.012 });
      if (hero) {
        addPoly(chainPts, n(12), { rgb: GOLD, mix: 0.82, gainMin: 0.72, gainMax: 1.12, jitter: 0.010 });
      }

      // 望柱与灯架
      const postCount = hero ? 21 : 9;
      for (let p = 0; p < postCount; p++) {
        const lx = lerp(-hs + 0.22, hs - 0.22, p / (postCount - 1));
        const y = stoneBridgeDeckY(lx, cfg);
        addSegment([cx + lx, y, wz], [cx + lx, y + railH + 0.14, wz], n(Math.round(24 * mult)), {
          rgb: GOLD_BRIGHT,
          mix: 0.82,
          gainMin: 0.88,
          gainMax: 1.32,
          jitter: 0.012,
        });
        add(cx + lx, y + railH + 0.18, wz, 4, 1.30, 0.18, hero ? 0.11 : 0.08, 11, { rgb: GOLD_BRIGHT, mix: 0.82 });
        if (hero && p % 2 === 0) {
          addSegment([cx + lx, y + railH, wz], [cx + lx, y + chainH, wz], n(14), {
            rgb: GOLD,
            mix: 0.78,
            gainMin: 0.65,
            gainMax: 1.0,
            jitter: 0.010,
          });
        }
      }

      // 桥栏悬垂喜庆红绸大宫灯（主桥双排共 50 盏！远景桥逐层递减）
      if (hero || sideZ < 0) {
        const lCount = hero ? 25 : cfg.z > 65 ? 9 : 13;
        const lScale = hero ? 0.56 : cfg.z > 65 ? 0.34 : 0.42;
        for (let k = 0; k < lCount; k++) {
          const lx = lerp(-hs + 0.28, hs - 0.28, k / (lCount - 1));
          const ly = stoneBridgeDeckY(lx, cfg) + (hero ? 1.04 : 0.68);
          addHangingLantern(cx + lx, ly, wz * (hero ? 1.02 : 1.0), lScale, n(hero ? 22 : 8), 0.05, k * 0.55 + wz);
        }
      }
    }
  };

  for (const br of CANAL_BRIDGES) {
    buildParticleBridge(br);
  }

  // =========================================================================
  // 2. 纯粒子左右双座三层飞檐琼楼 + 远景六座多檐星光古塔（38,000 基础粒子！）
  // =========================================================================
  const buildParticlePavilion = (cx, baseY, cz, tierSpecs, budgetMult = 1.0, isPagoda = false) => {
    const sides = 8;
    // 石台基座光环
    if (!isPagoda) {
      for (let i = 0; i < n(2400 * budgetMult); i++) {
        const a = rng.between(0, TAU);
        const polyR = 2.82 / Math.cos(((a % (TAU / 8)) - TAU / 16));
        const r = rng.rand() < 0.55 ? polyR * rng.between(0.96, 1.02) : polyR * Math.sqrt(rng.rand());
        const y = baseY + (rng.rand() < 0.55 ? rng.between(0.05, 1.05) : 1.05);
        add(cx + r * Math.cos(a), y, cz + r * Math.sin(a), 0, rng.between(0.42, 0.92), 0.20, rng.between(0.042, 0.082), 1, {
          rgb: GOLD,
          mix: 0.78,
        });
      }
    }

    let topPeakY = baseY + 1.0;
    tierSpecs.forEach((tier, ti) => {
      const roofBaseY = tier.y0 + tier.wallH;
      const isTop = ti === tierSpecs.length - 1;
      const topR = isTop ? 0.10 : tier.wallR * 0.76;
      const roofTopY = roofBaseY + tier.roofH;
      topPeakY = Math.max(topPeakY, roofTopY);

      // a) 八根朱金立柱、雕花回廊与温暖烛光窗格粒子填充！
      for (let s = 0; s < sides; s++) {
        const a0 = (s / sides) * TAU + Math.PI / 8;
        const a1 = ((s + 1) / sides) * TAU + Math.PI / 8;
        const p0 = [cx + tier.wallR * Math.cos(a0), tier.y0, cz + tier.wallR * Math.sin(a0)];
        const p1 = [cx + tier.wallR * Math.cos(a1), tier.y0, cz + tier.wallR * Math.sin(a1)];

        addSegment(p0, [p0[0], roofBaseY, p0[2]], n(Math.round(36 * budgetMult)), {
          rgb: GOLD_BRIGHT,
          mix: 0.80,
          gainMin: 0.82,
          gainMax: 1.28,
          jitter: 0.014,
        });
        addSegment([p0[0], tier.y0 + 0.36, p0[2]], [p1[0], tier.y0 + 0.36, p1[2]], n(Math.round(20 * budgetMult)), {
          rgb: GOLD,
          mix: 0.78,
          gainMin: 0.70,
          gainMax: 1.08,
        });
        addSegment([p0[0], roofBaseY, p0[2]], [p1[0], roofBaseY, p1[2]], n(Math.round(24 * budgetMult)), {
          rgb: GOLD_BRIGHT,
          mix: 0.82,
          gainMin: 0.88,
          gainMax: 1.32,
        });

        // 暖光雕花木格窗粒子填充（通透明亮，极具江南灯楼神韵！）
        const winDots = n(Math.round((isPagoda ? 95 : 220) * budgetMult));
        for (let w = 0; w < winDots; w++) {
          const u = rng.between(0.08, 0.92);
          const v = rng.between(0.14, 0.88);
          const wx = lerp(p0[0], p1[0], u);
          const wz = lerp(p0[2], p1[2], u);
          const wy = tier.y0 + v * tier.wallH;
          const mullion = Math.abs(Math.sin(u * Math.PI * 4)) < 0.16 || Math.abs(Math.sin(v * Math.PI * 3)) < 0.16;
          add(wx, wy, wz, mullion ? 0 : 3, mullion ? 1.15 : rng.between(0.75, 1.32), 0.16, rng.between(0.044, 0.088), mullion ? 2 : 3, {
            rgb: mullion ? GOLD_BRIGHT : HONEY_WIN,
            mix: 0.82,
          });
        }
      }

      // b) 盛唐江南八角反宇飞檐翘角屋顶（8 道高亮翘角大脊 + 精致瓦垄星光面 + 檐角红灯笼！）
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * TAU + Math.PI / 8;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        const ridgeDots = n(Math.round((isPagoda ? 44 : 95) * budgetMult));
        for (let k = 0; k < ridgeDots; k++) {
          const t = k / Math.max(1, ridgeDots);
          const r = lerp(topR, tier.eaveR * 1.15, t);
          const drop = Math.pow(t, 0.72) * tier.roofH;
          const upturn = Math.pow(Math.max(0, t - 0.52) / 0.48, 2.0) * tier.lift;
          const y = roofTopY - drop + upturn;
          add(cx + r * cosA, y, cz + r * sinA, 0, rng.between(1.12, 1.62), 0.20, rng.between(0.048, 0.092), 2, {
            rgb: GOLD_BRIGHT,
            mix: 0.84,
          });
        }

        // 飞檐翘角下悬垂红灯笼
        if (!isPagoda || s % 2 === 0) {
          const tipR = tier.eaveR * 1.10;
          const tipY = roofBaseY + tier.lift * 0.74 - 0.22;
          addHangingLantern(
            cx + tipR * cosA,
            tipY,
            cz + tipR * sinA,
            tier.lanternScale,
            n(Math.round((isPagoda ? 6 : 16) * budgetMult)),
            0.07,
            s * 0.9 + cx + ti
          );
        }
      }

      // 屋面瓦垄与飞檐下缘描金星尘
      const roofDots = n(Math.round((isPagoda ? 950 : 2800) * budgetMult));
      for (let i = 0; i < roofDots; i++) {
        const seg = rng.int(sides);
        const a0 = (seg / sides) * TAU + Math.PI / 8;
        const a1 = ((seg + 1) / sides) * TAU + Math.PI / 8;
        const edgeU = rng.rand();
        const radialT = Math.pow(rng.rand(), 0.76);
        const cornerFactor = Math.pow(Math.abs(edgeU * 2 - 1), 1.85);
        const rInner = lerp(topR, tier.eaveR * (0.94 + 0.16 * cornerFactor), radialT);
        const px = lerp(rInner * Math.cos(a0), rInner * Math.cos(a1), edgeU);
        const pz = lerp(rInner * Math.sin(a0), rInner * Math.sin(a1), edgeU);
        const drop = Math.pow(radialT, 0.74) * tier.roofH;
        const upturn = Math.pow(Math.max(0, radialT - 0.58) / 0.42, 2.0) * tier.lift * (0.28 + 0.72 * cornerFactor);
        const y = roofTopY - drop + upturn;
        const isEave = radialT > 0.93;
        const tileRib = Math.abs(Math.sin(edgeU * Math.PI * 10)) < 0.22;
        add(
          cx + px,
          y + rng.normal(0, 0.012),
          cz + pz,
          isEave ? 0 : 1,
          isEave ? rng.between(1.05, 1.48) : tileRib ? rng.between(0.56, 0.96) : rng.between(0.24, 0.52),
          0.18,
          isEave ? rng.between(0.048, 0.088) : rng.between(0.036, 0.068),
          isEave ? 2 : 1,
          { rgb: isEave ? GOLD_BRIGHT : tileRib ? GOLD : SLATE_EAVE, mix: 0.80 }
        );
      }
    });

    // 阁顶鎏金宝刹尖顶与顶部星芒
    addSegment([cx, topPeakY - 0.05, cz], [cx, topPeakY + 1.15, cz], n(Math.round(90 * budgetMult)), {
      rgb: GOLD_BRIGHT,
      mix: 0.86,
      gainMin: 1.05,
      gainMax: 1.55,
      jitter: 0.015,
    });
    add(cx, topPeakY + 1.22, cz, 4, 1.45, 0.16, isPagoda ? 0.36 : 0.32, 10, { rgb: GOLD_BRIGHT, mix: 0.86 });
  };

  // 左右双座三层主景琼楼
  for (const p of HERO_PAVILIONS) {
    buildParticlePavilion(
      p.cx,
      0.12,
      p.cz,
      [
        { y0: 1.15, wallH: 1.80, wallR: 2.02, eaveR: 3.16, roofH: 1.20, lift: 0.56, lanternScale: 0.38 },
        { y0: 3.72, wallH: 1.54, wallR: 1.56, eaveR: 2.62, roofH: 1.10, lift: 0.52, lanternScale: 0.34 },
        { y0: 6.02, wallH: 1.26, wallR: 1.14, eaveR: 2.12, roofH: 1.42, lift: 0.48, lanternScale: 0.30 },
      ],
      1.0,
      false
    );
  }

  // 远景六座飞檐多宝古塔（点亮整个江南水乡天际制高点！）
  for (const pag of DISTANT_PAGODAS) {
    const specs = [];
    let y = pag.baseY + 0.4;
    for (let ti = 0; ti < pag.tiers; ti++) {
      const t = ti / Math.max(1, pag.tiers - 1);
      const wallR = lerp(1.58, 0.78, t) * pag.scale;
      const wallH = lerp(1.58, 1.12, t) * pag.scale;
      const roofH = lerp(0.92, 1.08, t) * pag.scale;
      specs.push({
        y0: y,
        wallH,
        wallR,
        eaveR: wallR * 1.58,
        roofH,
        lift: lerp(0.40, 0.32, t) * pag.scale,
        lanternScale: 0.34,
      });
      y += wallH + roofH * 0.65;
    }
    buildParticlePavilion(pag.cx, pag.baseY, pag.cz, specs, pag.cz > 45 ? 0.56 : 0.78, true);
  }

  // =========================================================================
  // 3. 桥头外侧繁花古树（优雅点缀于琼楼外翼，粉樱清晰灵动绝不遮挡双座三层飞檐琼楼！）
  // =========================================================================
  for (const t of BLOSSOM_TREES) {
    const s = t.side;
    const isFront = t.bz < 2.0;
    const trunkPts = [
      [t.bx + s * 0.25, 0.45, t.bz],
      [t.bx - s * 0.22, 1.85, t.bz - 0.10],
      [t.bx - s * 0.68, 3.15, t.bz - 0.22],
      [t.bx - s * 1.15, 4.25, t.bz - 0.35],
    ];
    for (let k = 0; k < trunkPts.length - 1; k++) {
      addSegment(trunkPts[k], trunkPts[k + 1], n(isFront ? 260 : 140), {
        rgb: WARM_AMBER,
        mix: 0.76,
        jitter: 0.14 - k * 0.03,
        gainMin: 0.58,
        gainMax: 0.98,
        sizeMin: 0.044,
        sizeMax: 0.080,
      });
    }

    const clusters = isFront
      ? [
          { cx: t.bx - s * 1.85, cy: 3.65, cz: t.bz - 0.45, rad: 1.08 },
          { cx: t.bx - s * 1.45, cy: 4.85, cz: t.bz + 0.18, rad: 1.18 },
          { cx: t.bx - s * 0.35, cy: 5.25, cz: t.bz - 0.15, rad: 1.14 },
          { cx: t.bx + s * 0.75, cy: 4.55, cz: t.bz - 0.22, rad: 1.02 },
        ]
      : [
          { cx: t.bx - s * 1.15, cy: 4.25, cz: t.bz - 0.25, rad: 0.98 },
          { cx: t.bx + s * 0.35, cy: 4.85, cz: t.bz + 0.10, rad: 0.96 },
        ];
    for (const cl of clusters) {
      addSegment(trunkPts[2], [cl.cx, cl.cy, cl.cz], n(75), {
        rgb: GOLD,
        mix: 0.76,
        jitter: 0.04,
        gainMin: 0.50,
        gainMax: 0.86,
      });
      // 克制清雅的五瓣粉樱 SDF 精灵，枝干透空可见，绝不糊成粉墙！
      const flowerCnt = isFront ? 34 : 22;
      for (let i = 0; i < flowerCnt; i++) {
        const theta = rng.between(0, TAU);
        const phi = Math.acos(rng.between(-1, 1));
        const r = cl.rad * Math.pow(rng.rand(), 0.46);
        const px = cl.cx + r * Math.sin(phi) * Math.cos(theta) * 1.12;
        const py = cl.cy + r * Math.cos(phi) * 0.66;
        const pz = cl.cz + r * Math.sin(phi) * Math.sin(theta) * 0.92;
        add(px, py, pz, 1, rng.between(0.72, 1.08), 0.08, rng.between(0.22, 0.34), 15, {
          rgb: i % 3 === 0 ? SAKURA_DEEP : SAKURA_ROSE,
          mix: 0.90,
          anim: [8, 0.06, cl.cy + 1.0, 0],
        });
      }
      for (let i = 0; i < n(220); i++) {
        const theta = rng.between(0, TAU);
        const phi = Math.acos(rng.between(-1, 1));
        const r = cl.rad * Math.pow(rng.rand(), 0.50);
        const px = cl.cx + r * Math.sin(phi) * Math.cos(theta) * 1.15;
        const py = cl.cy + r * Math.cos(phi) * 0.68;
        const pz = cl.cz + r * Math.sin(phi) * Math.sin(theta) * 0.94;
        const pick = rng.rand();
        add(px, py, pz, pick < 0.86 ? 1 : 0, rng.between(0.32, 0.62), 0.10, rng.between(0.038, 0.072), 1, {
          rgb: pick < 0.52 ? SAKURA_DEEP : pick < 0.88 ? SAKURA_ROSE : GOLD_BRIGHT,
          mix: 0.88,
          anim: [8, 0.06, cl.cy + 1.0, 0],
        });
      }
    }
    addHangingLantern(t.bx - s * 1.55, 2.95, t.bz - 0.55, 0.46, n(14), 0.09, t.bx);
  }

  // =========================================================================
  // 4. 纯粒子一望无际江南古镇建筑群：「粉墙马头墙光雕 + 临水长廊 + 万家灯火通明！」（74,000 基础粒子！）
  // =========================================================================
  /** 以纯星光粒子优雅勾勒一栋地道江南粉墙黛瓦民居（三级马头墙轮廓 + 飞檐瓦脊 + 暖金格窗万家灯火！） */
  const addParticleJiangnanHouse = (cx, baseY, cz, w, d, h, opts = {}) => {
    const { canalSide = 0, detail = 1.0, ridgeAlongZ = true, steppedGable = true } = opts;
    const hw = w * 0.5;
    const hd = d * 0.5;
    const roofH = Math.min(2.05, (ridgeAlongZ ? w : d) * 0.34 + 0.42);
    const eaveOver = 0.34;
    const segN = Math.max(6, n(Math.round(32 * detail)));

    // a) 锐利清晰的飞檐屋脊与双坡檐口星光线（远望亦能一眼辨出层层叠叠的江南连绵屋海！）
    if (ridgeAlongZ) {
      addSegment([cx, baseY + h + roofH, cz - hd - 0.24], [cx, baseY + h + roofH, cz + hd + 0.24], segN, {
        rgb: GOLD_BRIGHT,
        mix: 0.84,
        gainMin: 1.18,
        gainMax: 1.68,
        sizeMin: 0.052,
        sizeMax: 0.096,
        jitter: 0.015,
      });
      for (const sx of [-1, 1]) {
        addSegment(
          [cx + sx * (hw + eaveOver), baseY + h - 0.04, cz - hd - 0.18],
          [cx + sx * (hw + eaveOver), baseY + h - 0.04, cz + hd + 0.18],
          segN,
          { rgb: GOLD_BRIGHT, mix: 0.82, gainMin: 0.96, gainMax: 1.45, sizeMin: 0.048, sizeMax: 0.088, jitter: 0.015 }
        );
      }
    } else {
      addSegment([cx - hw - 0.24, baseY + h + roofH, cz], [cx + hw + 0.24, baseY + h + roofH, cz], segN, {
        rgb: GOLD_BRIGHT,
        mix: 0.84,
        gainMin: 1.18,
        gainMax: 1.68,
        sizeMin: 0.052,
        sizeMax: 0.096,
        jitter: 0.015,
      });
      for (const sz of [-1, 1]) {
        addSegment(
          [cx - hw - 0.18, baseY + h - 0.04, cz + sz * (hd + eaveOver)],
          [cx + hw + 0.18, baseY + h - 0.04, cz + sz * (hd + eaveOver)],
          segN,
          { rgb: GOLD_BRIGHT, mix: 0.82, gainMin: 0.96, gainMax: 1.45, sizeMin: 0.048, sizeMax: 0.088, jitter: 0.015 }
        );
      }
    }

    // b) 标志性江南三级阶梯「马头墙」纯星光剪影！（月白鎏金阶梯轮廓，一眼辨出江南水乡！）
    if (steppedGable) {
      const span = ridgeAlongZ ? hw : hd;
      const stepPts = [
        [-span * 1.06, baseY + h + roofH * 0.22 + 0.30],
        [-span * 0.70, baseY + h + roofH * 0.22 + 0.30],
        [-span * 0.70, baseY + h + roofH * 0.64 + 0.42],
        [-span * 0.34, baseY + h + roofH * 0.64 + 0.42],
        [-span * 0.34, baseY + h + roofH + 0.54],
        [span * 0.34, baseY + h + roofH + 0.54],
        [span * 0.34, baseY + h + roofH * 0.64 + 0.42],
        [span * 0.70, baseY + h + roofH * 0.64 + 0.42],
        [span * 0.70, baseY + h + roofH * 0.22 + 0.30],
        [span * 1.06, baseY + h + roofH * 0.22 + 0.30],
      ];
      const endSign = -1;
      const worldPts = stepPts.map(([u, y]) =>
        ridgeAlongZ ? [cx + u, y, cz + endSign * hd] : [cx + endSign * hw, y, cz + u]
      );
      addPoly(worldPts, Math.max(4, n(Math.round(14 * detail))), {
        rgb: MOON_WALL,
        mix: 0.84,
        gainMin: 1.02,
        gainMax: 1.52,
        sizeMin: 0.048,
        sizeMax: 0.092,
        jitter: 0.014,
      });
      const colPts = ridgeAlongZ
        ? [
            [cx - hw, baseY, cz - hd],
            [cx + hw, baseY, cz - hd],
          ]
        : [
            [cx - hw, baseY, cz - hd],
            [cx - hw, baseY, cz + hd],
          ];
      for (const p of colPts) {
        addSegment(p, [p[0], baseY + h, p[2]], Math.max(4, n(Math.round(14 * detail))), {
          rgb: MOON_WALL,
          mix: 0.80,
          gainMin: 0.65,
          gainMax: 1.08,
          jitter: 0.016,
        });
      }
    }

    // c) 黛瓦屋顶星光瓦棱
    const roofFill = n(Math.round(180 * detail));
    for (let i = 0; i < roofFill; i++) {
      const s = rng.rand() < 0.5 ? -1 : 1;
      const t = rng.rand();
      const along = rng.between(-1, 1);
      const ry = baseY + h + roofH * (1 - t);
      const rx = ridgeAlongZ ? cx + s * t * (hw + eaveOver) : cx + along * hw;
      const rz = ridgeAlongZ ? cz + along * hd : cz + s * t * (hd + eaveOver);
      add(rx, ry, rz, 2, rng.between(0.32, 0.68), 0.16, rng.between(0.042, 0.078), 1, {
        rgb: SLATE_EAVE,
        mix: 0.80,
      });
    }

    // d) 规整炽暖的万家灯火木格窗块（每栋多扇明亮规整暖窗，远望呈现清晰的万户建筑窗阵！）
    const emitWindowPanel = (wx, wy, wz, pW, pH, alongZ, winDots) => {
      for (let i = 0; i < winDots; i++) {
        const u = rng.between(-0.5, 0.5);
        const v = rng.between(-0.5, 0.5);
        const isGrid = Math.abs(Math.sin(u * Math.PI * 6)) < 0.15 || Math.abs(Math.sin(v * Math.PI * 4)) < 0.15;
        const px = alongZ ? wx : wx + u * pW;
        const pz = alongZ ? wz + u * pW : wz;
        const py = wy + v * pH;
        add(px, py, pz, isGrid ? 0 : 3, isGrid ? rng.between(1.22, 1.68) : rng.between(0.95, 1.58), 0.15, rng.between(0.052, 0.105), 3, {
          rgb: isGrid ? GOLD_BRIGHT : HONEY_WIN,
          mix: 0.86,
        });
      }
    };

    const winBudget = Math.max(14, n(Math.round(135 * detail)));
    if (canalSide !== 0) {
      const fx = cx - canalSide * (hw + 0.05);
      for (const zOff of [-d * 0.25, d * 0.25]) {
        emitWindowPanel(fx, baseY + h * 0.72, cz + zOff, d * 0.34, h * 0.30, true, Math.round(winBudget * 0.45));
        emitWindowPanel(fx, baseY + h * 0.28, cz + zOff, d * 0.32, h * 0.28, true, Math.round(winBudget * 0.35));
      }
    }
    for (const xOff of [-w * 0.23, w * 0.23]) {
      emitWindowPanel(cx + xOff, baseY + h * 0.68, cz - hd - 0.04, w * 0.32, h * 0.30, false, Math.round(winBudget * 0.48));
      if (detail > 0.34) {
        emitWindowPanel(cx + xOff, baseY + h * 0.28, cz - hd - 0.04, w * 0.30, h * 0.26, false, Math.round(winBudget * 0.34));
      }
    }
  };

  // 4a. 近景左右两岸纯粒子「临水飞檐长廊 + 水埠石阶 + 连排商铺」（z = -20 .. -2）
  for (const side of [1, -1]) {
    // 临水长廊檐口、美人靠扶手与立柱星光线
    const railPts = [];
    const eavePts = [];
    for (let i = 0; i <= 10; i++) {
      const z = lerp(-20.5, -2.0, i / 10);
      const bankX = canalCenterX(z) + side * (canalHalfWidth(z) + 0.15);
      railPts.push([bankX, 1.48, z]);
      eavePts.push([bankX - side * 0.15, 3.45, z]);
      // 廊柱
      addSegment([bankX, 0.25, z], [bankX, 3.48, z], n(26), {
        rgb: GOLD,
        mix: 0.78,
        gainMin: 0.65,
        gainMax: 1.08,
        jitter: 0.015,
      });
      // 每间檐下悬垂一盏喜庆朱红大宫灯！
      if (i < 10) {
        const zm = lerp(-20.5, -2.0, (i + 0.5) / 10);
        const lx = canalCenterX(zm) + side * (canalHalfWidth(zm) - 0.02);
        addHangingLantern(lx, 2.98, zm, 0.56, n(20), 0.06, i * 0.75 + side * 4);
      }
    }
    addPoly(railPts, n(18), { rgb: GOLD_BRIGHT, mix: 0.80, gainMin: 0.75, gainMax: 1.18 });
    addPoly(eavePts, n(22), { rgb: GOLD_BRIGHT, mix: 0.82, gainMin: 0.90, gainMax: 1.38 });

    // 近景临水长廊后方的纯粒子江南灯火商铺与马头墙
    const shopZs = [-17.5, -13.0, -8.5, -4.4];
    shopZs.forEach((sz, idx) => {
      const bx = canalCenterX(sz) + side * (canalHalfWidth(sz) + 3.9);
      addParticleJiangnanHouse(bx, 0.85, sz, 4.2, 4.1, 3.45 + idx * 0.25, {
        canalSide: side,
        detail: 0.82,
        ridgeAlongZ: idx % 2 === 0,
        steppedGable: true,
      });
    });

    // 4b. 沿蜿蜒运河百米直抵天边（z = +5 .. +96）的连绵临水纯粒子民居与红灯长龙！
    let z = 5.4;
    let idx = 0;
    while (z < 96.0) {
      const nearBridge = CANAL_BRIDGES.some((b) => !b.isHero && Math.abs(z - b.z) < 2.2);
      const d = rng.between(3.8, 5.0);
      const hw = canalHalfWidth(z);
      if (!nearBridge) {
        const w = rng.between(3.8, 4.8);
        const h = rng.between(3.4, 5.0);
        const bx = canalCenterX(z) + side * (hw + w * 0.5 + 0.2);
        const distDetail = lerp(0.74, 0.24, smooth((z - 6) / 88));
        addParticleJiangnanHouse(bx, 0.85, z, w, d, h, {
          canalSide: side,
          detail: distDetail,
          ridgeAlongZ: idx % 3 !== 0,
          steppedGable: true,
        });
      }
      // 绵延两岸百米红花灯长龙！
      const lx = canalCenterX(z) + side * (hw + 0.15);
      const ly = 2.68 + 0.28 * Math.sin(z * 0.6);
      const lSc = lerp(0.46, 0.28, smooth(z / 96));
      if (z < 56) {
        addHangingLantern(lx, ly, z, lSc, n(8), 0.05, z * 0.4 + side);
      } else {
        add(lx, ly, z, 1, 1.25, 0.10, 0.52, 16, { rgb: VERMILION, mix: 0.88, anim: [8, 0.03, ly + 0.3, 0] });
      }
      z += d * rng.between(0.88, 0.98);
      idx++;
    }

    // 4c. 四层依山梯级绵延的纯粒子古镇屋脊与万家灯火群落（铺展至 x = ±68, z = +114！）
    const tiers = [
      { offMin: 6.2, offMax: 12.2, baseY: 1.05, zMin: 0, zMax: 102, stepZ: 5.2, det: 0.46 },
      { offMin: 13.0, offMax: 24.5, baseY: 2.25, zMin: 6, zMax: 108, stepZ: 5.8, det: 0.34 },
      { offMin: 25.5, offMax: 42.0, baseY: 3.75, zMin: 12, zMax: 112, stepZ: 6.8, det: 0.26 },
      { offMin: 43.0, offMax: 62.0, baseY: 5.40, zMin: 20, zMax: 116, stepZ: 8.2, det: 0.20 },
    ];
    tiers.forEach((tr, ti) => {
      for (let tz = tr.zMin; tz <= tr.zMax; tz += tr.stepZ) {
        const zJit = tz + rng.between(-1.1, 1.1);
        const off = rng.between(tr.offMin, tr.offMax);
        const bx = canalCenterX(zJit) + side * (canalHalfWidth(zJit) + off);
        if (DISTANT_PAGODAS.some((p) => Math.hypot(bx - p.cx, zJit - p.cz) < 4.8)) continue;
        const slopeLift = Math.max(0, (zJit - 18) * 0.048);
        addParticleJiangnanHouse(bx, tr.baseY + slopeLift, zJit, rng.between(4.2, 6.0), rng.between(3.8, 5.2), rng.between(3.5, 5.4), {
          canalSide: ti === 0 ? side : 0,
          detail: tr.det,
          ridgeAlongZ: rng.rand() < 0.55,
          steppedGable: ti <= 1,
        });
      }
    });
  }

  // 4d. 极远地平线全景绵延古城建筑轮廓 + 成排成簇的「万家灯火通明」窗灯阵！（一望无际！）
  for (let i = 0; i < 48; i++) {
    const fz = rng.between(82, 115);
    const fx = rng.between(-62, 62);
    const fy = 2.6 + (fz - 82) * 0.125 + Math.abs(fx) * 0.065;
    addParticleJiangnanHouse(fx, fy, fz, rng.between(4.8, 7.2), rng.between(4.2, 5.6), rng.between(3.8, 6.2), {
      canalSide: 0,
      detail: 0.26,
      ridgeAlongZ: i % 2 === 0,
      steppedGable: i % 2 === 0,
    });
  }

  // 2,600 座远景微缩「万家灯火」成排暖窗簇（每簇含 1 条精致微屋檐金线 + 4~7 扇成排亮灯窗口，远眺宛如真正的万户不夜古城！）
  const clusterCount = styleId === 'gala' ? 2800 : 2400;
  for (let c = 0; c < n(clusterCount); c++) {
    const u = rng.rand();
    let cx;
    let cy;
    let cz;
    if (u < 0.56) {
      const side = rng.rand() < 0.5 ? 1 : -1;
      cz = rng.between(-8, 116);
      const hw = canalHalfWidth(cz);
      const spreadOut = Math.pow(rng.rand(), 0.72) * lerp(20.0, 74.0, smooth((cz + 8) / 118));
      cx = canalCenterX(cz) + side * (hw + 1.2 + spreadOut);
      cy = 1.4 + spreadOut * 0.115 + Math.max(0, cz - 16) * 0.052 + Math.floor(rng.between(0, 3.2)) * 1.35;
    } else if (u < 0.90) {
      cz = rng.between(62, 122);
      cx = rng.between(-84, 84);
      cy = 2.0 + Math.abs(cx) * 0.072 + (cz - 62) * 0.11 + Math.floor(rng.between(0, 3.6)) * 1.25;
    } else {
      const side = rng.rand() < 0.5 ? 1 : -1;
      cz = rng.between(-40, -16);
      const spreadOut = rng.between(3.0, 34.0);
      cx = canalCenterX(cz) + side * (canalHalfWidth(cz) + spreadOut);
      cy = 1.3 + spreadOut * 0.09 + rng.between(0.4, 3.6);
    }

    const winRow = 3 + rng.int(4); // 每户横排 3~6 扇明亮窗户
    const spacing = lerp(0.42, 0.76, smooth((cz - 20) / 95));
    const distBoost = lerp(0.95, 1.55, smooth((cz - 16) / 98));
    const isRedRow = rng.rand() < 0.22;
    const baseRgb = isRedRow ? VERMILION : rng.rand() < 0.55 ? WARM_AMBER : HONEY_WIN;

    // 一排规整的暖窗光点
    for (let w = 0; w < winRow; w++) {
      const wx = cx + (w - (winRow - 1) * 0.5) * spacing;
      add(wx, cy, cz, isRedRow ? 1 : 0, rng.between(0.95, 1.62) * distBoost, 0.16, rng.between(0.11, 0.24) * lerp(0.9, 1.45, smooth((cz - 20) / 98)), 3, {
        rgb: baseRgb,
        mix: 0.88,
      });
    }
    // 窗户上方 1 排淡淡的屋脊金线点，勾勒出绵延屋瓦天际线！
    for (let r = 0; r < 3; r++) {
      const rx = cx + (r - 1) * spacing * 1.15;
      add(rx, cy + 0.68, cz, 0, rng.between(0.55, 1.05) * distBoost, 0.18, rng.between(0.08, 0.16), 2, {
        rgb: MOON_WALL,
        mix: 0.80,
      });
    }
  }

  // 远山如黛的柔和星光山脊线（极克制深蓝星尘勾勒江南远山轮廓）
  for (let i = 0; i < n(3600); i++) {
    const u = rng.rand();
    const x = lerp(-108, 108, u);
    const z = 122 - Math.pow((u - 0.5) * 2, 2) * 16.0;
    const ridgeY =
      6.5 +
      6.8 *
        (0.45 * Math.sin(u * Math.PI * 3.2 + 0.7) +
          0.35 * Math.cos(u * Math.PI * 6.8 + 1.2) +
          0.20 * Math.sin(u * Math.PI * 11.4 + 2.1) +
          0.85) *
        (0.55 + 0.45 * Math.sin(u * Math.PI));
    const y = ridgeY - Math.pow(rng.rand(), 1.8) * 3.2;
    add(x, y, z, 2, rng.between(0.18, 0.48), 0.12, rng.between(0.14, 0.34), 1, {
      rgb: WATER_BLUE,
      mix: 0.84,
    });
  }

  // =========================================================================
  // 5. 10 艘 GPU 实时穿桥航行的纯粒子江南游船（4 艘雕花彩灯画舫 + 6 艘经典乌篷船，animType = 11！）
  // =========================================================================
  const addParticleBoat = (type, z0, lane, speed, dir, sc, phase) => {
    const anim = [11, z0, lane, dir * sc];
    const emitLocal = (lx, ly, lz, role, gain, size, kind, rgb) => {
      add(lx, ly, lz, role, gain, 0.16, size, kind, { rgb, mix: 0.86, speed, phase, anim });
    };

    const isPleasure = type === 'pleasure';
    const halfL = isPleasure ? 2.05 : 1.72;
    const halfW = isPleasure ? 0.64 : 0.48;

    // 5a. 优雅上翘的鎏金星光船舷双曲线与龙骨（加倍清晰高密，一眼认出雕花画舫与乌篷船！）
    const hullPts = n(isPleasure ? 780 : 620);
    for (let i = 0; i < hullPts; i++) {
      const t = rng.between(-1, 1);
      const widthEnv = Math.pow(Math.max(0.05, 1 - t * t), 0.52);
      const sheerY = 0.26 + Math.pow(Math.abs(t), 2.3) * (isPleasure ? 0.38 : 0.34);
      const side = rng.rand() < 0.5 ? 1 : -1;
      const isRim = rng.rand() < 0.62;
      const lx = isRim ? side * halfW * widthEnv : rng.between(-1, 1) * halfW * widthEnv;
      const ly = isRim ? sheerY : rng.between(0.06, sheerY);
      const lz = t * halfL;
      emitLocal(lx, ly, lz, 0, isRim ? rng.between(1.38, 1.85) : rng.between(0.75, 1.22), isRim ? 0.072 : 0.054, isRim ? 2 : 1, isRim ? GOLD_BRIGHT : WARM_AMBER);
    }

    if (isPleasure) {
      // 5b. 雕花彩灯画舫：璀璨二层暖光画舫阁楼 + 飞檐翘角屋脊 + 6 盏大红船灯！
      for (let i = 0; i < n(860); i++) {
        const lz = rng.between(-1.12, 1.12);
        const ly = rng.between(0.32, 1.24);
        const side = rng.rand() < 0.5 ? 1 : -1;
        const onSide = rng.rand() < 0.72;
        const lx = onSide ? side * 0.52 : rng.between(-0.52, 0.52);
        const zz = onSide ? lz : rng.rand() < 0.5 ? -1.12 : 1.12;
        const isEdge = Math.abs(ly - 1.24) < 0.08 || Math.abs(ly - 0.32) < 0.08;
        emitLocal(lx, ly, zz, isEdge ? 0 : 3, isEdge ? 1.62 : rng.between(1.12, 1.65), isEdge ? 0.072 : 0.062, isEdge ? 2 : 3, isEdge ? GOLD_BRIGHT : HONEY_WIN);
      }
      for (let i = 0; i < n(440); i++) {
        const u = rng.between(-1, 1);
        const s = rng.rand() < 0.5 ? 1 : -1;
        const t = rng.rand();
        const upturn = Math.pow(Math.abs(u), 2.2) * 0.16;
        emitLocal(s * lerp(0.18, 0.76, t), lerp(1.58, 1.28, t) + upturn, u * 1.40, 0, rng.between(1.18, 1.68), 0.064, 2, t > 0.75 ? GOLD_BRIGHT : GOLD);
      }
      for (let i = 0; i < n(580); i++) {
        const lz = rng.between(-0.72, 0.72);
        const ly = rng.between(1.44, 2.04);
        const side = rng.rand() < 0.5 ? 1 : -1;
        const lx = rng.rand() < 0.7 ? side * 0.36 : rng.between(-0.36, 0.36);
        const zz = Math.abs(lx) > 0.34 ? lz : rng.rand() < 0.5 ? -0.72 : 0.72;
        emitLocal(lx, ly, zz, 3, rng.between(1.18, 1.68), 0.062, 3, HONEY_WIN);
      }
      for (let i = 0; i < n(300); i++) {
        const u = rng.between(-1, 1);
        const s = rng.rand() < 0.5 ? 1 : -1;
        const t = rng.rand();
        const upturn = Math.pow(Math.abs(u), 2.2) * 0.16;
        emitLocal(s * lerp(0.02, 0.58, t), lerp(2.40, 2.06, t) + upturn, u * 0.98, 0, rng.between(1.32, 1.82), 0.064, 2, GOLD_BRIGHT);
      }
      const lPts = [
        [0, 1.05, 2.10, 0.48],
        [0, 0.98, -2.02, 0.42],
        [-0.68, 1.18, 1.24, 0.38],
        [0.68, 1.18, 1.24, 0.38],
        [-0.68, 1.18, -1.24, 0.38],
        [0.68, 1.18, -1.24, 0.38],
      ];
      for (const [lx, ly, lz, ls] of lPts) {
        emitLocal(lx, ly, lz, 1, 1.48, ls, 16, VERMILION);
      }
    } else {
      // 5c. 经典江南乌篷船：优雅弧形半圆星光竹篷 + 船舱暖灯 + 船头双红灯笼！
      for (let i = 0; i < n(760); i++) {
        const ang = rng.between(0, Math.PI);
        const lz = rng.between(-0.84, 0.76);
        const isRib = Math.abs(Math.sin(lz * 9.5)) < 0.24 || Math.abs(ang - Math.PI * 0.5) < 0.10;
        const lx = Math.cos(ang) * 0.48;
        const ly = 0.42 + Math.sin(ang) * 0.58;
        emitLocal(lx, ly, lz, isRib ? 0 : 2, isRib ? rng.between(1.28, 1.75) : rng.between(0.62, 1.08), isRib ? 0.066 : 0.052, isRib ? 2 : 1, isRib ? GOLD_BRIGHT : MOON_WALL);
      }
      for (let i = 0; i < n(240); i++) {
        emitLocal(rng.between(-0.34, 0.34), rng.between(0.32, 0.70), rng.between(-0.68, 0.68), 3, rng.between(1.08, 1.58), 0.062, 3, HONEY_WIN);
      }
      emitLocal(-0.38, 0.82, 1.12, 1, 1.48, 0.44, 16, VERMILION);
      emitLocal(0.38, 0.82, 1.12, 1, 1.48, 0.44, 16, VERMILION);
      emitLocal(0.0, 0.92, -1.35, 1, 1.32, 0.38, 16, VERMILION);
    }

    // 5d. 船尾在水面拖曳出的 V 形鎏金碎波尾迹！
    for (let i = 0; i < n(180); i++) {
      const wt = rng.rand(); // 0=船尾, 1=尾迹远端
      const s = rng.rand() < 0.5 ? 1 : -1;
      const spread = halfW * 0.6 + wt * 1.15;
      emitLocal(s * spread + rng.normal(0, 0.08), 0.04, -halfL - wt * 2.65, 0, rng.between(0.45, 0.98) * (1 - wt * 0.72), 0.058, 0, WATER_GOLD);
    }
  };

  // 10 艘江南游船错落巡游（首帧即在近景、主星桥拱洞下与远景二三桥间呈完美构图！）
  const boatFleet = [
    ['sampan', -10.8, 1.55, 0.34, 1, 1.06, 0.4],      // 近景偏左乌篷船
    ['pleasure', -6.8, -1.45, 0.28, 1, 1.06, 1.8],    // 近景偏右二层雕花大画舫
    ['sampan', 2.2, 0.55, 0.32, -1, 0.98, 3.1],       // 正从主星桥拱洞下摇橹驶出的乌篷船！
    ['pleasure', 14.8, 0.95, 0.26, 1, 0.98, 4.5],     // 中景一桥与二桥间画舫
    ['sampan', 21.8, -0.88, 0.30, -1, 0.94, 5.2],     // 二号桥前乌篷船
    ['sampan', -16.4, -1.85, 0.32, 1, 1.02, 2.2],     // 最前景右侧乌篷船
    ['pleasure', 36.2, -0.42, 0.24, 1, 0.92, 0.9],    // 二号桥后画舫
    ['sampan', 47.8, 0.68, 0.28, -1, 0.88, 3.8],      // 三号桥前乌篷船
    ['pleasure', 59.5, -0.30, 0.24, 1, 0.86, 5.6],    // 三号桥后画舫
    ['sampan', -2.6, 2.05, 0.30, 1, 0.96, 1.2],       // 准备穿桥的近景左侧乌篷船
  ];
  for (const b of boatFleet) {
    addParticleBoat(...b);
  }

  // =========================================================================
  // 6. 36 盏纯粒子粉金水晶荷花河灯 + 12 条 GPU 实时摆尾游弋发光锦鲤鱼灯！（22,000 基础粒子！）
  // =========================================================================
  const addParticleLotus = (lx, lz, sc, budget) => {
    const layers = [
      { petals: 8, tilt: 0.44, len: 0.95 * sc, w: 0.38 * sc, yOff: 0.14 * sc },
      { petals: 10, tilt: 0.84, len: 1.32 * sc, w: 0.48 * sc, yOff: 0.06 * sc },
      { petals: 12, tilt: 1.15, len: 1.58 * sc, w: 0.54 * sc, yOff: 0.02 * sc },
    ];
    const perLayer = Math.max(12, Math.round(budget * 0.27));
    layers.forEach((layer, li) => {
      const aOff = li * (Math.PI / layer.petals);
      for (let i = 0; i < perLayer; i++) {
        const pIdx = rng.int(layer.petals);
        const a = (pIdx / layer.petals) * TAU + aOff;
        const u = Math.pow(rng.rand(), 0.72);
        const v = rng.between(-1, 1);
        const env = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.25, 0.6);
        const isRim = Math.abs(v) > 0.82 || u > 0.88;
        const rLoc = u * layer.len * Math.sin(layer.tilt) + (1 - Math.abs(v)) * 0.10 * sc * Math.sin(u * Math.PI);
        const cupY = u * layer.len * Math.cos(layer.tilt) - Math.pow(u, 2.2) * 0.24 * sc * layer.tilt + 0.12 * sc * (1 - v * v) * Math.sin(u * Math.PI);
        const lat = v * layer.w * env;
        const px = lx + rLoc * Math.cos(a) - lat * Math.sin(a);
        const pz = lz + rLoc * Math.sin(a) + lat * Math.cos(a);
        add(px, 0.05 + layer.yOff + Math.max(0.01, cupY), pz, isRim ? 0 : 1, isRim ? rng.between(1.38, 1.88) : rng.between(0.75, 1.28), 0.14, isRim ? 0.072 : 0.058, isRim ? 2 : 1, {
          rgb: isRim ? LOTUS_RIM : LOTUS_PETAL,
          mix: 0.88,
          anim: [7, 0.45, 0, 0],
        });
      }
    });
    // 荷花温暖金莲花蕊与水面同心金波涟漪
    add(lx, 0.24 * sc + 0.06, lz, 0, 0.82, 0.12, 0.72 * sc, 6, { rgb: GOLD_BRIGHT, mix: 0.84 });
    for (let i = 0; i < Math.max(10, Math.round(budget * 0.14)); i++) {
      const a = rng.between(0, TAU);
      const rr = (1.35 + rng.between(0, 0.95)) * sc;
      add(lx + rr * Math.cos(a), 0.03, lz + rr * Math.sin(a), 0, rng.between(0.42, 0.86), 0.16, 0.048, 0, {
        rgb: GOLD_BRIGHT,
        mix: 0.80,
        anim: [7, 1.0, 0, 0],
      });
    }
  };

  const lotusSpecs = [
    // 近景左右璀璨荷花灯阵
    [3.85, -13.6, 0.62, 720], [4.55, -11.2, 0.52, 520], [2.85, -12.2, 0.44, 420], [4.25, -8.6, 0.48, 460],
    [3.35, -6.2, 0.42, 380], [4.65, -4.4, 0.46, 420], [2.45, -9.4, 0.38, 340], [3.95, -15.4, 0.56, 540],
    [-3.75, -13.8, 0.62, 720], [-4.55, -11.6, 0.52, 520], [-2.85, -12.6, 0.44, 420], [-4.35, -9.0, 0.48, 460],
    [-3.45, -6.8, 0.42, 380], [-4.65, -5.0, 0.46, 420], [-2.55, -10.2, 0.38, 340], [-4.05, -15.6, 0.54, 520],
    [0.95, -14.4, 0.48, 460], [-1.05, -12.0, 0.44, 420], [1.45, -4.2, 0.40, 360], [-1.75, -3.6, 0.38, 340],
    // 穿过星桥洞漂向远景二号、三号桥的漫河荷花灯
    [0.45, 3.8, 0.44, 380], [-1.15, 6.4, 0.40, 340], [1.55, 9.6, 0.42, 340], [-0.65, 13.0, 0.40, 320],
    [2.15, 16.6, 0.40, 300], [-0.15, 20.0, 0.38, 280], [2.85, 23.0, 0.38, 280], [1.25, 31.5, 0.36, 240],
    [3.65, 36.0, 0.34, 220], [1.85, 41.2, 0.34, 220], [0.35, 46.5, 0.32, 200], [2.45, 51.0, 0.32, 200],
    [3.45, -17.2, 0.54, 480], [-3.55, -17.5, 0.54, 480], [1.85, -16.8, 0.44, 380], [-1.75, -16.5, 0.44, 380],
  ];
  for (const [lx, lz, sc, b] of lotusSpecs) {
    const wx = lx + (lz > 2 ? canalCenterX(lz) * 0.68 : 0);
    addParticleLotus(wx, lz, sc, n(b));
  }

  // 12 条 GPU 实时摆尾游弋的纯粒子发光锦鲤花灯（animType = 12！）
  const koiSpecs = [
    [3.15, -10.4, 0.95, 0.42, 1.05, 0.2],
    [3.85, -7.8, 0.72, -0.38, 0.92, 1.9],
    [-3.15, -11.6, 1.05, -0.40, 1.08, 2.7],
    [-3.65, -8.4, 0.78, 0.44, 0.94, 4.1],
    [2.15, -14.2, 0.92, 0.36, 0.98, 5.2],
    [-2.05, -13.8, 0.88, -0.38, 0.96, 1.1],
    [2.65, -4.8, 0.75, 0.46, 0.88, 3.4],
    [-2.75, -5.2, 0.78, -0.44, 0.90, 0.8],
    [1.35, 8.2, 0.95, 0.35, 0.92, 2.4],
    [-0.85, 14.5, 0.88, -0.34, 0.88, 4.8],
    [0.25, -8.6, 0.85, 0.38, 0.92, 3.9],
    [2.25, 19.5, 0.82, -0.32, 0.84, 5.5],
  ];
  for (const [rx0, rz0, orbitRx, omega, sc, phase] of koiSpecs) {
    const cx = rx0 + (rz0 > 2 ? canalCenterX(rz0) : 0);
    const pts = n(340);
    for (let i = 0; i < pts; i++) {
      const u = rng.rand(); // 0=鱼头(+0.48), 1=鱼尾梢(-0.78)
      const fwd = lerp(0.48, -0.78, u) * sc;
      let side;
      let ly;
      let isTail = u > 0.64;
      if (!isTail) {
        // 丰满流线型锦鲤躯干
        const bodyU = u / 0.64;
        const radius = Math.sin(Math.pow(bodyU, 0.75) * Math.PI) * 0.22 * sc;
        const ang = rng.between(0, TAU);
        side = Math.cos(ang) * radius;
        ly = 0.14 + Math.sin(ang) * radius * 0.72;
      } else {
        // 飘逸如纱的扇形锦鲤大尾鳍！
        const tailU = (u - 0.64) / 0.36;
        side = rng.normal(0, 0.04 * sc);
        ly = 0.14 + rng.between(-1, 1) * (0.06 + tailU * 0.26) * sc;
      }
      add(cx, ly, rz0, isTail ? 0 : 1, isTail ? rng.between(1.05, 1.55) : rng.between(1.15, 1.65), 0.14, isTail ? 0.056 : 0.062, isTail ? 2 : 3, {
        rgb: isTail ? KOI_TAIL : u < 0.22 ? GOLD_BRIGHT : KOI_BODY,
        mix: 0.88,
        speed: omega,
        phase,
        anim: [12, fwd, side, orbitRx],
      });
    }
  }

  // =========================================================================
  // 7. 绵延百米的蜿蜒镜面星河运河倒影波光粒子（animType = 7，26,000 基础粒子！）
  // =========================================================================
  for (let i = 0; i < n(26000); i++) {
    const z = rng.between(-20, 86);
    const cx = canalCenterX(z);
    const hw = canalHalfWidth(z);
    const pick = rng.rand();
    let dx;
    let rgb;
    let gain;
    if (pick < 0.44) {
      // 两岸万家灯火与红灯笼在水面的碎金绯红波光倒影
      const side = rng.rand() < 0.5 ? 1 : -1;
      dx = side * rng.between(hw * 0.56, hw * 0.98);
      rgb = rng.rand() < 0.48 ? WATER_RED : WATER_GOLD;
      gain = rng.between(0.32, 0.82);
    } else if (pick < 0.72) {
      // 主星桥与双琼楼的桥洞金色水波倒影
      dx = rng.normal(0, hw * 0.52);
      const nearBridge = Math.exp(-Math.pow((z + 2.5) / 6.5, 2)) + Math.exp(-Math.pow((z - 26.5) / 5.0, 2)) * 0.65;
      rgb = WATER_GOLD;
      gain = rng.between(0.24, 0.74) * (0.45 + 0.85 * nearBridge);
    } else {
      // 深邃河心月色星河微澜
      dx = rng.between(-hw * 0.92, hw * 0.92);
      rgb = rng.rand() < 0.65 ? WATER_BLUE : WATER_GOLD;
      gain = rng.between(0.18, 0.48);
    }
    const zFade = 1 - smooth((z - 52) / 38);
    const rippleStrip = 0.58 + 0.42 * Math.sin(z * 4.4 + dx * 0.6);
    add(cx + dx, 0.03 + rng.normal(0, 0.012), z, 0, gain * zFade * rippleStrip, 0.16, rng.between(0.044, 0.095), 0, {
      rgb,
      mix: 0.82,
      anim: [7, 1.0, 0, 0],
    });
  }

  // =========================================================================
  // 8. 深邃江南夜空璀璨星辰与温暖升腾碎金微尘
  // =========================================================================
  addSkyAtmosphere(16000, 2600, 28);

  for (let i = 0; i < n(4200); i++) {
    const r = Math.sqrt(extra.between(6.0 * 6.0, 26.0 * 26.0));
    const a = extra.between(0, TAU);
    const y = -Math.log(Math.max(1e-7, extra.rand())) * 1.65 + 2.0;
    const fade = (1 - smooth((r - 15.0) / 11.0)) * Math.exp(-y * 0.09);
    add(
      r * Math.cos(a),
      y,
      r * Math.sin(a) + 12.0,
      extra.pick([0, 2, 1]),
      fade * extra.between(0.26, 0.62),
      0.16,
      extra.between(0.06, 0.14),
      14,
      { rGen: extra, speed: extra.between(0.18, 0.48) }
    );
  }

  return em.finish();
}
