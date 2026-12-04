// 12/05 금로동 트렌드 「크리스마스 3주 전, 케이크 예약 전쟁」 — 밤 케이크 공장 포장 라인. 하이앵글.
// 컨베이어 위로 리본 묶인 케이크 상자가 줄줄이 흘러가고, 두 직원이 마주 서서 한 사람은 벽 달력의 동그라미 친 날짜를 가리키며 놀라고, 다른 사람은 상자를 들어 쌓는다. 벽시계 바늘이 돌고 예약 번호판 숫자칸이 깜박인다.
export const secs = 3;
export const meta = { place: '밤 케이크 공장 포장 라인 컨베이어', where: 'indoor', time: 'night', camera: 'high', floor: 'plain', figures: 'two-facing', motion: ['box-slide', 'point-calendar', 'box-lift', 'clock-hand', 'counter-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night' });
  const rm = K.room(scene, { w: 26, d: 16, h: 9, wall: 'panel', wallColor: '#8e8b86', floorStyle: 'plain', windowAt: [8, 6, 4, 2.6] });
  // 컨베이어
  K.box(22, 0.5, 2.4, 0x3a3a3a, 0, 2.2, -1); K.box(22, 0.12, 2.2, 0x1e1e1e, 0, 2.5, -1);
  for (let i = -10; i <= 10; i += 2.5) { K.box(0.25, 2.0, 0.25, 0x4a4a4a, i, 1.0, -0.1); K.box(0.25, 2.0, 0.25, 0x4a4a4a, i, 1.0, -1.9); }
  const rollers = []; for (let i = -10.5; i <= 10.5; i += 1.5) { const r = K.cyl(0.18, 0.18, 2.3, 0x555555, i, 2.45, -1, scene, 10); r.rotation.x = Math.PI / 2; rollers.push(r); }
  // 케이크 상자들
  const boxes = []; for (let i = 0; i < 7; i++) { const g = new THREE.Group(); scene.add(g);
    K.box(1.5, 1.0, 1.5, 0xeeede8, 0, 0.5, 0, g); K.box(0.16, 1.02, 1.52, 0x2a2a2a, 0, 0.5, 0, g); K.box(1.52, 1.02, 0.16, 0x2a2a2a, 0, 0.5, 0, g);
    [-1, 1].forEach(sd => { const bw = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 12), K.lam(0x2a2a2a)), 30); bw.position.set(sd * 0.22, 1.1, 0); bw.rotation.y = Math.PI / 2; g.add(bw); });
    g.position.set(0, 2.56, -1); boxes.push(g); }
  // 쌓인 상자 탑(오른쪽)
  const stack = []; for (let i = 0; i < 4; i++) { const b = K.box(1.5, 1.0, 1.5, 0xe2e0da, 7.6 + (i % 2) * 0.1, 0.5 + i * 1.02, 3.2, scene); stack.push(b); }
  const top = new THREE.Group(); scene.add(top); K.box(1.5, 1.0, 1.5, 0xeeede8, 0, 0.5, 0, top); K.box(1.52, 1.02, 0.16, 0x2a2a2a, 0, 0.5, 0, top);
  // 벽 달력(칸만, 글자 없음) + 동그라미
  const calTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, w, 46); g.strokeStyle = '#555'; g.lineWidth = 2;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.strokeRect(6 + c * 35, 54 + r * 39, 33, 37);
    g.fillStyle = '#888'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(12 + c * 35, 60 + r * 39, 8, 4);
    g.strokeStyle = '#111'; g.lineWidth = 5; g.beginPath(); g.arc(6 + 4 * 35 + 16, 54 + 3 * 39 + 18, 22, 0, 7); g.stroke(); });
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshLambertMaterial({ map: calTex })); cal.position.set(-6, 5.6, -7.9); scene.add(cal);
  // 벽시계
  const clk = K.cyl(1.0, 1.0, 0.15, 0xf2f1ec, 1, 6.6, -7.9, scene, 24); clk.rotation.x = Math.PI / 2;
  const hand = K.box(0.08, 0.8, 0.05, 0x111111, 0, 0, 0, null); const hp = new THREE.Group(); hp.position.set(1, 6.6, -7.75); scene.add(hp); hand.position.y = 0.35; hp.add(hand);
  const hand2 = K.box(0.1, 0.55, 0.05, 0x111111, 0, 0.24, 0, null); const hp2 = new THREE.Group(); hp2.position.set(1, 6.6, -7.72); hp2.rotation.z = -1.2; scene.add(hp2); hp2.add(hand2);
  // 예약 번호판(점 칸)
  const dots = []; for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.0), K.flat(0x222222)); d.position.set(4.6 + i * 0.85, 6.4, -7.88); scene.add(d); dots.push(d); }
  K.box(3.8, 1.4, 0.1, 0x111111, 5.9, 6.4, -7.95);
  // 직원 둘(앞치마 색), 서로 마주 봄
  const A = K.person(scene, { x: -3.2, z: 1.6, rot: -Math.PI / 2 + 0.3, coat: 0xe6e4de, hair: 'cap' });
  const B = K.person(scene, { x: 4.8, z: 1.8, rot: Math.PI / 2 - 0.5, coat: 0xbdbab4, hair: 'bun', hairC: 0x2a2a2a });
  cam.position.set(1.5, 11.5, 14); cam.lookAt(0.5, 3.6, -2.5);
  return (t, ph) => {
    const u = ph / 6.2832;
    boxes.forEach((g, i) => { const x = (((i / 7 + u) % 1) * 22) - 11; g.position.x = x; g.visible = Math.abs(x) < 10.8; });
    rollers.forEach(r => { r.rotation.y = ph * 4; });
    const pt = K.win(ph, 0.1, 0.55, 0.08);
    A.pose({ headYaw: -0.9 * pt + 0.5 * (1 - pt), headPitch: -0.15 * pt, torsoYaw: -0.3 * pt, armR: { fwd: 1.9 * pt + 0.2, out: 0.15, point: pt > 0.3 }, armL: { fwd: 0.6 + 1.0 * (1 - pt), elbow: 2.1 * (1 - pt) + 0.3 } });
    const lf = K.win(ph, 0.35, 0.85, 0.12);
    top.position.set(6.2 + 1.4 * lf, 1.4 + 3.4 * lf, 2.6 + 0.6 * lf);
    B.pose({ headYaw: 0.4 - 0.5 * lf, headPitch: -0.2, lean: 0.1 * (1 - lf), armL: { fwd: 1.2 + 0.6 * lf, elbow: 0.6 }, armR: { fwd: 1.2 + 0.6 * lf, elbow: 0.6 } });
    hp.rotation.z = -ph; dots.forEach((d, i) => { d.material.color.setHex(Math.sin(ph * 3 + i * 1.3) > 0.2 ? 0xe8e6e0 : 0x333333); });
    rm.update(ph, 0.05);
  };
}
