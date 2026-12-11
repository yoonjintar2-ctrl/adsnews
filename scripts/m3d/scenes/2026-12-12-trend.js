// 12/12 도안나 트렌드 '은행 달력' — 해 질 녘 거실. 두 손이 벽 못에 새해 달력을 거는 순간을 가까이서.
// 달력이 못에 걸려 좌우로 살짝 흔들리고, 넘겨진 표지 낱장이 팔랑이며, 창가 커튼이 흔들린다. 바닥엔 달력이 꽂힌 종이 쇼핑백.
export const secs = 3;
export const meta = { place: '해 질 녘 아파트 거실 벽 못에 거는 새해 달력', where: 'indoor', time: 'sunset', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['calendar-swing', 'hands-hang', 'cover-flutter', 'curtain-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const rm = K.room(scene, { w: 16, d: 10, h: 8, wall: 'stripe', wallColor: '#b9b4aa', floorStyle: 'wood', windowAt: [5.2, 4.4, 3.2, 3.6], curtain: true });
  scene.background = new THREE.Color(0x4a4744);
  const key = scene.children.find(o => o.isDirectionalLight); if (key) { key.position.set(14, 5, 6); key.intensity = 1.4; }
  // 창밖 노을(띠 몇 줄)
  const sunsetTex = K.canvasTex(128, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6a6660'); gr.addColorStop(1, '#efe7d4'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#f8f4ea'; g.beginPath(); g.arc(w * 0.6, h * 0.8, 18, 0, 7); g.fill(); });
  const out = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.6), new THREE.MeshBasicMaterial({ map: sunsetTex })); out.position.set(5.2, 4.4, -4.8); scene.add(out);
  // 못
  K.cyl(0.05, 0.05, 0.25, 0x222222, -1.2, 5.6, -4.85, scene, 6).rotation.x = Math.PI / 2;
  // 달력(못에 걸린 피벗) — 위 고리 + 큰 그림(산 도형) + 날짜 칸(점) 격자
  const piv = new THREE.Group(); piv.position.set(-1.2, 5.6, -4.78); scene.add(piv);
  const calTex = K.canvasTex(320, 440, (g, w, h) => { g.fillStyle = '#f0ede5'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#3a3936'; g.beginPath(); g.moveTo(20, 190); g.lineTo(110, 70); g.lineTo(170, 140); g.lineTo(220, 90); g.lineTo(300, 190); g.fill(); g.fillStyle = '#f0ede5'; g.beginPath(); g.arc(240, 60, 22, 0, 7); g.fill(); g.strokeStyle = '#3a3936'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#555'; g.lineWidth = 2; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { g.strokeRect(20 + c * 40, 215 + r * 42, 40, 42); g.fillStyle = c === 0 ? '#1a1a1a' : '#6a6a6a'; g.beginPath(); g.arc(30 + c * 40, 226 + r * 42, 4, 0, 7); g.fill(); } });
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.3), new THREE.MeshLambertMaterial({ map: calTex })); cal.position.set(0, -1.85, 0); piv.add(cal);
  K.box(2.5, 0.12, 0.06, 0x2a2a2a, 0, -0.2, 0.02, piv);
  K.line([[-0.5, -0.2, 0.03], [0, 0.02, 0.03], [0.5, -0.2, 0.03]], piv);
  // 넘겨진 표지 낱장(위쪽에 붙어 뒤로 젖혀졌다 팔랑)
  const coverG = new THREE.Group(); coverG.position.set(0, -0.22, 0.06); piv.add(coverG);
  const coverTex = K.canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#5d5a55'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8d4ca'; g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20); });
  const cover = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9), new THREE.MeshLambertMaterial({ map: coverTex, side: THREE.DoubleSide })); cover.position.set(0, 0.45, 0); coverG.add(cover);
  // 두 손(팔뚝 + 주먹 + 엄지) — 화면 아래에서 올라와 달력 양 끝을 잡았다 놓는다
  const mkHand = (sd) => { const g = new THREE.Group(); scene.add(g);
    const fo = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.0, 4, 10), K.lam(0x5c5852)), 40); fo.position.y = -1.3; g.add(fo);
    const cuff = K.cyl(0.26, 0.26, 0.2, 0xd6d2c8, 0, -0.25, 0, g, 12);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), K.lam(0xbab5ad)); palm.scale.set(0.85, 1.1, 0.55); palm.position.y = 0.05; g.add(K.inked(palm, 50));
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.18, 3, 6), K.lam(0xbab5ad)); th.position.set(-sd * 0.2, 0.12, 0.08); th.rotation.z = sd * 0.7; g.add(th);
    for (let f = 0; f < 4; f++) { const fi = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.16, 3, 6), K.lam(0xbab5ad)); fi.position.set(-0.11 + f * 0.075, 0.36, 0.02); g.add(fi); }
    return g; };
  const HL = mkHand(-1), HR = mkHand(1);
  // 바닥 종이 쇼핑백 + 말린 달력 두 개
  const bag = K.box(1.4, 1.6, 0.7, 0xa69c8c, 3.0, 0.8, -3.6, scene);
  [[2.75, -0.15], [3.2, 0.2]].forEach(([x, r]) => { const c = K.cyl(0.18, 0.18, 2.0, 0xe2ded4, x, 1.9, -3.6, scene, 12); c.rotation.z = r; });
  cam.position.set(0.6, 4.6, 3.4); cam.lookAt(-0.4, 4.0, -4.6);
  return (t, ph) => {
    const hold = K.win(ph, 0.0, 0.45, 0.12);       // 앞 절반은 손이 잡고 있다가 놓는다
    const sw = (1 - hold) * 0.09 * Math.sin(ph * 2.5) + hold * 0.02 * Math.sin(ph * 4);
    piv.rotation.z = sw;
    // 손: 잡을 때는 달력 양 아래 귀퉁이, 놓으면 아래로 물러남
    const down = 1 - hold;
    [[HL, -1], [HR, 1]].forEach(([h, sd]) => { const a = piv.rotation.z; const lx = sd * 1.15, ly = -3.4;
      const x = -1.2 + lx * Math.cos(a) - ly * Math.sin(a), y = 5.6 + lx * Math.sin(a) + ly * Math.cos(a);
      h.position.set(x + sd * 0.25 * down, y - 2.2 * down, -4.55 + 0.6 * down); h.rotation.z = -sd * 0.18 - sd * 0.25 * down; h.rotation.x = -0.25; });
    coverG.rotation.x = -2.6 + 0.35 * Math.sin(ph * 2) * (0.5 + 0.5 * down);
    rm.update(ph, 0.1);
  };
}
