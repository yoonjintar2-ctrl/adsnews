// 12/07 도안나 트렌드 「영상 속 산타 옷이 장바구니로」(산타 룩) — 눈 내리는 밤, 옷가게 쇼윈도 앞 인도를 낮은 곳에서 올려다본다.
// 쇼윈도 안 원형 받침 위 산타 원피스 마네킹이 천천히 돌고, 앞의 두 사람이 서로 돌아보며 한 사람이 쇼윈도를 가리킨다. 눈이 내리고 처마의 별 장식이 깜박인다.
export const secs = 3;
export const meta = { place: '눈 내리는 밤 옷가게 쇼윈도 앞 인도', where: 'outdoor', time: 'night', camera: 'low', floor: 'asphalt', figures: 'two-facing', motion: ['snow', 'mannequin-turn', 'point-window', 'star-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'night', stars: 20 });
  K.floor(scene, { style: 'plain', color: '#cfcfca' });
  // 상점 외벽 + 쇼윈도
  // 벽(쇼윈도 구멍을 남기고 조각으로) + 안쪽 진열 공간
  K.box(5, 9, 1, 0x8a8680, -8.5, 4.5, -5.5); K.box(7, 9, 1, 0x8a8680, 7.5, 4.5, -5.5);
  K.box(10, 2.9, 1, 0x8a8680, -1, 7.55, -5.5); K.box(10, 1.1, 1, 0x6a6862, -1, 0.55, -5.5);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), K.flat(0xe6e3da)); back.position.set(-1, 3.6, -8.4); scene.add(back);
  K.box(10, 0.2, 3, 0xbdbab2, -1, 1.1, -7); [-6, 4].forEach(x => { const sw = new THREE.Mesh(new THREE.PlaneGeometry(3, 5), K.flat(0xcfccc4)); sw.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; sw.position.set(x, 3.6, -7); scene.add(sw); });
  K.box(10.4, 0.25, 0.3, 0x1a1a1a, -1, 6.1, -4.95); K.box(10.4, 0.25, 0.3, 0x1a1a1a, -1, 1.1, -4.95); [-6.1, 4.1].forEach(x => K.box(0.25, 5.2, 0.3, 0x1a1a1a, x, 3.6, -4.95));
  // 차양
  const aw = K.box(11, 0.2, 2.2, 0x6a6a66, -1, 7.0, -4.7); aw.rotation.x = 0.35;
  // 문
  K.box(2.2, 5, 0.3, 0x2a2a2a, 7, 2.5, -4.9); K.cyl(0.12, 0.12, 0.2, 0xdddddd, 6.3, 2.5, -4.7, scene, 8).rotation.x = Math.PI / 2;
  // 쇼윈도 안: 받침 + 마네킹(산타 원피스: 짙은 몸판 + 흰 털 테두리)
  const plinth = K.cyl(1.4, 1.4, 0.4, 0x555552, -1, 1.4, -7, scene, 28);
  const man = new THREE.Group(); man.position.set(-1, 1.5, -7); man.scale.setScalar(1.12); scene.add(man);
  const skirt = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.6, 22, 1, true), K.lam(0x5a5654, { side: THREE.DoubleSide })), 40); skirt.position.y = 1.0; man.add(skirt);
  const trim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.13, 8, 26), K.lam(0xf6f6f2)), 40); trim.rotation.x = Math.PI / 2; trim.position.y = 0.25; man.add(trim);
  const bod = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 1.1, 16), K.lam(0x5a5654)), 40); bod.position.y = 2.2; man.add(bod);
  const belt = K.cyl(0.42, 0.42, 0.14, 0x1a1a1a, 0, 1.68, 0, man, 16);
  const buck = K.box(0.2, 0.2, 0.05, 0xf0f0ec, 0, 1.68, 0.43, man);
  const col = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.1, 8, 20), K.lam(0xf6f6f2)), 40); col.rotation.x = Math.PI / 2; col.position.y = 2.76; man.add(col);
  const mh = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), K.lam(0xdedcd6)), 40); mh.scale.y = 1.2; mh.position.y = 3.25; man.add(mh);
  const hat = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 14), K.lam(0x5a5654)), 40); hat.position.set(0.05, 3.75, 0); hat.rotation.z = -0.4; man.add(hat);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), K.lam(0xf6f6f2)); pom.position.set(0.32, 4.02, 0); man.add(pom);
  // 쇼윈도 선물 상자
  [[-4.5, 1.55], [2.6, 1.55]].forEach(([x, y], i) => { K.box(1.1, 0.9, 0.9, i ? 0x8a8a86 : 0x3a3a3a, x, y - 0.1, -7.3); K.box(0.15, 0.95, 0.95, 0xf0f0ec, x, y - 0.1, -7.3); });
  // 처마 별 장식(깜박)
  const stars = [-5, -2.5, 0, 2.5].map((x, i) => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 0.14 : 0.34, a = k * Math.PI / 5 + Math.PI / 2; k ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0xf8f6ee, transparent: true })); m.position.set(x, 6.6, -3.7); scene.add(m); K.line([[x, 6.95, -3.75], [x, 6.6, -3.75]], scene); return m; });
  // 가로등
  const lb = K.streetLamp(scene, { x: -9, z: -2.5, h: 6.5 });
  // 두 사람(마주 보며 가리키기)
  const A = K.person(scene, { x: -4.6, z: -0.6, coat: 0x3a3a3a, hair: 'cap', scale: 0.95 });
  const B = K.person(scene, { x: 2.6, z: -0.2, coat: 0x8a8682, hair: 'long', scale: 0.92 });
  const bag = K.box(0.7, 0.8, 0.3, 0xe8e6e0, 3.55, 0.85, -0.1);
  const sn = K.weather(scene, { kind: 'snow', n: 140, box: [26, 11, 10], z0: -1 });
  cam.position.set(0.2, 1.0, 10.5); cam.lookAt(-0.6, 3.9, -4);
  return (t, ph) => {
    man.rotation.y = ph; // 한 바퀴
    const pt = K.win(ph, 0.12, 0.62, 0.1), look = K.win(ph, 0.45, 0.95, 0.1);
    A.pose({ headYaw: -1.2 * look, torsoYaw: -0.45 * look, armR: { fwd: 0.5 + 1.4 * pt, out: -0.35 * pt, point: pt > 0.4 }, armL: { fwd: 0.1 }, bob: 0.04 * Math.sin(ph * 2) });
    B.pose({ headYaw: 1.2 * look, torsoYaw: 0.45 * look, headPitch: -0.15 * (1 - look), armL: { fwd: 0.9 * look, elbow: 2.2 * look }, armR: { fwd: 0.2 } });
    stars.forEach((m, i) => { m.material.opacity = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(ph * 2 + i * 1.6)); });
    sn.update(ph);
  };
}
