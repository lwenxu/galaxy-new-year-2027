import { TAU, clamp, lerp, smooth, createParticleEmitter } from './common.js';

/**
 * 迪士尼星愿城堡 · 纯高密星尘粒子精雕生成器（零建模感，100% 璀璨星尘光雕！）
 * 借鉴上海迪士尼奇幻童话城堡与灰姑娘城堡的经典金字塔轮廓：
 * - 17 座错落高耸的童话尖塔与宝石蓝星光塔顶（最高主尖塔直指 y = 10.95 八芒星愿星）
 * - 宏伟暖金尖拱大门、哥特连拱回廊、中层星光大钟玫瑰窗与尖顶山花、暖光窄窗
 * - 护城河倒影镜湖（整座城堡的璀璨粒子倒影在水面轻颤）+ 双对称晶莹音乐喷泉 + 仙尘双螺旋
 * - 支持 disney（星愿盛典）/ tangled（天灯祈愿暖粉金）/ carnival（狂欢烟花幻彩蓝紫金）三种氛围调性
 */

export const DISNEY_TURRETS = [
  // [x, z, yBase, wallH, r, spireH, budget, hasDormers]
  [0, 0.30, 5.55, 2.38, 0.88, 2.75, 22500, true],      // 中央最高主尖塔 (顶 10.68)
  [1.46, 0.05, 4.45, 2.15, 0.56, 2.35, 11800, true],   // 内左高塔 (8.95)
  [-1.46, 0.05, 4.45, 2.05, 0.56, 2.25, 11800, true],  // 内右高塔 (8.75)
  [2.48, -0.52, 3.05, 2.55, 0.58, 2.25, 10600, true],  // 中左尖塔 (7.85)
  [-2.48, -0.52, 3.05, 2.40, 0.58, 2.20, 10600, true], // 中右尖塔 (7.65)
  [0.94, -0.92, 4.65, 1.25, 0.34, 1.48, 5600, false],  // 钟楼左小尖阁 (7.38)
  [-0.94, -0.92, 4.65, 1.25, 0.34, 1.48, 5600, false], // 钟楼右小尖阁 (7.38)
  [3.62, -1.10, 0.25, 3.95, 0.66, 2.35, 10200, true],  // 前左角楼 (6.55)
  [-3.62, -1.10, 0.25, 3.85, 0.66, 2.30, 10200, true], // 前右角楼 (6.40)
  [4.62, -0.18, 0.25, 3.15, 0.52, 1.92, 7400, false],  // 远左翼塔 (5.32)
  [-4.62, -0.18, 0.25, 3.05, 0.52, 1.88, 7400, false], // 远右翼塔 (5.18)
  [1.26, 1.52, 4.05, 2.15, 0.50, 2.02, 5800, false],   // 后内左塔 (8.22)
  [-1.26, 1.52, 4.05, 2.05, 0.50, 1.95, 5800, false],  // 后内右塔 (8.05)
  [3.28, 1.62, 0.25, 4.25, 0.62, 2.25, 6200, false],   // 后外左塔 (6.75)
  [-3.28, 1.62, 0.25, 4.15, 0.62, 2.20, 6200, false],  // 后外右塔 (6.60)
  [2.12, 0.96, 3.65, 1.95, 0.44, 1.78, 4800, false],   // 侧后左小塔 (7.38)
  [-2.12, 0.96, 3.65, 1.95, 0.44, 1.78, 4800, false],  // 侧后右小塔 (7.38)
];

