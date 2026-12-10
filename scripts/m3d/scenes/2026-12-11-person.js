// 12/11 오늘의 광고인 신인섭 — 밤 도서관 신문 열람실. 흰머리 원로(옆모습)가 경사 열람대 위 큰 신문 합본을 한 장씩 넘기며 돋보기를 대고,
// 책상 스탠드 불빛이 살짝 떨리고, 옆벽 시계추가 흔들린다. 창밖은 밤. 카메라는 열람대 옆에서 비스듬히.
export const secs = 3;
export const meta = { place: '밤 도서관 신문 열람실 경사 열람대', where: 'indoor', time: 'night', camera: 'side', floor: 'wood', figures: 'solo-side', motion: ['page-turn', 'magnifier-sweep', 'clock-pendulum', 'desk-light-flicker', 'nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const rm = K.room(scene, { w: 20, d: 12, h: 9, wall: 'panel', wallColor: '#a9a59e', floorStyle: 'wood', windowAt: [6, 5.4, 3, 3.2], curtain: true });
  // 창밖 밤: 유리 위에 어두운 판 + 달
  const night = new THREE.Mesh(new THREE.PlaneGeometry(3, 3.2), K.flat(0x1c1d1f)); night.position.set(6, 5.4, -5.8); scene.add(night);
  const moonD = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), K.flat(0xeeeae0)); moonD.position.set(6.7, 6.3, -5.78); scene.add(moonD);
  // 뒷벽 합본 서가 두 칸(키 큰 책장)
  for (let s = 0; s < 2; s++) {
    const x0 = -8 + s * 6.2;
    K.box(5.6, 7, 0.9, 0x4c4842, x0 + 2.8, 3.5, -5.5, scene);
    for (let r = 0; r < 3; r++) { let x = x0 + 0.25; let i = 0; while (x < x0 + 5.3) { const w = 0.35 + ((i * 7 + r * 3 + s) % 4) * 0.1; const h = 1.3 + ((i * 5 + r) % 3) * 0.2; K.box(w, h, 0.7, [0xd6d2c8, 0x8f8a80, 0x6a655d, 0xbdb8ad][(i + r + s) % 4], x + w / 2, 0.75 + r * 2.15 + h / 2, -5.0, scene); x += w + 0.05; i++; } }
  }
  // 옆벽 시계 + 시계추
  const clockG = new THREE.Group(); clockG.position.set(9.85, 6.4, -2); clockG.rotation.y = -Math.PI / 2; scene.add(clockG);
  K.box(1.1, 2.4, 0.3, 0x3a3631, 0, 0, 0, clockG);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), K.flat(0xeeeae2)); face.position.set(0, 0.6, 0.16); clockG.add(face);
  const pend = new THREE.Group(); pend.position.set(0, 0.1, 0.17); clockG.add(pend);
  K.box(0.05, 0.8, 0.03, 0x1a1a1a, 0, -0.4, 0, pend); const bob = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), K.flat(0xb8b2a4)); bob.position.set(0, -0.85, 0.02); pend.add(bob);
  // 경사 열람대
  const deskG = new THREE.Group(); deskG.position.set(-1.6, 0, -0.6); scene.add(deskG);
  K.box(3.6, 0.15, 2.0, 0x5d554b, 0, 2.8, 0, deskG).rotation.x = 0.0;
  [-1.6, 1.6].forEach(x => [-0.8, 0.8].forEach(z => K.box(0.14, 2.8, 0.14, 0x3a342e, x, 1.4, z, deskG)));
  const slope = new THREE.Group(); slope.position.set(0, 2.95, 0); slope.rotation.x = 0.28; deskG.add(slope);
  // 합본: 왼쪽 면, 오른쪽 면, 넘어가는 낱장 (옛 광고면 — 글자 없이 도형만)
  const pageTex = (seed) => K.canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#e9e5da'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a3a3a'; g.lineWidth = 2;
    for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(20, 30 + i * 30); g.lineTo(w - 20 - (i * 13 + seed * 7) % 50, 30 + i * 30); g.stroke(); }
    g.fillStyle = '#2a2a2a'; g.fillRect(30 + seed * 10, 120, 110, 80); g.fillStyle = '#e9e5da'; g.beginPath(); g.arc(85 + seed * 10, 160, 26, 0, 7); g.fill(); });
  const L = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.8), new THREE.MeshLambertMaterial({ map: pageTex(0), side: THREE.DoubleSide })); L.rotation.x = -Math.PI / 2; L.position.set(-0.78, 0.08, 0); slope.add(L);
  const Rp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.8), new THREE.MeshLambertMaterial({ map: pageTex(2), side: THREE.DoubleSide })); Rp.rotation.x = -Math.PI / 2; Rp.position.set(0.78, 0.08, 0); slope.add(Rp);
  K.box(3.2, 0.08, 2.0, 0x2e2a25, 0, 0.02, 0, slope);
  const spine = new THREE.Group(); spine.position.set(0, 0.1, 0); slope.add(spine);
  const leaf = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.8), new THREE.MeshLambertMaterial({ map: pageTex(1), side: THREE.DoubleSide })); leaf.rotation.x = -Math.PI / 2; leaf.position.set(0.76, 0, 0); spine.add(leaf);
  // 책상 스탠드(바닥 받침 + 팔 + 갓) — 열람대 오른쪽 끝
  K.cyl(0.35, 0.4, 0.12, 0x2a2622, 1.5, 2.95, 0.6, deskG, 14);
  const armS = K.box(0.08, 1.4, 0.08, 0x2a2622, 1.5, 3.6, 0.6, deskG); armS.rotation.z = 0.25;
  const shade = K.cyl(0.12, 0.45, 0.45, 0x2a2622, 1.25, 4.3, 0.55, deskG, 14);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.4, 18), K.flat(0xf6f3e8)); glow.rotation.x = -Math.PI / 2; glow.position.set(1.25, 4.06, 0.55); deskG.add(glow);
  // 원로(옆모습, -x를 향함), 흰머리
  const P = K.person(scene, { x: 1.35, z: -0.55, rot: Math.PI / 2, coat: 0x4a4744, pants: 0x2a2a2a, hairC: 0xc9c6bf, hair: 'short' });
  // 돋보기
  const mag = new THREE.Group(); scene.add(mag);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 24), K.lam(0x1e1e1e)); mag.add(ring);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), new THREE.MeshBasicMaterial({ color: 0xdedbd2, transparent: true, opacity: 0.45 })); mag.add(lens);
  const handle = K.box(0.08, 0.5, 0.08, 0x2a2622, 0, -0.55, 0, mag);
  cam.position.set(6.2, 4.6, 6.4); cam.lookAt(-0.9, 3.2, -1.4);
  return (t, ph) => {
    const turn = K.win(ph, 0.15, 0.55, 0.12);           // 낱장이 오른쪽→왼쪽으로 넘어감
    const u = ((ph / 6.2832) % 1);
    spine.rotation.z = u < 0.55 ? Math.PI * K.win(ph, 0.15, 1.2, 0.25) : Math.PI * (1 - K.win(ph, 0.8, 1.2, 0.18));
    const sweep = Math.sin(ph);                          // 돋보기 좌우로 훑기
    mag.position.set(-1.6 + 0.55 * sweep, 3.75, -0.3); mag.rotation.set(-1.0, 0, 0.2);
    P.pose({ headPitch: -0.5 + 0.06 * Math.sin(ph * 2), headYaw: 0.05 * sweep, lean: 0.18,
      armR: { fwd: 1.25 + 0.05 * sweep, out: -0.25, elbow: 0.5 }, armL: { fwd: 0.6 + 0.9 * turn, out: -0.1, elbow: 0.5 + 0.3 * turn } });
    pend.rotation.z = 0.35 * Math.sin(ph * 2);
    glow.material.color.setScalar(0.92 + 0.06 * Math.sin(ph * 7));
    rm.update(ph, 0.06);
  };
}
