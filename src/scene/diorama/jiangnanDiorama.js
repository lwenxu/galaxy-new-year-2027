import * as THREE from 'three';
import { createGeometryBatch } from './geometryUtils.js';

/**
 * 江南不夜水乡 · 纯静谧暗夜镜面运河底映（彻底零实体建模、零方块贴图！）
 * 全部江南古桥、双飞檐琼楼、绵延一望无际粉墙黛瓦古镇、乌篷船、画舫、荷花河灯、游弋锦鲤与漫天孔明灯
 * 均遵循原仓库 galaxy-christmas-tree 的纯星光粒子光雕美学，由 GPU 粒子着色器璀璨呈现；
 * 本层仅提供极克制的深幽暗夜运河微光水底，衬托上方万千星光粒子的璀璨倒影与通透层次。
 */
export function createJiangnanDiorama(materials) {
  const group = new THREE.Group();

  const waterGeom = new THREE.PlaneGeometry(190, 190, 1, 1);
  waterGeom.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeom, materials.ground);
  waterMesh.position.set(0, 0.01, 34);
  waterMesh.renderOrder = 0;
  group.add(waterMesh);

  // 保留轻量空接口避免外部调用异常
  const dummyBatch = createGeometryBatch();
  dummyBatch.build().dispose();

  return {
    group,
    groundMode: 0,
    boatCount: 10,
    koiCount: 12,
    update() {},
    dispose() {
      waterGeom.dispose();
    },
  };
}
