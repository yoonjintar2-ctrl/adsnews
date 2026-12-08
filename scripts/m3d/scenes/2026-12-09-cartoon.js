// 12/09 금로동 사설(유튜버 이름을 빌린 가짜 광고 영업) — 비 내리는 밤, 식당 뒷문 앞 젖은 골목. 기울어진(더치) 구도.
// 뒷문 불빛 아래 사장이 진동하는 휴대폰을 들여다보며 고개를 젓고, 골목 건너 전봇대 뒤에서 웃는 얼굴 가면(막대)을 든 사람이 들썩인다. 비가 내리고, 뒷문 전등이 깜박.
export const secs = 3;
export const meta = { place: '비 내리는 밤 식당 뒷문 앞 젖은 골목', where: 'outdoor', time: 'night', camera: 'dutch', floor: 'asphalt', figures: 'two-apart', motion: ['rain', 'phone-buzz', 'mask-bob', 'door-light-flicker', 'head-shake'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  K.sky(scene, { time: 'night', stars: 0 });
  K.floor(scene, { style: 'asphalt' });
  // 왼쪽 식당 뒷벽(벽돌 느낌 띠) + 뒷문
  K.box(1, 9, 24, 0x6e6a66, -7, 4.5, -4);
  for (let i = 0; i < 9; i++) K.box(1.05, 0.08, 24, 0x5a5652, -7, 0.6 + i, -4);
  K.box(0.3, 4.2, 2.4, 0x2a2a2a, -6.4, 2.1, 1);
  const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 3.8), K.flat(0xf0ede2)); doorGlow.rotation.y = Math.PI / 2; doorGlow.position.set(-6.2, 2.0, 1); scene.add(doorGlow);
  // 문 위 전등(벽에 붙은 갓)
  K.cyl(0.2, 0.6, 0.5, 0x333333, -6.0, 4.9, 1);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.flat(0xffffff)); bulb.position.set(-6.0, 4.6, 1); scene.add(bulb);
  // 쓰레기통·박스 더미
  K.cyl(0.7, 0.6, 1.6, 0x4c4c4c, -5.6, 0.8, -3); K.box(1.4, 1, 1.2, 0x8c8780, -5.4, 0.5, -5.2); K.box(1, 0.8, 1, 0x9a958d, -5.5, 1.4, -5.1);
  // 오른쪽 담장 + 전봇대
  K.box(0.6, 3, 24, 0x7d7b77, 7.5, 1.5, -4);
  K.cyl(0.25, 0.3, 11, 0x3a3a3a, 4.6, 5.5, -3.6);
  K.line([[4.6, 10, -3.6], [-6.5, 8.6, -12]], scene); K.line([[4.6, 9.4, -3.6], [12, 9.0, 2]], scene);
  // 사장님(앞치마) — 옆모습, 휴대폰을 얼굴 앞에
  const A = K.person(scene, { x: -3.4, z: 1.4, rot: -1.75, coat: 0xd8d6d0, hair: 'short', hairC: 0x222222 });
  const apron = K.box(1.05, 1.5, 0.08, 0x9c9890, 0, 0.7, -0.62, A.torso);
  const phone = new THREE.Group(); scene.add(phone);
  const ph1 = K.box(0.35, 0.6, 0.06, 0x111111, 0, 0, 0, phone);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.5), K.flat(0xffffff)); scr.position.z = -0.04; scr.rotation.y = Math.PI; phone.add(scr);
  // 가면 든 사람 — 전봇대 뒤, 모자 + 막대 가면
  const B = K.person(scene, { x: 3.6, z: -3.0, rot: 2.1, coat: 0x3a3a3a, hair: 'cap', hairC: 0x222222 });
  const stick = new THREE.Group(); scene.add(stick);
  K.cyl(0.04, 0.04, 1.6, 0x222222, 0, -0.8, 0, stick, 6);
  const maskTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f6f5f0'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 10; g.stroke();
    g.lineWidth = 12; g.beginPath(); g.arc(85, 110, 22, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(171, 110, 22, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    g.fillStyle = '#111'; g.beginPath(); g.arc(128, 150, 55, 0.1, Math.PI - 0.1); g.fill(); });
  const mask = new THREE.Mesh(new THREE.CircleGeometry(0.75, 28), new THREE.MeshBasicMaterial({ map: maskTex, side: THREE.DoubleSide })); stick.add(mask);
  const bphone = K.box(0.3, 0.5, 0.06, 0x111111, 0, 0, 0);
  const rain = K.weather(scene, { kind: 'rain', n: 140, box: [22, 13, 18], z0: -3 });
  // 물웅덩이(반사광)
  const pud = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), K.flat(0x9a9a96)); pud.rotation.x = -Math.PI / 2; pud.position.set(-1.5, 0.02, 3.2); pud.scale.set(1.4, 0.6, 1); scene.add(pud);
  cam.position.set(4.5, 3.4, 12.5); cam.lookAt(0.2, 3.0, -1.5); cam.rotation.z += 0.13;
  const v = new THREE.Vector3();
  return (t, ph) => {
    rain.update(ph);
    const flick = K.win(ph, 0.62, 0.68, 0.01) + K.win(ph, 0.74, 0.78, 0.01);
    bulb.material.color.setScalar(1 - 0.6 * flick); doorGlow.material.color.setScalar(0.94 - 0.35 * flick);
    const shake = K.win(ph, 0.35, 0.8, 0.08);
    A.pose({ headYaw: 0.15 + Math.sin(ph * 6) * 0.35 * shake, headPitch: 0.25, torsoYaw: 0.1, armR: { fwd: 1.2, out: -0.05, elbow: 1.7 }, armL: { fwd: 0.5 + 0.9 * shake, out: 0.25, elbow: 0.6 * shake } });
    A.torso.updateMatrixWorld(true);
    // 휴대폰은 오른손 근처(머리 앞)에 고정, 진동
    A.headG.getWorldPosition(v); const bz = K.win(ph, 0.05, 0.3, 0.03);
    phone.position.set(v.x + 0.6 + Math.sin(ph * 40) * 0.04 * bz, v.y - 0.25, v.z + 0.15); phone.rotation.y = -1.75;
    scr.material.color.setScalar(0.55 + 0.45 * Math.max(bz, shake));
    // 가면 사람: 전봇대 옆으로 고개를 내밀고 가면을 들썩
    const peek = K.win(ph, 0.15, 0.85, 0.12);
    B.root.position.x = 3.7 - 0.9 * peek;
    B.pose({ headYaw: -0.4, torsoYaw: -0.3 * peek, lean: 0.05, armR: { fwd: 1.6, out: -0.25, elbow: 1.2 }, armL: { fwd: 0.9 + 0.5 * peek, out: 0.15, elbow: 1.4 } });
    B.headG.getWorldPosition(v);
    stick.position.set(v.x - 0.86 * 0.6, v.y + 0.3 + Math.sin(ph * 2) * 0.12, v.z + 0.5 * 0.6); stick.rotation.y = -0.6; stick.rotation.z = Math.sin(ph * 2) * 0.12;
    bphone.position.set(v.x - 0.3, v.y - 1.0, v.z + 0.7); bphone.rotation.y = -0.6;
    pud.material.color.setScalar(0.55 + 0.1 * Math.sin(ph * 3));
  };
}
