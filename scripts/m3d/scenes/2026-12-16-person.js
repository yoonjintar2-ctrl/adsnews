// 12/16 광고인 한창기 — 해 질 녘 시골 기와집 툇마루 앞. 책 가방을 펼친 세일즈맨이 손짓하며 이야기하고, 마루에 앉은 사람은 책장이 넘어갈 때마다 몸을 숙여 들여다본다.
// 책장이 넘어가고, 감나무 가지가 흔들리고, 마른 잎이 날린다. (얼굴 세부 없는 인형 — 실존 인물 묘사 아님)
export const secs = 3;
export const meta = { place: '해 질 녘 시골 기와집 툇마루 앞 펼친 책가방', where: 'outdoor', time: 'sunset', camera: 'wide', floor: 'sand', figures: 'two-facing', motion: ['page-turn', 'sales-gesture', 'lean-in', 'persimmon-sway', 'leaves'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', clouds: 2 });
  scene.children.find(o => o.isAmbientLight).intensity = 1.3;
  K.floor(scene, { style: 'sand' });
  // 먼 산
  [[-34, 9, 16], [-12, 12, 20], [16, 8, 18], [38, 11, 18]].forEach(([x, h, r]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), K.lam(0x77756f)); m.position.set(x, h / 2 - 1, -55); scene.add(m); });
  // 집: 기단 + 툇마루 + 벽 + 창호문 + 기와 처마
  K.box(13, 0.5, 6, 0x8f8c85, 4.5, 0.25, -3.4, scene);
  K.box(12, 0.25, 2.4, 0x8a7a64, 4.5, 1.35, -1.9, scene);
  [-1, 2.6, 6.4, 10].forEach(x => K.cyl(0.2, 0.22, 5.2, 0x5d5140, x, 3.0, -0.9, scene, 10));
  K.box(12, 4.4, 0.3, 0xcfcac0, 4.5, 3.4, -3.2, scene);
  const door = K.canvasTex(256, 384, (g, w, h) => { g.fillStyle = '#efeadd'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a3228'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.lineWidth = 5; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); } for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); } });
  [0.8, 4.5, 8.2].forEach(x => { const d = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.5), new THREE.MeshLambertMaterial({ map: door })); d.position.set(x, 3.3, -3.03); scene.add(d); });
  const roof = new THREE.Group(); roof.position.set(4.5, 5.75, -1.8); roof.rotation.x = 0.35; scene.add(roof);
  K.box(15, 0.35, 5.6, 0x3f3e3b, 0, 0.5, -0.6, roof);
  for (let i = 0; i < 16; i++) { const t = K.cyl(0.2, 0.2, 5.7, 0x53514d, -7.2 + i * 0.96, 0.72, -0.6, roof, 8); t.rotation.x = Math.PI / 2; }
  // 장독 셋
  [[12, 0.9, 1.0], [13.4, -0.2, 0.8], [11.2, 2.0, 0.65]].forEach(([x, z, s]) => { const j = new THREE.Mesh(new THREE.SphereGeometry(0.9 * s, 16, 12), K.lam(0x4b443b)); j.scale.y = 1.15; j.position.set(x, 0.95 * s, z); scene.add(j); K.cyl(0.6 * s, 0.6 * s, 0.15, 0x3a352e, x, 2.0 * s, z, scene); });
  // 감나무
  const tg = new THREE.Group(); tg.position.set(-6.2, 0, -5); scene.add(tg); K.cyl(0.28, 0.5, 4.6, 0x3d352c, 0, 2.3, 0, tg, 8);
  const top = new THREE.Group(); top.position.y = 4.4; tg.add(top);
  [[-0.9, 0, 2.6], [0.8, 0.3, 3.2], [0.15, -0.5, 3.0], [1.3, -0.2, 2.2]].forEach(([r, q, L]) => { const b = new THREE.Group(); b.rotation.z = -r; b.rotation.x = q; top.add(b); K.cyl(0.06, 0.16, L, 0x3d352c, 0, L / 2, 0, b, 6); for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), K.lam(0xd8cdb8)); p.position.set((i - 1) * 0.5, L * (0.55 + i * 0.18), 0.2); b.add(K.inked(p, 70)); K.line([[0, L * (0.55 + i * 0.18), 0], [(i - 1) * 0.5, L * (0.55 + i * 0.18), 0.2]], b); } });
  // 펼친 책가방(마루 위) + 책들
  const bag = new THREE.Group(); bag.position.set(1.0, 1.48, -1.3); scene.add(bag);
  K.box(2.3, 0.45, 1.3, 0x3b362f, 0, 0.22, 0, bag); const lid = K.box(2.3, 1.2, 0.14, 0x4a443b, 0, 0.95, -0.72, bag); lid.rotation.x = -0.2;
  for (let i = 0; i < 8; i++) K.box(0.22, 0.75, 0.8, [0xe6e1d4, 0x7d776c, 0x24221f, 0xbdb6a6][i % 4], -0.92 + i * 0.26, 0.72, 0.05, bag);
  // 마루 위 펼친 책(앉은 사람 앞) + 넘어가는 책장
  const bk = new THREE.Group(); bk.position.set(3.25, 1.95, -0.55); bk.rotation.x = 0.45; scene.add(bk);
  K.box(1.8, 0.1, 1.1, 0x2a2723, 0, 0, 0, bk); [-0.43, 0.43].forEach(x => K.box(0.82, 0.12, 1.0, 0xf2eee2, x, 0.08, 0, bk));
  const pg = new THREE.Group(); pg.position.y = 0.16; bk.add(pg); const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.98), new THREE.MeshLambertMaterial({ color: 0xf6f2e6, side: THREE.DoubleSide })); leaf.rotation.x = -Math.PI / 2; leaf.position.x = 0.42; pg.add(K.inked(leaf));
  // 세일즈맨: 화면 왼쪽에 서서 오른쪽(+x)을 본다
  const S = K.person(scene, { x: -1.5, z: 0.9, rot: -Math.PI / 2 - 0.25, coat: 0x4a4844, pants: 0x2a2927, hair: 'short', scale: 1.12 });
  K.box(0.16, 0.8, 0.06, 0x151515, 0, 0.95, -0.6, S.torso);
  // 앉은 사람: 마루 끝에 걸터앉아 왼쪽을 본다(다리는 마루 앞으로)
  const W = K.person(scene, { x: 4.5, z: -0.9, rot: Math.PI / 2 + 0.75, coat: 0xd9d3c6, pants: 0x8a857b, hair: 'bun', scale: 1.05 });
  K.box(1.5, 0.5, 1.5, 0x8a857b, 4.25, 1.7, -0.55, scene); [3.9, 4.5].forEach(x => { K.cyl(0.2, 0.17, 1.3, 0x8a857b, x, 0.95, 0.3, scene, 10); K.box(0.34, 0.16, 0.55, 0x1f1f1f, x, 0.38, 0.4, scene); });
  W.root.children.slice(0, 4).forEach(m => { m.visible = false; });
  const lv = K.weather(scene, { kind: 'leaves', n: 26, box: [26, 10, 8], z0: 1 });
  cam.position.set(0.6, 3.7, 10.6); cam.lookAt(1.5, 3.05, -1);
  return (t, ph) => {
    const g = K.win(ph, 0.1, 0.55, 0.12), turn = K.win(ph, 0.3, 0.98, 0.3), lk = K.win(ph, 0.35, 0.9, 0.12);
    S.pose({ headPitch: -0.16 + 0.1 * Math.sin(ph * 2), headYaw: 0.1, lean: 0.06 + 0.05 * g, torsoYaw: 0.1 * Math.sin(ph), armR: { fwd: 0.5 + 0.75 * g, out: 0.1, elbow: 0.7 - 0.4 * g }, armL: { fwd: 0.6 + 0.5 * (1 - g), out: 0.2, elbow: 1.0 } });
    W.pose({ bob: 0.1, headPitch: -0.05 - 0.3 * lk, headYaw: 0.2 - 0.3 * lk, lean: -0.05 - 0.2 * lk, armL: { fwd: 0.9, out: 0, elbow: 0.8 + 0.2 * Math.sin(ph) }, armR: { fwd: 0.5 + 0.5 * lk, out: 0, elbow: 1.4 } });
    pg.rotation.z = Math.PI * turn * 0.98; top.rotation.z = 0.045 * Math.sin(ph); top.rotation.x = 0.02 * Math.cos(ph * 2);
    lv.update(ph); sk.update(ph, 1);
  };
}
