// 12/26 오늘의 광고인 브루스 바턴(1886–1967, BBDO 공동 창업자, '기업에게 사람의 목소리를 입힌' 카피라이터)
// 겨울밤 1920년대풍 공장 지붕 위를 낮은 데서 올려다본다. 코트 입은 사내(가상 묘사, 옆모습·얼굴 세부 없음)가
// 스탠드 마이크 앞에서 손을 펴 말하고, 뒤편 공장 굴뚝이 그 말에 맞춰 연기를 한 덩이씩 뿜는다. 안테나 불빛이 깜박이고, 지붕 깃발이 날린다.
export const secs = 3;
export const meta = { place: '겨울밤 1920년대풍 공장 지붕 위 스탠드 마이크와 무선 안테나', where: 'outdoor', time: 'night', camera: 'low', floor: 'plain', figures: 'solo-side', motion: ['open-hand-speak', 'chimney-puff', 'antenna-blink', 'flag-flutter', 'mic-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', moon: true, stars: 60 });
  K.floor(scene, { style: 'plain', color: '#6f6d69', size: 120 });
  // 지붕 난간
  for (let i = -7; i <= 7; i++) K.box(0.18, 1.1, 0.18, 0x3a3a3a, i * 1.2, 0.55, -3.2, scene);
  K.box(17, 0.12, 0.14, 0x3a3a3a, 0, 1.1, -3.2, scene);
  // 공장 몸체(톱니 지붕) — 창문 격자 대신 큰 문 하나
  const fac = new THREE.Group(); fac.position.set(1.5, 0, -9); scene.add(fac);
  K.box(14, 5, 5, 0x8a867e, 0, 2.5, 0, fac);
  for (let i = 0; i < 4; i++) { const s = K.box(3.4, 0.2, 3.6, 0x5c5953, -5.2 + i * 3.5, 6.0, 0, fac); s.rotation.z = 0.5; }
  K.box(3, 3.2, 0.2, 0x3b3936, 2, 1.6, 2.55, fac);
  // 굴뚝 둘
  const chims = [[-4.5, 9], [5.5, 11]].map(([x, h]) => { K.cyl(0.8, 1.0, h, 0x6b6760, x, h / 2, -2, fac, 14); K.cyl(1.0, 1.0, 0.4, 0x4a4743, x, h, -2, fac, 14); return [x, h]; });
  const puffM = new THREE.MeshLambertMaterial({ color: 0xd8d6d0, transparent: true, opacity: 0.85 });
  const puffs = []; chims.forEach(([x, h], ci) => { for (let k = 0; k < 4; k++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 9), puffM), 80); p.userData = { x: x + 1.5, h, ci, k }; scene.add(p); puffs.push(p); } });
  // 무선 안테나 탑 + 꼭대기 불빛
  const ant = new THREE.Group(); ant.position.set(-7, 0, -3); scene.add(ant);
  [[-0.6, -0.6], [0.6, -0.6], [0, 0.6]].forEach(([a, b]) => K.line([[a, 0, b], [0, 9, 0]], ant));
  for (let y = 1; y < 9; y += 1.4) { const r = 0.6 * (1 - y / 9); K.line([[-r, y, -r], [r, y, -r], [0, y, r], [-r, y, -r]], ant); }
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 9), K.flat(0xf4f2ea)); beacon.position.set(0, 9.2, 0); ant.add(beacon);
  // 깃대 + 깃발(물결)
  K.cyl(0.06, 0.06, 4.2, 0x2a2a2a, 6.5, 2.1, 1.5, scene, 6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.0, 10, 3), new THREE.MeshLambertMaterial({ color: 0xbdbab3, side: THREE.DoubleSide }));
  flag.position.set(7.4, 3.6, 1.5); scene.add(flag); const fb = flag.geometry.attributes.position.array.slice();
  // 스탠드 마이크
  const mic = new THREE.Group(); mic.position.set(0.55, 0, 0.6); scene.add(mic);
  K.cyl(0.35, 0.35, 0.08, 0x1f1f1f, 0, 0.04, 0, mic, 14); K.cyl(0.04, 0.04, 2.5, 0x1f1f1f, 0, 1.1, 0, mic, 6);
  const head = new THREE.Group(); head.position.y = 2.55; mic.add(head);
  K.cyl(0.32, 0.32, 0.12, 0x2b2b2b, 0, 0, 0, head, 16).rotation.z = Math.PI / 2;
  K.box(0.12, 0.5, 0.5, 0xd0cec8, 0, 0, 0, head);
  // 사내: 마이크 쪽(+x)을 향한 옆모습
  const P = K.person(scene, { x: -0.4, z: 0.6, rot: -1.45, coat: 0x2e2e2e, hair: 'short', hairC: 0x2a2a2a });
  const hat = new THREE.Group(); P.headG.add(hat); hat.position.y = 0.55; K.cyl(0.38, 0.4, 0.32, 0x1a1a1a, 0, 0.12, 0, hat, 16); K.cyl(0.6, 0.6, 0.04, 0x1a1a1a, 0, -0.02, 0, hat, 18);
  // 낮은 앵글
  cam.position.set(0.4, 0.9, 9.5); cam.lookAt(0, 3.8, -4); cam.fov = 54; cam.updateProjectionMatrix();
  return (t, ph) => {
    const say1 = K.win(ph, 0.05, 0.4, 0.08), say2 = K.win(ph, 0.5, 0.85, 0.08);
    P.pose({ headPitch: -0.05 - 0.15 * say2, headYaw: 0.05, lean: 0.06 * say1, bob: 0.02 * Math.sin(ph * 2),
      armR: { fwd: 0.9 + 0.6 * say1, out: 0.25 + 0.3 * say1, elbow: 1.0 - 0.6 * say1 },
      armL: { fwd: 0.3 + 1.6 * say2, out: 0.15, elbow: 1.8 - 1.0 * say2 } });
    head.rotation.z = 0.06 * Math.sin(ph * 2);
    beacon.visible = Math.sin(ph * 4) > -0.2;
    puffs.forEach(p => { const { x, h, ci, k } = p.userData; const u = ((ph / 6.2832) + k / 4 + ci * 0.13) % 1; p.position.set(x + u * 3.5, h + 0.6 + u * 4.5, -11); p.scale.setScalar(0.4 + u * 1.3); p.material.opacity = 0.85; });
    const f = flag.geometry.attributes.position; for (let k = 0; k < f.count; k++) { const x = fb[k * 3] + 0.9; f.setZ(k, x * 0.35 * Math.sin(ph * 2 - x * 3)); } f.needsUpdate = true;
  };
}
