// 11/30 도안나 트렌드 「치킨집에 들어서면 영화 속 본부가 된다」(세계관 매장)
// 밤, 비밀 본부처럼 꾸민 테마 매장 카운터. 뒤 벽 둥근 레이더 화면에서 빛줄기가 돌고, 경고등이 깜박인다. 쟁반을 든 두 손님이 마주 보며 놀라 레이더를 가리킨다. 기울인 더치앵글.
export const secs = 3;
export const meta = { place: '밤 비밀 본부처럼 꾸민 치킨 매장 카운터', where: 'indoor', time: 'night', camera: 'dutch', floor: 'carpet', figures: 'two-facing', motion: ['radar-sweep', 'warning-blink', 'tray-lift', 'point', 'steam'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night' });
  K.room(scene, { w: 22, d: 14, h: 9, wall: 'brick', wallColor: '#4a4846', floorStyle: 'carpet' });
  // 레이더 화면
  const rad = K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#1a1c1a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,225,215,.55)'; g.lineWidth = 3; [60, 120, 180, 240].forEach(r => { g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(16, 256); g.lineTo(496, 256); g.moveTo(256, 16); g.lineTo(256, 496); g.stroke(); g.fillStyle = '#ddd'; [[180, 150], [330, 320], [300, 120]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }); });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(3, 48), new THREE.MeshBasicMaterial({ map: rad })); disc.position.set(-2, 5.4, -6.85); scene.add(disc);
  K.inked(new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.18, 8, 48), K.lam(0x333333)), 30).position.set(-2, 5.4, -6.8); scene.add(scene.children[scene.children.length - 1]);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.18, 8, 48), K.lam(0x333333)); ring.position.set(-2, 5.4, -6.8); scene.add(K.inked(ring, 30));
  const sweep = new THREE.Mesh(new THREE.CircleGeometry(2.95, 32, 0, 0.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })); sweep.position.set(-2, 5.4, -6.8); scene.add(sweep);
  // 옆 작은 모니터 두 개(막대)
  [[4.5, 6.2], [4.5, 3.8]].forEach(([x, y]) => { K.box(3, 1.8, 0.2, 0x222222, x, y, -6.85, scene); });
  const bars = []; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1), K.flat(0xcfd2cc)); b.position.set(3.4 + i * 0.45, 3.5, -6.7); scene.add(b); bars.push(b); }
  // 경고등 2개
  const warn = [-7, 7].map(x => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.flat(0xffffff)); m.position.set(x, 7.6, -6.6); scene.add(m); K.box(1.2, 0.2, 0.6, 0x333333, x, 7.5, -6.6, scene); return m; });
  // 카운터
  K.box(12, 2.4, 1.6, 0x3a3a3a, 0, 1.2, -3.6, scene); K.box(12.2, 0.2, 1.8, 0x777774, 0, 2.5, -3.6, scene);
  // 두 손님 + 쟁반
  const A = K.person(scene, { x: -2.4, z: 0.2, coat: 0x8a8782, hair: 'long', rot: -0.9 });
  const B = K.person(scene, { x: 2.0, z: 0.4, coat: 0x55524e, hair: 'cap', rot: 0.9 });
  const tray = (P) => { const g = new THREE.Group(); scene.add(g); K.box(1.6, 0.08, 1.1, 0x2a2a2a, 0, 0, 0, g); K.cyl(0.3, 0.24, 0.5, 0xd8d6d0, -0.4, 0.3, 0, g, 14); const bk = K.cyl(0.42, 0.32, 0.4, 0x6a5f52, 0.35, 0.24, 0, g, 14); return g; };
  const ta = tray(A), tb = tray(B);
  const steam = []; for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); scene.add(m); steam.push(m); }
  K.shot(cam, 'dutch', [0, 3.6, -1], 13);
  const hand = (P, side) => { const v = new THREE.Vector3(); P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.5).find(o => Math.sign(o.position.x) === side).children.find(o => o.isGroup).children[1].getWorldPosition(v); return v; };
  return (t, ph) => {
    sweep.rotation.z = -ph * 2;
    const bl = (Math.sin(ph * 4) + 1) / 2; warn.forEach((m, i) => { m.material.color.setScalar(i ? 1 - bl * 0.7 : 0.3 + bl * 0.7); });
    bars.forEach((b, i) => { b.scale.y = 0.4 + 0.6 * Math.abs(Math.sin(ph * 2 + i)); });
    const pa = K.win(ph, 0.15, 0.55, 0.08), pb = K.win(ph, 0.5, 0.9, 0.08);
    A.pose({ headYaw: -0.6 + 1.4 * pa, headPitch: -0.2 * pa, armL: { fwd: 1.1, elbow: 1.2, out: -0.2 }, armR: { fwd: 1.1 + 1.0 * pa, elbow: 1.2 * (1 - pa), point: pa > 0.4 } });
    B.pose({ headYaw: 0.7 - 1.3 * pb, headPitch: -0.15 * pb, bob: 0.08 * pb, armR: { fwd: 1.1, elbow: 1.2, out: -0.2 }, armL: { fwd: 1.1 + 0.5 * pb, elbow: 1.2 } });
    A.root.updateMatrixWorld(true); B.root.updateMatrixWorld(true);
    const a = hand(A, -1), b = hand(B, 1); ta.position.set(a.x, a.y + 0.15, a.z); ta.rotation.y = -0.9; tb.position.set(b.x, b.y + 0.15 + 0.1 * Math.sin(ph * 2), b.z); tb.rotation.y = 0.9;
    steam.forEach((m, i) => { const u = ((ph / 6.2832) + i / 4) % 1; const src = i % 2 ? tb.position : ta.position; m.position.set(src.x + Math.sin(u * 6 + i) * 0.1, src.y + 0.6 + u * 1.2, src.z); m.material.opacity = 0.5 * (1 - u); });
  };
}
