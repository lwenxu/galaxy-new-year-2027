import { TAU, clamp, smooth, lerp, createParticleEmitter } from './common.js';

/**
 * 方案 A · 星桥花树 · 千灯莲影盛唐夜
 * 组合：#03 千灯古桥（主体） + #01 盛唐双飞檐琼楼 + #06 繁花古树与打铁花 + #12 琉璃金莲与蝶舞星河
 */
export function buildBridgeScene(qualityScale) {
  const em = createParticleEmitter(qualityScale, 202701);
  const { rng, extra, n, add, addSegment, addHangingLantern, addFountain, addSkyAtmosphere } = em;

  // 配色常量（HDR 线性空间，配合 22~28% 主题色调融合）
  const GOLD = [3.25, 2.28, 0.82];
  const GOLD_BRIGHT = [4.15, 3.25, 1.48];
  const JADE_GOLD = [3.45, 2.88, 1.72];
  const WARM_AMBER = [3.35, 1.82, 0.56];
  const VERMILION = [3.35, 0.44, 0.28];
  const BLOSSOM_PINK = [3.55, 1.52, 1.92];
  const BLOSSOM_SOFT = [3.75, 2.38, 2.55];
  const LOTUS_PETAL = [3.65, 1.45, 1.98];
  const LOTUS_RIM = [4.25, 3.05, 1.55];
  const WATER_GOLD = [2.65, 1.82, 0.72];
  const WATER_INDIGO = [0.68, 1.18, 2.25];

  // 拱桥数学曲线：X ∈ [-6.4, 6.4], 桥面中心高度最高 4.45
  const BRIDGE_HALF_SPAN = 6.35;
  const BRIDGE_HALF_W = 1.22;
  const bridgeDeckY = (x) => {
    const u = clamp(Math.abs(x) / BRIDGE_HALF_SPAN, 0, 1);
    return 0.78 + 3.68 * Math.pow(Math.cos(u * Math.PI * 0.5), 1.38);
  };
  const bridgeVaultY = (x) => {
    const u = clamp(Math.abs(x) / 4.85, 0, 1);
    if (u >= 1) return 0.25;
    return 0.28 + 3.45 * Math.pow(Math.cos(u * Math.PI * 0.5), 1.12);
  };

  // =========================================================================
  // 1. 星河水面、倒影与莲花涟漪（52,000 基础粒子）
  // =========================================================================
  for (let i = 0; i < n(34000); i++) {
    const r = Math.sqrt(rng.between(1.2, 16.5 * 16.5));
    const a = rng.between(0, TAU);
    const x = r * Math.cos(a) * 1.12;
    const z = r * Math.sin(a) * 0.88;
    const edge = smooth((Math.hypot(x * 0.88, z) - 10.2) / 6.2);

    // 在桥下与双楼倒影区增强鎏金水面反光
    const underBridge = Math.exp(-Math.pow(z * 0.24, 2)) * Math.exp(-Math.pow(x * 0.14, 2));
    const underPavilions =
      (Math.exp(-Math.pow((Math.abs(x) - 8.2) * 0.36, 2)) * Math.exp(-Math.pow((z + 1.8) * 0.22, 2))) * 0.95;
    const refl = clamp(underBridge * 0.85 + underPavilions * 0.9, 0, 1);
    const waveStrip = 0.55 + 0.45 * Math.sin(z * 3.8 + x * 0.4);

    const rgb = rng.rand() < 0.28 + refl * 0.58 ? WATER_GOLD : WATER_INDIGO;
    const gain = rng.between(0.22, 0.68) * (1 - edge) * (0.65 + 0.95 * refl * waveStrip);
    add(x, rng.normal(0.02, 0.025), z, rng.pick([0, 1, 2], [0.55, 0.25, 0.20]), gain, 0.22, rng.between(0.044, 0.095), 0, {
      rgb,
      mix: 0.68,
      anim: [7, 0.85, 0, 0],
    });
  }

  // 水面主桥倒影金弧 + 双楼水面纵波金影
  for (let i = 0; i < n(12000); i++) {
    if (i % 3 !== 0) {
      // 桥拱金色倒影（沿 -Z 前景水面荡开）
      const x = rng.between(-6.2, 6.2);
      const archH = bridgeDeckY(x);
      const z = -1.6 - archH * rng.between(0.45, 1.32) + rng.normal(0, 0.22);
      const ripple = 0.65 + 0.35 * Math.sin(z * 5.2 + x * 0.6);
      add(x + rng.normal(0, 0.08), 0.03, z, 0, rng.between(0.32, 0.78) * ripple, 0.25, rng.between(0.052, 0.105), 0, {
        rgb: rng.rand() < 0.78 ? WATER_GOLD : WARM_AMBER,
        mix: 0.72,
        anim: [7, 1.0, 0, 0],
      });
    } else {
      // 双楼在水面的垂向摇曳金辉
      const side = rng.rand() < 0.5 ? -1 : 1;
      const x = side * rng.between(5.8, 10.6) + rng.normal(0, 0.25);
      const z = rng.between(-7.8, -0.8);
      const falloff = 1 - smooth((Math.abs(z + 3.2) - 1.5) / 4.2);
      add(x, 0.03, z, 0, rng.between(0.28, 0.72) * falloff, 0.22, rng.between(0.05, 0.102), 0, {
        rgb: rng.rand() < 0.75 ? WARM_AMBER : VERMILION,
        mix: 0.72,
        anim: [7, 1.0, 0, 0],
      });
    }
  }

  // 外围轻柔星海余韵点缀
  for (let i = 0; i < n(6000); i++) {
    const r = Math.sqrt(extra.between(4.5 * 4.5, 17.5 * 17.5));
    const a = extra.between(0, TAU);
    const fade = 1 - smooth((r - 11.2) / 6.5);
    add(r * Math.cos(a), extra.between(0.04, 0.14), r * Math.sin(a), 4, extra.between(0.55, 1.05) * fade, 0.2, extra.between(0.09, 0.19), 13, {
      rGen: extra,
      rgb: GOLD_BRIGHT,
      mix: 0.45,
      anim: [7, 0.5, 0, 0],
    });
  }

  // =========================================================================
  // 2. 中景主体：千灯鎏金星河玉桥（68,000 基础粒子）
  // =========================================================================
  // 2a. 桥面阶梯与鎏金玉石桥拱腹面
  for (let i = 0; i < n(28000); i++) {
    const x = rng.between(-BRIDGE_HALF_SPAN, BRIDGE_HALF_SPAN);
    const z = rng.between(-BRIDGE_HALF_W, BRIDGE_HALF_W);
    const topY = bridgeDeckY(x);
    const botY = bridgeVaultY(x);
    const pick = rng.rand();

    if (pick < 0.44) {
      // 桥面台阶（细腻的横向石阶棱线）
      const stepPhase = Math.abs(Math.sin(x * 7.5));
      const stepBoost = 0.78 + 0.35 * Math.pow(stepPhase, 4);
      add(x, topY + rng.normal(0, 0.02), z, 0, rng.between(0.55, 1.02) * stepBoost, 0.2, rng.between(0.044, 0.086), 1, {
        rgb: JADE_GOLD,
        mix: 0.70,
      });
    } else if (pick < 0.76) {
      // 桥身正面与背面玉石拱壁
      const sideZ = rng.rand() < 0.5 ? -BRIDGE_HALF_W : BRIDGE_HALF_W;
      const y = rng.between(botY, topY);
      const isArchRim = Math.abs(y - botY) < 0.14 || Math.abs(y - topY) < 0.12;
      add(
        x,
        y,
        sideZ + rng.normal(0, 0.024),
        isArchRim ? 0 : 2,
        isArchRim ? rng.between(1.02, 1.42) : rng.between(0.45, 0.85),
        0.22,
        isArchRim ? rng.between(0.052, 0.095) : rng.between(0.042, 0.078),
        isArchRim ? 2 : 1,
        {
          rgb: isArchRim ? GOLD_BRIGHT : GOLD,
          mix: 0.74,
        }
      );
    } else {
      // 桥洞底部半圆穹顶内壁（立体 3D 厚度！）
      add(x, botY + rng.normal(0, 0.024), z, 2, rng.between(0.52, 0.94), 0.2, rng.between(0.044, 0.085), 1, {
        rgb: WARM_AMBER,
        mix: 0.72,
      });
    }
  }

  // 2b. 桥拱内外两条超高亮双鎏金轮廓线 + 双侧精雕栏杆与望柱
  for (const sideZ of [-BRIDGE_HALF_W, BRIDGE_HALF_W]) {
    // 上下栏杆纵梁 + 拱券描金亮线
    for (let i = 0; i < n(4800); i++) {
      const x = rng.between(-BRIDGE_HALF_SPAN, BRIDGE_HALF_SPAN);
      const deck = bridgeDeckY(x);
      const vault = bridgeVaultY(x);
      const lineKind = i % 4;
      const y =
        lineKind === 0
          ? deck + 0.56 // 顶部扶手
          : lineKind === 1
            ? deck + 0.26 // 中腰花格
            : lineKind === 2
              ? deck + 0.02 // 桥面边沿
              : vault - 0.02; // 拱券下缘
      add(x, y + rng.normal(0, 0.015), sideZ + rng.normal(0, 0.015), 0, rng.between(0.95, 1.38), 0.25, rng.between(0.048, 0.088), 2, {
        rgb: lineKind === 0 || lineKind === 3 ? GOLD_BRIGHT : GOLD,
        mix: 0.78,
      });
    }

    // 25 根立体望柱（栏杆立柱）
    const postCount = 25;
    for (let p = 0; p < postCount; p++) {
      const x = lerp(-BRIDGE_HALF_SPAN + 0.18, BRIDGE_HALF_SPAN - 0.18, p / (postCount - 1));
      const deck = bridgeDeckY(x);
      addSegment([x, deck, sideZ], [x, deck + 0.68, sideZ], n(36), {
        rgb: GOLD_BRIGHT,
        mix: 0.76,
        gainMin: 0.85,
        gainMax: 1.25,
        jitter: 0.014,
      });
      // 望柱顶莲花宝珠
      add(x, deck + 0.72, sideZ, 4, 1.35, 0.2, 0.12, 11, { rgb: GOLD_BRIGHT, mix: 0.75 });
    }

    // 2c. 桥栏两侧高挑金弧灯杆 + 悬挂 13 盏暖红宫灯（前后共 26 盏千灯玉桥！）
    const lanternCount = 13;
    for (let k = 0; k < lanternCount; k++) {
      const u = (k + 0.5) / lanternCount;
      const x = lerp(-5.95, 5.95, u);
      const deck = bridgeDeckY(x);
      const poleTopY = deck + 1.48;
      // 挑灯金柱
      addSegment([x, deck + 0.56, sideZ], [x, poleTopY, sideZ], n(24), {
        rgb: GOLD,
        mix: 0.74,
        gainMin: 0.78,
        gainMax: 1.12,
        jitter: 0.012,
      });
      // 连贯的灯链弧线
      if (k < lanternCount - 1) {
        const nextX = lerp(-5.95, 5.95, (k + 1.5) / lanternCount);
        const nextTopY = bridgeDeckY(nextX) + 1.48;
        for (let s = 0; s < n(18); s++) {
          const t = s / Math.max(1, n(18));
          const sx = lerp(x, nextX, t);
          const sag = Math.sin(t * Math.PI) * 0.16;
          const sy = lerp(poleTopY, nextTopY, t) - sag;
          add(sx, sy, sideZ, 0, 0.92, 0.2, 0.048, 2, { rgb: GOLD_BRIGHT, mix: 0.76 });
        }
      }
      // 醒目暖红发光宫灯
      addHangingLantern(x, poleTopY - 0.34, sideZ * 1.06, 0.56, n(175), 0.06, k * 0.7 + sideZ);
    }
  }

  // 2d. 左右桥墩石台（扎根星河水面）
  for (const sideX of [-5.25, 5.25]) {
    for (let i = 0; i < n(2800); i++) {
      const lx = rng.between(-1.15, 1.15);
      const lz = rng.between(-1.55, 1.55);
      const ly = rng.between(0.06, 1.08);
      const isEdge = Math.abs(lx) > 1.02 || Math.abs(lz) > 1.42 || ly > 0.98;
      add(sideX + lx, ly, lz, isEdge ? 0 : 2, isEdge ? 1.05 : 0.48, 0.2, rng.between(0.045, 0.088), isEdge ? 2 : 1, {
        rgb: isEdge ? GOLD_BRIGHT : JADE_GOLD,
        mix: 0.72,
      });
    }
  }

  // =========================================================================
  // 3. 左右对称双座 · 三层盛唐飞檐琼楼（76,000 基础粒子，每座 38,000）
  // =========================================================================
  const buildTangPavilion = (cx, cz) => {
    // 台基（八角石台 y = 0.22..1.18）
    for (let i = 0; i < n(4200); i++) {
      const a = rng.between(0, TAU);
      const polyR = 3.15 / Math.cos(((a % (TAU / 8)) - TAU / 16));
      const isRim = rng.rand() < 0.48;
      const r = isRim ? polyR * rng.between(0.96, 1.02) : polyR * Math.sqrt(rng.rand());
      const y = isRim ? rng.between(0.24, 1.16) : 1.14 + rng.normal(0, 0.02);
      add(cx + r * Math.cos(a), y, cz + r * Math.sin(a), isRim ? 0 : 2, isRim ? 0.92 : 0.48, 0.2, rng.between(0.046, 0.086), isRim ? 2 : 1, {
        rgb: isRim ? GOLD : JADE_GOLD,
        mix: 0.74,
      });
    }

    // 三层楼阁（檐口逐层收束，飞檐翘角极具盛唐气势）
    const tiers = [
      { y0: 1.18, wallH: 1.72, wallR: 2.18, eaveR: 3.35, roofH: 1.25, lift: 0.56, lanternScale: 0.38 },
      { y0: 3.72, wallH: 1.52, wallR: 1.66, eaveR: 2.75, roofH: 1.12, lift: 0.52, lanternScale: 0.34 },
      { y0: 5.98, wallH: 1.28, wallR: 1.18, eaveR: 2.22, roofH: 1.55, lift: 0.50, lanternScale: 0.30 },
    ];

    tiers.forEach((tier, ti) => {
      const sides = 8;
      const roofBaseY = tier.y0 + tier.wallH;
      const isTop = ti === tiers.length - 1;

      // a) 8 根朱金柱 + 暖光雕花木窗（透出盛唐夜宴暖光）
      for (let s = 0; s < sides; s++) {
        const a0 = (s / sides) * TAU + Math.PI / 8;
        const a1 = ((s + 1) / sides) * TAU + Math.PI / 8;
        const p0 = [cx + tier.wallR * Math.cos(a0), tier.y0, cz + tier.wallR * Math.sin(a0)];
        const p0Top = [p0[0], roofBaseY, p0[2]];
        // 立柱
        addSegment(p0, p0Top, n(64), {
          rgb: GOLD_BRIGHT,
          mix: 0.76,
          gainMin: 0.88,
          gainMax: 1.28,
          jitter: 0.014,
        });
        // 檐下横梁与阳台围栏
        const p1 = [cx + tier.wallR * Math.cos(a1), tier.y0, cz + tier.wallR * Math.sin(a1)];
        addSegment([p0[0], tier.y0 + 0.42, p0[2]], [p1[0], tier.y0 + 0.42, p1[2]], n(36), {
          rgb: GOLD,
          mix: 0.74,
          gainMin: 0.78,
          gainMax: 1.15,
        });
        addSegment(p0Top, [p1[0], roofBaseY, p1[2]], n(44), {
          rgb: GOLD_BRIGHT,
          mix: 0.78,
          gainMin: 0.92,
          gainMax: 1.32,
        });

        // 雕花窗格暖光填充（加强盛唐琼楼内部烛光暖辉，让双楼华灯璀璨夺目）
        for (let w = 0; w < n(390); w++) {
          const u = rng.between(0.08, 0.92);
          const v = rng.between(0.12, 0.88);
          const wx = lerp(p0[0], p1[0], u);
          const wz = lerp(p0[2], p1[2], u);
          const wy = tier.y0 + v * tier.wallH;
          const mullion = Math.abs(Math.sin(u * Math.PI * 4)) < 0.16 || Math.abs(Math.sin(v * Math.PI * 3)) < 0.16;
          add(wx, wy, wz, mullion ? 0 : 3, mullion ? 1.18 : rng.between(0.78, 1.38), 0.15, rng.between(0.048, 0.092), mullion ? 2 : 3, {
            rgb: mullion ? GOLD_BRIGHT : WARM_AMBER,
            mix: 0.78,
          });
        }
      }

      // b) 盛唐八角飞檐翘角屋顶（8 道大脊翘起 + 瓦垄曲面）
      const topR = isTop ? 0.12 : tier.wallR * 0.76;
      const roofTopY = roofBaseY + tier.roofH;

      // 8 道主飞檐翼角垂脊（高亮度、明显向上反翘！）
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * TAU + Math.PI / 8;
        const cosA = Math.cos(a);
        const sinA = Math.sin(a);
        for (let k = 0; k < n(155); k++) {
          const t = k / Math.max(1, n(155)); // 0 = 屋脊顶, 1 = 飞檐翘角尖端
          const r = lerp(topR, tier.eaveR * 1.14, t);
          // 经典中式凹曲反宇 + 檐端上翘曲线
          const drop = Math.pow(t, 0.72) * tier.roofH;
          const upturn = Math.pow(Math.max(0, t - 0.54) / 0.46, 2.1) * tier.lift;
          const y = roofTopY - drop + upturn;
          add(
            cx + r * cosA + rng.normal(0, 0.015),
            y + rng.normal(0, 0.014),
            cz + r * sinA + rng.normal(0, 0.015),
            0,
            rng.between(1.22, 1.68),
            0.22,
            rng.between(0.054, 0.102),
            2,
            { rgb: GOLD_BRIGHT, mix: 0.82 }
          );
        }

        // 每个翘角下方悬垂一盏精致小红灯笼
        const tipR = tier.eaveR * 1.09;
        const tipY = roofBaseY + tier.lift * 0.78 - 0.24;
        addHangingLantern(cx + tipR * cosA, tipY, cz + tipR * sinA, tier.lanternScale * 1.15, n(68), 0.09, s * 0.9 + cx);
      }

      // 屋面瓦垄与飞檐下缘描金弧线
      for (let i = 0; i < n(4800); i++) {
        const seg = rng.int(sides);
        const a0 = (seg / sides) * TAU + Math.PI / 8;
        const a1 = ((seg + 1) / sides) * TAU + Math.PI / 8;
        const edgeU = rng.rand(); // 沿两个翘角之间的插值
        const radialT = Math.pow(rng.rand(), 0.76); // 0=顶, 1=檐口
        const cornerFactor = Math.pow(Math.abs(edgeU * 2 - 1), 1.8); // 靠近八角脊处更外扩、更上翘
        const rInner = lerp(topR, tier.eaveR * (0.94 + 0.16 * cornerFactor), radialT);

        // 沿直边线性插值保证八角屋檐直边折面利落
        const px0 = rInner * Math.cos(a0);
        const pz0 = rInner * Math.sin(a0);
        const px1 = rInner * Math.cos(a1);
        const pz1 = rInner * Math.sin(a1);
        const px = lerp(px0, px1, edgeU);
        const pz = lerp(pz0, pz1, edgeU);

        const drop = Math.pow(radialT, 0.76) * tier.roofH;
        const upturn = Math.pow(Math.max(0, radialT - 0.60) / 0.40, 2.0) * tier.lift * (0.28 + 0.72 * cornerFactor);
        const y = roofTopY - drop + upturn;

        const isEaveRim = radialT > 0.94;
        const tileRib = Math.abs(Math.sin(edgeU * Math.PI * 10)) < 0.22;
        add(
          cx + px,
          y + rng.normal(0, 0.014),
          cz + pz,
          isEaveRim ? 0 : 1,
          isEaveRim ? rng.between(1.05, 1.42) : tileRib ? rng.between(0.62, 1.02) : rng.between(0.32, 0.62),
          0.22,
          isEaveRim ? rng.between(0.052, 0.092) : rng.between(0.040, 0.074),
          isEaveRim ? 2 : 1,
          { rgb: isEaveRim ? GOLD_BRIGHT : tileRib ? GOLD : WARM_AMBER, mix: 0.76 }
        );
      }
    });

    // 阁顶鎏金宝刹尖顶 (y = 8.75..9.85)
    for (let i = 0; i < n(1200); i++) {
      const u = rng.rand();
      const a = rng.between(0, TAU);
      const r = (u < 0.35 ? 0.26 * Math.sin((u / 0.35) * Math.PI) + 0.08 : 0.14 * (1 - u)) + rng.normal(0, 0.01);
      add(cx + r * Math.cos(a), 8.72 + u * 1.15, cz + r * Math.sin(a), 0, rng.between(1.05, 1.48), 0.25, rng.between(0.048, 0.088), 2, {
        rgb: GOLD_BRIGHT,
        mix: 0.82,
      });
    }
    add(cx, 9.88, cz, 4, 1.4, 0.2, 0.42, 10, { rgb: GOLD_BRIGHT, mix: 0.80 });
  };

  buildTangPavilion(8.25, 1.25); // 左侧盛唐琼楼
  buildTangPavilion(-8.25, 1.25); // 右侧盛唐琼楼

  // =========================================================================
  // 4. 外侧双株 · 繁花流光古树（32,000 基础粒子，左右各 16,000）
  // =========================================================================
  const buildBlossomTree = (side) => {
    const baseX = side * 12.95;
    const baseZ = -0.65;
    // 主干向画面内侧优雅探出
    const trunkPts = [
      [baseX, 0.25, baseZ],
      [baseX - side * 0.45, 1.65, baseZ + 0.1],
      [baseX - side * 0.95, 3.15, baseZ - 0.15],
      [baseX - side * 1.65, 4.35, baseZ - 0.25],
    ];
    for (let s = 0; s < trunkPts.length - 1; s++) {
      const thick = 0.26 - s * 0.055;
      addSegment(trunkPts[s], trunkPts[s + 1], n(780), {
        rgb: WARM_AMBER,
        mix: 0.72,
        jitter: thick,
        gainMin: 0.58,
        gainMax: 0.98,
        sizeMin: 0.046,
        sizeMax: 0.088,
      });
    }

    // 7 团错落有致、彼此留白的樱桃花簇（枝干在花团间清晰透出，颗颗五瓣粉樱清晰绝不叠爆成白团！）
    const branchSpecs = [
      { end: [baseX - side * 3.35, 4.05, baseZ - 0.85], rad: 1.05 },
      { end: [baseX - side * 3.45, 5.25, baseZ - 0.68], rad: 1.18 },
      { end: [baseX - side * 2.45, 6.25, baseZ + 0.35], rad: 1.15 },
      { end: [baseX - side * 0.80, 6.50, baseZ - 0.32], rad: 1.18 },
      { end: [baseX + side * 0.72, 5.35, baseZ + 0.18], rad: 1.08 },
      { end: [baseX - side * 1.95, 4.75, baseZ + 0.95], rad: 0.98 },
      { end: [baseX + side * 0.98, 3.85, baseZ - 0.35], rad: 0.95 },
    ];

    const SAKURA_DEEP = [2.65, 0.56, 0.92];
    const SAKURA_ROSE = [3.05, 0.92, 1.32];

    for (const br of branchSpecs) {
      addSegment(trunkPts[2], br.end, n(180), {
        rgb: GOLD,
        mix: 0.72,
        jitter: 0.05,
        gainMin: 0.52,
        gainMax: 0.88,
      });
      // 每簇 ~42 朵清晰分明的五瓣樱花 SDF 精灵（绝不叠成白棉团！）+ 轻盈飘浮粉金花尘
      const spriteCount = 42;
      for (let s = 0; s < spriteCount; s++) {
        const theta = rng.between(0, TAU);
        const phi = Math.acos(rng.between(-1, 1));
        const r = br.rad * Math.pow(rng.rand(), 0.42);
        const bx = br.end[0] + r * Math.sin(phi) * Math.cos(theta) * 1.12;
        const by = br.end[1] + r * Math.cos(phi) * 0.68;
        const bz = br.end[2] + r * Math.sin(phi) * Math.sin(theta) * 0.88;
        add(bx, by, bz, 1, rng.between(0.68, 1.08), 0.08, rng.between(0.22, 0.36), 15, {
          rgb: s % 3 === 0 ? SAKURA_DEEP : SAKURA_ROSE,
          mix: 0.88,
          anim: [8, 0.07, br.end[1] + 1.2, 0],
        });
      }
      for (let i = 0; i < n(820); i++) {
        const theta = rng.between(0, TAU);
        const phi = Math.acos(rng.between(-1, 1));
        const r = br.rad * Math.pow(rng.rand(), 0.48);
        const bx = br.end[0] + r * Math.sin(phi) * Math.cos(theta) * 1.16;
        const by = br.end[1] + r * Math.cos(phi) * 0.70;
        const bz = br.end[2] + r * Math.sin(phi) * Math.sin(theta) * 0.90;
        const pick = rng.rand();
        const rgb = pick < 0.55 ? SAKURA_DEEP : pick < 0.88 ? SAKURA_ROSE : GOLD_BRIGHT;
        add(bx, by, bz, pick < 0.88 ? 1 : 4, rng.between(0.32, 0.68), 0.08, rng.between(0.042, 0.082), pick < 0.94 ? 1 : 10, {
          rgb,
          mix: 0.86,
          anim: [8, 0.07, br.end[1] + 1.2, 0],
        });
      }
    }

    // 枝头垂悬 2 盏古风大红灯笼
    addHangingLantern(baseX - side * 2.55, 3.65, baseZ - 0.65, 0.56, n(190), 0.11, side * 1.1);
    addHangingLantern(baseX - side * 0.45, 3.25, baseZ - 0.45, 0.50, n(160), 0.10, side * 2.3);
  };

  buildBlossomTree(1);
  buildBlossomTree(-1);

  // =========================================================================
  // 5. 前景视觉明珠：巨型半透明琉璃粉金莲花 + 10 盏河灯（26,000 基础粒子）
  // =========================================================================
  const buildCrystalLotus = (lx, ly, lz, scale, particleBudget) => {
    const layers = [
      { petals: 8, tilt: 0.42, len: 1.12 * scale, width: 0.44 * scale, yLift: 0.18 * scale },
      { petals: 10, tilt: 0.78, len: 1.48 * scale, width: 0.54 * scale, yLift: 0.08 * scale },
      { petals: 12, tilt: 1.12, len: 1.78 * scale, width: 0.60 * scale, yLift: 0.0 },
    ];
    const perLayer = Math.round(particleBudget * 0.27);

    layers.forEach((layer, li) => {
      const aOffset = li * (Math.PI / layer.petals);
      for (let i = 0; i < perLayer; i++) {
        const pIdx = rng.int(layer.petals);
        const baseA = (pIdx / layer.petals) * TAU + aOffset;
        const u = Math.pow(rng.rand(), 0.72); // 0=花蒂, 1=花瓣尖
        const v = rng.between(-1, 1); // -1..1 瓣宽
        const petalShape = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.25, 0.6);
        const isRim = Math.abs(v) > 0.84 || u > 0.90;

        const rLocal = u * layer.len * Math.sin(layer.tilt) + (1 - Math.abs(v)) * 0.12 * scale * Math.sin(u * Math.PI);
        const cupY = u * layer.len * Math.cos(layer.tilt) - Math.pow(u, 2.2) * 0.28 * scale * layer.tilt
          + 0.14 * scale * (1 - v * v) * Math.sin(u * Math.PI);
        const lat = v * layer.width * petalShape;

        const cosA = Math.cos(baseA);
        const sinA = Math.sin(baseA);
        const px = lx + rLocal * cosA - lat * sinA;
        const pz = lz + rLocal * sinA + lat * cosA;
        const py = ly + layer.yLift + Math.max(0.02, cupY);

        add(px, py, pz, isRim ? 0 : 1, isRim ? rng.between(0.70, 1.05) : rng.between(0.32, 0.65), 0.15, isRim ? rng.between(0.044, 0.082) : rng.between(0.040, 0.074), isRim ? 2 : 1, {
          rgb: isRim ? LOTUS_RIM : u > 0.62 ? BLOSSOM_SOFT : LOTUS_PETAL,
          mix: 0.82,
          anim: [7, 0.35, 0, 0],
        });
      }
    });

    // 灿烂金莲花蕊（克制通透，每层粉金莲瓣纹路清晰可见，绝不糊成白团！）
    const coreCount = Math.round(particleBudget * 0.14);
    for (let i = 0; i < coreCount; i++) {
      const a = rng.between(0, TAU);
      const r = Math.pow(rng.rand(), 0.7) * 0.42 * scale;
      const y = ly + 0.14 * scale + rng.between(0, 0.36 * scale);
      add(lx + r * Math.cos(a), y, lz + r * Math.sin(a), 0, rng.between(0.56, 0.88), 0.15, rng.between(0.044, 0.084), 3, {
        rgb: GOLD_BRIGHT,
        mix: 0.82,
      });
    }
    add(lx, ly + 0.30 * scale, lz, 0, 0.40, 0.1, 0.72 * scale, 6, { rgb: GOLD_BRIGHT, mix: 0.76 });

    // 莲花周围同心水面金波涟漪
    for (let ring = 1; ring <= 3; ring++) {
      const rr = (1.65 + ring * 0.72) * scale;
      const pts = Math.round(particleBudget * 0.045);
      for (let i = 0; i < pts; i++) {
        const a = rng.between(0, TAU);
        add(lx + rr * Math.cos(a), 0.04, lz + rr * Math.sin(a), 0, rng.between(0.55, 1.02) / ring, 0.2, 0.055, 0, {
          rgb: GOLD_BRIGHT,
          mix: 0.76,
          anim: [7, 1.0, 0, 0],
        });
      }
    }
  };

  // 前景主巨型琉璃金莲（放在镜头前偏左黄金分割位 +X 方向，和参考图一致）
  buildCrystalLotus(1.65, 0.10, -5.85, 1.25, n(15500));

  // 10 盏散落河面的迷你琉璃莲花灯
  const miniLotuses = [
    [-4.85, -6.45, 0.48],
    [-2.45, -4.55, 0.38],
    [-7.15, -5.25, 0.46],
    [-6.15, -3.15, 0.34],
    [6.15, -5.95, 0.48],
    [4.45, -4.15, 0.38],
    [7.55, -3.45, 0.36],
    [-0.95, -2.55, 0.30],
    [0.55, 2.35, 0.32],
    [-1.45, 3.85, 0.30],
  ];
  for (const [mx, mz, ms] of miniLotuses) {
    buildCrystalLotus(mx, 0.06, mz, ms, n(980));
  }

  // =========================================================================
  // 6. 蜿蜒升空的金色光蝶星流（GPU 振翅螺旋动画，animType = 5，轻盈星尘 + 20 只立体大金蝶！）
  // =========================================================================
  // 6a. 轻盈飘逸的细星尘轨迹（不再堆成粗实光柱，衬托一只只清晰振翅的金蝶）
  for (let i = 0; i < n(3400); i++) {
    const pathU = rng.rand();
    add(0, 1.2 + pathU * 9.5, -5.5 + pathU * 7.6, 0, rng.between(0.55, 1.08), 0.18, rng.between(0.042, 0.088), 1, {
      rgb: rng.rand() < 0.72 ? GOLD_BRIGHT : BLOSSOM_SOFT,
      mix: 0.78,
      speed: rng.between(0.042, 0.068),
      anim: [5, pathU, 0, 0],
    });
  }

  // 6b. 20 只大翼展、轮廓锐利的立体振翅发光金蝶！
  const butterflyCount = 20;
  for (let b = 0; b < butterflyCount; b++) {
    const pathU = (b + rng.between(0.08, 0.88)) / butterflyCount;
    const bScale = rng.between(0.52, 0.82);
    const bPhase = rng.between(0, TAU);
    const bSpeed = 0.052 + (b % 4) * 0.004;
    const perB = n(340);
    for (let i = 0; i < perB; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      const t = rng.between(-Math.PI * 0.48, Math.PI * 0.48);
      const wingEnv = (0.64 + 0.36 * Math.cos(t * 2.1 - 0.35)) * (t > 0 ? 1.0 : 0.76);
      const fill = Math.pow(rng.rand(), 0.40);
      const isEdge = fill > 0.78;
      const wx = side * (0.06 + fill * wingEnv * bScale);
      const wy = Math.sin(t) * fill * wingEnv * bScale * 0.92;
      add(0, 1.5 + pathU * 9.2, -5.5 + pathU * 7.6, isEdge ? 4 : 0, isEdge ? 1.72 : 1.05, 0.15, isEdge ? 0.084 : 0.058, isEdge ? 2 : 1, {
        rgb: isEdge ? [4.55, 3.65, 1.85] : rng.rand() < 0.68 ? GOLD_BRIGHT : BLOSSOM_SOFT,
        mix: 0.84,
        speed: bSpeed,
        phase: bPhase,
        anim: [5, pathU, wx, wy],
      });
    }
  }

  // =========================================================================
  // 7. 桥墩两侧对称非遗打铁花金红火瀑（5 节连贯流光拖尾火弧，animType = 1，21,000 基础粒子）
  // =========================================================================
  addFountain(4.75, 0.42, -2.35, n(10800), { spreadR: 4.55, minVy: 5.6, maxVy: 9.2, speedMin: 0.32, speedMax: 0.56 });
  addFountain(-4.75, 0.42, -2.35, n(10800), { spreadR: 4.55, minVy: 5.6, maxVy: 9.2, speedMin: 0.32, speedMax: 0.56 });

  // =========================================================================
  // 8. 星空与升腾碎金氛围
  // =========================================================================
  addSkyAtmosphere(13500, 2800, 56);

  return em.finish();
}
