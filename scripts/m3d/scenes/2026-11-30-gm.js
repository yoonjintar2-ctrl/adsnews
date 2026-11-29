// 11/30 안광주 미니 사설 「'크리스마스에만 팝니다', 그 다음 문장까지 브리프에」 — 한정판 물량 줄타기
// 흐린 날 창고형 마트 통로를 위에서: 왼쪽은 텅 빈 진열대, 오른쪽은 산처럼 쌓인 선물 상자 더미가 흔들흔들. 가운데 AE가 한 손엔 클립보드, 귀엔 휴대폰, 고개를 좌우로 번갈아 본다. 하이앵글.
export const secs = 3;
export const meta = { place: '흐린 날 창고형 마트 진열 통로', where: 'indoor', time: 'overcast', camera: 'high', floor: 'plain', figures: 'solo-front', motion: ['box-wobble', 'head-swing', 'phone-call', 'tag-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast' });
  K.floor(scene, { style: 'plain', color: '#a9a8a3' });
  // 왼쪽: 빈 철제 선반 3단
  const shelf = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); [-2, 2].forEach(a => [-0.8, 0.8].forEach(b => K.box(0.12, 6, 0.12, 0x3a3a3a, a, 3, b, g))); [0.6, 2.4, 4.2, 5.9].forEach(y => K.box(4.2, 0.12, 1.8, 0x7a7a78, 0, y, 0, g)); return g; };
  shelf(-6, -3); shelf(-6, 2);
  const crumbs = []; for (let i = 0; i < 3; i++) { const c = K.box(0.5, 0.35, 0.5, 0xd0cec8, -6 + (i - 1) * 1.3, 2.65, 2 + (i - 1) * 0.3, scene); crumbs.push(c); } crumbs[1].visible = false;
  // 가격표 흔들
  const tags = [-3, 2].map(z => { const g = new THREE.Group(); g.position.set(-3.9, 4.15, z); scene.add(g); K.box(0.05, 0.6, 0.9, 0xeeeeea, 0, -0.3, 0, g); return g; });
  // 오른쪽: 선물 상자 산
  const boxes = []; let s = 5; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let lv = 0; lv < 6; lv++) { const n = 6 - lv; for (let i = 0; i < n; i++) for (let j = 0; j < Math.max(1, 3 - (lv >> 1)); j++) {
    const w = 1.1 + r() * 0.4, h = 0.9 + r() * 0.4, c = [0x5a5a5a, 0xcfcdc7, 0x8a8782, 0x2e2e2e][(i + j + lv) % 4];
    const g = new THREE.Group(); g.position.set(3.2 + i * 1.35 + lv * 0.65, 0.5 + lv * 1.25, -2.5 + j * 1.6 + lv * 0.3); scene.add(g);
    K.box(w, h, w, c, 0, 0, 0, g); K.box(0.14, h + 0.02, w + 0.02, c === 0x2e2e2e ? 0xe8e6e0 : 0x222222, 0, 0, 0, g); K.box(w + 0.02, h + 0.02, 0.14, c === 0x2e2e2e ? 0xe8e6e0 : 0x222222, 0, 0, 0, g);
    boxes.push({ g, lv, k: r() * 6.28 }); } }
  // AE
  const P = K.person(scene, { x: -0.6, z: 1.2, coat: 0x2f2f30, pants: 0x222222, hair: 'short', rot: Math.PI });
  const clip = new THREE.Group(); scene.add(clip); K.box(0.75, 1.0, 0.06, 0x6a5f52, 0, 0, 0, clip); K.box(0.6, 0.8, 0.07, 0xeeeeea, 0, -0.05, 0, clip);
  const phone = new THREE.Group(); scene.add(phone); K.box(0.22, 0.42, 0.06, 0x111111, 0, 0, 0, phone);
  cam.position.set(1.5, 12.5, 10.5); cam.lookAt(1.2, 1.5, -0.5);
  const hpos = (side) => { const v = new THREE.Vector3(); const arm = P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.5).find(o => Math.sign(o.position.x) === side); arm.children.find(o => o.isGroup).children[1].getWorldPosition(v); return v; };
  return (t, ph) => {
    const look = Math.sin(ph); // 좌우로 번갈아
    P.pose({ headYaw: 1.0 * look, torsoYaw: 0.25 * look, headPitch: 0.1, armL: { fwd: 1.2, elbow: 1.0, out: -0.1 }, armR: { fwd: 0.6, elbow: 2.4, out: 0.35 } });
    P.root.updateMatrixWorld(true);
    const a = hpos(-1), b = hpos(1); clip.position.set(a.x, a.y + 0.2, a.z); clip.rotation.set(-0.9, Math.PI, 0); phone.position.set(b.x, b.y + 0.15, b.z); phone.rotation.set(0, Math.PI, 0.3);
    boxes.forEach(o => { o.g.rotation.z = Math.sin(ph * 2 + o.k) * 0.02 * (o.lv + 1); o.g.rotation.x = Math.cos(ph * 2 + o.k) * 0.01 * (o.lv + 1); });
    tags.forEach((g, i) => { g.rotation.x = Math.sin(ph * 2 + i) * 0.25; });
  };
}
