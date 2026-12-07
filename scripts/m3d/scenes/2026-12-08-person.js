// 12/08 오늘의 광고인 마르셀 블뢰스탱블랑셰 — 밤, 옛 파리 대로의 줄무늬 차양 상점(드러그스토어) 앞. 길모퉁이 옆에서 비스듬히, 낮게 본다.
// 중절모 쓴 신사가 문 위 별 네온을 가리키고, 옆 사람이 고개를 돌려 올려다본다. 차양 자락이 바람에 펄럭, 네온 별이 깜박, 진열창 안 둥근 등이 흔들.
export const secs = 3;
export const meta = { place: '밤 옛 파리 대로 줄무늬 차양 상점 앞 인도', where: 'outdoor', time: 'night', camera: 'side', floor: 'asphalt', figures: 'two-back', motion: ['awning-flutter', 'neon-blink', 'point', 'head-turn', 'hat-tip'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'night', moon: true, stars: 30 });
  K.floor(scene, { style: 'asphalt' });
  // 인도 턱
  K.box(40, 0.3, 6, 0x8a8884, 0, 0.15, -3);
  // 상점 건물 정면(창문 대신 돌 띠)
  K.box(22, 14, 1, 0x7c7a76, 0, 7, -7);
  for (let i = 0; i < 4; i++) K.box(22.2, 0.25, 1.1, 0x5e5c58, 0, 8 + i * 1.6, -6.9);
  for (let i = -3; i <= 3; i++) { K.box(1.4, 2.2, 0.3, 0x3c3c3c, i * 3, 11.5, -6.4); K.box(1.8, 0.2, 0.6, 0x555555, i * 3, 10.3, -6.2); }
  // 진열창(밝게 빛나는 면) + 기둥
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(18, 4.6), K.flat(0xf2efe4)); glow.position.set(0, 3.0, -6.45); scene.add(glow);
  [-9.2, -3, 3, 9.2].forEach(x => K.box(0.5, 5, 0.5, 0x2e2e2e, x, 2.8, -6.3));
  // 진열창 안 선반 실루엣
  for (let r = 0; r < 2; r++) for (let k = -8; k <= 8; k++) if (Math.abs(k) % 3 !== 0) K.box(0.35, 0.7, 0.2, 0x8a8680, k * 1.0, 1.6 + r * 1.4, -6.35);
  // 진열창 안 둥근 등(흔들림)
  const globes = [-6, 0, 6].map(x => { const g = new THREE.Group(); g.position.set(x, 5.2, -6.2); scene.add(g); K.line([[0, 0, 0], [0, -0.7, 0]], g); const b = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), K.flat(0xffffff)); b.position.y = -0.95; g.add(b); return g; });
  // 줄무늬 차양: 조각마다 자락이 따로 펄럭
  const flaps = [];
  for (let i = 0; i < 16; i++) {
    const hinge = new THREE.Group(); hinge.position.set(-9.4 + i * 1.25, 6.4, -6.1); hinge.rotation.x = -0.55; scene.add(hinge);
    K.box(1.24, 0.06, 2.2, i % 2 ? 0x2a2a2a : 0xe6e4dc, 0, 0, 1.1, hinge);
    const fl = new THREE.Group(); fl.position.set(0, 0, 2.2); hinge.add(fl);
    K.box(1.24, 0.5, 0.05, i % 2 ? 0x2a2a2a : 0xe6e4dc, 0, -0.25, 0, fl); flaps.push(fl);
  }
  // 별 네온(문 위)
  const shp = new THREE.Shape(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 0.45 : 1.1, a = k * Math.PI / 5 + Math.PI / 2; k ? shp.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : shp.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const star = new THREE.Mesh(new THREE.ShapeGeometry(shp), K.flat(0xfbfaf4)); star.position.set(0, 9.6, -6.35); star.scale.setScalar(1.3); scene.add(star);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.07, 6, 40), K.flat(0xdedcd4)); ring.position.copy(star.position); scene.add(ring);
  // 가로등
  const lb = K.streetLamp(scene, { x: -11, z: -1.5, h: 6.5 });
  // 신사(중절모) — 옆모습으로 별을 가리킴
  const A = K.person(scene, { x: -2.6, z: 0.8, rot: -0.75, coat: 0x3e3c3a, hair: 'short', hairC: 0x2a2a2a });
  const hat = new THREE.Group(); hat.position.y = 0.62; A.headG.add(hat);
  K.cyl(0.62, 0.62, 0.05, 0x1e1e1e, 0, 0, 0, hat, 20); K.cyl(0.36, 0.42, 0.42, 0x1e1e1e, 0, 0.22, 0, hat, 16);
  // 같이 온 사람(긴 머리) — 고개를 돌려 올려다봄
  const B = K.person(scene, { x: -6.2, z: 0.4, rot: -1.2, coat: 0x8a8580, hair: 'long', hairC: 0x1a1a1a });
  cam.position.set(12, 2.2, 7.5); cam.lookAt(-2, 5.0, -3.5);
  return (t, ph) => {
    flaps.forEach((f, i) => { f.rotation.x = Math.sin(ph * 2 + i * 0.7) * 0.35; });
    const on = K.win(ph, 0.1, 0.35, 0.04) + K.win(ph, 0.45, 0.95, 0.04);
    star.material.color.setScalar(0.45 + 0.55 * on); ring.material.color.setScalar(0.35 + 0.5 * on);
    globes.forEach((g, i) => { g.rotation.z = Math.sin(ph + i) * 0.12; });
    const pt = K.win(ph, 0.12, 0.78, 0.1);
    A.pose({ headYaw: 0.5, headPitch: -0.35 * pt, torsoYaw: 0.25, armR: { fwd: 2.3 * pt + 0.15, out: 0.3, elbow: 0.15, point: pt > 0.5 }, armL: { fwd: 0.2, out: 0.05, elbow: 0.4 } });
    hat.rotation.x = -0.12 * K.win(ph, 0.55, 0.75, 0.06);
    const lk = K.win(ph, 0.3, 0.92, 0.1);
    B.pose({ headYaw: 0.5 - 0.8 * lk, headPitch: -0.5 * lk, torsoYaw: 0.2, armL: { fwd: 0.2, out: 0.1, elbow: 0.3 }, armR: { fwd: 0.5 + 0.9 * lk, out: 0.2, elbow: 1.6 * lk } });
    sk.update(ph);
  };
}
