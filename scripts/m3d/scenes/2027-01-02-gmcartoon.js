// 01/02 안광주 미니 사설 '간판 바탕색이 풀리면 상점가는 누구에게 시안을 맡길까' — 인천시 골목형상점가 전자게시대 허용·간판 바탕색 제한 폐지.
// 해 질 녘 골목형 상점가. 낮은 점포들의 간판 바탕이 차례로 짙어졌다 옅어지며 '색'을 바꿔 보고, 골목 입구의 세로형 전자게시대에는
// 도형 카드가 한 장씩 넘어간다. 앞치마 두른 상인이 게시대를 가리키며 묻고, 클립보드를 든 AE가 고개를 끄덕이며 송출표를 넘긴다.
export const secs = 3;
export const meta = { place: '해 질 녘 골목형 상점가 낮은 점포 간판 줄과 세로형 전자게시대', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'asphalt', figures: 'two-facing', motion: ['sign-tone-shift', 'board-card-slide', 'clipboard-page-flip', 'awning-flap', 'point-ask-nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', clouds: 2 });
  K.floor(scene, { style: 'asphalt', color: '#7b7a76', size: 90 });
  // 양쪽 낮은 점포 줄
  const signs = [], awns = [];
  const shop = (x, z, rot, i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
    K.box(4.2, 4.2, 3.5, 0x8f8b84, 0, 2.1, 0, g);
    K.box(3.0, 2.2, 0.1, 0x3a3a3a, 0, 1.2, 1.76, g); K.box(2.6, 1.9, 0.05, 0xd8d6cf, 0, 1.25, 1.8, g);
    const sm = K.lam(0xbbbbbb); const sg = K.box(3.8, 0.9, 0.25, sm, 0, 3.55, 1.85, g); signs.push({ m: sm, i });
    const mark = new THREE.Mesh(i % 2 ? new THREE.CircleGeometry(0.28, 20) : new THREE.PlaneGeometry(0.5, 0.5), K.flat(0xf2f0ea)); mark.position.set(-1.3, 3.55, 1.99); g.add(mark);
    K.box(1.6, 0.12, 0.05, 0xf2f0ea, 0.2, 3.62, 1.99, g); K.box(1.0, 0.12, 0.05, 0xf2f0ea, -0.1, 3.42, 1.99, g);
    const aw = new THREE.Group(); aw.position.set(0, 2.75, 1.8); g.add(aw); const ap = K.box(3.4, 0.06, 1.1, 0x5a5650, 0, 0, 0.55, aw); awns.push(aw);
    return g; };
  [[-6.8, -4, Math.PI / 2], [-6.8, -8.4, Math.PI / 2], [-6.8, -12.8, Math.PI / 2], [6.8, -2, -Math.PI / 2], [6.8, -6.4, -Math.PI / 2], [6.8, -10.8, -Math.PI / 2]].forEach(([x, z, r], i) => shop(x, z, r, i));
  // 골목 입구 세로형 전자게시대(기둥 + 화면) — 도형 카드가 한 장씩 넘어간다
  const bd = new THREE.Group(); bd.position.set(-3.0, 0, -0.6); bd.rotation.y = 0.6; scene.add(bd);
  K.box(1.9, 0.4, 0.9, 0x333333, 0, 0.2, 0, bd); K.box(1.7, 4.6, 0.55, 0x222222, 0, 2.7, 0, bd);
  const cards = [0, 1, 2].map(k => K.canvasTex(256, 512, (g, w, h) => { g.fillStyle = ['#d9d7d0', '#8d8a84', '#f1efe8'][k]; g.fillRect(0, 0, w, h); g.fillStyle = ['#2a2a2a', '#f4f2ec', '#3a3a3a'][k];
    if (k === 0) { g.beginPath(); g.arc(w / 2, h * 0.38, 70, 0, 7); g.fill(); g.fillRect(50, h * 0.68, w - 100, 22); }
    if (k === 1) { g.beginPath(); g.moveTo(w / 2, 90); g.lineTo(w - 50, 300); g.lineTo(50, 300); g.fill(); g.fillRect(70, 360, w - 140, 20); g.fillRect(90, 400, w - 180, 20); }
    if (k === 2) { for (let j = 0; j < 3; j++) g.fillRect(50, 90 + j * 110, w - 100, 70); } }));
  const scrA = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.9), new THREE.MeshBasicMaterial({ map: cards[0] })); scrA.position.set(0, 2.75, 0.29); bd.add(scrA);
  const scrB = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.9), new THREE.MeshBasicMaterial({ map: cards[1], transparent: true, opacity: 0 })); scrB.position.set(0, 2.75, 0.3); bd.add(scrB);
  // 가로등 두 개
  const L1 = K.streetLamp(scene, { x: 3.6, z: -3, h: 6 }); const L2 = K.streetLamp(scene, { x: -3.2, z: -9, h: 6 });
  // 상인(앞치마) — 게시대를 가리키며 묻는다
  const M = K.person(scene, { x: -1.0, z: 0.6, rot: 1.07, coat: 0x6a6660, pants: 0x2e2e2e, skin: 0xb3a797, hair: 'cap', hairC: 0x2a2a2a });
  K.box(0.9, 1.5, 0.1, 0xdedbd3, 0, 2.2, -0.62, M.torso).position.y = 0.55;
  // AE(코트, 클립보드)
  const A = K.person(scene, { x: 1.5, z: 1.1, rot: 1.35, coat: 0x3f3d3a, pants: 0x262626, skin: 0xb8ad9f, hair: 'long', hairC: 0x1c1c1c });
  const cb = new THREE.Group(); scene.add(cb); K.box(0.7, 0.95, 0.05, 0x5a4a3a, 0, 0, 0, cb); const pg = K.box(0.62, 0.86, 0.02, 0xf4f2ec, 0, 0, 0.04, cb);
  const aSp = A.torso.children.filter(c => c.isGroup && c.position.x < -0.5)[0]; const aHand = aSp.children.find(c => c.isGroup).children[1];
  // 화분과 입간판
  K.box(0.9, 1.5, 0.08, 0x4a4743, 4.3, 0.75, 1.6, scene).rotation.x = -0.15; K.cyl(0.45, 0.35, 0.8, 0x5a5650, -4.1, 0.4, 2.6, scene, 12);
  cam.fov = 50; cam.position.set(1.6, 1.5, 9.4); cam.lookAt(-0.8, 3.1, -2.5); cam.updateProjectionMatrix();
  return (t, ph) => {
    signs.forEach(({ m, i }) => { const v = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(ph + i * 1.05)); m.color.setRGB(v, v * 0.98, v * 0.94); });
    awns.forEach((a, i) => { a.rotation.x = 0.35 + 0.06 * Math.sin(ph * 2 + i); });
    const u = ph / 6.2832, seg = Math.floor(u * 3) % 3, f = (u * 3) % 1, fade = Math.min(1, Math.max(0, (f - 0.75) / 0.25));
    scrA.material.map = cards[seg]; scrB.material.map = cards[(seg + 1) % 3]; scrB.material.opacity = fade; scrB.position.x = 0.0; 
    const ask = K.win(ph, 0.02, 0.5, 0.1);
    M.pose({ headYaw: -1.1 * (1 - ask), headPitch: -0.1 * ask, torsoYaw: 0.15 * ask, armR: { fwd: 1.45 * ask + 0.2, out: 0.15 * ask, elbow: 0.15, point: ask > 0.4 }, armL: { fwd: 0.3, elbow: 0.9 } });
    const nod = K.win(ph, 0.5, 0.98, 0.1);
    A.pose({ headPitch: 0.18 * Math.sin(ph * 6) * nod, headYaw: 0.25 * ask, armL: { fwd: 0.7, out: 0.05, elbow: 2.0 }, armR: { fwd: 0.6 + 0.9 * nod, elbow: 1.5 * nod + 0.2 } });
    scene.updateMatrixWorld(true); const hp = new THREE.Vector3(); aHand.getWorldPosition(hp); cb.position.set(hp.x - 0.15, hp.y + 0.2, hp.z + 0.05); cb.rotation.set(-0.5, 1.35, 0);
    pg.rotation.x = -1.2 * nod * Math.max(0, Math.sin(ph * 3)); 
    L1.material.color.setScalar(0.85 + 0.15 * Math.sin(ph)); L2.material.color.setScalar(0.85 + 0.15 * Math.cos(ph));
  };
}
