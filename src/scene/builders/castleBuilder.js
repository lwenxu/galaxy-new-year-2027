import { TAU, clamp, smooth, lerp, createParticleEmitter } from './common.js';
import { SCENE_STYLES } from '../../config/scenes.js';

/**
 * 方案 B · 星穹梦幻嘉年华 · 跨年烟花盛典城堡
 * 组合：#15 跨年星光梦幻城堡（主体） + #13 旋转摩天轮 + #14 梦幻旋转木马 + #16 跨年星穹热气球节
 */
export function buildCastleScene(qualityScale) {
  const em = createParticleEmitter(qualityScale, 202702);
  const { rng, extra, n, add, addSegment, addRing, addFountain, addSkyAtmosphere } = em;

  const [wheelCx, wheelCy, wheelCz] = SCENE_STYLES.castle.animCenterA; // [+8.45, 4.75, +0.55] (屏幕左侧)
  const [caroCx, caroCy, caroCz] = SCENE_STYLES.castle.animCenterB; // [-7.45, 0.15, -1.65] (屏幕右前景)

  // 配色常量
  const CHAMPAGNE = [3.35, 2.58, 1.25];
  const GOLD_BRIGHT = [4.25, 3.35, 1.55];
  const PEARL_WALL = [3.15, 2.88, 2.62];
  const SAPPHIRE = [0.92, 2.02, 4.38];
  const SAPPHIRE_BRIGHT = [1.55, 2.85, 4.65];
  const ROSE_GOLD = [3.65, 1.58, 2.15];
  const CYAN_SPARK = [1.25, 3.25, 3.95];
  const VIOLET_GLOW = [2.65, 1.45, 3.95];
  const WARM_GATE = [4.15, 2.55, 0.88];

  // =========================================================================
  // 1. 彩虹星穹旋涡广场地面（48,000 基础粒子）
  // =========================================================================
  const plazaCenterZ = -3.8;
  const rainbowCols = [
    [3.85, 2.85, 1.15], // 香槟金
    [3.65, 1.48, 2.12], // 玫瑰粉
    [1.15, 3.12, 3.85], // 星穹青
    [2.65, 1.55, 3.95], // 梦幻紫
  ];

  // 1a. 前景中心彩虹星系旋涡（还原参考图广场发光旋涡！）
  for (let i = 0; i < n(22000); i++) {
    const arm = i % 4;
    const t = Math.pow(rng.rand(), 0.72);
    const r = 0.25 + t * 7.8;
    const a = (arm * Math.PI) / 2 + r * 0.72 + rng.normal(0, 0.12 + 0.025 * r);
    const fade = 1 - smooth((r - 4.8) / 3.4);
    const col = rainbowCols[arm];
    add(r * Math.cos(a), rng.normal(0.03, 0.02), plazaCenterZ + r * Math.sin(a) * 0.82, arm, rng.between(0.45, 1.12) * fade, 0.18, rng.between(0.048, 0.105), 0, {
      rgb: col,
      mix: 0.76,
    });
  }
  add(0, 0.12, plazaCenterZ, 0, 1.05, 0.1, 1.35, 6, { rgb: GOLD_BRIGHT, mix: 0.75 });

  // 1b. 广袤星海倒影广场底盘
  for (let i = 0; i < n(26000); i++) {
    const r = Math.sqrt(rng.between(2.2, 16.8 * 16.8));
    const a = rng.between(0, TAU);
    const x = r * Math.cos(a) * 1.15;
    const z = r * Math.sin(a) * 0.92;
    const edge = smooth((Math.hypot(x * 0.86, z) - 10.6) / 6.2);
    const isRing = Math.abs(Math.sin(r * 1.85)) > 0.84;
    const rgb = isRing ? CHAMPAGNE : rng.rand() < 0.55 ? SAPPHIRE : ROSE_GOLD;
    add(x, rng.normal(0.01, 0.03), z, rng.pick([0, 2, 1]), rng.between(0.24, 0.74) * (1 - edge) * (isRing ? 1.25 : 0.78), 0.2, rng.between(0.044, 0.094), 0, {
      rgb,
      mix: 0.65,
    });
  }

  // =========================================================================
  // 2. 中心主体：多尖塔星光梦幻城堡（86,000 基础粒子，居中 z = +1.0）
  // =========================================================================
  const castleZ = 1.05;

  /** 辅助：构建圆筒塔楼 + 皇家蓝宝石尖锥屋顶 */
  const addTurret = (tx, tz, yBase, wallH, radius, spireH, budget, withWindows = true) => {
    const wallBudget = Math.round(budget * 0.50);
    const roofBudget = Math.round(budget * 0.50);
    const roofBaseY = yBase + wallH;

    // 塔身圆柱（香槟珍珠壁面 + 竖直亮金棱 + 顶冠女儿墙）
    for (let i = 0; i < wallBudget; i++) {
      const a = rng.between(0, TAU);
      const v = rng.rand();
      const y = yBase + v * wallH;
      const isCrown = v > 0.91 || v < 0.06;
      const isPillar = Math.abs(Math.sin(a * 4)) > 0.94;
      const r = radius + (isCrown ? 0.06 : 0) + rng.normal(0, 0.016);
      const isLitWin = withWindows && v > 0.35 && v < 0.78 && Math.abs(Math.sin(a * 3)) < 0.14;
      add(
        tx + r * Math.cos(a),
        y,
        tz + r * Math.sin(a),
        isLitWin ? 0 : isCrown ? 0 : 2,
        isLitWin ? 1.45 : isCrown ? 1.18 : isPillar ? 0.95 : rng.between(0.40, 0.78),
        0.18,
        isLitWin ? 0.072 : isCrown ? 0.072 : rng.between(0.042, 0.076),
        isLitWin ? 3 : isCrown ? 2 : 1,
        {
          rgb: isLitWin ? WARM_GATE : isCrown || isPillar ? CHAMPAGNE : PEARL_WALL,
          mix: 0.76,
        }
      );
    }

    // 标志性皇家宝石蓝尖锥屋顶（凹弧童话尖塔 + 金色螺旋屋脊与塔尖）
    for (let i = 0; i < roofBudget; i++) {
      const u = Math.pow(rng.rand(), 0.76); // 0=屋檐底, 1=尖顶
      const a = rng.between(0, TAU);
      const flare = u < 0.12 ? 1.16 : 1.0;
      const r = radius * 1.14 * flare * Math.pow(1 - u, 1.18) + rng.normal(0, 0.014);
      const y = roofBaseY + u * spireH;
      const isEaveRim = u < 0.07;
      const isTip = u > 0.88;
      const isRib = Math.abs(Math.sin(a * 4)) > 0.95;
      const isStarDust = rng.rand() < 0.08;
      add(
        tx + r * Math.cos(a),
        y,
        tz + r * Math.sin(a),
        isEaveRim || isTip ? 0 : 3,
        isEaveRim || isTip ? rng.between(1.08, 1.48) : isStarDust ? 1.32 : isRib ? 0.95 : rng.between(0.48, 0.92),
        0.12,
        isEaveRim || isTip ? 0.076 : rng.between(0.044, 0.084),
        isEaveRim || isTip || isStarDust ? 2 : 1,
        {
          rgb: isEaveRim || isTip ? GOLD_BRIGHT : isStarDust ? PEARL_WALL : isRib ? SAPPHIRE_BRIGHT : SAPPHIRE,
          mix: 0.84,
        }
      );
    }
    // 尖顶金珠星芒
    add(tx, roofBaseY + spireH + 0.16, tz, 4, 1.45, 0.15, 0.36, 10, { rgb: GOLD_BRIGHT, mix: 0.82 });
  };

  /** 辅助：构建城堡方体城墙 / 宫殿主楼 */
  const addKeepBox = (bx, by, bz, w, h, d, budget, withArchGate = false) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    for (let i = 0; i < budget; i++) {
      const face = rng.int(4); // 0=前(-Z), 1=后(+Z), 2=左(+X), 3=右(-X)
      let x, z;
      const u = rng.between(-1, 1);
      const v = rng.rand();
      const y = by + v * h;
      if (face === 0) {
        x = bx + u * hw;
        z = bz - hd;
      } else if (face === 1) {
        x = bx + u * hw;
        z = bz + hd;
      } else if (face === 2) {
        x = bx + hw;
        z = bz + u * hd;
      } else {
        x = bx - hw;
        z = bz + u * hd;
      }

      // 城门正中暖光圆拱洞口
      if (withArchGate && face === 0 && Math.abs(x - bx) < 0.88 && y < by + 2.05) {
        const archR = Math.hypot(x - bx, Math.max(0, y - (by + 1.15)));
        if (archR < 0.78) {
          // 拱门内暖金色透光迎宾走廊
          add(x, y, z + rng.between(0.05, 0.85), 0, rng.between(0.95, 1.55), 0.12, rng.between(0.055, 0.105), 3, {
            rgb: WARM_GATE,
            mix: 0.82,
          });
          continue;
        }
        if (archR < 0.96) {
          // 拱门鎏金描边
          add(x, y, z - 0.03, 0, rng.between(1.18, 1.55), 0.2, 0.082, 2, { rgb: GOLD_BRIGHT, mix: 0.82 });
          continue;
        }
      }

      const isEdge = Math.abs(u) > 0.93 || v > 0.93 || v < 0.05;
      // 顶部城垛锯齿
      if (v > 0.93 && Math.sin(u * Math.PI * 6) < 0) continue;
      // 哥特暖光小窗
      const isWin = !isEdge && v > 0.35 && v < 0.80 && Math.abs(Math.sin(u * Math.PI * 3.5)) < 0.14;
      add(x, y, z, isWin ? 0 : isEdge ? 0 : 2, isWin ? 1.38 : isEdge ? 1.08 : rng.between(0.36, 0.72), 0.16, isEdge || isWin ? 0.070 : rng.between(0.042, 0.075), isWin ? 3 : isEdge ? 2 : 1, {
        rgb: isWin ? WARM_GATE : isEdge ? CHAMPAGNE : PEARL_WALL,
        mix: 0.74,
      });
    }
  };

  // 2a. 城堡底层宏伟城垣 + 发光主城门 + 通往广场的迎宾金桥
  addKeepBox(0, 0.22, castleZ, 6.8, 3.05, 3.2, n(15500), true);
  addKeepBox(0, 3.25, castleZ + 0.1, 3.9, 2.55, 2.5, n(10500), false);
  // 迎宾大道石桥 (z = -0.55 .. -2.9)
  for (let i = 0; i < n(3400); i++) {
    const z = rng.between(-2.9, -0.55);
    const x = rng.between(-1.18, 1.18);
    const isRail = Math.abs(x) > 1.04;
    add(x, isRail ? rng.between(0.22, 0.72) : 0.22 + rng.normal(0, 0.02), z, 0, isRail ? 1.15 : rng.between(0.52, 0.95), 0.2, rng.between(0.046, 0.088), isRail ? 2 : 1, {
      rgb: isRail ? GOLD_BRIGHT : CHAMPAGNE,
      mix: 0.78,
    });
  }

  // 2b. 城堡正中零点大钟（12 刻度 + 指向 2027 零点的指针，位于前立面 z = castleZ - 1.25, y = 4.55）
  const clockY = 4.55;
  const clockZ = castleZ - 1.32;
  const clockR = 0.54;
  for (let i = 0; i < n(1200); i++) {
    const a = rng.between(0, TAU);
    const isRim = i % 3 !== 0;
    const r = isRim ? clockR + rng.normal(0, 0.015) : rng.between(0.04, clockR * 0.92);
    add(r * Math.cos(a), clockY + r * Math.sin(a), clockZ, 0, isRim ? 1.48 : 0.72, 0.15, isRim ? 0.072 : 0.052, isRim ? 2 : 3, {
      rgb: isRim ? GOLD_BRIGHT : PEARL_WALL,
      mix: 0.85,
    });
  }
  // 指针（11:58 即将跨年！）
  addSegment([0, clockY, clockZ - 0.03], [-0.06, clockY + 0.34, clockZ - 0.03], n(60), { rgb: GOLD_BRIGHT, mix: 0.9, gainMin: 1.3, gainMax: 1.6 });
  addSegment([0, clockY, clockZ - 0.03], [0.05, clockY + 0.44, clockZ - 0.03], n(75), { rgb: GOLD_BRIGHT, mix: 0.9, gainMin: 1.3, gainMax: 1.6 });

  // 2c. 11 座错落童话塔楼与宝石蓝尖塔（最高主尖塔直指 y = 10.45 八芒晨星！）
  addTurret(0, castleZ + 0.15, 5.45, 2.15, 0.86, 2.85, n(15500), true); // 中央主尖塔 (顶 10.45)
  addTurret(1.42, castleZ - 0.15, 4.35, 1.95, 0.56, 2.15, n(7600), true); // 内左塔 (8.45)
  addTurret(-1.42, castleZ - 0.15, 4.35, 1.95, 0.56, 2.15, n(7600), true); // 内右塔 (8.45)
  addTurret(2.58, castleZ - 0.45, 2.85, 2.25, 0.58, 2.05, n(6400), true); // 中左塔 (7.15)
  addTurret(-2.58, castleZ - 0.45, 2.85, 2.25, 0.58, 2.05, n(6400), true); // 中右塔 (7.15)
  addTurret(3.62, castleZ - 1.05, 0.25, 3.45, 0.62, 1.95, n(5600), true); // 前左角楼 (5.65)
  addTurret(-3.62, castleZ - 1.05, 0.25, 3.45, 0.62, 1.95, n(5600), true); // 前右角楼 (5.65)
  addTurret(3.25, castleZ + 1.55, 0.25, 3.75, 0.60, 1.95, n(3800), false); // 后左塔（360° 立体景深）
  addTurret(-3.25, castleZ + 1.55, 0.25, 3.75, 0.60, 1.95, n(3800), false); // 后右塔
  addTurret(1.15, castleZ + 1.35, 3.85, 1.85, 0.48, 1.85, n(3000), false); // 后内左小尖塔
  addTurret(-1.15, castleZ + 1.35, 3.85, 1.85, 0.48, 1.85, n(3000), false); // 后内右小尖塔

  // 2d. 城堡前护城河双对称星光音乐喷泉（5 节流光水弧，animType = 10）
  addFountain(3.45, 0.28, -2.05, n(5600), { water: true, spreadR: 2.55, minVy: 5.0, maxVy: 7.8, speedMin: 0.42, speedMax: 0.72 });
  addFountain(-3.45, 0.28, -2.05, n(5600), { water: true, spreadR: 2.55, minVy: 5.0, maxVy: 7.8, speedMin: 0.42, speedMax: 0.72 });

  // =========================================================================
  // 3. 左翼 (+X)：实时旋转星光摩天轮（46,000 基础粒子，animType = 2 & 3）
  // =========================================================================
  const wheelR = 3.75;
  const wheelYaw = 0.22; // 略微向画面中心内倾 12.5°，层次极佳
  const wheelSpeed = 0.24; // 实时平稳旋转角速度
  const cosWY = Math.cos(wheelYaw);
  const sinWY = Math.sin(wheelYaw);
  const wheelToWorld = (lx, ly, lz) => [
    wheelCx + lx * cosWY - lz * sinWY,
    wheelCy + ly,
    wheelCz + lx * sinWY + lz * cosWY,
  ];

  // 3a. 静态 A 字形星光支撑腿（稳稳扎根广场）
  const legBases = [
    [-2.15, -wheelCy + 0.12, -1.05],
    [2.15, -wheelCy + 0.12, -1.05],
    [-2.15, -wheelCy + 0.12, 1.05],
    [2.15, -wheelCy + 0.12, 1.05],
  ];
  for (const lb of legBases) {
    const pTop = wheelToWorld(0, 0, lb[2] * 0.42);
    const pBot = wheelToWorld(lb[0], lb[1], lb[2]);
    addSegment(pBot, pTop, n(620), { rgb: CHAMPAGNE, mix: 0.78, gainMin: 0.85, gainMax: 1.28, jitter: 0.025 });
  }
  // 底部入口小亭横梁
  addSegment(wheelToWorld(-2.3, -wheelCy + 0.35, -1.1), wheelToWorld(2.3, -wheelCy + 0.35, -1.1), n(320), {
    rgb: GOLD_BRIGHT,
    mix: 0.78,
  });

  // 3b. 实时旋转的双层外轮圈 + 镂空桁架 + 24 道星芒辐条 + 中央发光轮毂 (animType = 2)
  const wheelAnim = [2, wheelYaw, 0, 0];
  for (const rRing of [wheelR, wheelR * 0.90, wheelR * 0.56, wheelR * 0.22]) {
    const isOuter = rRing > wheelR * 0.85;
    const pts = isOuter ? n(5200) : n(2400);
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * TAU + rng.normal(0, 0.004);
      for (const dz of isOuter ? [-0.28, 0.28] : [0]) {
        const [wx, wy, wz] = wheelToWorld(rRing * Math.cos(a), rRing * Math.sin(a), dz);
        add(wx, wy, wz, isOuter ? 0 : 1, isOuter ? rng.between(0.95, 1.42) : rng.between(0.75, 1.18), 0.16, rng.between(0.048, 0.092), 2, {
          rgb: isOuter ? GOLD_BRIGHT : ROSE_GOLD,
          mix: 0.80,
          speed: wheelSpeed,
          anim: wheelAnim,
        });
      }
    }
  }
  // 24 道星芒辐条 + 外圈交错桁架
  const spokeCount = 24;
  for (let s = 0; s < spokeCount; s++) {
    const a = (s / spokeCount) * TAU;
    const aNext = ((s + 0.5) / spokeCount) * TAU;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    for (let k = 0; k < n(150); k++) {
      const frac = k / Math.max(1, n(150));
      const r = frac * wheelR;
      const [wx, wy, wz] = wheelToWorld(r * cosA, r * sinA, (s % 2 === 0 ? -0.18 : 0.18) * frac);
      add(wx, wy, wz, s % 2 === 0 ? 0 : 1, rng.between(0.78, 1.24), 0.18, rng.between(0.042, 0.078), 2, {
        rgb: s % 2 === 0 ? CHAMPAGNE : ROSE_GOLD,
        mix: 0.78,
        speed: wheelSpeed,
        anim: wheelAnim,
      });
    }
    // 交叉斜拉桁架（外双圈间）
    const pA = wheelToWorld(wheelR * 0.90 * cosA, wheelR * 0.90 * sinA, 0);
    const pB = wheelToWorld(wheelR * Math.cos(aNext), wheelR * Math.sin(aNext), 0);
    addSegment(pA, pB, n(45), { rgb: ROSE_GOLD, mix: 0.78, speed: wheelSpeed, anim: wheelAnim, jitter: 0.015 });
  }
  // 中心轮毂星芒核
  add(wheelCx, wheelCy, wheelCz, 4, 1.15, 0.12, 1.1, 6, { rgb: GOLD_BRIGHT, mix: 0.78 });

  // 3c. 18 个始终保持垂直悬垂、随轮公转的发光全景座舱 (animType = 3)
  const cabinCount = 18;
  const cabinPalette = [GOLD_BRIGHT, ROSE_GOLD, CYAN_SPARK, VIOLET_GLOW];
  for (let c = 0; c < cabinCount; c++) {
    const a = (c / cabinCount) * TAU;
    const [px, py, pz] = wheelToWorld(wheelR * Math.cos(a), wheelR * Math.sin(a), 0);
    const col = cabinPalette[c % cabinPalette.length];
    const perCabin = n(380);
    const cPhase = c * 0.7;
    // 座舱内温暖透光主灯珠
    add(px, py, pz, c % 4, 1.62, 0.10, 0.22, 11, {
      rgb: col,
      mix: 0.85,
      speed: wheelSpeed,
      phase: cPhase,
      anim: [3, 0, -0.44, 0],
    });
    for (let i = 0; i < perCabin; i++) {
      const v = rng.rand();
      let dx, dy, dz;
      if (v < 0.16) {
        dx = rng.normal(0, 0.02);
        dy = -rng.between(0.02, 0.24);
        dz = rng.normal(0, 0.02);
      } else {
        const phi = rng.between(0, TAU);
        const h = rng.between(0, 1);
        const rad = 0.29 * (0.76 + 0.24 * Math.sin(h * Math.PI));
        dx = rad * Math.cos(phi);
        dy = -0.24 - h * 0.46;
        dz = rad * Math.sin(phi);
      }
      add(px, py, pz, c % 4, rng.between(1.08, 1.68), 0.12, rng.between(0.054, 0.105), v > 0.40 ? 3 : 2, {
        rgb: v > 0.40 ? col : GOLD_BRIGHT,
        mix: 0.84,
        speed: wheelSpeed,
        phase: cPhase,
        anim: [3, dx, dy, dz],
      });
    }
  }

  // =========================================================================
  // 4. 右前景 (-X, -Z)：实时旋转的华丽梦幻旋转木马（52,000 基础粒子，animType = 4）
  // =========================================================================
  const caroR = 3.05;
  const caroSpeed = 0.36;

  // 4a. 静态双层鎏金圆形底座台阶与星光跑马灯边缘
  for (let i = 0; i < n(8500); i++) {
    const a = rng.between(0, TAU);
    const tier = rng.rand() < 0.55 ? 0 : 1;
    const maxR = tier === 0 ? caroR * 1.12 : caroR * 1.02;
    const isRim = rng.rand() < 0.62;
    const r = isRim ? maxR + rng.normal(0, 0.025) : Math.sqrt(rng.rand()) * maxR;
    const y = caroCy + (tier === 0 ? rng.between(0, 0.24) : rng.between(0.24, 0.52));
    add(caroCx + r * Math.cos(a), y, caroCz + r * Math.sin(a), isRim ? 0 : 2, isRim ? 1.12 : 0.55, 0.18, rng.between(0.046, 0.088), isRim ? 2 : 1, {
      rgb: isRim ? GOLD_BRIGHT : CHAMPAGNE,
      mix: 0.78,
    });
  }

  // 4b. 旋转中央鎏金立柱 + 华丽花瓣帐顶穹顶 + 彩旗串 (animType = 4, bob=0)
  const caroStaticAnim = [4, 0, 0, 0];
  // 中柱 (y = 0.52..3.75)
  for (let i = 0; i < n(4800); i++) {
    const a = rng.between(0, TAU);
    const v = rng.rand();
    const r = 0.58 + 0.12 * Math.cos(v * Math.PI * 2) + rng.normal(0, 0.015);
    const y = caroCy + 0.52 + v * 3.15;
    add(caroCx + r * Math.cos(a), y, caroCz + r * Math.sin(a), 0, rng.between(0.68, 1.25), 0.18, rng.between(0.045, 0.082), 2, {
      rgb: Math.abs(Math.sin(a * 6)) > 0.85 ? GOLD_BRIGHT : CHAMPAGNE,
      mix: 0.78,
      speed: caroSpeed,
      anim: caroStaticAnim,
    });
  }

  // 华丽折扇锥形鎏金帐顶 + 16 瓣扇贝波浪檐口灯饰 (y = 3.55..5.45)
  const canopyBaseY = caroCy + 3.55;
  const canopyH = 1.85;
  for (let i = 0; i < n(15000); i++) {
    const a = rng.between(0, TAU);
    const u = Math.pow(rng.rand(), 0.72); // 0=顶, 1=檐口
    const scallop = 0.12 * Math.sin(a * 16);
    const r = u * (caroR * 1.12) + rng.normal(0, 0.016);
    const y = canopyBaseY + canopyH * Math.pow(1 - u, 1.15) + (u > 0.86 ? scallop * 0.65 : 0);
    const isRidge = Math.abs(Math.sin(a * 8)) > 0.94;
    const isValance = u > 0.88;
    const stripe = Math.floor(((a / TAU) * 16) % 2) === 0;
    add(caroCx + r * Math.cos(a), y, caroCz + r * Math.sin(a), isValance || isRidge ? 0 : 1, isValance ? 1.32 : isRidge ? 1.18 : rng.between(0.45, 0.88), 0.16, isValance ? 0.078 : rng.between(0.044, 0.082), isValance || isRidge ? 2 : 1, {
      rgb: isValance || isRidge ? GOLD_BRIGHT : stripe ? CHAMPAGNE : ROSE_GOLD,
      mix: 0.80,
      speed: caroSpeed,
      anim: caroStaticAnim,
    });
  }
  // 旋转木马帐顶垂坠暖光灯泡圈 + 顶部小星尖
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * TAU;
    add(caroCx + caroR * 1.10 * Math.cos(a), canopyBaseY - 0.12, caroCz + caroR * 1.10 * Math.sin(a), 4, 1.48, 0.15, 0.22, 11, {
      rgb: k % 2 === 0 ? GOLD_BRIGHT : ROSE_GOLD,
      mix: 0.82,
      speed: caroSpeed,
      anim: caroStaticAnim,
    });
  }
  add(caroCx, canopyBaseY + canopyH + 0.22, caroCz, 4, 1.55, 0.15, 0.45, 10, { rgb: GOLD_BRIGHT, mix: 0.84 });

  // 4c. 8 匹立体星光骏马 + 鎏金吊杆（边旋转边上下交替奔腾起伏！animType = 4）
  const horseCount = 8;
  for (let h = 0; h < horseCount; h++) {
    const orbitA = (h / horseCount) * TAU;
    const hr = caroR * 0.74;
    const hx = caroCx + hr * Math.cos(orbitA);
    const hz = caroCz + hr * Math.sin(orbitA);
    const bobPhase = h * (Math.PI * 0.75);
    const horseAnim = [4, 0.24, bobPhase, 0];

    // 垂直金杆（随马旋转不上下抖动）
    addSegment([hx, caroCy + 0.50, hz], [hx, canopyBaseY, hz], n(140), {
      rgb: GOLD_BRIGHT,
      mix: 0.80,
      speed: caroSpeed,
      anim: caroStaticAnim,
      jitter: 0.015,
    });

    // 沿圆周切线方向构建跃起骏马轮廓（躯干 + 昂起脖颈与马首 + 飘逸鬃尾 + 四蹄）
    const tx = -Math.sin(orbitA); // 切线前向
    const tz = Math.cos(orbitA);
    const rx = Math.cos(orbitA); // 径向外向
    const rz = Math.sin(orbitA);
    const horseY = caroCy + 1.52;

    const placeHorsePt = (fwd, up, side, rgb, gain, isBright = false) => {
      add(
        hx + tx * fwd + rx * side,
        horseY + up,
        hz + tz * fwd + rz * side,
        isBright ? 0 : 2,
        gain,
        0.15,
        isBright ? rng.between(0.056, 0.098) : rng.between(0.044, 0.082),
        isBright ? 2 : 1,
        { rgb, mix: 0.82, speed: caroSpeed, anim: horseAnim }
      );
    };

    const horseColor = h % 2 === 0 ? PEARL_WALL : [3.65, 2.95, 2.35];
    const saddleColor = h % 2 === 0 ? ROSE_GOLD : SAPPHIRE_BRIGHT;
    const perHorse = n(2450);

    for (let i = 0; i < perHorse; i++) {
      const part = rng.rand();
      if (part < 0.36) {
        // 骏马椭圆躯干 + 鞍鞯
        const u = rng.between(-0.56, 0.52);
        const a = rng.between(0, TAU);
        const bodyR = 0.24 * Math.sqrt(Math.max(0.05, 1 - Math.pow(u / 0.62, 2)));
        const isSaddle = Math.abs(u) < 0.22 && Math.sin(a) > 0.1;
        placeHorsePt(u, bodyR * Math.sin(a) * 0.92, bodyR * Math.cos(a) * 0.72, isSaddle ? saddleColor : horseColor, isSaddle ? 1.25 : rng.between(0.65, 1.15), isSaddle);
      } else if (part < 0.62) {
        // 优雅拱起颈部 + 马首
        const t = rng.rand();
        const fwd = 0.38 + t * 0.36 - Math.pow(t, 2.2) * 0.08;
        const up = 0.12 + t * 0.64;
        const rad = lerp(0.16, 0.09, t);
        const a = rng.between(0, TAU);
        if (t > 0.76) {
          // 向前伸出的马嘴
          const snout = (t - 0.76) / 0.24;
          placeHorsePt(0.68 + snout * 0.24, 0.74 - snout * 0.14 + rng.normal(0, 0.045), rng.normal(0, 0.055), horseColor, rng.between(0.88, 1.32), true);
        } else {
          placeHorsePt(fwd + rad * Math.cos(a) * 0.5, up, rad * Math.sin(a) * 0.68, t > 0.2 && Math.cos(a) < -0.3 ? GOLD_BRIGHT : horseColor, rng.between(0.72, 1.22), false);
        }
      } else if (part < 0.86) {
        // 跃起前蹄 & 蹬地后蹄
        const leg = rng.int(4);
        const t = rng.rand();
        const side = leg % 2 === 0 ? 0.11 : -0.11;
        if (leg < 2) {
          // 昂扬弯起前腿
          const knee = leg === 0 ? 0.22 : 0.12;
          const fwd = 0.36 + Math.sin(t * Math.PI) * knee + t * 0.18;
          const up = -0.12 - t * 0.56 + (leg === 0 ? 0.12 : 0);
          placeHorsePt(fwd + rng.normal(0, 0.028), up, side + rng.normal(0, 0.025), t > 0.82 ? GOLD_BRIGHT : horseColor, rng.between(0.78, 1.22), t > 0.82);
        } else {
          // 舒展后腿
          const fwd = -0.42 - t * 0.26;
          const up = -0.10 - t * 0.64;
          placeHorsePt(fwd + rng.normal(0, 0.028), up, side + rng.normal(0, 0.025), t > 0.82 ? GOLD_BRIGHT : horseColor, rng.between(0.78, 1.22), t > 0.82);
        }
      } else {
        // 飘逸流光金马尾
        const t = rng.rand();
        const fwd = -0.52 - t * 0.44;
        const up = 0.06 - Math.pow(t, 1.4) * 0.42 + Math.sin(t * 5.0) * 0.06;
        placeHorsePt(fwd, up + rng.normal(0, 0.04), rng.normal(0, 0.045), GOLD_BRIGHT, rng.between(0.92, 1.38), true);
      }
    }
  }

  // =========================================================================
  // 5. 夜空飘浮的 9 盏繁复金丝花纹热气球（40,000 基础粒子，animType = 9）
  // =========================================================================
  const balloonSpecs = [
    { x: 12.6, y: 11.1, z: -0.2, s: 1.16, col: [4.05, 3.05, 1.35], trim: GOLD_BRIGHT }, // 左上大金气球（避开左上角标题）
    { x: 5.2, y: 11.5, z: 2.2, s: 0.90, col: [3.95, 1.25, 1.08], trim: GOLD_BRIGHT }, // 城堡左上暖红气球
    { x: 12.8, y: 7.2, z: 1.2, s: 0.78, col: [3.05, 1.65, 4.35], trim: GOLD_BRIGHT }, // 左中紫气球
    { x: -9.4, y: 9.8, z: -0.5, s: 1.24, col: [4.05, 1.72, 2.42], trim: GOLD_BRIGHT }, // 右上粉金大气球
    { x: -6.8, y: 11.1, z: 2.2, s: 0.86, col: [1.45, 2.75, 4.45], trim: GOLD_BRIGHT }, // 右上宝石蓝气球
    { x: -11.6, y: 7.4, z: 1.1, s: 0.88, col: [1.25, 3.65, 3.05], trim: GOLD_BRIGHT }, // 右中翡翠青气球
    { x: -7.5, y: 8.2, z: 2.6, s: 0.74, col: [3.05, 1.68, 4.35], trim: GOLD_BRIGHT }, // 右后紫气球
    { x: 4.5, y: 11.1, z: 4.6, s: 0.76, col: [1.35, 3.55, 4.25], trim: GOLD_BRIGHT }, // 后景左远气球
    { x: -4.4, y: 10.9, z: 4.8, s: 0.78, col: [4.05, 2.95, 1.45], trim: ROSE_GOLD }, // 后景右远气球
  ];

  balloonSpecs.forEach((b, bi) => {
    const bPhase = bi * 1.15;
    const bAnim = [9, 0.34, bPhase, 0.24];
    const budget = Math.round(n(4600) * clamp(b.s, 0.72, 1.25));

    // 球囊内部透出的暖光热焰光晕，让每盏热气球通透发亮如夜空彩灯
    add(b.x, b.y + b.s * 0.12, b.z, 0, 0.85, 0.1, 0.72 * b.s, 6, {
      rgb: b.col,
      mix: 0.78,
      anim: bAnim,
      phase: bPhase,
    });

    for (let i = 0; i < budget; i++) {
      const part = rng.rand();
      const a = rng.between(0, TAU);
      if (part < 0.78) {
        const v = rng.rand();
        const envR = b.s * (0.20 + 0.88 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.72)), 0.82));
        const y = b.y - b.s * 0.65 + v * b.s * 1.95;
        const isGore = Math.abs(Math.sin(a * 6)) > 0.90;
        const isBand = Math.abs(v - 0.54) < 0.05 || Math.abs(v - 0.24) < 0.04;
        const isGold = isGore || isBand;
        const innerWarm = (1 - v) * 0.42;
        add(b.x + envR * Math.cos(a), y, b.z + envR * Math.sin(a), isGold ? 0 : 1, isGold ? rng.between(1.28, 1.75) : rng.between(0.75, 1.28) + innerWarm, 0.12, isGold ? 0.078 : rng.between(0.050, 0.088), isGold ? 2 : 1, {
          rgb: isGold ? b.trim : b.col,
          mix: 0.86,
          anim: bAnim,
          phase: bPhase,
        });
      } else if (part < 0.88) {
        const r = rng.between(0, 0.24 * b.s);
        const y = b.y - b.s * 0.70 + rng.between(-0.08, 0.20) * b.s;
        add(b.x + r * Math.cos(a), y, b.z + r * Math.sin(a), 0, rng.between(1.45, 1.95), 0.08, 0.105 * b.s, 3, {
          rgb: WARM_GATE,
          mix: 0.88,
          anim: bAnim,
          phase: bPhase,
        });
      } else {
        const t = rng.rand();
        if (t < 0.35) {
          const ropeIdx = rng.int(4);
          const ra = (ropeIdx / 4) * TAU + Math.PI / 4;
          const u = rng.rand();
          const rr = lerp(0.24, 0.18, u) * b.s;
          add(b.x + rr * Math.cos(ra), b.y - b.s * (0.68 + u * 0.38), b.z + rr * Math.sin(ra), 0, 1.05, 0.18, 0.052, 2, {
            rgb: GOLD_BRIGHT,
            mix: 0.82,
            anim: bAnim,
            phase: bPhase,
          });
        } else {
          const r = 0.22 * b.s;
          const y = b.y - b.s * rng.between(1.04, 1.38);
          add(b.x + r * Math.cos(a), y, b.z + r * Math.sin(a), 0, rng.between(0.95, 1.38), 0.18, 0.062, 2, {
            rgb: WARM_GATE,
            mix: 0.82,
            anim: bAnim,
            phase: bPhase,
          });
        }
      }
    }
  });

  // 城堡外圈星尘补足
  for (let i = 0; i < n(4500); i++) {
    const r = Math.sqrt(extra.between(6.5 * 6.5, 20.5 * 20.5));
    const a = extra.between(0, TAU);
    const y = -Math.log(Math.max(1e-7, extra.rand())) + 0.12;
    const fade = (1 - smooth((r - 10) / 11)) * Math.exp(-y * 0.14);
    add(r * Math.cos(a), y, r * Math.sin(a), extra.pick([0, 2, 1]), fade * extra.between(0.35, 0.78), 0.15, extra.between(0.08, 0.18), 14, {
      rGen: extra,
      speed: extra.between(0.2, 0.6),
    });
  }

  // =========================================================================
  // 6. 星空与升腾梦幻碎金
  // =========================================================================
  addSkyAtmosphere(13500, 2800, 56);

  return em.finish();
}
