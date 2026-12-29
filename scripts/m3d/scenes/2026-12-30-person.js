// 12/30 오늘의 광고인 장폴 구드 — 광고 한 편을 거리 축제처럼 연출한 이미지 마술사(가상 묘사, 실존 인물 얼굴 없음)
// 흐린 낮 가로수 대로 한복판. 바퀴 달린 수레 위 거대한 북을 고수가 내리치고, 몸을 길게 늘린 듯한 무용수가
// 팔을 하늘로 뻗는다. 맨 앞에는 메가폰을 든 연출가의 뒷모습이 손을 들어 박자를 맞추고 꽃종이가 흩날린다.
export const secs = 3;
export const meta = { place: '흐린 낮 가로수 대로 한복판 수레 위 거대한 북과 길쭉한 무용수', where: 'outdoor', time: 'overcast', camera: 'low', floor: 'asphalt', figures: 'crowd', motion: ['drum-beat', 'drum-skin-pulse', 'tall-dancer-sway', 'megaphone-cue', 'confetti', 'pennant-wave'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'overcast', clouds: 2 });
  K.floor(scene, { style: 'asphalt' });
  // 가로수 두 줄
  for (let i = 0; i < 5; i++) { K.tree(scene, { x: -11, z: -6 - i * 7, kind: 'bare', h: 7 }); K.tree(scene, { x: 11, z: -6 - i * 7, kind: 'bare', h: 7 }); }
  // 수레와 거대한 북
  const cart = new THREE.Group(); cart.position.set(-2.6, 0, -12); scene.add(cart);
  K.box(6, 0.5, 4, 0x5c564e, 0, 0.9, 0, cart);
  [-2.2, 2.2].forEach(a => [-1.7, 1.7].forEach(b => { const w = K.cyl(0.6, 0.6, 0.3, 0x2a2a2a, a, 0.6, b, cart, 14); w.rotation.x = Math.PI / 2; }));
  const drum = new THREE.Group(); drum.position.set(0, 3.6, 0); drum.rotation.y = -Math.PI / 2 + 0.35; cart.add(drum);
  const shell = K.cyl(2.2, 2.2, 1.8, 0x7b6e60, 0, 0, 0, drum, 28); shell.rotation.z = Math.PI / 2;
  const skin = new THREE.Mesh(new THREE.CircleGeometry(2.05, 28), K.lam(0xe9e5da)); skin.position.x = 0.92; skin.rotation.y = Math.PI / 2; drum.add(skin);
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; K.line([[-0.9, Math.cos(a) * 2.2, Math.sin(a) * 2.2], [0.9, Math.cos(a + 0.6) * 2.2, Math.sin(a + 0.6) * 2.2]], drum); }
  // 고수(북 오른쪽 옆에서 두 팔로 내리침)
  const D = K.person(scene, { x: 0.3, z: -12.6, rot: Math.PI / 2 - 0.2, coat: 0x2f2d2b, hair: 'cap' });
  // 길쭉한 무용수(몸을 길게 늘린 실루엣)
  const T = K.person(scene, { x: 4.8, z: -9, rot: 0.25, coat: 0x1d1d1d, pants: 0x1d1d1d, hair: 'bun' });
  T.root.scale.set(0.85, 1.7, 0.85);
  K.box(90, 2.6, 1, 0x8e8c86, 0, 1.3, -40, scene); // 먼 산울타리(지평선 가림)
  // 깃발 줄(작은 삼각기)
  const pens = [];
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 3), K.lam(i % 2 ? 0xdedad0 : 0x444240)); p.rotation.x = Math.PI; p.position.set(-10 + i * 2.5, 7.6 - Math.sin(i / 8 * Math.PI) * 1.1, -16); scene.add(p); pens.push(p); }
  K.line(Array.from({ length: 9 }, (_, i) => [-10 + i * 2.5, 8.05 - Math.sin(i / 8 * Math.PI) * 1.1, -16]), scene);
  // 연출가 뒷모습(앞쪽 왼편) + 메가폰
  const M = K.person(scene, { x: -3.6, z: -2.2, rot: 0.15, coat: 0x55524d, hair: 'short', hairC: 0x2a2a2a });
  const mega = new THREE.Group(); M.headG.add(mega); mega.position.set(0.05, 0.25, -0.75);
  const horn = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.14, 1.0, 14, 1, true), new THREE.MeshLambertMaterial({ color: 0xd8d4ca, side: THREE.DoubleSide })), 30); horn.rotation.x = Math.PI / 2; mega.add(horn);
  // 구경꾼 몇(멀리 가장자리)
  [[-8, -8, 0.3], [-7, -10, 0.1], [8, -6, -0.3], [7.4, -4, -0.2]].forEach(([x, z, r], i) => K.person(scene, { x, z, rot: r + (x < 0 ? -0.6 : 0.6), coat: [0x6a6762, 0x8a867f, 0x4c4a47, 0x77736d][i], hair: i % 2 ? 'long' : 'short', scale: 0.95 }));
  const W = K.weather(scene, { kind: 'confetti', n: 110, box: [26, 12, 16], z0: -8 });
  cam.fov = 52; K.shot(cam, 'low', [0, 2.4, -8], 16); cam.position.set(0.8, 0.7, 6); cam.lookAt(0.4, 4.2, -9); cam.updateProjectionMatrix();
  return (t, ph) => {
    const beat = Math.pow(Math.max(0, Math.sin(ph * 4)), 3); // 한 바퀴에 네 번 내리침
    D.pose({ bob: 1.15, lean: 0.15 + 0.1 * beat, headPitch: 0.2, armL: { fwd: 2.6 - 1.5 * beat, out: 0.2, elbow: 0.6 + 0.6 * beat }, armR: { fwd: 2.4 - 1.4 * beat, out: 0.3, elbow: 0.5 + 0.7 * beat } });
    skin.scale.setScalar(1 - 0.04 * beat); drum.rotation.x = 0.02 * beat;
    const sw = Math.sin(ph);
    T.pose({ torsoYaw: 0.3 * sw, lean: -0.08, headTilt: 0.2 * sw, headYaw: 0.4 * Math.sin(ph * 2),
      armL: { fwd: 2.9, out: 0.4 + 0.25 * sw, elbow: 0.1 }, armR: { fwd: 2.7 - 0.6 * Math.max(0, -sw), out: 0.5 - 0.2 * sw, elbow: 0.2 } });
    const cue = K.win(ph, 0.1, 0.45, 0.1) + K.win(ph, 0.6, 0.9, 0.1);
    M.pose({ headYaw: 0.25 * sw, headPitch: -0.15, armR: { fwd: 1.6 + 1.0 * cue, out: 0.25, elbow: 0.3 }, armL: { fwd: 1.5, out: -0.05, elbow: 1.9 } });
    // 메가폰은 연출가 왼손 앞(입 쪽)
    pens.forEach((p, i) => { p.rotation.z = 0.35 * Math.sin(ph * 2 + i * 0.7); });
    W.update(ph); S.update && S.update(ph);
  };
}
