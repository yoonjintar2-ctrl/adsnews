// 11/29 도안나 미니 사설 「다 찍은 드라마에 새 옷을 입히는 시대」
// 낮 편집실, 편집자 어깨 너머로 큰 모니터. 화면 속 인물의 셔츠가 줄무늬→점무늬로 쓸려 바뀌고(스캔선 이동), 편집자가 펜을 움직이며 고개를 갸웃.
export const secs = 3;
export const meta = { place: '낮 방송국 편집실 모니터 앞', where: 'indoor', time: 'day', camera: 'ots', floor: 'carpet', figures: 'solo-back', motion: ['scanline-swap', 'pen-hand', 'head-tilt', 'chair-swivel', 'swatch-flip'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.room(scene, { w: 22, d: 14, h: 9, wall: 'panel', wallColor: '#a9a7a2', floorStyle: 'carpet' });
  K.box(12, 0.3, 4, 0x6f6a62, 0, 3, -3, scene); [-5.5, 5.5].forEach(x => K.box(0.3, 3, 3.6, 0x4a4a4a, x, 1.5, -3, scene));
  K.box(8.6, 5, 0.3, 0x1c1c1c, 0, 6.1, -4.6, scene); K.box(0.6, 1.4, 0.4, 0x2a2a2a, 0, 3.8, -4.6, scene);
  const mk = (stripe) => K.canvasTex(320, 200, (g, w, h) => { g.fillStyle = '#d8d5cd'; g.fillRect(0, 0, w, h); g.fillStyle = '#9e9a92'; g.fillRect(0, 140, w, 60);
    g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(160, 52, 22, 0, 7); g.fill();
    g.save(); g.beginPath(); g.moveTo(118, 200); g.lineTo(122, 92); g.quadraticCurveTo(160, 76, 198, 92); g.lineTo(202, 200); g.closePath(); g.clip();
    g.fillStyle = '#efede6'; g.fillRect(100, 70, 120, 140); g.fillStyle = '#333';
    if (stripe) for (let x = 100; x < 220; x += 12) g.fillRect(x, 70, 5, 140); else for (let y = 80; y < 200; y += 12) for (let x = 104 + (y / 12 % 2) * 6; x < 220; x += 12) { g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
    g.restore(); });
  const A = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.6), new THREE.MeshBasicMaterial({ map: mk(true) })); A.position.set(0, 6.1, -4.42); scene.add(A);
  const Bt = mk(false); const B = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.6), new THREE.MeshBasicMaterial({ map: Bt })); B.position.set(0, 6.1, -4.41); scene.add(B);
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 4.6), K.flat(0x111111)); scan.position.set(0, 6.1, -4.39); scene.add(scan);
  // 색 견본 카드
  const sw = [0, 1, 2, 3].map(i => K.box(0.8, 0.05, 1.1, [0xdedbd3, 0x9a968e, 0x5e5b56, 0x2e2d2b][i], -4 + i * 1.0, 3.2, -1.8, scene));
  // 편집자(의자, 뒷모습)
  const chair = new THREE.Group(); chair.position.set(1.2, 0, 1); scene.add(chair);
  K.box(2.2, 0.3, 2, 0x333333, 0, 2.2, 0, chair); K.cyl(0.12, 0.12, 2, 0x222222, 0, 1.1, 0, chair, 8);
  const P = K.person(scene, { x: 1.2, z: 0.6, coat: 0x8a8782, hair: 'short' });
  const pen = K.cyl(0.05, 0.05, 0.9, 0x111111, 2.3, 3.4, -1.4, scene, 6); pen.rotation.x = 1.2;
  cam.position.set(3.6, 7.2, 6.4); cam.lookAt(-0.2, 5.0, -4);
  return (t, ph) => {
    const u = (Math.sin(ph - Math.PI / 2) + 1) / 2; // 0→1→0
    const x = -4 + 8 * u; scan.position.x = x;
    const cut = (x + 4) / 8; Bt.repeat.set(cut, 1); Bt.offset.set(0, 0); B.scale.x = Math.max(0.001, cut); B.position.x = -4 + 4 * cut;
    P.pose({ headTilt: 0.15 * Math.sin(ph), headYaw: 0.25 * Math.sin(ph), lean: 0.12, armL: { fwd: 0.9, elbow: 1.0 }, armR: { fwd: 1.0 + 0.15 * Math.sin(ph * 2), elbow: 1.2, out: 0.05 } });
    P.root.position.y = 0.3; chair.rotation.y = 0.06 * Math.sin(ph);
    pen.position.x = 2.3 + 0.3 * Math.sin(ph * 2); pen.position.z = -1.4 + 0.15 * Math.cos(ph * 2);
    sw.forEach((s, i) => { s.rotation.z = 0.3 * K.win(ph, 0.15 + i * 0.18, 0.3 + i * 0.18, 0.05); s.position.y = 3.2 + 0.2 * K.win(ph, 0.15 + i * 0.18, 0.3 + i * 0.18, 0.05); });
  };
}
