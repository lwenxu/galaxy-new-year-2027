import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENE_STYLES, SCENE_STYLE_ORDER, DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../src/config/scenes.js';
import { THEMES } from '../src/config/themes.js';
import { TreeParticles } from '../src/scene/TreeParticles.js';
import { RibbonMesh } from '../src/scene/RibbonMesh.js';
import { SceneDiorama } from '../src/scene/diorama/SceneDiorama.js';
import { SkyLanterns } from '../src/scene/SkyLanterns.js';
import { AmbientFireworks } from '../src/scene/AmbientFireworks.js';

test('SCENE_STYLE_ORDER defines the three Jiangnan New Year acts and resolves legacy aliases safely', () => {
  assert.deepEqual(SCENE_STYLE_ORDER, ['bridge', 'lanterns', 'gala']);
  assert.equal(DEFAULT_SCENE_STYLE, 'bridge');
  assert.equal(resolveSceneStyle('unknown').id, DEFAULT_SCENE_STYLE);
  assert.equal(resolveSceneStyle('disney').id, 'bridge');
  assert.equal(resolveSceneStyle('castle').id, 'bridge');
  assert.equal(resolveSceneStyle('tangled').id, 'lanterns');
  assert.equal(resolveSceneStyle('carnival').id, 'gala');
  assert.equal(resolveSceneStyle('temple').id, 'gala');
  for (const id of SCENE_STYLE_ORDER) {
    const cfg = SCENE_STYLES[id];
    assert.equal(cfg.id, id);
    assert.ok(cfg.name.length > 0);
    assert.ok(cfg.camera.desktopDist >= 15 && cfg.camera.portraitDist >= 20);
  }
});

test('all three Jiangnan water-town particle acts rebuild valid GPU attributes with zero NaN', () => {
  const tp = new TreeParticles(THEMES.classicEmerald, 'bridge');
  const requiredAttrs = [
    ['position', 3],
    ['aScatterPos', 3],
    ['aColorSpec', 3],
    ['aCustomColor', 4],
    ['aAnim', 4],
    ['aSize', 1],
    ['aPhase', 1],
    ['aKind', 1],
    ['aSpeed', 1],
  ];

  for (const id of SCENE_STYLE_ORDER) {
    const total = tp.rebuild(0.16, 1.24, id);
    assert.equal(tp.sceneStyle, id);
    assert.ok(total > 8000, `${id} should emit rich Jiangnan lanterns, blossoms & horizon city lights, got ${total}`);

    const posAttr = tp.geometry.getAttribute('position');
    assert.equal(posAttr.count + 1, total);

    for (const [name, itemSize] of requiredAttrs) {
      const attr = tp.geometry.getAttribute(name);
      assert.ok(attr, `Missing attribute ${name} in ${id}`);
      assert.equal(attr.itemSize, itemSize);
      assert.equal(attr.count, posAttr.count);
      for (let i = 0; i < attr.array.length; i += 37) {
        assert.ok(Number.isFinite(attr.array[i]), `Non-finite value in ${id}.${name}[${i}]`);
      }
    }

    assert.equal(tp.bigSnowUniforms.u_skySpriteMode.value, SCENE_STYLES[id].skySpriteMode);
    assert.equal(tp.starUniforms.u_starScale.value, SCENE_STYLES[id].starScale);

    const animArr = tp.geometry.getAttribute('aAnim').array;
    const animTypes = new Set();
    for (let i = 0; i < animArr.length; i += 4) {
      animTypes.add(Math.round(animArr[i]));
    }
    assert.ok(animTypes.has(7), `${id} must include canal water reflection shimmer (7)`);
    assert.ok(animTypes.has(8), `${id} must include swaying hanging lanterns & blossoms (8)`);
    assert.ok(animTypes.has(11), `${id} must include GPU-animated pure-particle canal boats (11)`);
    assert.ok(animTypes.has(12), `${id} must include GPU-animated pure-particle koi fish lanterns (12)`);
  }
  tp.dispose();
});

test('RibbonMesh and SceneDiorama switch cleanly across all three Jiangnan acts with boats & koi', () => {
  const ribbon = new RibbonMesh(THEMES.classicEmerald, 'bridge');
  let disposed = 0;
  for (const nextId of ['lanterns', 'gala', 'bridge']) {
    const prevGeom = ribbon.geometry;
    prevGeom.addEventListener('dispose', () => disposed++);
    ribbon.setSceneStyle(nextId);
    assert.equal(ribbon.sceneStyle, nextId);
    assert.notEqual(ribbon.geometry, prevGeom);
    assert.ok(ribbon.geometry.getAttribute('position').count > 300);
  }
  assert.equal(disposed, 3);
  ribbon.dispose();

  const diorama = new SceneDiorama(THEMES.classicEmerald, 'bridge');
  for (const id of SCENE_STYLE_ORDER) {
    diorama.setSceneStyle(id);
    assert.equal(diorama.sceneStyle, id);
    assert.equal(diorama.materials.groundUniforms.u_groundMode.value, 0);
    assert.ok(diorama.activeDiorama.boatCount >= 9, 'must animate canal pleasure boats and sampans');
    assert.ok(diorama.activeDiorama.koiCount >= 10, 'must animate luminous koi fish lanterns');
    diorama.update(2.5, 0, 1, -1, 0);
  }
  diorama.setVisible(false);
  assert.equal(diorama.group.visible, false);
  diorama.dispose();
});

test('SkyLanterns builds 900 Kongming lanterns and AmbientFireworks supports click-to-launch', () => {
  const lanterns = new SkyLanterns(THEMES.classicEmerald);
  assert.equal(lanterns.geometry.getAttribute('position').count, 900);
  lanterns.setDensity(1.48);
  lanterns.update(3.2, 600, 1.0, 0, -1, 0, false);
  lanterns.dispose();

  const fw = new AmbientFireworks();
  fw.setPace(1.3);
  fw.triggerWelcomeSalvo();
  fw.launchAtClick({ position: { x: 0, y: 7, z: -20 } }, 0.2, 0.4, THEMES.classicEmerald.sparkColors);
  assert.ok(fw.shells.some((s) => s.origin.w >= 0));
  fw.dispose();
});
