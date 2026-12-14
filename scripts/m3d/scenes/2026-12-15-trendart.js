// 12/15 금로동 트렌드 '나만의 연말결산' — 흐린 오후, 지하철 고가 승강장 벤치를 옆에서 본다.
// 헤드폰을 쓴 사람이 벤치에 앉아 휴대폰을 보며 박자에 맞춰 고개를 까딱이고, 머리 위로 결산 카드 세 장(막대그래프·음반·별)이 둥실 떠서 돌며 막대가 차오른다.
// 가는 눈발이 날리고, 승강장 끝 신호등이 깜박인다.
export const secs = 3;
export const meta = { place: '흐린 오후 지하철 고가 승강장 벤치', where: 'outdoor', time: 'overcast', camera: 'side', floor: 'asphalt', figures: 'solo-side', motion: ['head-nod', 'cards-float', 'bars-grow', 'snow', 'signal-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'overcast', clouds: 3 });
  // 승강장 바닥(콘크리트) + 노란 안전선 대신 진한 띠
  const plat = K.box(60, 1.2, 8, 0x9c9b97, 0, -0.6, 0, scene);
  K.box(60, 0.02, 0.5, 0x3a3a38, 0, 0.01, -3.4, scene);
  // 선로(아래쪽, 승강장 뒤)
  [-5.2, -6.6].forEach(z => K.box(60, 0.15, 0.15, 0x444444, 0, -1.0, z, scene));
  // 지붕 기둥 두 개 + 지붕판
  [-6, 6].forEach(x => K.cyl(0.18, 0.18, 6, 0x4a4a48, x, 3, 1.5, scene, 10));
  K.box(18, 0.25, 5, 0x5a5a58, 0, 6.1, 1.0, scene);
  // 승강장 끝 신호등
  K.cyl(0.08, 0.08, 3.2, 0x333333, -9, 1.6, -3, scene, 6); K.box(0.5, 1.0, 0.4, 0x222222, -9, 3.4, -3, scene);
  const sig = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.flat(0xf2f0ea)); sig.position.set(-9, 3.6, -2.75); scene.add(sig);
  // 먼 도시 덩어리(창 없이)
  [[-20, 6], [-10, 9], [2, 5], [12, 8], [22, 6]].forEach(([x, h]) => K.box(7, h, 3, 0x8d8d89, x, h / 2 - 3, -40, scene));
  // 벤치 + 앉은 사람(화면 오른쪽을 봄 → 옆모습)
  K.bench(scene, { x: 0, z: 0.8, rot: Math.PI });
  const P = K.person(scene, { x: 0.2, z: 0.6, rot: -Math.PI / 2 + 0.1, coat: 0x55534f, pants: 0x2a2a2a, hairC: 0x1e1e1e, hair: 'short' });
  P.root.position.y = -0.85; // 앉은 높이
  // 헤드폰
  const hp = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 8, 20, Math.PI), K.lam(0x1a1a1a)); hp.position.y = 0.32; hp.rotation.y = Math.PI / 2; P.headG.add(hp);
  [-1, 1].forEach(sd => { const c = K.cyl(0.17, 0.17, 0.14, 0x1a1a1a, sd * 0.44, 0.3, 0, P.headG, 12); c.rotation.z = Math.PI / 2; });
  // 휴대폰(오른손)
  const spR = P.torso.children.find(c => c.isGroup && c.position.x > 0); const elR = spR.children.find(c => c.isGroup);
  K.box(0.36, 0.62, 0.05, 0x151515, 0, -0.95, -0.15, elR);
  // 다리(앉은 자세: 허벅지 앞으로) — 기본 다리를 가리지 않게 무릎 덩어리만 추가
  [-0.22, 0.22].forEach(sx => { const th = K.cyl(0.21, 0.21, 1.1, 0x2a2a2a, sx, 1.7, -0.45, P.root, 10); th.rotation.x = Math.PI / 2; });
  // 결산 카드 세 장
  const mkCard = (draw) => { const g = new THREE.Group(); scene.add(g); const t = K.canvasTex(200, 260, (c, w, h) => { c.fillStyle = '#efede6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1a1a1a'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); draw(c, w, h); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.95), new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide })); g.add(K.inked(m, 80)); return g; };
  const disc = mkCard((c, w) => { c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(w / 2, 110, 70, 0, 7); c.fill(); c.fillStyle = '#efede6'; c.beginPath(); c.arc(w / 2, 110, 16, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(30, 205, 140, 10); });
  const star = mkCard((c, w) => { c.fillStyle = '#3a3a38'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 30 : 70, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(w / 2 + r * Math.cos(a), 110 + r * Math.sin(a)); } c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(30, 205, 110, 10); });
  const chart = mkCard((c) => { c.fillStyle = '#1a1a1a'; c.fillRect(30, 225, 140, 6); });
  const bars = [0, 1, 2, 3].map(i => { const b = K.box(0.2, 1, 0.05, 0x1a1a1a, -0.45 + i * 0.3, -0.5, 0.03, chart); return b; });
  const C = [[chart, 2.6, 3.4, -0.6], [disc, 4.4, 4.2, -1.2], [star, 1.0, 4.6, -1.6]];
  const sn = K.weather(scene, { kind: 'snow', n: 70, box: [26, 12, 10], z0: -1 });
  cam.position.set(1.6, 2.6, 12.5); cam.lookAt(1.8, 2.6, -0.5);
  return (t, ph) => {
    P.pose({ headPitch: 0.35 + 0.08 * Math.sin(ph * 6), headYaw: 0, lean: 0.12,
      armR: { fwd: 1.1, out: -0.25, elbow: 1.3 }, armL: { fwd: 0.9, out: -0.1, elbow: 1.5 } });
    C.forEach(([g, x, y, z], i) => { g.position.set(x, y + 0.18 * Math.sin(ph + i * 2), z); g.rotation.y = -0.4 + 0.35 * Math.sin(ph + i * 1.7); g.rotation.z = 0.06 * Math.sin(ph * 2 + i); });
    bars.forEach((b, i) => { const hh = 0.25 + (0.3 + i * 0.25) * K.win(ph, 0.1 + i * 0.08, 0.85, 0.12); b.scale.y = hh; b.position.y = -0.62 + hh / 2; });
    sig.material.color.setHex(K.win(ph, 0.0, 0.5, 0.02) > 0.5 ? 0xf2f0ea : 0x3a3a38);
    sn.update(ph); sk.update(ph, 1.5);
  };
}
