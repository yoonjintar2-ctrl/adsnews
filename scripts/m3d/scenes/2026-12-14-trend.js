// 12/14 트렌드 '2027 다이어리' — 새벽, 기숙사 창가 책상 위를 가까이서 비스듬히 본다. 사람은 손만.
// 평평하게 펼쳐진 다이어리 위에서 손이 펜으로 첫 줄을 쓰고(손이 좌우로 움직임), 가름끈 두 줄이 책상 끝에서 흔들리며, 왼쪽 페이지 한 장이 살짝 들썩이고, 창가 화분 잎이 바람에 살랑인다.
export const secs = 3;
export const meta = { place: '새벽 기숙사 창가 책상 위 펼친 새해 다이어리', where: 'indoor', time: 'dawn', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['pen-write', 'ribbon-swing', 'page-lift', 'plant-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xcfcfc9);
  // 책상 상판
  const tt = K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#a89e8c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(50,40,30,.25)'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(i * 30, 0); g.bezierCurveTo(i * 30 + 10, h * .3, i * 30 - 10, h * .7, i * 30 + 4, h); g.stroke(); } });
  const top = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 9), K.lam(0xffffff, { map: tt })); top.position.y = -0.2; scene.add(K.inked(top));
  // 뒤 창문(새벽빛)
  const win = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), K.flat(0xeeece6)); win.position.set(0, 4, -5); scene.add(win);
  K.box(14.4, 0.3, 0.3, 0x3a3a3a, 0, 0.6, -4.9, scene); K.box(0.3, 7, 0.3, 0x3a3a3a, 0, 4, -4.9, scene);
  // 다이어리: 양쪽 페이지 + 표지 + 제본
  const lines = K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a4843'; g.lineWidth = 5; for (let i = 1; i < 14; i++) { g.beginPath(); g.moveTo(30, i * 36); g.lineTo(w - 20, i * 36); g.stroke(); } g.strokeStyle = '#222'; g.lineWidth = 5; g.beginPath(); g.moveTo(40, 30); for (let k = 0; k < 9; k++) g.quadraticCurveTo(52 + k * 26, 8 + (k % 2) * 30, 64 + k * 26, 30); g.stroke(); });
  const grid = K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a4843'; g.lineWidth = 5; for (let i = 0; i <= 7; i++) { g.beginPath(); g.moveTo(20 + i * 67, 40); g.lineTo(20 + i * 67, 480); g.stroke(); } for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(20, 40 + j * 73); g.lineTo(489, 40 + j * 73); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(87, 113, 67, 73); });
  K.box(8.6, 0.25, 5.6, 0x3c3a37, 0, 0.12, 0.6, scene);
  const pR = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 5.3), new THREE.MeshLambertMaterial({ map: lines })); pR.rotation.x = -Math.PI / 2; pR.position.set(2.1, 0.27, 0.6); scene.add(pR);
  const pL = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 5.3), new THREE.MeshLambertMaterial({ color: 0xeeece6 })); pL.rotation.x = -Math.PI / 2; pL.position.set(-2.1, 0.27, 0.6); scene.add(pL);
  // 들썩이는 장 (왼쪽 페이지 위 한 장)
  const lift = new THREE.Group(); lift.position.set(0, 0.29, 0.6); scene.add(lift);
  const leaf = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 5.3), new THREE.MeshLambertMaterial({ map: grid, side: THREE.DoubleSide })); leaf.rotation.x = -Math.PI / 2; leaf.position.x = -2.05; lift.add(leaf);
  // 가름끈 두 줄 (책 아래 끝에서 늘어짐)
  const ribbons = [-0.15, 0.2].map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0.28, 3.4); scene.add(g); const r = K.box(0.12, 0.02, 1.6, i ? 0x2a2a2a : 0x6a6a66, 0, 0, 0.8, g); return g; });
  // 표지 견본 세 권(오른쪽)
  [[6.2, -1.5, 0x555350, 0.2], [6.0, 0.4, 0x8a8782, -0.15], [6.4, 2.3, 0x2b2a28, 0.1]].forEach(([x, z, c, r], i) => { const b = K.box(2.6, 0.35, 3.4, c, x, 0.18 + i * 0.36, z, scene); b.rotation.y = r; });
  // 화분(왼쪽 뒤)
  K.cyl(0.8, 0.6, 1.2, 0x6a625a, -6, 0.6, -2.5, scene, 14);
  const leaves = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.set(-6, 1.2, -2.5); g.rotation.y = i * 1.25; scene.add(g); const l = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 6), K.lam(0x6f7a66)); l.scale.set(0.35, 1.4, 0.15); l.position.set(0, 1.0, 0.35); l.rotation.x = 0.35; g.add(K.inked(l, 30)); leaves.push(g); }
  // 손 + 펜
  const hand = new THREE.Group(); scene.add(hand);
  const arm = K.cyl(0.4, 0.46, 5, 0x77736d, 0, 0, 0, hand, 12); arm.rotation.x = Math.PI / 2 - 0.25; arm.rotation.z = 0; arm.position.set(0.3, 0.55, 2.8);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 10), K.lam(0xc9c4bc)); palm.scale.set(1.1, 0.6, 1.3); hand.add(K.inked(palm, 40));
  for (let i = 0; i < 3; i++) { const f = K.cyl(0.13, 0.12, 0.6, 0xc9c4bc, -0.35 + i * 0.25, -0.1, -0.85, hand, 8); f.rotation.x = Math.PI / 2 - 0.4; }
  const pen = K.cyl(0.07, 0.04, 2.4, 0x151515, -0.5, 0.3, -0.7, hand, 8); pen.rotation.set(-0.9, 0, 0.5);
  cam.position.set(1.2, 6.2, 8.2); cam.lookAt(0.8, 0.2, 0.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    const sweep = (u < 0.8) ? u / 0.8 : 1 - (u - 0.8) / 0.2;
    hand.position.set(0.9 + 2.6 * sweep, 0.75 + 0.06 * Math.abs(Math.sin(ph * 10)), -1.3 + 0.08 * Math.sin(ph * 10));
    hand.rotation.y = -0.2 + 0.05 * Math.sin(ph * 10);
    ribbons.forEach((r, i) => { r.rotation.x = 0.15 * Math.sin(ph + i); r.rotation.y = 0.12 * Math.sin(ph * 2 + i * 1.5); });
    lift.rotation.z = 0.18 * K.win(ph, 0.2, 0.7, 0.15);
    leaves.forEach((l, i) => { l.rotation.z = 0.08 * Math.sin(ph + i); });
  };
}
