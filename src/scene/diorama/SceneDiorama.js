import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../../config/scenes.js';
import { createDioramaMaterials } from './materials.js';
import { createJiangnanDiorama } from './jiangnanDiorama.js';

/**
 * 江南不夜水乡 · 3D 建筑群、水上船队、锦鲤荷花河灯与镜面运河管理器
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
    this.activeDiorama = createJiangnanDiorama(this.materials, cfg.id);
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
