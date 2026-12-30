import * as THREE from 'three';
import { DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../../config/scenes.js';
import { createDioramaMaterials } from './materials.js';
import { createDisneyDiorama } from './disneyDiorama.js';

/**
 * 迪士尼星愿城堡 · 静默夜空遮挡核与镜湖水瀑管理器
 * 彻底零塑料建模感：负责内部夜空剪影遮挡（防粒子透视重影并凸显后方大烟花）与镜湖水面反光。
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
    this.activeDiorama = createDisneyDiorama(this.materials, cfg.id);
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
