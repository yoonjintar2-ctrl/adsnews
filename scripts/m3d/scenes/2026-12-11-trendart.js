// 12/11 금로동 트렌드 '제철코어' 그림 — 맑은 낮 항구 수산시장 좌판. 손님(어깨 너머로 보이는 뒷모습)이 휴대폰을 들어 얼음 위 큰 생선과 딸기 상자를 찍고,
// 좌판 너머 상인이 고개를 끄덕이며 생선을 가리킨다. 얼음 위 생선 꼬리가 퍼덕이고, 차양이 바람에 펄럭이며, 갈매기가 지나간다.
export const secs = 3;
export const meta = { place: '맑은 낮 항구 수산시장 얼음 좌판', where: 'outdoor', time: 'day', camera: 'ots', floor: 'plain', figures: 'two-facing', motion: ['fish-flop', 'phone-raise', 'awning-flap', 'gull', 'seller-nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', sun: true, clouds: 3 });
  K.floor(scene, { style: 'plain', color: '#b9b7b0' });
  // 뒤쪽 바다(물 판) + 정박한 배 한 척
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), K.lam(0x8e979c)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.02, -34); scene.add(sea);
  const boat = new THREE.Group(); boat.position.set(-8, 0.4, -24); scene.add(boat);
  K.box(6, 1.2, 2, 0x5c5a56, 0, 0.6, 0, boat); K.box(2, 1.6, 1.6, 0xdedbd2, 0.8, 2.0, 0, boat); K.box(0.12, 4, 0.12, 0x333333, -1.5, 3, 0, boat);
  // 좌판(긴 탁자) + 얼음 판
  const st = new THREE.Group(); st.position.set(0, 0, -4); scene.add(st);
  K.box(7, 2.4, 2.2, 0x6c6259, 0, 1.2, 0, st);
  K.box(6.6, 0.25, 1.9, 0xe8e8e4, 0, 2.52, 0, st);
  // 기둥 + 차양(줄무늬 천, 바람에 펄럭)
  [-3.4, 3.4].forEach(x => K.box(0.15, 5.4, 0.15, 0x333333, x, 2.7, -1.2, st));
  const awTex = K.canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e8e5dc' : '#55524e'; g.fillRect(i * 32, 0, 32, h); } });
  const awning = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.6, 16, 4), new THREE.MeshLambertMaterial({ map: awTex, side: THREE.DoubleSide })); awning.position.set(0, 5.3, -0.2); awning.rotation.x = -1.15; st.add(awning);
  // 큰 생선(몸통 + 꼬리)
  const fish = new THREE.Group(); fish.position.set(-1.2, 2.85, 0.2); fish.rotation.y = 0.15; st.add(fish);
  const fb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), K.lam(0x7d7f82))); fb.scale.set(3.2, 0.7, 0.9); fish.add(fb);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.flat(0x111111)); eye.position.set(-1.35, 0.1, 0.38); fish.add(eye);
  const tailG = new THREE.Group(); tailG.position.set(1.55, 0, 0); fish.add(tailG);
  const tail = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 4), K.lam(0x5f6164))); tail.rotation.z = Math.PI / 2; tail.position.x = 0.35; tail.scale.set(1, 1, 0.25); tailG.add(tail);
  // 딸기 상자
  const crate = K.box(1.8, 0.5, 1.1, 0x9a8a72, 1.9, 2.9, 0.1, st);
  for (let i = 0; i < 10; i++) { const b = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 8), K.lam(0x4e4a48))); b.rotation.x = Math.PI; b.position.set(1.3 + (i % 5) * 0.3, 3.3, -0.2 + Math.floor(i / 5) * 0.5); st.add(b); }
  // 상인(좌판 뒤, 손님 쪽을 봄 = +z → rot π)
  const S = K.person(scene, { x: 0.6, z: -5.8, rot: Math.PI, coat: 0x8a8680, hair: 'cap' });
  K.box(1.3, 1.4, 0.06, 0xdedbd2, 0, 0.7, 0.62, S.torso); // 앞치마
  // 손님(앞, 뒷모습, 어깨 너머)
  const C = K.person(scene, { x: -2.6, z: 0.9, rot: -0.35, coat: 0x2f2f2f, hair: 'bun' });
  const phone = K.box(0.36, 0.62, 0.06, 0x151515, 0, 0, 0, C.torso);
  const gull = K.bird(scene, { cx: 2, cy: 9, cz: -12, rx: 9, rz: 3, s: 1.2 });
  cam.position.set(-1.4, 5.6, 5.4); cam.lookAt(0.4, 3.1, -4.6);
  return (t, ph) => {
    const raise = K.win(ph, 0.1, 0.85, 0.15);
    C.pose({ headPitch: -0.1, headYaw: 0.1, armR: { fwd: 1.2 + 0.4 * raise, out: -0.35, elbow: 0.9 - 0.4 * raise }, armL: { fwd: 1.2 + 0.4 * raise, out: -0.35, elbow: 0.9 - 0.4 * raise } });
    phone.position.set(0, 1.55 + 0.35 * raise, -1.05); phone.rotation.x = -0.2;
    tailG.rotation.y = 0.5 * Math.sin(ph * 4) * K.win(ph, 0.2, 0.7, 0.1); fish.rotation.z = 0.05 * Math.sin(ph * 4) * K.win(ph, 0.2, 0.7, 0.1);
    const nod = Math.sin(ph * 2);
    S.pose({ headPitch: -0.15 + 0.15 * nod, armR: { fwd: 1.1, out: 0.1, point: true }, armL: { fwd: 0.3, elbow: 1.2 } });
    const p = awning.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 3 + p.getX(k) * 0.9) * 0.12 * (1.3 - p.getY(k) / 2)); p.needsUpdate = true;
    if (gull && gull.update) gull.update(ph);
    sk.update(ph);
  };
}
