// 12/06 오늘의 광고인 요시다 히데오 — 해 질 녘, 공사 중인 건물 옥상 철골 위. 양복 차림의 경영인(옆모습)이 멀리 격자 송신탑을 가리키고,
// 탑 꼭대기에서 전파 고리가 퍼진다. 옆에서는 크레인 팔이 천천히 돌고, 바람에 서류 몇 장이 펄럭인다. 로우앵글.
export const secs = 3;
export const meta = { place: '해 질 녘 공사 중인 건물 옥상 철골 위', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'plain', figures: 'solo-side', motion: ['signal-rings', 'point-arm', 'crane-swing', 'paper-flutter'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#8f8c86' });
  // 옥상 콘크리트 판 + 철골 보
  K.box(16, 0.6, 10, 0xa8a49c, 0, 0.3, 0);
  [-4, 0, 4].forEach(x => K.box(0.5, 0.5, 10, 0x4a4a4a, x, 0.85, 0));
  K.box(16, 0.5, 0.5, 0x4a4a4a, 0, 0.85, -3.5);
  // 세로 기둥 몇 개(올라가는 중)
  [[-7, -4], [7, -4], [-7, 4]].forEach(([x, z]) => K.box(0.45, 5, 0.45, 0x3a3a3a, x, 3, z));
  K.box(14.5, 0.4, 0.4, 0x3a3a3a, 0, 5.4, -4);
  // 멀리 격자 송신탑
  const tw = new THREE.Group(); tw.position.set(-30, 0, -24); scene.add(tw);
  const H = 26; const legs = [[-3, -3], [3, -3], [3, 3], [-3, 3]];
  legs.forEach(([x, z]) => K.line([[x, 0, z], [0, H, 0]], tw));
  for (let i = 1; i < 8; i++) { const y = i * H / 8, k = 1 - y / H; const pts = legs.map(([x, z]) => [x * k, y, z * k]); pts.push(pts[0]); for (let j = 0; j < 4; j++) { K.line([pts[j], pts[j + 1]], tw); const n = legs[(j + 1) % 4]; K.line([pts[j], [n[0] * (1 - (y + H / 8) / H), y + H / 8, n[1] * (1 - (y + H / 8) / H)]], tw); } }
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.flat(0x111111)); tip.position.y = H + 0.3; tw.add(tip);
  const rings = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 6, 40), new THREE.MeshBasicMaterial({ color: 0x1a1a1a, transparent: true })); r.position.y = H + 0.3; tw.add(r); return r; });
  // 낮은 지붕들(멀리, 창문 없음)
  [[8, -34, 6, 5], [16, -44, 8, 9], [-24, -50, 9, 7], [26, -30, 5, 4]].forEach(([x, z, w, h]) => K.box(w, h, 5, 0x9a968e, x, h / 2, z));
  // 크레인
  const cr = new THREE.Group(); cr.position.set(14, 0, -22); scene.add(cr);
  K.box(0.8, 18, 0.8, 0x333333, 0, 9, 0, cr);
  const jib = new THREE.Group(); jib.position.y = 18; cr.add(jib);
  K.box(16, 0.6, 0.6, 0x333333, -4, 0, 0, jib); K.box(2, 1.2, 1.2, 0x222222, 3.5, -0.3, 0, jib);
  const hook = K.box(0.5, 0.5, 0.5, 0x222222, -10, -4, 0, jib); K.line([[-10, 0, 0], [-10, -3.8, 0]], jib);
  // 경영인(양복, 옆모습) — 왼쪽 뒤 송신탑을 향해 선다
  const P = K.person(scene, { x: 1.2, z: 1.5, rot: 1.45, coat: 0x3e3e3e, pants: 0x2a2a2a, hair: 'short', hairC: 0x2a2a2a });
  P.root.position.y = 0.6;
  // 넥타이·셔츠 깃
  K.box(0.5, 0.9, 0.05, 0xe8e6e0, 0, 2.6 + 0.0, -0.58, P.torso).position.set(0, 1.0, -0.58);
  // 서류 몇 장(바닥 위 펄럭)
  const papers = [[-1.5, 2.6], [-2.4, 1.2], [3.2, 3.2]].map(([x, z], i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshLambertMaterial({ color: 0xf2f1ec, side: THREE.DoubleSide })); p.position.set(x, 0.7, z); scene.add(p); return { p, i, x, z }; });
  cam.position.set(3.5, 1.3, 10); cam.lookAt(-5, 5.2, -8);
  return (t, ph) => {
    const pt = K.win(ph, 0.12, 0.88, 0.12);
    P.pose({ torsoYaw: 0.1, headYaw: 0.15 + 0.1 * pt, headPitch: -0.25, lean: -0.03,
      armL: { fwd: 1.2 + 0.9 * pt, out: 0.1, elbow: 0.25 * (1 - pt), point: pt > 0.3 }, armR: { fwd: 0.1, elbow: 0.35, out: 0.05 } });
    rings.forEach((r, i) => { const u = ((ph / 6.2832) + i / 3) % 1; r.scale.setScalar(1 + u * 5); r.material.opacity = 1 - u; r.rotation.x = Math.PI / 2; });
    jib.rotation.y = Math.sin(ph) * 0.25; hook.position.y = -4 + Math.sin(ph * 2) * 0.3;
    papers.forEach(({ p, i, x, z }) => { p.rotation.x = -Math.PI / 2 + Math.sin(ph * 2 + i * 2) * 0.6; p.position.y = 0.7 + Math.max(0, Math.sin(ph * 2 + i * 2)) * 0.5; p.position.x = x + Math.sin(ph + i) * 0.3; });
    sk.update(ph);
  };
}
