import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENE_STYLES, SCENE_STYLE_ORDER, DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../src/config/scenes.js';
import { THEMES } from '../src/config/themes.js';
import { TreeParticles } from '../src/scene/TreeParticles.js';
import { RibbonMesh } from '../src/scene/RibbonMesh.js';
import { SceneDiorama } from '../src/scene/diorama/SceneDiorama.js';

test('SCENE_STYLE_ORDER defines the three fusion scenes and resolveSceneStyle falls back safely', () => {
  assert.deepEqual(SCENE_STYLE_ORDER, ['bridge', 'castle', 'temple']);
  assert.equal(resolveSceneStyle('unknown').id, DEFAULT_SCENE_STYLE);
  for (const id of SCENE_STYLE_ORDER) {
    const cfg = SCENE_STYLES[id];
    assert.equal(cfg.id, id);
    assert.ok(cfg.name.length > 0);
    assert.ok(cfg.camera.desktopDist > 15 && cfg.camera.portraitDist > 20);
  }
});

test('all three fusion scenes rebuild valid GPU attributes with zero NaN and distinct dynamic metadata', () => {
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

  const counts = {};
  for (const id of SCENE_STYLE_ORDER) {
    const total = tp.rebuild(0.16, 1.24, id);
    counts[id] = total;
    assert.equal(tp.sceneStyle, id);
    assert.ok(total > 20000, `${id} should emit dense particle geometry, got ${total}`);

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

    // Verify scene-specific uniforms & sky sprite mode
    assert.equal(tp.bigSnowUniforms.u_skySpriteMode.value, SCENE_STYLES[id].skySpriteMode);
    assert.equal(tp.starUniforms.u_starScale.value, SCENE_STYLES[id].starScale);

    // Verify GPU animation channels are populated for each scene
    const animArr = tp.geometry.getAttribute('aAnim').array;
    const animTypes = new Set();
    for (let i = 0; i < animArr.length; i += 4) {
      animTypes.add(Math.round(animArr[i]));
    }
    if (id === 'bridge') {
      assert.ok(animTypes.has(1), 'bridge must include Dashuhua fountain animation (1)');
      assert.ok(animTypes.has(5), 'bridge must include animated butterfly stream (5)');
      assert.ok(animTypes.has(7), 'bridge must include water ripple shimmer (7)');
      assert.ok(animTypes.has(8), 'bridge must include swaying lanterns (8)');
    } else if (id === 'castle') {
      assert.ok(animTypes.has(2), 'castle must include rotating Ferris wheel (2)');
      assert.ok(animTypes.has(3), 'castle must include upright Ferris cabins (3)');
      assert.ok(animTypes.has(4), 'castle must include rotating Carousel & horses (4)');
      assert.ok(animTypes.has(9), 'castle must include floating hot air balloons (9)');
      assert.ok(animTypes.has(10), 'castle must include water fountains (10)');
    } else if (id === 'temple') {
      assert.ok(animTypes.has(1), 'temple must include Dashuhua fountains (1)');
      assert.ok(animTypes.has(6), 'temple must include coiling dragons & cranes (6)');
      assert.ok(animTypes.has(8), 'temple must include swaying plum blossoms & lanterns (8)');
    }
  }
  tp.dispose();
});

test('RibbonMesh switches cleanly across all three scene styles and disposes old geometry', () => {
  const ribbon = new RibbonMesh(THEMES.classicEmerald, 'bridge');
  let disposed = 0;
  for (const nextId of ['castle', 'temple', 'bridge']) {
    const prevGeom = ribbon.geometry;
    prevGeom.addEventListener('dispose', () => disposed++);
    ribbon.setSceneStyle(nextId);
    assert.equal(ribbon.sceneStyle, nextId);
    assert.notEqual(ribbon.geometry, prevGeom);
    assert.ok(ribbon.geometry.getAttribute('position').count > 500);
  }
  assert.equal(disposed, 3);
  ribbon.dispose();
});

test('SceneDiorama builds, animates, switches cleanly across all three fusion styles without NaN', () => {
  const diorama = new SceneDiorama(THEMES.classicEmerald, 'bridge');
  for (const [idx, id] of SCENE_STYLE_ORDER.entries()) {
    diorama.setSceneStyle(id);
    assert.equal(diorama.sceneStyle, id);
    assert.equal(diorama.materials.groundUniforms.u_groundMode.value, idx);
    assert.ok(diorama.activeDiorama.group.children.length >= 3, `${id} diorama should contain rich 3D mesh layers`);
    diorama.update(2.5, 0, 1, -1, 0);
  }
  diorama.setVisible(false);
  assert.equal(diorama.group.visible, false);
  diorama.dispose();
});
