// 12/28 오늘의 광고인 레스터 원더먼 — 광고가 소비자에게 '답장'을 받게 만든 다이렉트 마케팅의 아버지
// 흐린 아침 옛 우체국 분류실. 옆모습의 사내(가상 묘사, 얼굴 세부 없음)가 분류대 앞에서 쿠폰 답장 봉투를 받아
// 나무 우편함 칸에 하나씩 꽂는다. 투입구로 봉투가 차례로 떨어지고, 소인 도장이 쿵 찍히고, 벽시계 진자가 흔들린다.
export const secs = 3;
export const meta = { place: '흐린 아침 옛 우체국 분류실 나무 우편함 벽과 분류대', where: 'indoor', time: 'overcast', camera: 'side', floor: 'wood', figures: 'solo-side', motion: ['envelope-slide-in', 'chute-drop', 'stamp-press', 'pendulum-swing', 'head-turn'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x9b9894); if (scene.fog) scene.fog.color = new THREE.Color(0x9b9894);
  K.room(scene, { w: 24, d: 14, h: 9, wall: 'panel', wallColor: '#a8a39a', floorStyle: 'wood', windowAt: [-7, 5.6, 3.2, 3.4] });
  // 우편함 벽(뒤쪽, 6x4 칸)
  const wall = new THREE.Group(); wall.position.set(2.5, 1.2, -6.4); scene.add(wall);
  K.box(8.4, 5.8, 0.9, 0x6a5f52, 0, 2.9, 0, wall);
  const slots = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const x = -3.4 + c * 1.36, y = 0.8 + r * 1.36; K.box(1.15, 1.15, 0.3, 0x2c2a27, x, y, 0.35, wall);
    const env = K.box(0.9, 0.6, 0.05, 0xeeebe3, x, y - 0.1, 0.52, wall); env.visible = ((r * 6 + c) % 3) === 0; slots.push(env); }
  // 분류대
  K.box(6, 0.25, 2.6, 0x7a6e60, 2.0, 3.1, -2.6, scene);
  [[-0.8, -3.7], [4.8, -3.7], [-0.8, -1.5], [4.8, -1.5]].forEach(([x, z]) => K.box(0.25, 3, 0.25, 0x4a433b, x, 1.5, z, scene));
  // 봉투 더미
  for (let i = 0; i < 7; i++) { const e = K.box(1.1, 0.06, 0.75, i % 2 ? 0xe9e6de : 0xd6d2c8, 0.2 + (i % 2) * 0.1, 3.28 + i * 0.07, -2.6, scene); e.rotation.y = (i % 3 - 1) * 0.12; }
  // 투입구(오른쪽 위 관)와 떨어지는 봉투
  K.box(1.4, 3.2, 1.4, 0x55504a, 6.4, 6.6, -2.6, scene);
  const fall = [0, 1].map(() => K.box(1.0, 0.05, 0.7, 0xf2efe8, 6.4, 4.8, -2.6, scene));
  // 소인 도장
  const stamp = new THREE.Group(); stamp.position.set(2.6, 3.3, -2.4); scene.add(stamp);
  K.cyl(0.25, 0.25, 0.25, 0x222222, 0, 0.12, 0, stamp, 14); K.cyl(0.09, 0.09, 0.7, 0x6a5f52, 0, 0.55, 0, stamp, 10); K.cyl(0.2, 0.2, 0.22, 0x6a5f52, 0, 0.95, 0, stamp, 12);
  const mark = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), K.flat(0x333333)); mark.rotation.x = -Math.PI / 2; mark.position.set(2.6, 3.24, -2.4); scene.add(mark);
  K.box(1.2, 0.04, 0.8, 0xf2efe8, 2.6, 3.23, -2.4, scene);
  // 벽시계와 진자
  K.box(1.4, 3.2, 0.4, 0x4a433b, -3.6, 5.8, -6.6, scene);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), K.flat(0xf2f0ea)); face.position.set(-3.6, 6.7, -6.38); scene.add(face);
  const pend = new THREE.Group(); pend.position.set(-3.6, 6.0, -6.35); scene.add(pend);
  K.cyl(0.03, 0.03, 1.4, 0x222222, 0, -0.7, 0, pend, 6); const bob = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), K.flat(0xb5ab90)); bob.position.y = -1.45; pend.add(bob);
  // 사내(옆모습): 분류대 앞, 화면 오른쪽을 본다
  const P = K.person(scene, { x: -2.6, z: -1.0, rot: -Math.PI / 2, coat: 0x3a3836, pants: 0x2a2a2a, hair: 'short', hairC: 0x1c1c1c });
  cam.fov = 46; K.shot(cam, 'side', [1.8, 3.6, -2.6], 1); cam.position.set(0.5, 4.9, 11.5); cam.lookAt(1.2, 4.1, -3); cam.updateProjectionMatrix();
  // side 구도: 카메라를 왼쪽 앞에서 옆으로 본다(사내는 옆모습)
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    const reach = K.win(ph, 0.05, 0.4, 0.08), file = K.win(ph, 0.45, 0.8, 0.08);
    P.pose({ headYaw: 0.8 * file - 0.3 * reach, headPitch: -0.15 + 0.25 * reach, torsoYaw: 0.5 * file - 0.2 * reach, lean: 0.12 * reach,
      armR: { fwd: 0.8 + 0.6 * reach + 1.0 * file, out: 0.15 * file, elbow: 1.1 - 0.6 * file },
      armL: { fwd: 0.6 + 0.5 * reach, out: 0.05, elbow: 1.5 } });
    // 우편함 칸이 하나씩 채워진다(반복 끝에 원래대로)
    const n = Math.floor(u * 8); slots.forEach((e, i) => { e.visible = ((i % 3) === 0) || (i % 3 === 1 && Math.floor(i / 3) < n); });
    fall.forEach((e, i) => { const v = (u * 2 + i * 0.5) % 1; e.position.y = 4.9 - v * 1.5; e.rotation.z = Math.sin(v * 6) * 0.3; e.visible = v < 0.95; });
    const hit = K.win(ph, 0.55, 0.68, 0.04); stamp.position.y = 3.3 + 0.7 * (1 - hit); mark.visible = u > 0.62;
    pend.rotation.z = 0.25 * Math.sin(ph * 2);
  };
}
