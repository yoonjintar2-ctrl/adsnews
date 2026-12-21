// 12/22 안광주 미니 사설 「아이돌 다음 타석에 배우, 면세점 모델 교체의 셈법」(신라면세점 새 모델)
// 밤 공항 출국장 면세 구역, 벽면 대형 광고판을 바닥에서 올려다보는 로우앵글.
// 다섯 작은 실루엣 포스터가 옆으로 빠지고 코트 입은 한 사람 실루엣 포스터가 미끄러져 들어온다(글자·로고 없음).
// 나이 든 승객이 손가락으로 가리키고, 젊은 승객은 고개를 돌려 올려다보며, 앞으로 캐리어가 굴러 지나간다.
export const secs = 3;
export const meta = { place: '밤 공항 출국장 면세 구역 대형 광고판 앞', where: 'indoor', time: 'night', camera: 'low', floor: 'plain', figures: 'two-apart-looking-up', motion: ['poster-panel-slide', 'point-up', 'head-turn-up', 'suitcase-roll', 'departure-board-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x1d1e1f); scene.fog = null;
  K.floor(scene, { style: 'plain', color: '#a7a6a0', size: 80 });
  // 뒷벽(어두운 유리 커튼월 느낌: 세로 멀리언)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 22), K.lam(0x58595a)); wall.position.set(0, 11, -9); scene.add(wall);
  for (let x = -26; x <= 26; x += 4) K.box(0.18, 22, 0.2, 0x2a2a2a, x, 11, -8.9, scene);
  // 광고판 틀
  const FX = 0, FY = 9.2, FW = 12, FH = 7.6;
  K.box(FW + 0.8, 0.5, 0.6, 0x222222, FX, FY + FH / 2 + 0.25, -8.4, scene); K.box(FW + 0.8, 0.5, 0.6, 0x222222, FX, FY - FH / 2 - 0.25, -8.4, scene);
  K.box(0.5, FH + 1, 0.6, 0x222222, FX - FW / 2 - 0.15, FY, -8.4, scene); K.box(0.5, FH + 1, 0.6, 0x222222, FX + FW / 2 + 0.15, FY, -8.4, scene);
  // 포스터 두 장(캔버스)
  const oldT = K.canvasTex(512, 320, (g, w, h) => { g.fillStyle = '#c9c7c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3a3a';
    [70, 160, 256, 352, 442].forEach((x, i) => { const s = i === 2 ? 1.1 : 0.95; g.beginPath(); g.arc(x, 120 - (s - 1) * 60, 30 * s, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 42 * s, h); g.quadraticCurveTo(x - 40 * s, 160, x, 156); g.quadraticCurveTo(x + 40 * s, 160, x + 42 * s, h); g.fill(); }); });
  const newT = K.canvasTex(512, 320, (g, w, h) => { g.fillStyle = '#e9e7e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a2a';
    g.beginPath(); g.arc(256, 92, 44, 0, 7); g.fill(); g.beginPath(); g.moveTo(170, h); g.lineTo(186, 170); g.quadraticCurveTo(256, 136, 326, 170); g.lineTo(342, h); g.fill();
    g.fillStyle = '#e9e7e0'; g.beginPath(); g.moveTo(256, 150); g.lineTo(236, 205); g.lineTo(256, 230); g.lineTo(276, 205); g.fill(); });
  const mk = t => { const m = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshBasicMaterial({ map: t })); scene.add(m); return m; };
  const P1 = mk(oldT), P2 = mk(newT);
  // 틀 바깥은 벽 색 가림판으로 감춘다
  [-1, 1].forEach(sd => { const c = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH + 1), K.lam(0x58595a)); c.position.set(FX + sd * (FW + 0.4), FY, -8.2); scene.add(c); });
  // 출발 안내판(작은 칸들 깜박임, 글자 없음)
  const cells = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), K.flat(0xdedcd4)); m.position.set(11 + c * 1.05, 14.5 - r * 0.6, -8.7); scene.add(m); cells.push(m); }
  K.box(6.8, 3, 0.3, 0x111111, 13.6, 13.6, -8.85, scene);
  // 진열대(왼쪽)
  K.box(5, 3, 2, 0x6a6862, -12, 1.5, -6, scene); [-13.6, -12, -10.4].forEach(x => K.cyl(0.35, 0.35, 1.1, 0xe2e0d8, x, 3.55, -6, scene, 14));
  // 승객 둘
  const A = K.person(scene, { x: -2.6, z: -2.2, coat: 0x6a6660, hair: 'short', hairC: 0x9a9a96, scale: 0.98 });
  const B = K.person(scene, { x: 3.0, z: -1.4, coat: 0xd4d0c6, hair: 'long', scale: 0.95, backpack: true });
  const cane = K.cyl(0.05, 0.05, 2.3, 0x222222, -3.6, 1.15, -2.0, scene, 6);
  // 굴러가는 캐리어
  const suit = new THREE.Group(); suit.scale.setScalar(0.62); scene.add(suit); K.box(1.3, 1.9, 0.7, 0x3c3c3c, 0, 1.2, 0, suit); K.box(0.08, 1.0, 0.08, 0x222222, -0.4, 2.6, 0, suit); K.box(0.08, 1.0, 0.08, 0x222222, 0.4, 2.6, 0, suit); K.box(0.9, 0.1, 0.12, 0x222222, 0, 3.1, 0, suit);
  [-0.45, 0.45].forEach(x => { const w = K.cyl(0.18, 0.18, 0.15, 0x111111, x, 0.18, 0, suit, 10); w.rotation.x = Math.PI / 2; });
  cam.position.set(0.5, 0.9, 9.5); cam.lookAt(0, 6.2, -6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    // 0~0.15 옛 포스터 정지, 0.15~0.5 교체, 0.5~0.85 새 포스터 정지, 0.85~1 되돌아감(반복)
    const e = x => x * x * (3 - 2 * x); const s = u < 0.15 ? 0 : u < 0.5 ? e((u - 0.15) / 0.35) : u < 0.85 ? 1 : 1 - e((u - 0.85) / 0.15);
    P1.position.set(FX + s * FW, FY, -8.3); P2.position.set(FX - FW + s * FW, FY, -8.31);
    cells.forEach((c, i) => { c.material.color.setHex(Math.sin(ph * 3 + i * 1.7) > 0.6 ? 0x8a8a86 : 0xdedcd4); });
    const pt = K.win(ph, 0.3, 0.9, 0.1);
    A.pose({ headPitch: -0.45, headYaw: 0.1, torsoYaw: 0.1, armR: { fwd: 1.2 + 1.2 * pt, out: 0.15, elbow: 0.3 * (1 - pt), point: pt > 0.5 }, armL: { fwd: 0.35, out: 0.15, elbow: 0.4 } });
    const look = K.win(ph, 0.2, 0.95, 0.12);
    B.pose({ headYaw: 0.9 - 0.6 * look, headPitch: -0.5 * look, torsoYaw: 0.25 * look, armL: { fwd: 0.6 + 0.6 * look, elbow: 1.9 * look }, armR: { fwd: 0.2, out: 0.1 } });
    suit.position.set(-10 + 20 * u, 0, 0.8); suit.scale.setScalar(0.62); suit.rotation.z = Math.sin(ph * 8) * 0.03;
  };
}
