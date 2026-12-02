// 12/03 도안나 미니 사설 「액자 틀 하나로 '우리'를 찍는 사진관」 — 밤 골목 사진관 쇼윈도 앞, 길에 선 커다란 빈 액자 틀. 두 사람이 틀 안을 가리키며 마주 본다. 로우앵글.
export const secs = 3;
export const meta = { place: '밤 골목 사진관 쇼윈도 앞 빈 액자 틀', where: 'outdoor', time: 'night', camera: 'low', floor: 'asphalt', figures: 'two-facing', motion: ['flash-pop', 'point-frame', 'turn-face', 'sign-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  K.sky(scene, { time: 'night', stars: 30 });
  K.floor(scene, { style: 'asphalt' });
  // 사진관 건물 정면 + 쇼윈도(불빛)
  B(22, 10, 1, 0x5a5652, 0, 5, -8);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), K.flat(0xe9e4d6)); glow.position.set(-3, 3.2, -7.45); scene.add(glow);
  B(9.4, 0.3, 0.4, 0x2a2a2a, -3, 5.6, -7.3); B(9.4, 0.3, 0.4, 0x2a2a2a, -3, 0.9, -7.3);
  // 쇼윈도 안 액자들
  [[-6, 3.4, 1.2, 1.6], [-4.2, 3.8, 1, 1.2], [-1.4, 3.2, 1.6, 2], [0.4, 3.9, 0.9, 1.1]].forEach(([x, y, w, h]) => { B(w, h, 0.1, 0x3a3a3a, x, y, -7.35); B(w - 0.3, h - 0.3, 0.12, 0xbfbab0, x, y, -7.33); });
  // 문 + 흔들리는 걸이 간판(도형만)
  B(2.2, 4.4, 0.2, 0x2c2c2c, 5, 2.2, -7.4);
  const sgG = new THREE.Group(); sgG.position.set(8.5, 6.6, -6.6); scene.add(sgG);
  B(0.1, 1, 0.1, 0x222222, 0, -0.5, 0, sgG); const sg = B(1.6, 1.2, 0.15, 0xd8d4c8, 0, -1.6, 0, sgG); CY(0.35, 0.35, 0.2, 0x222222, 0, -1.6, 0.1, sgG).rotation.x = Math.PI / 2;
  // 길 위의 커다란 빈 액자 틀(이젤)
  const fr = new THREE.Group(); fr.position.set(0, 0, -2); scene.add(fr);
  B(5.4, 0.45, 0.3, 0x3b3530, 0, 6.2, 0, fr); B(5.4, 0.45, 0.3, 0x3b3530, 0, 1.6, 0, fr); B(0.45, 5, 0.3, 0x3b3530, -2.5, 3.9, 0, fr); B(0.45, 5, 0.3, 0x3b3530, 2.5, 3.9, 0, fr);
  [-1.5, 1.5].forEach(a => { const l = CY(0.08, 0.08, 6.5, 0x2a2a2a, a, 3, 0.7, fr); l.rotation.x = -0.15; });
  // 플래시 빛(터짐)
  const fl = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); fl.position.set(-6.5, 3.4, 1.2); scene.add(fl);
  B(0.9, 0.7, 0.6, 0x1a1a1a, -6.5, 2.8, 1); [[-0.3], [0.3]].forEach(([a]) => CY(0.04, 0.04, 2.8, 0x222222, -6.5 + a, 1.3, 1));
  const A = K.person(scene, { x: -2.6, z: 0.6, coat: 0x8f8a82, hair: 'long', rot: -0.9 });
  const Q = K.person(scene, { x: 2.8, z: 0.4, coat: 0x3c3c3c, hair: 'cap', rot: 0.9 });
  K.streetLamp(scene, { x: -10, z: -5, h: 6 });
  K.shot(cam, 'low', [0, 2.5, -1], 16);
  return (t, p) => {
    fl.material.opacity = Math.max(0, 1 - Math.abs(((p / 6.2832) % 1) - 0.5) * 8) * 0.9; fl.scale.setScalar(1 + fl.material.opacity * 0.8);
    const w = K.win(p, 0.15, 0.7, 0.12);
    A.pose({ headYaw: 0.3 + 0.6 * w, torsoYaw: 0.2 * w, armR: { fwd: 1.4 * w + 0.2, point: true, out: 0.1 }, armL: { fwd: 0.2 } });
    const w2 = K.win(p, 0.35, 0.95, 0.12);
    Q.pose({ headYaw: -0.4 - 0.7 * w2, headPitch: -0.1 * w2, armL: { fwd: 0.6 * w2, elbow: 1.8 * w2 }, armR: { fwd: 0.15 } });
    sgG.rotation.z = Math.sin(p) * 0.12;
  };
}
