// 12/31 도안나 트렌드 노트② '빼기 결심' — 더할 목표 대신 내려놓을 목록부터 쓰는 새해
// 새해 직전 동틀 녘, 눈 내리는 아파트 분리수거장을 높은 데서 내려다본다. 한 사람이 상자를 내려놓고 허리를 펴고,
// 옆 게시판의 목록 줄들에 취소선이 하나씩 그어진다. 수거함 뚜껑이 들썩이고 눈이 내린다.
export const secs = 3;
export const meta = { place: '동틀 녘 눈 내리는 아파트 분리수거장과 목록 게시판', where: 'outdoor', time: 'dawn', camera: 'high', floor: 'asphalt', figures: 'solo-side', motion: ['box-put-down', 'strike-lines', 'lid-flap', 'snow', 'stretch'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn' });
  K.floor(scene, { style: 'plain', color: '#c9c8c2' });
  const snow = K.weather(scene, { kind: 'snow', n: 110, box: [24, 6.5, 12], z0: -2 });
  // 지붕 있는 수거장: 기둥 넷 + 지붕
  K.box(11, 3.2, 0.3, 0x8f8d88, 0, 1.6, -5.2, scene); // 뒤 담장
  K.box(11, 0.1, 0.4, 0xf2f2ee, 0, 3.25, -5.2, scene); // 담장 위 눈
  K.tree(scene, { x: -7, z: -7, h: 6, kind: 'bare' }); K.tree(scene, { x: 7.5, z: -6.5, h: 5, kind: 'pine' });
  // 수거함 넷(뚜껑 들썩)
  const lids = [];
  [-3.6, -1.2, 1.2, 3.6].forEach((x, i) => { K.box(2.0, 1.6, 1.6, [0x6a6a67, 0x8a8984, 0x55534f, 0x9a988f][i], x, 0.8, -4.0, scene);
    const L = new THREE.Group(); L.position.set(x, 1.6, -4.8); scene.add(L); K.box(2.05, 0.12, 1.65, 0x3a3a38, 0, 0.06, 0.82, L); lids.push(L);
    // 앞면 기호(동그라미·세모·네모·물결)
    const sym = K.canvasTex(128, 128, (g, w, h) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h); g.strokeStyle = '#f2f1ec'; g.lineWidth = 10;
      g.beginPath(); if (i === 0) g.arc(64, 64, 34, 0, 7); else if (i === 1) { g.moveTo(64, 26); g.lineTo(102, 98); g.lineTo(26, 98); g.closePath(); } else if (i === 2) g.rect(30, 30, 68, 68); else { g.moveTo(20, 64); g.bezierCurveTo(45, 30, 70, 98, 108, 60); } g.stroke(); });
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: sym, transparent: true })); sp.position.set(x, 0.85, -3.19); scene.add(sp); });
  // 쌓아 둔 상자들
  [[5.8, 0.4, -2.2, 0.8], [6.3, 0.35, -1.2, 0.7], [5.9, 1.1, -2.1, 0.6]].forEach(([x, y, z, s]) => K.box(s * 1.3, s, s, 0xb5aa96, x, y, z, scene));
  // 목록 게시판(세움 간판) — 줄 7개, 취소선이 하나씩
  const board = new THREE.Group(); board.position.set(-4.6, 0, -0.4); board.rotation.y = 0.35; scene.add(board);
  K.cyl(0.07, 0.07, 3.2, 0x333333, -1.2, 1.6, 0, board, 6); K.cyl(0.07, 0.07, 3.2, 0x333333, 1.2, 1.6, 0, board, 6);
  K.box(2.8, 2.2, 0.12, 0xf2f1ec, 0, 2.3, 0, board);
  const strikes = [];
  for (let i = 0; i < 6; i++) { const y = 3.1 - i * 0.32; K.box(0.14, 0.14, 0.02, 0x1a1a1a, -1.05, y, 0.08, board);
    K.box(1.4 + (i % 3) * 0.25, 0.06, 0.02, 0x888884, -0.15 + (i % 3) * 0.12, y, 0.08, board);
    const st = new THREE.Group(); st.position.set(-1.1, y, 0.1); board.add(st); K.box(2.1, 0.07, 0.03, 0x111111, 1.05, 0, 0, st); strikes.push(st); }
  // 사람: 상자를 내려놓는다(옆모습)
  const P = K.person(scene, { x: 1.6, z: -0.8, rot: -Math.PI / 2 + 0.3, coat: 0x4a4846, hair: 'bun', hairC: 0x222222, scale: 1.15 });
  const box = K.box(1.2, 0.9, 0.9, 0xb5aa96, 0, 0, 0, scene);
  cam.fov = 42; K.shot(cam, 'high', [-0.5, 1, -2], 11); cam.position.set(-1.0, 8.6, 9.4); cam.lookAt(-0.8, 1.3, -1.9); cam.updateProjectionMatrix();
  return (t, ph) => {
    snow.update(ph);
    lids.forEach((L, i) => { L.rotation.x = -0.25 * Math.max(0, Math.sin(ph * 2 + i * 1.3)); });
    // 0~0.45: 상자를 들고 숙여 내려놓기, 0.5~0.9: 허리 펴고 게시판 쪽을 본다
    const down = K.win(ph, 0.05, 0.45, 0.12), stretch = K.win(ph, 0.5, 0.9, 0.1);
    P.pose({ lean: 0.55 * down, headPitch: 0.3 * down - 0.25 * stretch, headYaw: 1.0 * stretch, torsoYaw: 0.3 * stretch,
      armL: { fwd: 1.2 * (1 - stretch) + 2.6 * stretch * 0.0, out: 0.15 + 0.5 * stretch, elbow: 0.6 * (1 - stretch) + 1.8 * stretch },
      armR: { fwd: 1.2 * (1 - stretch) + 2.5 * stretch, out: 0.15 + 0.3 * stretch, elbow: 0.6 * (1 - stretch) } });
    // 상자는 손에서 바닥으로
    const bx = 1.6 + Math.cos(-Math.PI / 2 + 0.3) * 0 - 1.0, bzb = -0.8 - 0.3;
    const hy = 2.4 - 1.2 * down;
    if (stretch < 0.05) box.position.set(0.55, Math.max(0.45, hy), -1.0); else box.position.set(0.55, 0.45, -1.0);
    box.rotation.y = 0.3;
    // 취소선: 주기 안에서 하나씩 그어지고 끝에 지워짐
    strikes.forEach((s, i) => { const a = 0.08 + i * 0.12; s.scale.x = Math.max(0.001, K.win(ph, a, 0.97, 0.06)); });
  };
}
