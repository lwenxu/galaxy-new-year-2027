import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENE_STYLES, SCENE_STYLE_ORDER, DEFAULT_SCENE_STYLE, resolveSceneStyle } from '../src/config/scenes.js';
import { THEMES } from '../src/config/themes.js';
import { TreeParticles } from '../src/scene/TreeParticles.js';
import { RibbonMesh } from '../src/scene/RibbonMesh.js';
import { SceneDiorama } from '../src/scene/diorama/SceneDiorama.js';
import { SkyLanterns } from '../src/scene/SkyLanterns.js';
import { CartoonFireworks, CARTOON_SHAPE_NAMES, buildCartoonShapePoints } from '../src/scene/CartoonFireworks.js';

test('SCENE_STYLE_ORDER defines the three Disney gala acts and resolveSceneStyle handles legacy aliases safely', () => {
  assert.deepEqual(SCENE_STYLE_ORDER, ['disney', 'tangled', 'carnival']);
  assert.equal(resolveSceneStyle('unknown').id, DEFAULT_SCENE_STYLE);
  assert.equal(resolveSceneStyle('castle').id, 'disney');
  assert.equal(resolveSceneStyle('bridge').id, 'tangled');
  assert.equal(resolveSceneStyle('temple').id, 'carnival');
  for (const id of SCENE_STYLE_ORDER) {
    const cfg = SCENE_STYLES[id];
    assert.equal(cfg.id, id);
    assert.ok(cfg.name.length > 0);
    assert.ok(cfg.camera.desktopDist >= 15 && cfg.camera.portraitDist >= 20);
  }
});

test('all three Disney castle particle acts rebuild valid GPU attributes with zero NaN', () => {
  const tp = new TreeParticles(THEMES.classicEmerald, 'disney');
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
    assert.ok(total > 40000, `${id} should emit dense Disney castle particles, got ${total}`);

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
    assert.ok(animTypes.has(7), `${id} must include mirror lake water shimmer (7)`);
    assert.ok(animTypes.has(10), `${id} must include castle moat water fountains (10)`);
  }
  tp.dispose();
});

test('RibbonMesh and SceneDiorama switch cleanly across all three Disney acts without NaN', () => {
  const ribbon = new RibbonMesh(THEMES.classicEmerald, 'disney');
  let disposed = 0;
  for (const nextId of ['tangled', 'carnival', 'disney']) {
    const prevGeom = ribbon.geometry;
    prevGeom.addEventListener('dispose', () => disposed++);
    ribbon.setSceneStyle(nextId);
    assert.equal(ribbon.sceneStyle, nextId);
    assert.notEqual(ribbon.geometry, prevGeom);
    assert.ok(ribbon.geometry.getAttribute('position').count > 500);
  }
  assert.equal(disposed, 3);
  ribbon.dispose();

  const diorama = new SceneDiorama(THEMES.classicEmerald, 'disney');
  for (const id of SCENE_STYLE_ORDER) {
    diorama.setSceneStyle(id);
    assert.equal(diorama.sceneStyle, id);
    assert.equal(diorama.materials.groundUniforms.u_groundMode.value, 3);
    diorama.update(2.5, 0, 1, -1, 0);
  }
  diorama.setVisible(false);
  assert.equal(diorama.group.visible, false);
  diorama.dispose();
});

test('SkyLanterns and CartoonFireworks build all 6 cartoon firework shapes with finite GPU buffers', () => {
  const lanterns = new SkyLanterns(THEMES.classicEmerald);
  assert.ok(lanterns.geometry.getAttribute('position').count >= 400);
  lanterns.setDensity(1.48);
  lanterns.update(3.2, 600, 1.0, 0, -1, 0, false);
  lanterns.dispose();

  assert.equal(CARTOON_SHAPE_NAMES.length, 6);
  for (let s = 0; s < CARTOON_SHAPE_NAMES.length; s++) {
    const pts = buildCartoonShapePoints(s);
    assert.equal(pts.length, 768);
    for (const [x, y, role, size] of pts) {
      assert.ok(Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(role) && Number.isFinite(size));
    }
  }

  const cf = new CartoonFireworks();
  assert.ok(cf.geometry.getAttribute('aSampleIdx').count === 4 * 768 * 3);
  cf.setPace(1.3);
  cf.triggerWelcomeSalvo();
  cf.dispose();
});
