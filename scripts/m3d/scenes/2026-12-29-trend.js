// 12/29 도안나 트렌드 '해리포터 뷰티' — 거품 색이 바뀌는 몇 초가 패키지보다 먼저 세계관을 말한다
// 흐린 오후 화장품 매장 한쪽, 계단식 진열대 위로 촛불 모양 조명이 둥둥 떠 오르내린다. 손님이 칫솔을 문지르면
// 손바닥 위 거품 덩어리가 흰색→짙은 회색으로 바뀌고, 옆 사람이 깜짝 놀라 가리킨다. 진열대의 작은 병 뚜껑들이 차례로 반짝인다.
export const secs = 3;
export const meta = { place: '흐린 오후 화장품 매장 계단식 진열대와 떠 있는 촛불 조명', where: 'indoor', time: 'overcast', camera: 'dutch', floor: 'wood', figures: 'two-facing', motion: ['candles-float', 'foam-color-change', 'brush-scrub', 'point-surprise', 'cap-sparkle-chase'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x8e8c88); if (scene.fog) scene.fog.color = new THREE.Color(0x8e8c88);
  const R = K.room(scene, { w: 26, d: 16, h: 10, wall: 'stripe', wallColor: '#9c978f', floorStyle: 'wood', windowAt: [8, 6, 4, 4] });
  // 계단식 진열대(3단)와 작은 병들
  const caps = [];
  for (let s = 0; s < 3; s++) { K.box(10 - s * 2.4, 1.2, 2.2, 0x5a554f, -2, 0.6 + s * 1.2, -6.2 + s * 0.0 - s * 0.9, scene);
    const n = 7 - s * 2; for (let i = 0; i < n; i++) { const x = -2 - (n - 1) * 0.65 + i * 1.3, y = 1.2 + s * 1.2, z = -6.2 - s * 0.9;
      const b = K.cyl(0.3, 0.34, 0.9 + (i % 2) * 0.4, i % 3 ? 0xe2dfd7 : 0x6f6a64, x, y + 0.5 + (i % 2) * 0.2, z, scene, 12);
      const c = K.cyl(0.2, 0.2, 0.25, 0x2a2a2a, x, y + 1.1 + (i % 2) * 0.4, z, scene, 10); caps.push(c); } }
  // 떠 있는 촛불 조명
  const candles = [];
  for (let i = 0; i < 6; i++) { const g = new THREE.Group(); scene.add(g); K.cyl(0.18, 0.18, 0.9, 0xf0ede6, 0, 0, 0, g, 10);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 8), K.flat(0xfaf8f0)); f.position.y = 0.6; g.add(f); candles.push({ g, f, x: -8 + i * 3, y: 7 + (i % 2) * 0.9, z: -4 - (i % 3) }); }
  K.cyl(0.35, 0.45, 2.6, 0x4a4744, -0.2, 1.3, 1.4, scene, 14); K.cyl(0.7, 0.7, 0.12, 0xdedbd2, -0.2, 2.65, 1.4, scene, 18);
  // 손님 A: 손바닥 위 거품 덩어리를 들여다봄, 손님 B: 놀라 가리킴
  const A = K.person(scene, { x: -2.0, z: -0.2, rot: -2.3, coat: 0x5e5b57, hair: 'long', hairC: 0x2a2724 });
  const B = K.person(scene, { x: 1.8, z: -0.6, rot: 2.4, coat: 0xb3afa6, hair: 'short' });
  const foam = new THREE.Group(); scene.add(foam);
  const fm = K.lam(0xf4f2ec); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.22 + (i % 3) * 0.06, 10, 8), fm); b.position.set(Math.sin(i * 2.1) * 0.25, Math.cos(i * 1.7) * 0.1 + (i > 3 ? 0.2 : 0), Math.cos(i * 2.1) * 0.25); foam.add(b); }
  const brush = new THREE.Group(); scene.add(brush); K.cyl(0.06, 0.06, 1.4, 0x333333, 0, 0, 0, brush, 6); K.box(0.16, 0.12, 0.35, 0xdddddd, 0, 0.72, 0.1, brush);
  cam.fov = 50; K.shot(cam, 'dutch', [0, 3.2, -2], 12); cam.position.set(6.5, 5.2, 9.0); cam.lookAt(-0.8, 3.4, -3); cam.rotation.z += 0.14; cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    // 거품 색: 흰색 → 짙은 회색 → 흰색
    const c = 0.95 - 0.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.15) / 0.7)));
    fm.color.setRGB(c, c * 0.99, c * 0.97);
    foam.scale.setScalar(1.25 + 0.1 * Math.sin(ph * 4));
    const hand = new THREE.Vector3(-0.2, 2.7, 1.4);
    foam.position.set(hand.x, hand.y + 0.3, hand.z);
    A.pose({ headPitch: 0.45, headYaw: 0.1, lean: 0.12, armL: { fwd: 1.25, out: -0.15, elbow: 1.35 }, armR: { fwd: 1.4 + 0.12 * Math.sin(ph * 8), out: -0.25, elbow: 1.5 } });
    brush.position.set(hand.x + 0.45 + 0.12 * Math.sin(ph * 8), hand.y + 0.6, hand.z + 0.2); brush.rotation.z = 0.9;
    const pt = K.win(ph, 0.35, 0.85, 0.1);
    B.pose({ lean: -0.12 * pt, headYaw: 0.5 * pt, headPitch: 0.25 * pt, torsoYaw: 0.25 * pt, bob: 0.08 * pt * Math.abs(Math.sin(ph * 6)),
      armR: { fwd: 1.3 + 0.4 * pt, out: -0.1, elbow: 0.2, point: pt > 0.3 }, armL: { fwd: 0.6 + 1.2 * pt, out: 0.05, elbow: 2.1 * pt } });
    candles.forEach((k, i) => { k.g.position.set(k.x, k.y + 0.35 * Math.sin(ph + i * 1.1), k.z); k.g.rotation.z = 0.06 * Math.sin(ph * 2 + i); k.f.scale.set(1, 1 + 0.25 * Math.sin(ph * 6 + i), 1); });
    caps.forEach((cp, i) => { const on = Math.floor(u * caps.length) === i; cp.material.color.setHex(on ? 0xf6f4ee : 0x2a2a2a); });
    R.update(ph, 0.08);
  };
}
