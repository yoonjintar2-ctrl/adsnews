// 12/22 금로동 트렌드 '시즌송 소환'에 붙는 그림 — 흐린 겨울 오후, 눈 쌓인 동네 공원 정자 앞 공터를 넓게 잡은 구도.
// 네 사람이 같은 동작으로 두 팔을 올렸다 내리는 겨울 노래 챌린지를 추고, 삼각대 위 휴대폰이 이를 찍는다.
// 옆의 두 사람은 고개를 맞대고 손으로 입을 가리며 놀라고, 벤치 위 라디오 스피커가 둥둥 뛰며, 눈이 내리고 소나무가 살랑인다.
export const secs = 3;
export const meta = { place: '흐린 겨울 오후 눈 쌓인 동네 공원 정자 앞 공터', where: 'outdoor', time: 'overcast', camera: 'wide', floor: 'plain', figures: 'crowd-dance', motion: ['arms-up-down-sync', 'hands-to-mouth', 'speaker-pulse', 'snow', 'pine-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast' });
  K.floor(scene, { style: 'plain', color: '#e6e5e0' });
  // 정자(지붕 + 기둥)
  const pv = new THREE.Group(); pv.position.set(-1, 0, -14); scene.add(pv);
  [[-4, -2.5], [4, -2.5], [-4, 2.5], [4, 2.5]].forEach(([x, z]) => K.cyl(0.25, 0.25, 4.6, 0x4a443c, x, 2.3, z, pv, 10));
  const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(7, 2.6, 4), K.lam(0x5a5650)), 30); roof.rotation.y = Math.PI / 4; roof.position.y = 5.9; pv.add(roof);
  const snowRoof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 1.6, 4), K.lam(0xf2f1ec)); snowRoof.rotation.y = Math.PI / 4; snowRoof.position.y = 6.6; pv.add(snowRoof);
  K.box(8.6, 0.5, 5.6, 0x6a6258, 0, 0.6, 0, pv);
  // 소나무
  const trees = [[-12, -10, 1.2], [10, -11, 1.0], [13, -6, 0.8]].map(([x, z, s]) => K.tree(scene, { x, z, kind: 'pine', s, h: 7 }));
  // 눈 무더기
  [[-7, -4], [8, -3], [-10, 2]].forEach(([x, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1.4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xf4f3ee)); m.scale.y = 0.45; m.position.set(x, 0, z); scene.add(m); });
  // 춤추는 넷(정면을 카메라 쪽으로: rot=π)
  const D = [[-4.2, -4, 0x4a4744, 'short'], [-1.6, -4.4, 0xb3aea4, 'bun'], [1.0, -4.2, 0x6e6a64, 'long'], [3.6, -4, 0x2f2d2a, 'cap']]
    .map(([x, z, c, h]) => K.person(scene, { x, z, rot: Math.PI, coat: c, hair: h, scale: 0.95 }));
  // 삼각대 휴대폰
  const tp = new THREE.Group(); tp.position.set(4.6, 0, 2.2); tp.rotation.y = 0.6; tp.scale.setScalar(0.8); scene.add(tp);
  [[-0.5, 0.3], [0.5, 0.3], [0, -0.5]].forEach(([x, z]) => K.line([[0, 3, 0], [x, 0, z]], tp));
  const phone = K.box(0.7, 1.3, 0.12, 0x151515, 0, 3.6, 0, tp);
  const rec = new THREE.Mesh(new THREE.CircleGeometry(0.08, 10), K.flat(0xf4f4f0)); rec.position.set(0.22, 4.1, 0.07); tp.add(rec);
  // 구경하는 둘
  const W1 = K.person(scene, { x: 6.4, z: -0.8, rot: -2.3, coat: 0xd0ccc2, hair: 'long', scale: 0.88 });
  const W2 = K.person(scene, { x: 7.8, z: -1.6, rot: -2.5, coat: 0x55524d, hair: 'short', scale: 0.92 });
  // 벤치 + 라디오
  K.bench(scene, { x: -9, z: -1, rot: 0.5 });
  const radio = new THREE.Group(); radio.position.set(-9, 1.35, -1); radio.rotation.y = 0.5; scene.add(radio);
  K.box(1.8, 0.9, 0.6, 0x3a3835, 0, 0.45, 0, radio); K.box(1.2, 0.08, 0.08, 0x222222, 0, 1.1, 0, radio);
  const spk = [-0.5, 0.5].map(x => { const c = K.cyl(0.28, 0.28, 0.1, 0xd8d4ca, x, 0.45, 0.32, radio, 16); c.rotation.x = Math.PI / 2; return c; });
  const S = K.weather(scene, { kind: 'snow', n: 140, box: [36, 14, 18], z0: -4 });
  K.shot(cam, 'wide', [0, 2.6, -3], 15); cam.position.set(0.5, 4.2, 12.5); cam.lookAt(0, 2.8, -4);
  return (t, ph) => {
    S.update(ph);
    trees.forEach((tr, i) => tr.update(ph, 0.04, i));
    // 박자: 한 영상 안에 두 번 팔 올리고 내림(ph*2), 넷이 똑같이
    const up = 0.5 - 0.5 * Math.cos(ph * 2);
    D.forEach((P, i) => P.pose({ bob: 0.12 * Math.abs(Math.sin(ph * 2)), headTilt: 0.15 * Math.sin(ph * 2), torsoYaw: 0.2 * Math.sin(ph * 2 + 1.5),
      armL: { fwd: 0.4 + 2.2 * up, out: 0.5 * (1 - up) + 0.15, elbow: 0.2 }, armR: { fwd: 0.4 + 2.2 * up, out: 0.5 * (1 - up) + 0.15, elbow: 0.2 } }));
    const sur = K.win(ph, 0.15, 0.85, 0.12);
    W1.pose({ headYaw: 0.4 * sur, headPitch: 0.1, lean: 0.08 * sur, armL: { fwd: 0.6 + 1.4 * sur, elbow: 2.2 * sur }, armR: { fwd: 0.6 + 1.4 * sur, elbow: 2.2 * sur } });
    W2.pose({ headYaw: -0.6 * sur, headTilt: -0.15 * sur, armR: { fwd: 0.4 + 1.5 * sur, elbow: 2.0 * sur, point: false }, armL: { fwd: 0.3, out: 0.1 } });
    spk.forEach((c, i) => c.scale.setScalar(1 + 0.18 * Math.max(0, Math.sin(ph * 8 + i))));
    rec.material.color.setHex(Math.sin(ph * 4) > 0 ? 0xf4f4f0 : 0x3a3a3a);
  };
}
