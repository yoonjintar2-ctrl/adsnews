// 12/03 오늘의 광고인 가메쿠라 유사쿠 — 새벽 제도 작업실, 디자이너 어깨 너머로 보이는 기울어진 제도판 위에서 삼각형·원·막대 종이 조각이 자리를 찾아 미끄러진다. 어깨너머 구도.
export const secs = 3;
export const meta = { place: '새벽 제도 작업실 기울어진 제도판', where: 'indoor', time: 'dawn', camera: 'ots', floor: 'wood', figures: 'solo-back', motion: ['shapes-slide', 'hand-place', 'tsquare-slide', 'head-nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  K.room(scene, { w: 16, d: 10, h: 8, wall: 'brick', wallColor: '#a8a49c', floorStyle: 'wood', windowAt: [5, 5, 3.4, 3.2], curtain: false });
  const key = scene.children.find(o => o.isDirectionalLight); if (key) { key.position.set(10, 8, 2); key.intensity = 1.2; }
  // 벽 포스터(도형만)
  const pt = K.canvasTex(256, 360, (g, w, h) => { g.fillStyle = '#e6e2d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.beginPath(); g.moveTo(20, h - 20); g.lineTo(w - 20, 30); g.lineTo(w - 20, h - 20); g.fill(); g.fillStyle = '#e6e2d8'; g.beginPath(); g.arc(90, 120, 50, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 10; g.stroke(); });
  const po = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), new THREE.MeshBasicMaterial({ map: pt })); po.position.set(-4.5, 5, -4.9); scene.add(po);
  // 제도판(기울임)
  const bd = new THREE.Group(); bd.position.set(0, 3.2, -2); bd.rotation.x = -0.75; scene.add(bd);
  B(6, 4, 0.2, 0xd6d2c8, 0, 0, 0, bd);
  [-2.6, 2.6].forEach(a => B(0.15, 3.4, 0.15, 0x333333, a, 1.4, -2.3));
  const ts = B(5.6, 0.18, 0.1, 0x1e1e1e, 0, 0, 0.15, bd);
  // 종이 조각 도형들
  const tri = new THREE.Mesh(new THREE.CircleGeometry(0.9, 3), K.lam(0x2a2a2a)); bd.add(tri);
  const cir = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.65, 28), K.lam(0x2a2a2a)); bd.add(cir);
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 2.2), K.lam(0x5a5a5a)); bd.add(bar);
  [tri, cir, bar].forEach(m => m.position.z = 0.12);
  // 디자이너(뒷모습, 어깨 너머)
  const P = K.person(scene, { x: 0.6, z: 1.4, coat: 0x4a4a4a, hair: 'short', hairC: 0x2a2a2a });
  B(1.4, 0.15, 1.4, 0x3a3a3a, 0.6, 1.9, 2.2); CY(0.1, 0.1, 1.9, 0x333333, 0.6, 0.95, 2.2);
  K.shot(cam, 'ots', [0, 3.4, -1.8], 12); cam.position.set(2.4, 6.4, 5.6); cam.lookAt(-0.2, 3.1, -2);
  return (t, p) => {
    const u = K.win(p, 0.1, 0.55, 0.15), v = K.win(p, 0.45, 0.9, 0.15);
    tri.position.set(-1.5 + 0.6 * u, 0.6 - 0.3 * u, 0.12); tri.rotation.z = 0.5 - 0.5 * u;
    cir.position.set(1.4 - 0.5 * v, 0.9 - 0.2 * v, 0.12);
    bar.position.set(0.5 + Math.sin(p) * 0.4, -0.6, 0.12); bar.rotation.z = Math.sin(p) * 0.15;
    ts.position.y = -1.2 + 0.4 * Math.sin(p);
    P.pose({ lean: 0.25, headPitch: 0.3 + 0.08 * Math.sin(p * 2), headYaw: 0.15 * Math.sin(p), armR: { fwd: 1.2 + 0.25 * u, elbow: 0.6 }, armL: { fwd: 1.0 + 0.2 * v, elbow: 0.8 } });
  };
}
