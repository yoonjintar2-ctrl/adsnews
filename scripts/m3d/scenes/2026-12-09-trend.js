// 12/09 도안나 트렌드 '빅 리본' — 해 질 녘 마당 테라스 나무 탁자 위, 상자보다 큰 리본을 두 손이 당겨 묶는다(클로즈업, 손만).
// 리본 고리가 조여지며 부풀고, 늘어진 꼬리 두 가닥이 바람에 흔들리고, 낙엽이 몇 장 날린다. 뒤 울타리 너머 나무가 살랑.
export const secs = 3;
export const meta = { place: '해 질 녘 마당 테라스 나무 탁자 위 선물 상자', where: 'outdoor', time: 'sunset', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['hands-pull', 'bow-tighten', 'ribbon-tails', 'leaves', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass' });
  // 울타리와 나무(멀리)
  for (let i = -10; i <= 10; i++) K.box(0.25, 2.4, 0.12, 0x6f665a, i * 1.2, 1.2, -14);
  K.box(26, 0.15, 0.1, 0x6f665a, 0, 2.0, -13.9); K.box(26, 0.15, 0.1, 0x6f665a, 0, 0.8, -13.9);
  const tr = [K.tree(scene, { x: -7, z: -17, h: 8, kind: 'round' }), K.tree(scene, { x: 8, z: -19, h: 9, kind: 'bare' })];
  // 테라스 탁자(나무 판)
  const top = K.box(9, 0.3, 5.5, 0x8a7a66, 0, 3.0, -1.0);
  for (let i = 0; i < 6; i++) K.box(9.02, 0.31, 0.04, 0x5e5244, 0, 3.0, -3.6 + i * 1.0);
  [[-4, -3.4], [4, -3.4], [-4, 1.4], [4, 1.4]].forEach(([x, z]) => K.box(0.3, 3.0, 0.3, 0x5e5244, x, 1.5, z));
  // 상자 + 띠
  const BX = { y: 3.15 }; K.box(3.0, 1.6, 2.2, 0x6c6a66, 0, BX.y + 0.8, -1.4);
  K.box(0.42, 1.62, 2.24, 0xe8e6df, 0, BX.y + 0.8, -1.4); K.box(3.04, 1.62, 0.42, 0xe8e6df, 0, BX.y + 0.8, -1.4);
  // 큰 리본: 고리 둘(납작한 토러스), 매듭, 꼬리 둘(관절 셋)
  const bowG = new THREE.Group(); bowG.position.set(0, BX.y + 1.75, -1.2); scene.add(bowG);
  const mat = K.lam(0xf2f0ea);
  const loop = sd => { const g = new THREE.Group(); bowG.add(g); const m = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.22, 10, 28), mat), 35); m.scale.set(1.25, 0.8, 0.55); m.position.x = sd * 1.1; g.add(m); return g; };
  const L = [loop(-1), loop(1)]; bowG.rotation.x = -0.35;
  K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 10), mat), 35); const knot = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), mat), 35); knot.scale.set(1, 0.9, 0.7); bowG.add(knot);
  const tail = sd => { let parent = bowG; const segs = []; for (let i = 0; i < 4; i++) { const j = new THREE.Group(); j.position.set(i ? 0 : sd * 0.25, i ? -0.55 : -0.15, i ? 0 : 1.15); parent.add(j); const s = K.box(0.42, 0.6, 0.06, 0xf2f0ea, 0, -0.28, 0, j); segs.push(j); parent = j; } return segs; };
  const T = [tail(-1), tail(1)];
  // 두 손(소매 + 손) — 리본 고리 끝을 잡고 당긴다
  const hand = sd => { const g = new THREE.Group(); scene.add(g); const sl = K.cyl(0.34, 0.38, 2.4, 0x4a4744, 0, 0, 0, g, 12); sl.rotation.z = Math.PI / 2; sl.position.x = sd * 1.3;
    const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), K.lam(0xc4beb6)), 40); h.scale.set(1.2, 0.8, 1); g.add(h);
    const th = K.cyl(0.08, 0.08, 0.35, 0xc4beb6, 0, 0.25, -0.15, g, 6); th.rotation.x = 0.6; return g; };
  const H = [hand(-1), hand(1)];
  const lv = K.weather(scene, { kind: 'leaves', n: 26, box: [16, 9, 6], z0: -4 });
  cam.position.set(2.2, 6.4, 6.6); cam.lookAt(0, 4.6, -1.2);
  return (t, ph) => {
    const pull = 0.5 - 0.5 * Math.cos(ph);   // 0→1→0
    L.forEach((g, i) => { const sd = i ? 1 : -1; g.scale.setScalar(0.92 + 0.12 * pull); g.rotation.z = sd * (0.12 - 0.1 * pull); });
    knot.scale.set(1 - 0.12 * pull, 0.9 - 0.08 * pull, 0.7);
    H.forEach((g, i) => { const sd = i ? 1 : -1; g.position.set(sd * (2.55 + 0.45 * pull), 5.0 + 0.12 * Math.sin(ph * 2 + i), -0.9); g.rotation.z = sd * -0.15 * pull; });
    T.forEach((segs, k) => segs.forEach((j, i) => { j.rotation.z = (k ? 1 : -1) * 0.18 + Math.sin(ph * 2 + i * 0.8 + k) * 0.12 * (i + 1) * 0.6; j.rotation.x = Math.sin(ph + i) * 0.08; }));
    lv.update(ph); tr.forEach((x, i) => x.update(ph, 0.05, i)); sk.update(ph);
  };
}