export function buildDisneyCastleScene(scale, styleId = 'disney') {
  const seed = styleId === 'tangled' ? 202741 : styleId === 'carnival' ? 202742 : 202740;
  const em = createParticleEmitter(scale, seed);
  const { rng, extra, n, add, addSegment, addFountain, addSkyAtmosphere } = em;

  // 三大迪士尼夜秀篇章的专属微调光色
  const isTangled = styleId === 'tangled';
  const isCarnival = styleId === 'carnival';

  const GOLD_BRIGHT = [4.05, 3.02, 1.24];
  const CHAMPAGNE = [3.65, 2.95, 2.05];
  const PEARL_WALL = isTangled ? [3.45, 2.85, 2.65] : isCarnival ? [3.05, 2.95, 3.85] : [3.15, 3.12, 3.68];
  const LAVENDER_WALL = isTangled ? [3.38, 1.85, 2.15] : isCarnival ? [2.95, 1.45, 3.95] : [2.35, 1.95, 3.65];
  const ROSE_ACCENT = isTangled ? [3.95, 1.65, 1.55] : [3.85, 1.38, 2.38];
  const SAPPHIRE_SPIRE = isTangled ? [1.25, 2.15, 4.05] : isCarnival ? [0.95, 2.45, 4.35] : [0.88, 1.98, 4.25];
  const DIAMOND_SPIRE = [2.45, 3.25, 4.45];
  const WARM_PORTAL = [4.15, 2.48, 0.85];
  const CYAN_SPARK = [1.35, 3.55, 4.15];

  const castleZ = 0.20;

  // =========================================================================
  // 1. 城堡主垣与中层浪漫宫殿（高密星尘墙面 + 尖拱暖金大门 + 哥特连拱 + 零点玫瑰大钟）
  // =========================================================================
  const addCastleKeep = (bx, by, bz, w, h, d, budget, opts = {}) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    const { withGate = false, archCols = 5, frontBias = 0.54 } = opts;

    // 精雕建筑边缘高亮描线（让城堡建筑轮廓即使纯粒子也清晰如激光星雕！）
    const corners = [
      [bx - hw, bz - hd],
      [bx + hw, bz - hd],
      [bx + hw, bz + hd],
      [bx - hw, bz + hd],
    ];
    for (let c = 0; c < 4; c++) {
      const [x0, z0] = corners[c];
      const [x1, z1] = corners[(c + 1) % 4];
      const isFrontEdge = c === 0;
      addSegment([x0, by, z0], [x0, by + h, z0], n(isFrontEdge ? 260 : 180), {
        rgb: GOLD_BRIGHT,
        mix: 0.84,
        gainMin: 1.05,
        gainMax: 1.48,
        jitter: 0.016,
      });
      // 顶部金饰檐线与城垛女儿墙
      addSegment([x0, by + h, z0], [x1, by + h, z1], n(isFrontEdge ? 420 : 220), {
        rgb: GOLD_BRIGHT,
        mix: 0.84,
        gainMin: 1.08,
        gainMax: 1.52,
        jitter: 0.018,
      });
      addSegment([x0, by + h - 0.18, z0], [x1, by + h - 0.18, z1], n(isFrontEdge ? 240 : 120), {
        rgb: CHAMPAGNE,
        mix: 0.80,
        gainMin: 0.72,
        gainMax: 1.15,
        jitter: 0.016,
      });
    }

    // 正面城垛锯齿金边
    const merlons = Math.round(w * 2.2);
    for (let m = 0; m < merlons; m += 2) {
      const mx0 = lerp(bx - hw, bx + hw, m / merlons);
      const mx1 = lerp(bx - hw, bx + hw, (m + 1) / merlons);
      addSegment([mx0, by + h + 0.18, bz - hd], [mx1, by + h + 0.18, bz - hd], n(32), {
        rgb: GOLD_BRIGHT,
        mix: 0.86,
        gainMin: 1.12,
        gainMax: 1.55,
        jitter: 0.012,
      });
    }

    for (let i = 0; i < budget; i++) {
      // 前脸倾注更多星尘，确保正面黄金视角的建筑精致度无与伦比，同时保留完整 360° 立体面
      const rFace = rng.rand();
      const face = rFace < frontBias ? 0 : rFace < frontBias + 0.18 ? 1 : rFace < frontBias + 0.32 ? 2 : 3;
      const u = rng.between(-1, 1);
      const v = rng.rand();
      const y = by + v * h;
      let x;
      let z;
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

      // 宏伟暖金尖拱童话主城门（明亮炽暖的黄金大厅向桥面溢出光辉，彻底告别黑门洞！）
      if (withGate && face === 0 && Math.abs(x - bx) < 1.08 && y < by + 2.42) {
        const dx = Math.abs(x - bx);
        const archTop = by + 1.20 + Math.sqrt(Math.max(0, 0.88 * 0.88 - dx * dx)) * 1.18;
        if (dx < 0.88 && y < archTop) {
          // 放在遮挡核前方 z - 0.02..+0.08，呈现炽暖明亮的迎宾金光拱门！
          const centerGlow = 1.0 - Math.min(1.0, Math.hypot(dx / 0.88, (y - (by + 0.95)) / 1.35) * 0.55);
          add(x, y, z - 0.03 + rng.between(0, 0.09), 0, rng.between(1.05, 1.75) * (0.55 + 0.65 * centerGlow), 0.16, rng.between(0.056, 0.105), 3, {
            rgb: centerGlow > 0.65 ? GOLD_BRIGHT : WARM_PORTAL,
            mix: 0.88,
          });
          continue;
        }
        if (dx < 1.08 && y < archTop + 0.24) {
          add(x, y, z - 0.05, 0, rng.between(1.32, 1.78), 0.18, rng.between(0.058, 0.098), 2, {
            rgb: GOLD_BRIGHT,
            mix: 0.88,
          });
          continue;
        }
      }

      // 哥特尖拱暖光彩窗与墙面连拱壁柱（更清晰明亮的建筑窗格与浪漫粉蓝石光！）
      const colWave = Math.abs(Math.sin(((u + 1) * 0.5) * Math.PI * archCols));
      const isPilaster = colWave < 0.12;
      const cellX = ((u + 1) * 0.5 * archCols) % 1;
      const cellY = (v * 2.2) % 1;
      const wx = Math.abs(cellX - 0.5);
      const isGothicWin =
        wx < 0.15 && cellY > 0.24 && cellY < 0.80 - wx * 1.45 && !(withGate && face === 0 && Math.abs(x - bx) < 1.25);

      const heightCol = v < 0.35 ? CHAMPAGNE : v < 0.72 ? PEARL_WALL : LAVENDER_WALL;
      const isSparkle = rng.rand() < 0.10;
      const rgb = isGothicWin
        ? WARM_PORTAL
        : isPilaster
          ? GOLD_BRIGHT
          : isSparkle
            ? ROSE_ACCENT
            : heightCol;
      const gain = isGothicWin
        ? rng.between(1.42, 1.92)
        : isPilaster
          ? rng.between(0.95, 1.38)
          : rng.between(0.52, 0.98);
      add(x, y, z, isGothicWin ? 0 : isSparkle ? 1 : 2, gain, 0.14, isGothicWin ? 0.078 : rng.between(0.044, 0.084), isGothicWin ? 3 : isPilaster ? 2 : 1, {
        rgb,
        mix: 0.82,
      });
    }
  };

  // 1a. 底层宏伟主城墙 + 凸出哥特门楼 + 中层浪漫宫殿 + 钟楼凸台
  addCastleKeep(0, 0.22, castleZ, 7.2, 2.95, 3.2, n(34000), { withGate: true, archCols: 7, frontBias: 0.56 });
  addCastleKeep(0, 0.22, castleZ - 1.48, 2.52, 3.45, 0.65, n(12500), { withGate: true, archCols: 3, frontBias: 0.68 });
  addCastleKeep(0, 3.12, castleZ + 0.08, 4.55, 2.68, 2.55, n(24000), { withGate: false, archCols: 5, frontBias: 0.56 });
  addCastleKeep(0, 3.20, castleZ - 1.08, 2.02, 2.58, 0.56, n(9500), { withGate: false, archCols: 3, frontBias: 0.68 });

  // 1b. 门楼与钟楼上方尖顶哥特山花（标志性迪士尼尖顶三角形山花！）
  const addGothicGable = (gx, gy0, gz, halfW, height) => {
    addSegment([gx - halfW, gy0, gz], [gx, gy0 + height, gz], n(210), { rgb: GOLD_BRIGHT, mix: 0.86, gainMin: 1.15, gainMax: 1.62, jitter: 0.014 });
    addSegment([gx + halfW, gy0, gz], [gx, gy0 + height, gz], n(210), { rgb: GOLD_BRIGHT, mix: 0.86, gainMin: 1.15, gainMax: 1.62, jitter: 0.014 });
    addSegment([gx, gy0 + height, gz], [gx, gy0 + height + 0.48, gz], n(65), { rgb: GOLD_BRIGHT, mix: 0.88, gainMin: 1.25, gainMax: 1.72, jitter: 0.010 });
    // 山花内部蓝金星辉填充
    for (let i = 0; i < n(850); i++) {
      const v = rng.rand();
      const u = rng.between(-1, 1) * (1 - v);
      add(gx + u * halfW * 0.92, gy0 + v * height * 0.92, gz + 0.02, 2, rng.between(0.55, 1.05), 0.14, rng.between(0.042, 0.078), 1, {
        rgb: v > 0.5 ? SAPPHIRE_SPIRE : LAVENDER_WALL,
        mix: 0.82,
      });
    }
  };
  addGothicGable(0, 3.64, castleZ - 1.82, 1.22, 0.88);
  addGothicGable(0, 5.76, castleZ - 1.38, 1.04, 1.02);

  // 1c. 城堡正中梦幻零点玫瑰大钟（璀璨金圈 + 蓝金辐射玫瑰花瓣 + 指向零点指针！）
  {
    const cy = 4.78;
    const cz = castleZ - 1.40;
    const cr = 0.56;
    for (let i = 0; i < n(2100); i++) {
      const a = rng.between(0, TAU);
      const isOuter = i % 3 !== 0;
      const r = isOuter ? cr + rng.normal(0, 0.015) : rng.between(0.05, cr * 0.90);
      const isSpoke = !isOuter && Math.abs(Math.sin(a * 6)) < 0.16;
      add(r * Math.cos(a), cy + r * Math.sin(a), cz, isOuter || isSpoke ? 0 : 3, isOuter ? 1.55 : isSpoke ? 1.22 : 0.72, 0.15, isOuter ? 0.074 : 0.052, isOuter || isSpoke ? 2 : 1, {
        rgb: isOuter || isSpoke ? GOLD_BRIGHT : SAPPHIRE_SPIRE,
        mix: 0.86,
      });
    }
    addSegment([0, cy, cz - 0.03], [-0.05, cy + 0.32, cz - 0.03], n(75), { rgb: GOLD_BRIGHT, mix: 0.90, gainMin: 1.35, gainMax: 1.75 });
    addSegment([0, cy, cz - 0.03], [0.04, cy + 0.44, cz - 0.03], n(90), { rgb: GOLD_BRIGHT, mix: 0.90, gainMin: 1.35, gainMax: 1.75 });
  }

  // 1d. 底层城墙 6 座清晰暖金哥特拱窗连廊 + 正门大厅温暖心光核（让城堡主立面璀璨宏伟！）
  add(0, 1.15, castleZ - 1.84, 0, 1.15, 0.14, 1.15, 6, { rgb: WARM_PORTAL, mix: 0.88 });
  for (const wx of [-2.95, -2.05, 2.05, 2.95]) {
    const wz = castleZ - 1.64;
    for (let k = 0; k <= 14; k++) {
      const a = (k / 14) * Math.PI;
      add(wx + 0.30 * Math.cos(a), 1.45 + 0.42 * Math.sin(a), wz, 0, 1.55, 0.16, 0.074, 2, { rgb: GOLD_BRIGHT, mix: 0.88 });
    }
    for (let i = 0; i < n(180); i++) {
      const dx = rng.between(-0.26, 0.26);
      const maxH = 0.38 * Math.sqrt(Math.max(0, 1 - (dx / 0.28) * (dx / 0.28)));
      const dy = rng.between(-0.78, maxH);
      add(wx + dx, 1.45 + dy, wz + 0.02, 0, rng.between(1.15, 1.68), 0.14, rng.between(0.052, 0.088), 3, { rgb: WARM_PORTAL, mix: 0.88 });
    }
  }
  // 二层左右对称 4 扇高挑暖金哥特彩窗
  for (const wx of [-1.55, 1.55]) {
    const wz = castleZ - 1.24;
    for (let i = 0; i < n(180); i++) {
      const dx = rng.between(-0.22, 0.22);
      const dy = rng.between(-0.52, 0.48 - Math.abs(dx) * 1.4);
      add(wx + dx, 4.42 + dy, wz, 0, rng.between(1.22, 1.75), 0.14, rng.between(0.052, 0.088), 3, { rgb: WARM_PORTAL, mix: 0.88 });
    }
  }

  // =========================================================================
  // 2. 17 座错落高耸的童话塔楼与星辉宝石蓝尖塔（纯高密粒子，零低模僵硬感！）
  // =========================================================================
  const addFairytaleTurret = (tx, tz, yBase, wallH, r, spireH, budget, hasDormers) => {
    const wallBudget = Math.round(budget * 0.42);
    const spireBudget = Math.round(budget * 0.58);
    const roofY = yBase + wallH;

    // 2a. 圆柱塔身 + 鎏金挑台双环 + 暖光尖拱塔窗
    for (let i = 0; i < wallBudget; i++) {
      const a = rng.between(0, TAU);
      const v = rng.rand();
      const y = yBase + v * wallH;
      const isCornice = v > 0.92 || v < 0.06;
      const rad = (isCornice ? r * 1.12 : r) + rng.normal(0, 0.012);
      const winBand = v > 0.24 && v < 0.82 && Math.abs(Math.sin(a * 3.0)) < 0.20 && Math.abs(Math.sin(v * Math.PI * 3.2)) > 0.42;
      const isRib = Math.abs(Math.sin(a * 4.0)) < 0.08;
      const rgb = isCornice
        ? GOLD_BRIGHT
        : winBand
          ? WARM_PORTAL
          : isRib
            ? CHAMPAGNE
            : v > 0.55
              ? LAVENDER_WALL
              : PEARL_WALL;
      add(
        tx + rad * Math.cos(a),
        y,
        tz + rad * Math.sin(a),
        isCornice || winBand ? 0 : 2,
        isCornice ? 1.35 : winBand ? 1.52 : rng.between(0.45, 0.92),
        0.14,
        isCornice || winBand ? 0.072 : rng.between(0.042, 0.080),
        winBand ? 3 : isCornice ? 2 : 1,
        { rgb, mix: 0.82 }
      );
    }

    // 2b. 高耸优雅的凹曲童话宝石蓝尖塔（双金檐圈 + 密集星钻琉璃瓦光 + 细长金针尖顶！）
    for (let i = 0; i < spireBudget; i++) {
      const a = rng.between(0, TAU);
      const u = Math.pow(rng.rand(), 0.78); // 0=檐口, 1=尖顶
      const rad = r * 1.24 * Math.pow(1 - u, 1.18) + rng.normal(0, 0.010);
      const y = roofY + u * spireH;
      const isEave = u < 0.07;
      const isRidge = Math.abs(Math.sin(a * 6.0)) < 0.10;
      const isDiamond = rng.rand() < 0.14;
      const rgb = isEave
        ? GOLD_BRIGHT
        : isDiamond
          ? DIAMOND_SPIRE
          : isRidge
            ? (isCarnival ? ROSE_ACCENT : DIAMOND_SPIRE)
            : SAPPHIRE_SPIRE;
      add(
        tx + rad * Math.cos(a),
        y,
        tz + rad * Math.sin(a),
        isEave ? 0 : isDiamond ? 4 : 3,
        isEave ? 1.48 : isDiamond ? rng.between(1.22, 1.72) : rng.between(0.65, 1.22),
        0.14,
        isEave ? 0.076 : isDiamond ? 0.068 : rng.between(0.042, 0.082),
        isEave ? 2 : isDiamond ? 10 : 1,
        { rgb, mix: 0.86 }
      );
    }

    // 尖塔底部金色小老虎窗（Dormer Windows，增添经典迪士尼尖塔童话细节！）
    if (hasDormers) {
      for (let d = 0; d < 4; d++) {
        const da = (d / 4) * TAU - Math.PI / 2;
        const dr = r * 1.02;
        const dx = tx + dr * Math.cos(da);
        const dz = tz + dr * Math.sin(da);
        add(dx, roofY + 0.34, dz, 0, 1.55, 0.14, 0.16, 11, { rgb: WARM_PORTAL, mix: 0.88 });
      }
    }

    // 尖塔顶细长鎏金宝针 + 顶端小星芒
    const tipY = roofY + spireH;
    addSegment([tx, tipY, tz], [tx, tipY + 0.56, tz], n(55), {
      rgb: GOLD_BRIGHT,
      mix: 0.88,
      gainMin: 1.25,
      gainMax: 1.72,
      jitter: 0.008,
    });
    add(tx, tipY + 0.58, tz, 4, 1.65, 0.12, 0.28, 10, { rgb: GOLD_BRIGHT, mix: 0.86 });
  };

  for (const [tx, tz, yBase, wallH, r, spireH, budget, hasDormers] of DISNEY_TURRETS) {
    addFairytaleTurret(tx, tz, yBase, wallH, r, spireH, n(budget), hasDormers);
  }

  // =========================================================================
  // 3. 迎宾星光御桥、两侧护城河晶莹音乐喷泉 + 镜湖城堡粒子倒影！
  // =========================================================================
  // 3a. 迎宾石桥 (z = -1.55 .. -4.85) 与 6 盏温暖路灯星珠
  for (let i = 0; i < n(4800); i++) {
    const z = rng.between(-4.85, -1.55);
    const x = rng.between(-1.18, 1.18);
    const isRail = Math.abs(x) > 1.04;
    const y = isRail ? rng.between(0.22, 0.68) : 0.20 + rng.normal(0, 0.015);
    add(x, y, z, isRail ? 0 : 2, isRail ? 1.28 : rng.between(0.48, 0.96), 0.18, rng.between(0.045, 0.085), isRail ? 2 : 1, {
      rgb: isRail ? GOLD_BRIGHT : CHAMPAGNE,
      mix: 0.80,
    });
  }
  for (const lz of [-2.2, -3.5, -4.75]) {
    for (const sx of [-1.14, 1.14]) {
      addSegment([sx, 0.22, lz], [sx, 1.22, lz], n(45), { rgb: GOLD_BRIGHT, mix: 0.86, jitter: 0.01 });
      add(sx, 1.26, lz, 0, 1.65, 0.12, 0.28, 11, { rgb: WARM_PORTAL, mix: 0.88 });
    }
  }

  // 3b. 城堡前护城河对称晶莹水瀑音乐喷泉（实时抛物线水柱，animType = 10）
  addFountain(2.85, 0.22, -2.35, n(7200), { water: true, spreadR: 2.45, minVy: 4.8, maxVy: 7.4, speedMin: 0.44, speedMax: 0.72 });
  addFountain(-2.85, 0.22, -2.35, n(7200), { water: true, spreadR: 2.45, minVy: 4.8, maxVy: 7.4, speedMin: 0.44, speedMax: 0.72 });

  // 3c. 镜湖水面倒影星尘（无边际镜湖倒映城堡大门金光、蓝宝石尖塔与灯影，彻底去除底部硬切弧线！）
  for (let i = 0; i < n(22000); i++) {
    const pick = rng.rand();
    let rx;
    let rz;
    let rgb;
    let gain;
    if (pick < 0.24) {
      // 中央暖金城门倒影光柱
      rx = rng.normal(0, 0.85);
      rz = rng.between(-8.6, -1.8);
      rgb = WARM_PORTAL;
      gain = rng.between(0.45, 1.05) * smooth((rz + 9.2) / 7.0);
    } else if (pick < 0.68) {
      // 城堡 17 座蓝宝石尖塔与银粉塔身的水面竖直碎光倒影
      const t = DISNEY_TURRETS[rng.int(DISNEY_TURRETS.length)];
      rx = t[0] + rng.normal(0, t[4] * 0.85);
      const maxReach = clamp((t[2] + t[3] + t[5]) * 0.82, 2.5, 9.2);
      const d = Math.pow(rng.rand(), 0.75) * maxReach;
      rz = -1.6 - d;
      const isSpireRefl = d > maxReach * 0.52;
      rgb = isSpireRefl ? SAPPHIRE_SPIRE : rng.rand() < 0.55 ? GOLD_BRIGHT : ROSE_ACCENT;
      gain = rng.between(0.32, 0.82) * (1 - d / 10.5);
    } else {
      // 外围湖面漂浮孔明灯暖金倒影与星波
      const r = Math.sqrt(rng.between(2.2 * 2.2, 13.5 * 13.5));
      const a = rng.between(0, TAU);
      rx = r * Math.cos(a);
      rz = r * Math.sin(a) - 1.5;
      rgb = rng.rand() < 0.55 ? GOLD_BRIGHT : rng.rand() < 0.78 ? ROSE_ACCENT : CYAN_SPARK;
      gain = rng.between(0.24, 0.68) * (1 - smooth((r - 6.5) / 8.5));
    }
    add(rx, 0.03 + rng.normal(0, 0.015), rz, 0, gain, 0.16, rng.between(0.055, 0.125), 0, {
      rgb,
      mix: 0.78,
      anim: [7, 1.0, 0, 0],
    });
  }

  // =========================================================================
  // 4. 仙女教母 / 小叮当魔法星尘双螺旋（紧贴城堡自下而上飞旋直冲顶星！）
  // =========================================================================
  for (let i = 0; i < n(16500); i++) {
    const strand = i % 2;
    const t = rng.rand();
    const r = lerp(4.65, 0.35, Math.pow(t, 0.84)) + 0.25 * Math.sin(t * Math.PI * 3.0);
    const ang = TAU * 2.35 * t + strand * Math.PI + 0.35;
    const spread = 0.22 + 0.28 * Math.sin(t * Math.PI);
    const x = r * Math.cos(ang) + rng.normal(0, spread);
    const y = lerp(0.85, 10.85, t) + rng.normal(0, spread * 0.55);
    const z = castleZ + r * Math.sin(ang) + rng.normal(0, spread);
    const isStar = rng.rand() < 0.16;
    add(x, y, z, isStar ? 4 : strand === 0 ? 0 : 1, isStar ? rng.between(1.25, 1.85) : rng.between(0.55, 1.15), 0.16, isStar ? rng.between(0.08, 0.16) : rng.between(0.044, 0.088), isStar ? 10 : 2, {
      rgb: isStar ? GOLD_BRIGHT : strand === 0 ? CHAMPAGNE : ROSE_ACCENT,
      mix: 0.82,
    });
  }

  // =========================================================================
  // 5. 深邃星空与升腾魔法金尘（紧密烘托城堡与孔明灯海）
  // =========================================================================
  addSkyAtmosphere(16000, 3400, 36);

  // 外围轻盈飘浮星尘光点
  for (let i = 0; i < n(5500); i++) {
    const r = Math.sqrt(extra.between(4.5 * 4.5, 16.5 * 16.5));
    const a = extra.between(0, TAU);
    const y = -Math.log(Math.max(1e-7, extra.rand())) * 1.15 + 0.15;
    const fade = (1 - smooth((r - 9.0) / 8.5)) * Math.exp(-y * 0.11);
    add(r * Math.cos(a), y, r * Math.sin(a), extra.pick([0, 1, 2]), fade * extra.between(0.35, 0.85), 0.16, extra.between(0.08, 0.18), 14, {
      rGen: extra,
      speed: extra.between(0.22, 0.65),
    });
  }

  return em.finish();
}
