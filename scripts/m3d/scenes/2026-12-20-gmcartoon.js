// 12/20 안광주 미니 사설(무신사 비교광고 — 세 번째 저격, 갈아탄 손님은 무엇으로 붙잡나) — 맑은 낮 해변 산책로, 마주 선 아이스크림 수레 둘.
// 가까운 수레와 먼 수레를 비스듬히(더치 앵글) 잡았다. 두 상인이 번갈아 상대 수레를 가리키고 파라솔이 바람에 기울며, 가운데 손님은 양손에 콘을 든 채 고개를 좌우로 돌린다. 갈매기가 돈다.
export const secs = 3;
export const meta = { place: '맑은 낮 해변 산책로 마주 선 아이스크림 수레 두 대', where: 'outdoor', time: 'day', camera: 'dutch', floor: 'sand', figures: 'crowd', motion: ['vendor-point-alternate', 'parasol-tilt', 'customer-headturn', 'gull-circle', 'wave-roll'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', sun: true, clouds: 2 });
  K.floor(scene, { style: 'sand' });
  // 바다
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), K.lam(0x8e979c)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.03, -42); scene.add(sea);
  const waves = []; for (let i = 0; i < 3; i++) { const w = K.box(60, 0.08, 0.25, 0xf2f2ee, 0, 0.08, -12.5 - i * 2.2, scene); waves.push(w); }
  // 산책로 판자
  for (let i = -8; i <= 8; i++) K.box(1.15, 0.1, 5, 0x9e9384, i * 1.2, 0.05, 0.5, scene);
  const cart = (x, sd, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -sd * 0.5; scene.add(g);
    K.box(2.6, 1.4, 1.4, 0xe6e2da, 0, 1.25, 0, g); K.box(2.7, 0.12, 1.5, 0x3a3a3a, 0, 2.0, 0, g);
    [-1, 1].forEach(s => { const w = K.cyl(0.4, 0.4, 0.2, 0x222222, s * 0.9, 0.42, 0.75, g, 14); w.rotation.x = Math.PI / 2; });
    // 도형 표시(동그라미/세모)
    const sign = new THREE.Mesh(sd < 0 ? new THREE.RingGeometry(0.25, 0.4, 28) : new THREE.RingGeometry(0.22, 0.42, 3), K.flat(0x1a1a1a)); sign.position.set(0, 1.3, 0.72); g.add(sign);
    const par = new THREE.Group(); par.position.set(0, 2.0, 0); g.add(par);
    K.cyl(0.05, 0.05, 2.4, 0x333333, 0, 1.2, 0, par, 8);
    const can = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.8, 12), K.lam(sd < 0 ? 0xf0eee8 : 0x6a6662)), 30); can.position.y = 2.5; par.add(can);
    const v = K.person(scene, { x: x - sd * 1.9, z: z - 0.6, rot: sd * Math.PI / 2 - sd * 0.4, coat: sd < 0 ? 0x77726c : 0x4c4844, hair: sd < 0 ? 'cap' : 'bun', scale: 0.95 });
    return { par, v }; };
  const A = cart(-3.4, -1, 2.0), B = cart(5.0, 1, -7.5);
  // 손님: 카메라 쪽을 보고 서서 양손에 콘
  const C = K.person(scene, { x: 0.6, z: -1.6, rot: Math.PI * 0.8, coat: 0x8b8680, pants: 0x3a3835, hair: 'long', scale: 0.95 });
  C.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.5).forEach((sp, i) => { const el = sp.children.find(o => o.isGroup); const c = new THREE.Group(); c.position.y = -1.0; el.add(c);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.45, 10), K.lam(0xb59f7a)); cone.rotation.x = Math.PI; cone.position.y = 0.1; c.add(K.inked(cone, 30)); const sc = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), K.lam(i ? 0x5a5550 : 0xf4f1ea)); sc.position.y = 0.42; c.add(K.inked(sc, 50)); });
  const gulls = [K.bird(scene, { cx: -3, cy: 9, cz: -8, rx: 7, rz: 3 }), K.bird(scene, { cx: 4, cy: 10, cz: -10, rx: 6, rz: 2, s: 0.8 })];
  cam.position.set(7.5, 3.2, 11); cam.lookAt(0.2, 2.0, -2.0); cam.rotation.z += 0.12;
  return (t, ph) => {
    sk.update(ph); gulls.forEach((g, i) => g.update && g.update(ph + i * 3));
    waves.forEach((w, i) => { w.position.z = -12.5 - i * 2.2 + Math.sin(ph + i) * 0.6; });
    const a = K.win(ph, 0.05, 0.45, 0.08), b = K.win(ph, 0.55, 0.95, 0.08);
    A.par.rotation.z = 0.12 * Math.sin(ph * 2); B.par.rotation.z = 0.12 * Math.sin(ph * 2 + 1);
    // 상인은 화면 안쪽(-z)을 보게 만들어졌으니 몸을 돌려 서로를 향한다
    A.v.pose({ torsoYaw: 0, headYaw: 0.2, lean: 0.06 * a, armR: { fwd: 1.5 * a + 0.1, out: 0.3, elbow: 0.15, point: a > 0.4 }, armL: { fwd: 0.2, elbow: 0.4 } });
    B.v.pose({ torsoYaw: 0, headYaw: -0.2, lean: 0.06 * b, armL: { fwd: 1.5 * b + 0.1, out: 0.3, elbow: 0.15, point: b > 0.4 }, armR: { fwd: 0.2, elbow: 0.4 } });
    C.pose({ headYaw: 0.9 * (a - b), headTilt: 0.1 * Math.sin(ph * 2), armL: { fwd: 0.9, out: 0.35, elbow: 1.1 }, armR: { fwd: 0.9, out: 0.35, elbow: 1.1 }, bob: 0.03 * Math.abs(Math.sin(ph * 2)) });
  };
}
