// 12/29 오늘의 광고인 키스 라인하드 — 햄버거 대신 '오늘 하루 쉬어 가라'는 기분을 노래 한 줄로 판 광고인, 재즈 애호가
// 해 질 녘 공원 잔디밭. 나무 아래 놓인 낡은 업라이트 피아노 앞에서 사내(가상 묘사, 뒷모습)가 건반을 치고,
// 피크닉 담요 위의 가족이 박자에 맞춰 고개를 흔들고 아이가 손뼉을 친다. 음표 모양 종이가 떠오르고, 그네가 흔들린다.
export const secs = 3;
export const meta = { place: '해 질 녘 공원 잔디밭 나무 아래 업라이트 피아노와 피크닉 담요', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'grass', figures: 'pianist-back-plus-family', motion: ['piano-keys', 'head-bob-sync', 'child-clap', 'notes-float', 'swing-sway', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass', color: '#8d9184', size: 500 });
  const T = K.tree(scene, { x: -7, z: -9, kind: 'round', h: 9, s: 1.3 });
  const T2 = K.tree(scene, { x: 11, z: -16, kind: 'round', h: 7 });
  // 피아노(업라이트) — 카메라 반대쪽을 향해 놓이고 연주자는 뒷모습
  const pi = new THREE.Group(); pi.position.set(-2.2, 0, -5.4); scene.add(pi);
  K.box(4.2, 3.4, 1.4, 0x3a3532, 0, 1.9, -0.5, pi); K.box(4.2, 0.3, 1.0, 0x2e2a28, 0, 2.15, 0.6, pi);
  const keys = []; for (let i = 0; i < 14; i++) keys.push(K.box(0.26, 0.1, 0.7, i % 3 === 1 ? 0x1a1a1a : 0xf2efe8, -1.75 + i * 0.27, 2.35, 0.7, pi));
  [-1.9, 1.9].forEach(x => K.box(0.25, 1.9, 0.3, 0x2e2a28, x, 0.95, 0.9, pi));
  K.box(2.2, 0.25, 0.9, 0x4a433b, 0, 1.4, 2.0, pi);
  const P = K.person(scene, { x: -2.2, z: -3.2, rot: 0, coat: 0x2f2d2b, hair: 'short', hairC: 0x8a8782 });
  P.root.position.y = -0.55;
  // 피크닉 담요와 가족
  const bl = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.6), K.lam(0xd6d2c8)); bl.rotation.x = -Math.PI / 2; bl.position.set(4.2, 0.03, -2.4); scene.add(bl);
  for (let i = 1; i < 5; i++) K.line([[1.7 + i, 0.05, -4.2], [1.7 + i, 0.05, -0.6]], scene);
  const D = K.person(scene, { x: 5.6, z: -3.2, rot: 1.0, coat: 0x6f6a64, hair: 'long', hairC: 0x2a2724 }); D.root.position.y = -1.2;
  const Kd = K.person(scene, { x: 3.2, z: -1.6, rot: 0.6, coat: 0xb5b0a6, hair: 'bun', scale: 0.62 });
  const basket = K.box(1.0, 0.7, 0.7, 0x7a6e60, 2.2, 0.35, -3.6, scene);
  for (let i = 0; i < 16; i++) { const b = K.inked(new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 + (i % 3) * 0.5, 1), K.lam(0x7a8070)), 30); b.position.set(-30 + i * 4, 0.9, -26 - (i % 2) * 2); b.scale.y = 0.7; scene.add(b); }
  // 그네(먼 뒤쪽 나무 가지에서)
  const sw = new THREE.Group(); sw.position.set(-7, 6.4, -9); scene.add(sw);
  K.line([[-0.6, 0, 0], [-0.6, -4.4, 0]], sw); K.line([[0.6, 0, 0], [0.6, -4.4, 0]], sw); K.box(1.5, 0.12, 0.5, 0x6a5f52, 0, -4.45, 0, sw);
  // 떠오르는 음표(검은 동그라미 + 막대, 글자 없음)
  const notes = [0, 1, 2, 3].map(i => { const g = new THREE.Group(); scene.add(g); const h = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), K.flat(0x1c1c1c)); h.scale.set(1.3, 1, 0.5); g.add(h); K.box(0.04, 0.7, 0.04, 0x1c1c1c, 0.2, 0.35, 0, g); return g; });
  cam.fov = 50; K.shot(cam, 'low', [0, 2, -4], 14); cam.position.set(1.2, 0.9, 7.5); cam.lookAt(0.6, 3.4, -5); cam.updateProjectionMatrix();
  return (t, ph) => {
    const beat = Math.abs(Math.sin(ph * 3));
    P.pose({ headTilt: 0.12 * Math.sin(ph * 3), headPitch: 0.15, lean: 0.1 + 0.05 * beat, torsoYaw: 0.12 * Math.sin(ph),
      armL: { fwd: 1.2 + 0.12 * Math.sin(ph * 6), out: -0.05 + 0.1 * Math.sin(ph), elbow: 0.9 }, armR: { fwd: 1.2 + 0.12 * Math.sin(ph * 6 + 1.5), out: -0.05 - 0.1 * Math.sin(ph), elbow: 0.9 } });
    keys.forEach((k, i) => { k.position.y = 2.35 - 0.06 * Math.max(0, Math.sin(ph * 6 + i * 1.3)); });
    D.pose({ headTilt: 0.18 * Math.sin(ph * 3), headYaw: -0.6, armL: { fwd: 0.5, elbow: 1.4 }, armR: { fwd: 0.5, elbow: 1.4 } });
    const cl = Math.abs(Math.sin(ph * 6));
    Kd.pose({ bob: 0.1 * beat, headYaw: -0.8, headPitch: -0.2, armL: { fwd: 1.5, out: 0.25 * cl, elbow: 1.2 }, armR: { fwd: 1.5, out: 0.25 * cl, elbow: 1.2 } });
    notes.forEach((n, i) => { const v = ((ph / 6.2832) + i / 4) % 1; n.position.set(-2.2 + Math.sin(v * 6 + i) * 1.2 + i * 0.4, 4.6 + v * 4.2, -5.2); n.rotation.z = Math.sin(v * 8) * 0.4; n.scale.setScalar(v < 0.85 ? 1 : (1 - v) / 0.15); });
    sw.rotation.x = 0.22 * Math.sin(ph);
    basket.rotation.y = 0;
    T.update(ph, 0.04); T2.update(ph, 0.03, 1); S.update(ph);
  };
}
