// 12/31 안광주 미니 사설 '소급 적용되는 후원 금지가 스폰서 영업 달력을 앞당긴다' — 영국 무허가 도박업체 후원 금지
// 밤 축구장 터치라인 옆 광고판 줄을 잔디 높이에서 올려다본다. 광고판 칸들이 하나씩 뒤집히며 빈 흰 칸으로 바뀌고,
// 클립보드를 든 AE가 빈 칸을 가리키며 고개를 돌린다. 코너 깃발이 흔들리고 공이 굴러간다.
export const secs = 3;
export const meta = { place: '밤 축구장 터치라인 옆 광고판 줄과 코너 깃발', where: 'outdoor', time: 'night', camera: 'low', floor: 'grass', figures: 'solo-side', motion: ['board-flip', 'flag-wave', 'ball-roll', 'point-at-board', 'floodlight-flicker'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', stars: 14 });
  K.floor(scene, { style: 'grass' });
  // 터치라인(흰 선)
  const tl = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.18), K.flat(0xeeeeea)); tl.rotation.x = -Math.PI / 2; tl.position.set(0, 0.02, -1.2); scene.add(tl);
  // 관중석 계단(뒤쪽, 어두운 띠)
  for (let i = 0; i < 4; i++) K.box(60, 0.9, 1.6, i % 2 ? 0x2c2c2b : 0x3a3a39, 0, 1.6 + i * 0.9, -6.5 - i * 1.6, scene);
  // 광고판 줄: 칸마다 앞뒤 면(앞=무늬, 뒤=흰 빈 칸)
  const mk = (k) => K.canvasTex(256, 64, (g, w, h) => { g.fillStyle = k % 2 ? '#5a5a58' : '#3c3c3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8d6cf';
    if (k % 3 === 0) { for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(40 + i * 58, 32, 14, 0, 7); g.fill(); } }
    else if (k % 3 === 1) { for (let i = 0; i < 6; i++) g.fillRect(20 + i * 38, 18, 22, 28); }
    else { g.beginPath(); g.moveTo(20, 50); g.lineTo(128, 12); g.lineTo(236, 50); g.closePath(); g.fill(); } });
  const blankTex = K.canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.setLineDash([10, 8]); g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16); });
  const panels = [];
  for (let i = 0; i < 9; i++) {
    const x = -10 + i * 2.5;
    K.box(2.45, 0.12, 0.5, 0x1d1d1d, x, 0.06, -3.0, scene);
    const p = new THREE.Group(); p.position.set(x, 0.85, -3.0); scene.add(p);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.8), new THREE.MeshBasicMaterial({ map: mk(i) })); f.position.z = 0.03; p.add(f);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.8), new THREE.MeshBasicMaterial({ map: blankTex })); b.position.z = -0.03; b.rotation.y = Math.PI; p.add(b);
    K.box(2.42, 0.82, 0.04, 0x111111, 0, 0, 0, p).material.visible = false;
    panels.push(p);
  }
  // 조명탑 두 개(뒤쪽)
  const lights = [];
  [-13, 13].forEach(x => { K.cyl(0.18, 0.25, 12, 0x333333, x, 6, -11, scene, 8); const hd = K.box(3, 1.4, 0.4, 0x2a2a2a, x, 12.4, -11, scene);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.28, 12), K.flat(0xfaf8f0)); l.position.set(x - 0.9 + a * 0.9, 12.1 + b * 0.6, -10.78); scene.add(l); lights.push(l); } });
  // 코너 깃발
  const flagPole = K.cyl(0.04, 0.04, 2.2, 0x222222, -7.5, 1.1, 1.5, scene, 6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.55, 8, 1), new THREE.MeshLambertMaterial({ color: 0xe6e4dc, side: THREE.DoubleSide }));
  flag.geometry.translate(0.4, 0, 0); flag.position.set(-7.5, 1.95, 1.5); scene.add(flag);
  // 공
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), K.lam(0xf0efe9)); K.inked(ball, 10); scene.add(ball);
  // AE: 옆모습, 클립보드
  const A = K.person(scene, { x: 3.0, z: -0.9, rot: Math.PI / 2 - 0.25, coat: 0x8f8b85, pants: 0x3a3a3a, hair: 'short', scale: 1.05 });
  const clip = K.box(0.65, 0.85, 0.06, 0xd9d5cb, 0, 0, 0, scene);
  cam.fov = 48; K.shot(cam, 'low', [0.5, 0.6, -1.5], 13); cam.position.set(-0.8, 1.0, 6.6); cam.lookAt(0.6, 2.7, -2.0); cam.updateProjectionMatrix();
  return (t, ph) => {
    // 광고판이 왼쪽부터 차례로 뒤집혀 빈 칸 → 다시 돌아온다
    panels.forEach((p, i) => { const a = (i * 0.07 + 0.05), w = K.win(ph, a, a + 0.42, 0.06); p.rotation.y = Math.PI * w; });
    const fp = flag.geometry.attributes.position; for (let k = 0; k < fp.count; k++) { const x = fp.getX(k); fp.setZ(k, Math.sin(ph * 3 + x * 5) * 0.12 * x); } fp.needsUpdate = true;
    const bx = -5 + 4 * Math.sin(ph); ball.position.set(bx, 0.32, 0.8 + 0.4 * Math.cos(ph)); ball.rotation.z = -bx * 1.6;
    lights.forEach((l, i) => { l.material.color.setScalar(0.9 + 0.1 * Math.sin(ph * 8 + i)); });
    const pt = K.win(ph, 0.25, 0.75, 0.1);
    A.pose({ headYaw: -0.3 + 1.1 * pt, headPitch: 0.1, torsoYaw: 0.25 * pt,
      armL: { fwd: 1.0, out: 0.05, elbow: 1.4 },
      armR: { fwd: 0.3 + 1.3 * pt, out: 0.2 + 0.3 * pt, elbow: 0.8 - 0.6 * pt, point: pt > 0.3 } });
    clip.position.set(2.8, 2.75, -1.45); clip.rotation.set(-0.7, Math.PI / 2 - 0.25, 0);
  };
}
