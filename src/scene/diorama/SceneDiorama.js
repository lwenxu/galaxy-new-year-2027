import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../../config/scenes.js';
import { createDioramaMaterials } from './materials.js';
import { createBridgeDiorama } from './bridgeDiorama.js';
import { createCastleDiorama } from './castleDiorama.js';
import { createTempleDiorama } from './templeDiorama.js';

/**
 * 3 大融合盛景实景流光模型管理器：
 * 按需切换与缓存/重建对应 3D 实景模型，并驱动摩天轮、旋转木马、热气球、金蝶、双龙、瑞鹤、
 * 打铁花与水面倒影的实时 GPU/变换动画。
 */
export class SceneDiorama {
  constructor(initialTheme, initialStyle = DEFAULT_SCENE_STYLE) {
    this.group = new THREE.Group();
    this.materials = createDioramaMaterials(initialTheme);
    this.sceneStyle = null;
    this.activeDiorama = null;
    this.setSceneStyle(initialStyle);
  }

  setSceneStyle(styleId) {
    const cfg = resolveSceneStyle(styleId);
    if (this.sceneStyle === cfg.id && this.activeDiorama) return;

    if (this.activeDiorama) {
      this.group.remove(this.activeDiorama.group);
      this.activeDiorama.dispose();
      this.activeDiorama = null;
    }

    this.sceneStyle = cfg.id;
    if (cfg.id === 'castle') {
      this.activeDiorama = createCastleDiorama(this.materials);
    } else if (cfg.id === 'temple') {
      this.activeDiorama = createTempleDiorama(this.materials);
    } else {
      this.activeDiorama = createBridgeDiorama(this.materials);
    }

    this.materials.groundUniforms.u_groundMode.value = this.activeDiorama.groundMode;
    this.group.add(this.activeDiorama.group);
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
  }

  setLerpedTheme(paletteVectors) {
    const pal = this.materials.sharedUniforms.u_palette.value;
    for (let i = 0; i < 5; i++) {
      pal[i].copy(paletteVectors[i]);
    }
  }

  update(elapsed, scatterFactor, introProgress = 1, countdown = -1, countdownRestore = 0) {
    const u = this.materials.sharedUniforms;
    u.u_time.value = elapsed;
    u.u_scatter.value = scatterFactor;
    u.u_intro.value = introProgress;
    u.u_countdown.value = countdown;
    u.u_countdownRestore.value = countdownRestore;
    this.activeDiorama?.update(elapsed);
  }

  dispose() {
    if (this.activeDiorama) {
      this.group.remove(this.activeDiorama.group);
      this.activeDiorama.dispose();
      this.activeDiorama = null;
    }
    this.materials.dispose();
  }
}
