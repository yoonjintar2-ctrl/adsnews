// 12/03 금로동 트렌드 「밸런쉼」 — 밤 원룸 바닥 러그, 미니 온풍기의 빛 물결과 가습기 김, 담요 두른 사람이 머그를 쥐고 꾸벅인다. 가까운 구도.
export const secs = 3;
export const meta = { place: '밤 원룸 바닥 러그 미니 온풍기 앞', where: 'indoor', time: 'night', camera: 'close', floor: 'carpet', figures: 'solo-sitting', motion: ['heater-wave', 'humidifier-steam', 'nod-off', 'mug-steam'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  K.room(scene, { w: 12, d: 9, h: 7, wall: 'stripe', wallColor: '#8f8b85', floorStyle: 'carpet', windowAt: [3.2, 4.2, 2.6, 2], curtain: false });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.5;
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.45, 24), K.flat(0xf4f2ea)); moon.position.set(3.8, 4.6, -4.3); scene.add(moon);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), K.lam(0xa49e95)); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.02; scene.add(rug);
  // 미니 온풍기 + 빛 물결 링
  B(1.2, 1.6, 0.9, 0xe0ddd6, -1.9, 0.8, -0.6); const grill = B(0.9, 0.9, 0.05, 0x2a2a2a, -1.9, 0.95, -0.13);
  const waves = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 6, 24, Math.PI), K.flat(0x2a2a2a)); r.rotation.y = Math.PI / 2; r.position.set(-1.1, 0.95, -0.6); scene.add(r); return r; });
  // 가습기 + 김
  CY(0.45, 0.55, 1.2, 0xeceae4, 2.2, 0.6, -1.4);
  const puffs = [0, 1, 2, 3, 4].map(i => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.8 })); scene.add(s); return s; });
  // 담요 두른 사람(앉음): 다리 숨기고 담요 원뿔
  const P = K.person(scene, { x: 0.3, z: 0.6, coat: 0x7a756e, hair: 'bun', rot: Math.PI - 0.3 });
  P.root.position.y = -1.0;
  const chk = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b8b2a8'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 8; i += 2) { g.fillRect(i * 32, 0, 18, h); g.fillRect(0, i * 32, w, 18); } });
  const bl = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.0, 20, 1, true), new THREE.MeshLambertMaterial({ map: chk, side: THREE.DoubleSide })); bl.position.set(0.3, 1.5, 0.6); K.inked(bl, 30); scene.add(bl);
  const mug = CY(0.22, 0.2, 0.4, 0xdedad2, 0.45, 1.9, 1.3);
  const mst = [0, 1].map(() => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.flat(0xf0f0ec)); scene.add(s); return s; });
  K.shot(cam, 'close', [0.2, 1.6, 0], 13); cam.position.set(1.2, 3.2, 7.2); cam.lookAt(0.2, 1.4, -0.4);
  return (t, p) => {
    const u = (p / 6.2832) % 1;
    waves.forEach((r, i) => { const k = (u * 2 + i / 3) % 1; r.scale.setScalar(0.6 + k * 1.6); r.position.x = -1.1 + k * 0.4; r.visible = k < 0.9; });
    puffs.forEach((s, i) => { const k = (u + i / 5) % 1; s.position.set(2.2 + Math.sin(k * 6 + i) * 0.2, 1.3 + k * 2.4, -1.4); s.scale.setScalar(0.6 + k * 1.4); s.material.opacity = 0.8 * (1 - k); });
    mst.forEach((s, i) => { const k = (u * 2 + i / 2) % 1; s.position.set(0.45 + Math.sin(k * 8) * 0.06, 2.15 + k * 0.7, 1.3); s.visible = k < 0.85; });
    const nod = K.win(p, 0.3, 0.7, 0.15);
    P.pose({ headPitch: 0.15 + 0.35 * nod, headTilt: 0.1 * nod, armL: { fwd: 0.5, elbow: 1.7 }, armR: { fwd: 0.5, elbow: 1.7 } });
  };
}
