import { TAU, clamp, smooth, lerp, createParticleEmitter } from './common.js';

/**
 * 方案 C · 盛世祈年星穹 · 万象更新大典
 * 组合：#04 盛世天坛祈年殿（核心） + 三层汉白玉祈谷坛 + 丹陛御道双牌楼 + 双龙瑞鹤祥云 + 四角打铁花 + 两侧红梅宫灯
 */
export function buildTempleScene(qualityScale) {
  const em = createParticleEmitter(qualityScale, 202703);
  const { rng, extra, n, add, addSegment, addRing, addHangingLantern, addFountain, addSkyAtmosphere } = em;

  // 配色常量（皇家天坛蓝金 × 汉白玉 × 朱红宫柱 × 红梅翠金斗拱）
  const GOLD = [3.35, 2.38, 0.82];
  const GOLD_BRIGHT = [4.30, 3.35, 1.48];
  const WHITE_JADE = [3.45, 3.28, 2.95];
  const MARBLE_WARM = [3.15, 2.86, 2.35];
  const ROYAL_BLUE = [0.58, 1.45, 3.95];
  const ROYAL_BLUE_HI = [1.22, 2.35, 4.35];
  const DOUGONG_TEAL = [0.85, 2.85, 2.45];
  const CRIMSON = [3.35, 0.42, 0.28];
  const WARM_HALL = [4.05, 2.25, 0.78];
  const PLUM_PINK = [3.68, 0.92, 1.48];
  const PLUM_LIGHT = [3.85, 1.98, 2.25];
  const CRANE_WHITE = [3.95, 3.85, 3.65];

  // =========================================================================
  // 1. 皇家蓝金星穹旋涡底座（42,000 基础粒子）
  // =========================================================================
  for (let i = 0; i < n(28000); i++) {
    const r = Math.sqrt(rng.between(5.8 * 5.8, 16.6 * 16.6));
    const a = rng.between(0, TAU);
    const edge = smooth((r - 10.6) / 6.2);
    const spiralWave = Math.pow(0.5 + 0.5 * Math.sin(r * 2.1 - a * 3.0), 2.4);
    const isGoldStream = spiralWave > 0.48;
    add(
      r * Math.cos(a),
      rng.normal(0.02, 0.03),
      r * Math.sin(a),
      isGoldStream ? 0 : 3,
      rng.between(0.32, 0.92) * (1 - edge) * (0.55 + 0.85 * spiralWave),
      0.16,
      rng.between(0.048, 0.102),
      0,
      {
        rgb: isGoldStream ? GOLD : ROYAL_BLUE,
        mix: 0.78,
      }
    );
  }
  for (let i = 0; i < n(14000); i++) {
    const arm = i % 4;
    const r = rng.between(6.2, 15.8);
    const a = (arm * Math.PI) / 2 + r * 0.38 + rng.normal(0, 0.12);
    const fade = 1 - smooth((r - 10.5) / 5.5);
    add(r * Math.cos(a), rng.normal(0.04, 0.025), r * Math.sin(a), arm % 2 === 0 ? 0 : 2, rng.between(0.45, 1.02) * fade, 0.18, rng.between(0.052, 0.108), 0, {
      rgb: arm % 2 === 0 ? GOLD_BRIGHT : ROYAL_BLUE_HI,
      mix: 0.78,
    });
  }

  // =========================================================================
  // 2. 三层汉白玉祈谷坛 + 四向台阶 + 前景鎏金丹陛御道 + 双牌楼（58,000 基础粒子）
  // =========================================================================
  const altarTiers = [
    { r: 7.15, y0: 0.18, y1: 0.92, posts: 48 },
    { r: 5.80, y0: 0.92, y1: 1.66, posts: 40 },
    { r: 4.50, y0: 1.66, y1: 2.42, posts: 32 },
  ];

  // 四向台阶缺口角度：-Z(-π/2 正前御道), +Z(+π/2), +X(0), -X(π)
  const isStairGap = (a, tierR) => {
    const halfGap = 1.12 / tierR;
    const cardinals = [-Math.PI / 2, Math.PI / 2, 0, Math.PI, -Math.PI];
    for (const c of cardinals) {
      let d = Math.abs(a - c);
      if (d > Math.PI) d = TAU - d;
      if (d < halfGap) return true;
    }
    return false;
  };

  altarTiers.forEach((tier, ti) => {
    // a) 汉白玉圆柱台壁 + 顶面铺石
    const wallPts = n(5400 - ti * 600);
    for (let i = 0; i < wallPts; i++) {
      const a = rng.between(-Math.PI, Math.PI);
      const isDeck = rng.rand() < 0.34;
      if (!isDeck && isStairGap(a, tier.r)) continue;
      const r = isDeck ? rng.between(ti < 2 ? altarTiers[ti + 1].r : 3.2, tier.r) : tier.r + rng.normal(0, 0.018);
      const y = isDeck ? tier.y1 + rng.normal(0, 0.016) : rng.between(tier.y0, tier.y1);
      const isEdge = !isDeck && (y > tier.y1 - 0.07 || y < tier.y0 + 0.06);
      add(r * Math.cos(a), y, r * Math.sin(a), isEdge ? 0 : 2, isEdge ? 1.15 : rng.between(0.45, 0.85), 0.14, isEdge ? 0.068 : rng.between(0.042, 0.076), isEdge ? 2 : 1, {
        rgb: isEdge ? WHITE_JADE : MARBLE_WARM,
        mix: 0.78,
      });
    }

    // b) 汉白玉精雕护栏（上扶手、下寻杖、望柱立柱 —— 提亮汉白玉三层同心圆台辨识度）
    const railH = 0.48;
    for (let i = 0; i < n(3400 - ti * 300); i++) {
      const a = rng.between(-Math.PI, Math.PI);
      if (isStairGap(a, tier.r)) continue;
      const y = tier.y1 + (i % 2 === 0 ? railH : railH * 0.42) + rng.normal(0, 0.012);
      add(tier.r * Math.cos(a), y, tier.r * Math.sin(a), 2, rng.between(1.12, 1.62), 0.14, rng.between(0.052, 0.092), 2, {
        rgb: WHITE_JADE,
        mix: 0.84,
      });
    }
    for (let p = 0; p < tier.posts; p++) {
      const a = -Math.PI + (p / tier.posts) * TAU;
      if (isStairGap(a, tier.r)) continue;
      const px = tier.r * Math.cos(a);
      const pz = tier.r * Math.sin(a);
      addSegment([px, tier.y1, pz], [px, tier.y1 + railH + 0.16, pz], n(18), {
        rgb: WHITE_JADE,
        mix: 0.84,
        gainMin: 1.12,
        gainMax: 1.58,
        jitter: 0.01,
      });
    }
  });

  // c) 正前丹陛御道大台阶 (-Z) + 其余三向仪式石阶
  const buildStairway = (dirAngle, isMainFront) => {
    const cosD = Math.cos(dirAngle);
    const sinD = Math.sin(dirAngle);
    const rx = -sinD;
    const rz = cosD;
    const halfW = isMainFront ? 1.18 : 0.92;
    const steps = 18;
    const pts = isMainFront ? n(8200) : n(2400);

    for (let i = 0; i < pts; i++) {
      const u = rng.rand(); // 0=外底(r=7.55), 1=顶坛(r=4.25)
      const r = lerp(7.75, 4.35, u);
      const stepY = 0.18 + Math.floor(u * steps) / steps * 2.24;
      const lat = rng.between(-halfW, halfW);
      const isDanbiCore = isMainFront && Math.abs(lat) < 0.44;
      const isRail = Math.abs(lat) > halfW - 0.12;
      const y = isRail ? stepY + rng.between(0.05, 0.56) : stepY + rng.normal(0, 0.015);
      add(r * cosD + lat * rx, y, r * sinD + lat * rz, isDanbiCore ? 0 : 2, isDanbiCore ? rng.between(1.05, 1.55) : isRail ? 1.12 : rng.between(0.52, 0.95), 0.15, isDanbiCore ? 0.072 : 0.056, isDanbiCore || isRail ? 2 : 1, {
        rgb: isDanbiCore ? GOLD_BRIGHT : WHITE_JADE,
        mix: 0.82,
      });
    }
  };
  buildStairway(-Math.PI / 2, true); // 正前发光丹陛御道 (-Z)
  buildStairway(Math.PI / 2, false);
  buildStairway(0, false);
  buildStairway(Math.PI, false);

  // 御道向前延伸的星光神路与汉白玉栏杆 (z = -7.8 .. -11.4)
  for (let i = 0; i < n(4200); i++) {
    const z = rng.between(-11.4, -7.7);
    const x = rng.between(-1.45, 1.45);
    const isRail = Math.abs(x) > 1.28;
    const isCarpet = Math.abs(x) < 0.58;
    const y = isRail ? rng.between(0.08, 0.62) : 0.06;
    add(x, y, z, isCarpet ? 0 : 2, isRail ? 1.08 : isCarpet ? 0.95 : 0.45, 0.16, rng.between(0.048, 0.086), isRail || isCarpet ? 2 : 1, {
      rgb: isCarpet ? GOLD_BRIGHT : WHITE_JADE,
      mix: 0.80,
    });
  }

  // d) 前景左右对称双座鎏金牌楼（气派仪仗，双飞檐金顶 + 朱红立柱 + 暖红宫灯）
  const buildPailou = (px, pz, yaw) => {
    const cY = Math.cos(yaw);
    const sY = Math.sin(yaw);
    const toW = (lx, ly, lz) => [px + lx * cY - lz * sY, ly, pz + lx * sY + lz * cY];

    // 四根醒目朱红鎏金柱
    for (const cx of [-1.52, -0.54, 0.54, 1.52]) {
      const h = Math.abs(cx) < 0.9 ? 3.15 : 2.55;
      addSegment(toW(cx, 0.16, 0), toW(cx, h, 0), n(165), { rgb: CRIMSON, mix: 0.84, gainMin: 1.15, gainMax: 1.65, jitter: 0.025 });
    }
    // 鎏金横枋与华表匾额
    addSegment(toW(-1.62, 2.35, 0), toW(1.62, 2.35, 0), n(190), { rgb: GOLD_BRIGHT, mix: 0.86, gainMin: 1.25, gainMax: 1.72 });
    addSegment(toW(-0.68, 2.95, 0), toW(0.68, 2.95, 0), n(130), { rgb: GOLD_BRIGHT, mix: 0.86, gainMin: 1.28, gainMax: 1.75 });

    // 主楼屋顶 + 双侧翼飞檐顶
    const roofs = [
      { cx: 0, w: 1.88, y0: 3.02, h: 0.72 },
      { cx: -1.16, w: 1.18, y0: 2.48, h: 0.54 },
      { cx: 1.16, w: 1.18, y0: 2.48, h: 0.54 },
    ];
    for (const rf of roofs) {
      for (let i = 0; i < n(1150); i++) {
        const u = rng.between(-1, 1);
        const v = rng.rand();
        const side = rng.rand() < 0.5 ? 1 : -1;
        const x = rf.cx + u * rf.w * (0.86 + 0.22 * v);
        const z = side * v * 0.52;
        const upturn = Math.pow(Math.abs(u), 2.3) * 0.30 * v;
        const y = rf.y0 + rf.h * (1 - v) + upturn;
        const [wx, wy, wz] = toW(x, y, z);
        add(wx, wy, wz, 0, rng.between(1.08, 1.62), 0.16, rng.between(0.050, 0.092), 2, { rgb: GOLD_BRIGHT, mix: 0.86 });
      }
    }
    const [l1x, l1y, l1z] = toW(-1.08, 1.88, -0.06);
    const [l2x, l2y, l2z] = toW(1.08, 1.88, -0.06);
    addHangingLantern(l1x, l1y, l1z, 0.48, n(150), 0.08, px);
    addHangingLantern(l2x, l2y, l2z, 0.48, n(150), 0.08, px + 1.5);
  };
  buildPailou(4.25, -6.45, 0.26);
  buildPailou(-4.25, -6.45, -0.26);

  // =========================================================================
  // 3. 中心主体：天坛祈年殿（三重蓝琉璃攒尖圆顶 + 翠金斗拱 + 朱红大殿，86,000 基础粒子）
  // =========================================================================
  // 3a. 底层朱红大殿立柱与透光雕花格扇门 (y = 2.42..4.48, R = 3.22)
  const hallR = 3.22;
  for (let i = 0; i < n(16500); i++) {
    const a = rng.between(0, TAU);
    const v = rng.rand();
    const y = 2.42 + v * 2.02;
    const pillarMod = Math.abs(Math.sin(a * 6)); // 12 根朱红金柱
    const isPillar = pillarMod > 0.92;
    const isLattice = !isPillar && v > 0.12 && v < 0.84;
    const isTopFrieze = v >= 0.84;

    if (isTopFrieze) {
      // 殿檐下翠青鎏金彩画斗拱带
      add(hallR * 1.03 * Math.cos(a), y, hallR * 1.03 * Math.sin(a), 0, rng.between(0.82, 1.25), 0.15, 0.058, 2, {
        rgb: Math.sin(a * 24) > 0 ? DOUGONG_TEAL : GOLD_BRIGHT,
        mix: 0.82,
      });
    } else if (isPillar) {
      add(hallR * Math.cos(a), y, hallR * Math.sin(a), 1, rng.between(0.95, 1.38), 0.12, 0.068, 2, {
        rgb: CRIMSON,
        mix: 0.82,
      });
    } else {
      const grid = Math.abs(Math.sin(a * 24)) < 0.18 || Math.abs(Math.sin(v * Math.PI * 6)) < 0.16;
      const r = hallR * (grid ? 0.99 : 0.94);
      add(r * Math.cos(a), y, r * Math.sin(a), grid ? 0 : 3, grid ? 1.05 : rng.between(0.58, 1.15), 0.12, rng.between(0.044, 0.082), grid ? 2 : 3, {
        rgb: grid ? GOLD : isLattice ? WARM_HALL : CRIMSON,
        mix: 0.80,
      });
    }
  }

  // 3b. 标志性三重皇家蓝琉璃攒尖圆顶（清晰鎏金檐口分隔 + 翠青斗拱层间，层次一目了然！）
  const roofTiers = [
    { y0: 4.32, h: 1.18, rBot: 4.48, rTop: 3.04, friezeH: 0.62, friezeR: 2.98, budget: n(21000), isTop: false },
    { y0: 6.02, h: 1.12, rBot: 3.68, rTop: 2.32, friezeH: 0.58, friezeR: 2.26, budget: n(18000), isTop: false },
    { y0: 7.56, h: 1.72, rBot: 2.94, rTop: 0.24, friezeH: 0, friezeR: 0, budget: n(22500), isTop: true },
  ];

  roofTiers.forEach((tier, ti) => {
    const tileCount = 48 - ti * 8;
    // 每一重檐口底部额外铺设一圈超高亮鎏金檐线，令三重飞檐清晰分层
    addRing(0, tier.y0 + 0.05, 0, tier.rBot + 0.03, n(1400), {
      rgb: GOLD_BRIGHT,
      mix: 0.88,
      gainMin: 1.28,
      gainMax: 1.75,
      sizeMin: 0.056,
      sizeMax: 0.098,
    });
    for (let i = 0; i < tier.budget; i++) {
      const a = rng.between(0, TAU);
      const u = Math.pow(rng.rand(), 0.78);
      const curveR = lerp(tier.rBot, tier.rTop, Math.pow(u, 0.86));
      const sag = Math.sin(u * Math.PI) * (tier.isTop ? 0.16 : 0.11);
      const r = curveR - sag * 0.45 + rng.normal(0, 0.015);
      const y = tier.y0 + Math.pow(u, 0.92) * tier.h - sag * 0.35 + (u < 0.08 ? 0.06 * (1 - u / 0.08) : 0);

      const isEaveRim = u < 0.075;
      const isTileRib = Math.abs(Math.sin(a * tileCount * 0.5)) > 0.90;
      const isTopCollar = tier.isTop && u > 0.91;
      add(
        r * Math.cos(a),
        y,
        r * Math.sin(a),
        isEaveRim || isTopCollar ? 0 : 3,
        isEaveRim || isTopCollar ? rng.between(1.22, 1.65) : isTileRib ? rng.between(0.92, 1.38) : rng.between(0.48, 0.88),
        0.10,
        isEaveRim || isTopCollar ? 0.080 : rng.between(0.045, 0.084),
        isEaveRim || isTopCollar ? 2 : 1,
        {
          rgb: isEaveRim || isTopCollar ? GOLD_BRIGHT : isTileRib ? ROYAL_BLUE_HI : ROYAL_BLUE,
          mix: 0.86,
        }
      );
    }

    if (tier.friezeH > 0) {
      for (let i = 0; i < n(3400); i++) {
        const a = rng.between(0, TAU);
        const v = rng.rand();
        const y = tier.y0 + tier.h * 0.88 + v * tier.friezeH;
        const isGold = v > 0.80 || v < 0.18 || Math.abs(Math.sin(a * 16)) > 0.84;
        add(tier.friezeR * Math.cos(a), y, tier.friezeR * Math.sin(a), isGold ? 0 : 2, isGold ? 1.28 : 1.05, 0.12, 0.062, 2, {
          rgb: isGold ? GOLD_BRIGHT : DOUGONG_TEAL,
          mix: 0.84,
        });
      }
    }
  });

  // 3c. 正前「祈年殿」鎏金竖匾（二三重檐之间正前方）
  for (let i = 0; i < n(950); i++) {
    const u = rng.between(-0.38, 0.38);
    const v = rng.between(-0.50, 0.50);
    const isFrame = Math.abs(u) > 0.28 || Math.abs(v) > 0.38;
    add(u, 7.36 + v, -2.42, isFrame ? 0 : 3, isFrame ? 1.72 : 1.05, 0.1, isFrame ? 0.078 : 0.056, 2, {
      rgb: isFrame ? GOLD_BRIGHT : ROYAL_BLUE_HI,
      mix: 0.88,
    });
  }

  // 3d. 殿顶鎏金宝顶（y = 9.20..9.95）
  for (let i = 0; i < n(2200); i++) {
    const u = rng.rand();
    const a = rng.between(0, TAU);
    const r = (u < 0.42 ? 0.36 * Math.sin((u / 0.42) * Math.PI) + 0.12 : 0.28 * Math.sin(((u - 0.42) / 0.58) * Math.PI) + 0.04) + rng.normal(0, 0.012);
    add(r * Math.cos(a), 9.20 + u * 0.78, r * Math.sin(a), 0, rng.between(1.25, 1.72), 0.18, rng.between(0.054, 0.098), 2, {
      rgb: GOLD_BRIGHT,
      mix: 0.86,
    });
  }

  // =========================================================================
  // 4. 双条横向大 S 盘旋华夏神龙 + 祥云彩带（与 templeDiorama 曲线 100% 同步！）
  // =========================================================================
  for (let d = 0; d < 2; d++) {
    const side = d === 0 ? 1 : -1;
    const dragonSpine = (s) => [
      side * (lerp(6.95, 4.10, s) + 1.15 * Math.sin(s * Math.PI * 2.55) - Math.pow(s, 3.0) * 0.65),
      lerp(3.85, 7.85, Math.pow(s, 0.90)) + 0.72 * Math.sin(s * Math.PI * 2.25),
      lerp(-0.85, 0.65, s) + 0.95 * Math.cos(s * Math.PI * 2.2),
    ];

    const dragonPts = n(13200);
    for (let i = 0; i < dragonPts; i++) {
      const s = rng.rand();
      const [sx, sy, sz] = dragonSpine(s);
      const bodyRad = s > 0.88
        ? lerp(0.28, 0.42, (s - 0.88) / 0.12) * (1 - Math.pow((s - 0.94) / 0.08, 2) * 0.32)
        : 0.08 + 0.21 * Math.sin(Math.pow(s, 0.65) * Math.PI * 0.92);

      const phi = rng.between(0, TAU);
      const isCrest = Math.sin(phi) > 0.70;
      const isBelly = Math.sin(phi) < -0.45;
      const offsetX = bodyRad * Math.cos(phi);
      const offsetY = bodyRad * Math.sin(phi) * (isCrest ? 1.52 : 1.0);
      const offsetZ = rng.normal(0, bodyRad * 0.55);

      const rgb = s > 0.90 ? GOLD_BRIGHT : isCrest ? GOLD_BRIGHT : isBelly ? CRIMSON : GOLD;
      add(sx + offsetX, sy + offsetY, sz + offsetZ, isBelly ? 1 : 0, s > 0.88 || isCrest ? rng.between(1.12, 1.58) : rng.between(0.68, 1.18), 0.15, s > 0.90 ? 0.080 : rng.between(0.046, 0.084), isCrest || s > 0.90 ? 2 : 1, {
        rgb,
        mix: 0.84,
        speed: 0.035,
        anim: [6, s * TAU, 0.20, 0],
      });
    }

    // 龙头吻部与双角（指向殿心）
    const [hx, hy, hz] = dragonSpine(1.0);
    for (const hSide of [-1, 1]) {
      addSegment([hx, hy + 0.15, hz], [hx + side * 0.68, hy + 0.78, hz + hSide * 0.30], n(75), {
        rgb: GOLD_BRIGHT,
        mix: 0.88,
        speed: 0.035,
        anim: [6, TAU, 0.20, 0],
      });
    }
    addSegment([hx, hy + 0.04, hz], [hx - side * 0.74, hy + 0.06, hz - 0.14], n(95), {
      rgb: GOLD_BRIGHT,
      mix: 0.88,
      speed: 0.035,
      anim: [6, TAU, 0.20, 0],
      jitter: 0.08,
    });

    // 伴随龙身的 5 朵鎏金红祥云涡旋
    for (let c = 0; c < 5; c++) {
      const cs = 0.14 + c * 0.18;
      const [bx, by, bz] = dragonSpine(cs);
      for (let i = 0; i < n(780); i++) {
        const u = rng.rand();
        const swirlA = u * TAU * 1.85;
        const sr = u * 0.74;
        const cx = bx + side * (0.42 + sr * Math.cos(swirlA));
        const cz = bz + 0.12 + sr * Math.sin(swirlA) * 0.35;
        const py = by - 0.24 + sr * Math.sin(swirlA) * 0.58;
        add(cx, py, cz, c % 2 === 0 ? 0 : 1, rng.between(0.65, 1.18) * (1 - u * 0.35), 0.16, rng.between(0.046, 0.088), 1, {
          rgb: c % 2 === 0 ? GOLD_BRIGHT : CRIMSON,
          mix: 0.78,
          speed: 0.035,
          anim: [6, cs * TAU, 0.16, 0],
        });
      }
    }
  }

  // =========================================================================
  // 5. 殿顶双瑞鹤振翅翱翔（与 templeDiorama 轨道 100% 同步！）
  // =========================================================================
  for (let cr = 0; cr < 2; cr++) {
    const angle = cr === 0 ? -Math.PI * 0.26 : -Math.PI * 0.74;
    const orbitR = 2.95 + cr * 0.45;
    const cy = 8.85 + cr * 0.30;
    const cx = orbitR * Math.cos(angle);
    const cz = orbitR * Math.sin(angle);
    const tx = -Math.sin(angle);
    const tz = Math.cos(angle);
    const rx = Math.cos(angle);
    const rz = Math.sin(angle);
    const cPhase = cr * Math.PI;

    for (let i = 0; i < n(4000); i++) {
      const part = rng.rand();
      let fwd = 0;
      let wingSpan = 0;
      let up = 0;
      if (part < 0.28) {
        // 纤长鹤身、长颈与尖喙 + 尾羽
        const u = rng.between(-0.62, 0.88);
        fwd = u;
        up = u > 0.35 ? (u - 0.35) * 0.38 : Math.sin((u + 0.62) * 2.1) * 0.08;
        wingSpan = rng.normal(0, 0.065 * (1 - Math.abs(u) * 0.6));
      } else {
        // 宽阔舒展的白鹤双翼（翼展 1.45）
        const side = rng.rand() < 0.5 ? 1 : -1;
        const spanT = Math.pow(rng.rand(), 0.62);
        wingSpan = side * (0.08 + spanT * 1.15);
        const chord = (1 - spanT * 0.68) * 0.42;
        fwd = rng.between(-chord * 0.72, chord * 0.28) - spanT * 0.22;
        up = Math.sin(spanT * Math.PI * 0.75) * 0.16 + rng.normal(0, 0.02);
      }
      const isWingTip = Math.abs(wingSpan) > 0.92;
      add(
        cx + tx * fwd + rx * wingSpan,
        cy + up,
        cz + tz * fwd + rz * wingSpan,
        isWingTip ? 0 : 2,
        isWingTip ? 1.38 : rng.between(0.88, 1.38),
        0.12,
        rng.between(0.048, 0.088),
        isWingTip ? 2 : 1,
        {
          rgb: isWingTip ? GOLD_BRIGHT : CRANE_WHITE,
          mix: 0.86,
          speed: 0.22,
          anim: [6, cPhase, 0.25, wingSpan], // wingSpan != 0 => 瑞鹤振翅模式
        }
      );
    }
  }

  // =========================================================================
  // 6. 祈谷坛四周对称非遗打铁花金雨（5 节连贯流光火弧，animType = 1，26,000 基础粒子）
  // =========================================================================
  addFountain(7.45, 0.48, -3.45, n(9200), { spreadR: 4.55, minVy: 5.8, maxVy: 9.2, speedMin: 0.32, speedMax: 0.56 });
  addFountain(-7.45, 0.48, -3.45, n(9200), { spreadR: 4.55, minVy: 5.8, maxVy: 9.2, speedMin: 0.32, speedMax: 0.56 });
  addFountain(7.15, 0.48, 3.85, n(4000), { spreadR: 3.65, minVy: 5.0, maxVy: 7.8, speedMin: 0.32, speedMax: 0.54 });
  addFountain(-7.15, 0.48, 3.85, n(4000), { spreadR: 3.65, minVy: 5.0, maxVy: 7.8, speedMin: 0.32, speedMax: 0.54 });

  // =========================================================================
  // 7. 两侧探出红梅报春枝桠 + 悬垂流苏宫灯（24,000 基础粒子）
  // =========================================================================
  const buildPlumFrame = (side) => {
    const startX = side * 12.8;
    const startZ = -1.6;
    const boughs = [
      [
        [startX, 3.2, startZ],
        [startX - side * 2.1, 4.4, startZ - 0.5],
        [startX - side * 4.1, 5.4, startZ - 0.8],
      ],
      [
        [startX - side * 0.4, 2.5, startZ - 0.4],
        [startX - side * 2.3, 3.2, startZ - 1.1],
        [startX - side * 3.7, 3.85, startZ - 1.4],
      ],
      [
        [startX - side * 1.4, 4.1, startZ - 0.3],
        [startX - side * 2.8, 5.9, startZ - 0.3],
      ],
    ];

    for (const bough of boughs) {
      for (let s = 0; s < bough.length - 1; s++) {
        addSegment(bough[s], bough[s + 1], n(480), {
          rgb: GOLD,
          mix: 0.72,
          jitter: 0.055,
          gainMin: 0.65,
          gainMax: 1.05,
          anim: [8, 0.06, 6.2, 0],
        });
        // 沿梅枝疏密有致点缀盛开红梅五瓣花朵（颗颗清晰分明，绝不叠成白棉花团！）
        const PLUM_CRIMSON = [2.85, 0.36, 0.64];
        const PLUM_ROSE = [2.95, 0.74, 1.02];
        const blossomCount = 13;
        for (let b = 0; b < blossomCount; b++) {
          const t = (b + rng.between(0.12, 0.88)) / blossomCount;
          const bx = lerp(bough[s][0], bough[s + 1][0], t) + rng.normal(0, 0.42);
          const by = lerp(bough[s][1], bough[s + 1][1], t) + rng.normal(0, 0.34);
          const bz = lerp(bough[s][2], bough[s + 1][2], t) + rng.normal(0, 0.22);
          add(bx, by, bz, 1, rng.between(0.76, 1.12), 0.08, rng.between(0.24, 0.38), 15, {
            rgb: b % 2 === 0 ? PLUM_CRIMSON : PLUM_ROSE,
            mix: 0.88,
            anim: [8, 0.08, 6.2, 0],
          });
          // 伴随的细碎绯红星尘花瓣（克制通透，不糊成白团）
          for (let p = 0; p < n(20); p++) {
            const pa = rng.between(0, TAU);
            const pr = rng.between(0.08, 0.34);
            add(bx + pr * Math.cos(pa), by + pr * Math.sin(pa), bz + rng.normal(0, 0.06), 1, rng.between(0.38, 0.78), 0.08, rng.between(0.042, 0.078), 1, {
              rgb: p % 4 === 0 ? GOLD_BRIGHT : PLUM_CRIMSON,
              mix: 0.86,
              anim: [8, 0.08, 6.2, 0],
            });
          }
        }
      }
    }

    // 红梅枝下各挂两盏暖红流苏宫灯
    addHangingLantern(startX - side * 2.15, 2.95, startZ - 0.9, 0.58, n(210), 0.11, side * 1.4);
    addHangingLantern(startX - side * 3.45, 3.25, startZ - 1.3, 0.48, n(170), 0.10, side * 2.6);
  };
  buildPlumFrame(1);
  buildPlumFrame(-1);

  // 外围星尘过渡
  for (let i = 0; i < n(4500); i++) {
    const r = Math.sqrt(extra.between(7.5 * 7.5, 21.0 * 21.0));
    const a = extra.between(0, TAU);
    const y = -Math.log(Math.max(1e-7, extra.rand())) + 0.08;
    const fade = (1 - smooth((r - 10.5) / 11.5)) * Math.exp(-y * 0.13);
    add(r * Math.cos(a), y, r * Math.sin(a), extra.pick([0, 2, 1]), fade * extra.between(0.35, 0.80), 0.15, extra.between(0.08, 0.18), 14, {
      rGen: extra,
      speed: extra.between(0.2, 0.62),
    });
  }

  // =========================================================================
  // 8. 星空与升腾金箔星尘
  // =========================================================================
  addSkyAtmosphere(13500, 2800, 56);

  return em.finish();
}
