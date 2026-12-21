// 12/22 도안나 트렌드 '종이 카드' — 밤 거실 좌식 탁자를 바로 위에서 내려다본 구도.
// 펼친 카드에 한 손이 펜으로 물결 한 줄을 그어 나가고, 다른 손이 봉투에 우표를 꾹 누른다.
// 옆의 다른 카드는 바람 없이 저절로 반쯤 열렸다 닫히고(서 있는 카드), 탁자 위 작은 전구 줄이 차례로 깜박인다.
export const secs = 3;
export const meta = { place: '밤 거실 좌식 탁자 위 펼친 크리스마스 카드', where: 'indoor', time: 'night', camera: 'top', floor: 'carpet', figures: 'hands-only', motion: ['pen-stroke', 'stamp-press', 'card-open-close', 'bulb-chase'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2b2a29); scene.fog = null;
  K.floor(scene, { style: 'carpet', size: 60 });
  // 좌식 탁자 상판(나뭇결)
  const woodT = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8f8270'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,30,20,.35)'; g.lineWidth = 2; for (let y = 10; y < h; y += 22) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y - 8, w * .6, y + 8, w, y); g.stroke(); } });
  const top = K.box(16, 0.5, 11, new THREE.MeshLambertMaterial({ map: woodT }), 0, 1.5, 0, scene);
  const Y = 1.76;
  // 펼친 카드
  const card = new THREE.Group(); card.position.set(-0.6, Y, 0.3); card.rotation.y = 0.08; scene.add(card);
  const cl = K.box(3.0, 0.04, 4.0, 0xf2f0e8, -1.5, 0, 0, card), cr = K.box(3.0, 0.04, 4.0, 0xf4f2ea, 1.5, 0, 0, card);
  const treeT = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#2a2a2a'; g.beginPath(); g.moveTo(128, 30); g.lineTo(200, 210); g.lineTo(56, 210); g.fill(); g.fillRect(116, 210, 24, 26); g.fillStyle = '#f2f0e8'; [[110, 140], [150, 170], [128, 100]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }); });
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: treeT, transparent: true })); tp.rotation.x = -Math.PI / 2; tp.position.set(-1.5, 0.03, 0); card.add(tp);
  // 손글씨 물결(그려지는 길이를 scale.x로)
  const lineT = K.canvasTex(256, 32, (g, w, h) => { g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 16); for (let x = 0; x < w; x += 20) g.quadraticCurveTo(x + 10, 4, x + 20, 16); g.stroke(); });
  const lines = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.3), new THREE.MeshBasicMaterial({ map: lineT, transparent: true })); m.geometry.translate(1.2, 0, 0); m.rotation.x = -Math.PI / 2; m.position.set(0.3, 0.03, -1.2 + i * 0.7); card.add(m); return m; });
  // 펜 든 손
  const hand = new THREE.Group(); scene.add(hand);
  const palm = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), K.lam(0xc4bfb7)), 40); palm.scale.set(1, 0.6, 1.3); hand.add(palm);
  const sleeve = K.cyl(0.55, 0.62, 3.2, 0x4a4744, 1.6, 0.1, 1.4, hand, 14); sleeve.rotation.z = Math.PI / 2; sleeve.rotation.y = -0.6;
  const pen = K.cyl(0.07, 0.07, 1.6, 0x111111, -0.5, 0.25, -0.5, hand, 8); pen.rotation.x = 1.0; pen.rotation.z = 0.6;
  // 봉투 + 우표 누르는 손
  const env = K.box(3.4, 0.06, 2.2, 0xe8e5dc, 4.6, Y, -2.6, scene); env.rotation.y = -0.15;
  const flapT = K.canvasTex(128, 128, (g, w, h) => { g.strokeStyle = '#333'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(w / 2, h * .6); g.lineTo(w, 0); g.stroke(); });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), new THREE.MeshBasicMaterial({ map: flapT, transparent: true })); fl.rotation.x = -Math.PI / 2; fl.rotation.z = -0.15; fl.position.set(4.6, Y + 0.04, -2.6); scene.add(fl);
  const stamp = K.box(0.5, 0.03, 0.6, 0x6a6a66, 5.8, Y + 0.05, -3.1, scene);
  const h2 = new THREE.Group(); scene.add(h2);
  const thumb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), K.lam(0xbdb8b0)), 40); thumb.scale.set(1, 0.7, 1.4); h2.add(thumb);
  const sl2 = K.cyl(0.5, 0.56, 3, 0xd8d4ca, 1.6, 0.4, -0.6, h2, 14); sl2.rotation.z = Math.PI / 2; sl2.rotation.y = 0.35;
  // 서 있는 카드(열렸다 닫힘)
  const st = new THREE.Group(); st.position.set(-5.4, Y, -2.6); scene.add(st);
  K.box(1.6, 2.2, 0.04, 0xeceae2, 0.8, 1.1, 0, st);
  const leaf = new THREE.Group(); st.add(leaf); K.box(1.6, 2.2, 0.04, 0xf4f2ea, 0.8, 1.1, 0, leaf);
  // 탁자 위 전구 줄
  const bulbs = []; for (let i = 0; i < 12; i++) { const a = i / 11; const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.flat(0xf6f4ec)); b.position.set(-7 + a * 5.5, Y + 0.12, 4.2 - Math.sin(a * 3.14) * 1.2); scene.add(b); bulbs.push(b); }
  K.line(bulbs.map(b => [b.position.x, b.position.y, b.position.z]), scene);
  // 엎어 둔 휴대폰
  K.box(1.0, 0.12, 2.0, 0x1a1a1a, 5.6, Y + 0.02, 2.6, scene).rotation.y = 0.5;
  K.shot(cam, 'top', [0, Y, 0], 11); cam.position.set(0.01, 16.5, 0.6); cam.lookAt(0, Y, 0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    // 세 줄을 차례로 쓰고 마지막에 지워진 듯 처음으로(반복 이음은 0.92~1에서 페이드)
    const fade = 1 - K.win(ph, 0.93, 1.2, 0.05);
    lines.forEach((m, i) => { const k = Math.min(1, Math.max(0, (u - i * 0.3) / 0.28)); m.scale.x = Math.max(0.001, k); m.material.opacity = fade; });
    const li = Math.min(2, Math.floor(u / 0.3)), lk = Math.min(1, Math.max(0, (u - li * 0.3) / 0.28));
    const cp = new THREE.Vector3(0.3 + lk * 2.4, 0, -1.2 + li * 0.7).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.08).add(card.position);
    hand.position.set(cp.x + 0.5, Y + 0.6 + 0.08 * Math.sin(ph * 20), cp.z + 0.5);
    const pr = K.win(ph, 0.35, 0.55, 0.06) + K.win(ph, 0.75, 0.9, 0.05);
    h2.position.set(5.85, Y + 0.9 - 0.55 * pr, -3.1); thumb.scale.y = 0.7 - 0.15 * pr;
    leaf.rotation.y = -0.3 - 1.0 * (0.5 - 0.5 * Math.cos(ph));
    bulbs.forEach((b, i) => b.material.color.setHex(((i + Math.floor(u * 12)) % 3) === 0 ? 0xffffff : 0x55534f));
  };
}
