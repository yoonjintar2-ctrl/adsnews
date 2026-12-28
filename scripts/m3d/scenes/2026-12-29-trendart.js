// 12/29 금로동 트렌드 '구내식당 미식' — 끼니를 때우던 곳이 기다려지는 놀거리로
// 맑은 점심, 회사 구내식당 배식대를 위에서 내려다본다. 흰 모자 조리사가 커다란 솥에서 국자를 들어 올리고,
// 식판을 든 직장인 줄이 한 칸씩 앞으로 가며 '오늘의 특식' 그림판(별과 그릇 그림, 글자 없음)을 가리킨다. 솥 김이 오르고, 천장 선풍기가 돈다.
export const secs = 3;
export const meta = { place: '맑은 점심 회사 구내식당 배식대와 식판 줄', where: 'indoor', time: 'day', camera: 'high', floor: 'plain', figures: 'cook-and-queue', motion: ['ladle-lift-pour', 'queue-step', 'point-at-special-board', 'steam-rise', 'ceiling-fan-spin'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xc9c7c1); if (scene.fog) scene.fog.color = new THREE.Color(0xc9c7c1);
  K.room(scene, { w: 30, d: 18, h: 9, wall: 'panel', wallColor: '#c2beb6', floorStyle: 'plain', windowAt: [-9, 5.5, 5, 3], curtain: false });
  // 배식대(가로로 긴 스테인리스 카운터)와 밥통·반찬통
  K.box(16, 2.2, 2.4, 0x9a9893, 0, 1.1, -3.5, scene); K.box(16.4, 0.15, 2.8, 0xd8d6d0, 0, 2.28, -3.5, scene);
  for (let i = 0; i < 5; i++) K.box(2.2, 0.35, 1.4, 0x7f7d78, -5.6 + i * 2.6, 2.45, -3.5, scene);
  // 솥(오른쪽)
  const pot = K.cyl(1.2, 1.0, 1.4, 0x55524e, 5.8, 2.95, -3.6, scene, 18);
  const steam = [0, 1, 2, 3, 4].map(i => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf4f4f0, transparent: true, opacity: 0.6 })); scene.add(s); return s; });
  // 조리사(흰 모자 대신 bun 위 흰 원통)
  const Ck = K.person(scene, { x: 4.6, z: -6.0, rot: 0.3, coat: 0xeeece6, hair: 'short' });
  K.cyl(0.42, 0.45, 0.6, 0xf4f2ec, 0, 0.85, 0, Ck.headG, 14);
  const ladle = new THREE.Group(); scene.add(ladle); K.cyl(0.05, 0.05, 2.2, 0x333333, 0, 0, 0, ladle, 6); const cup = K.cyl(0.35, 0.25, 0.3, 0x444444, 0, -1.1, 0, ladle, 12);
  // 특식 그림판(별 + 그릇 그림)
  const board = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#efece4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
    g.beginPath(); g.arc(128, 150, 60, 0, Math.PI); g.closePath(); g.fillStyle = '#3a3a3a'; g.fill(); g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(98 + i * 30, 135); g.quadraticCurveTo(108 + i * 30, 110, 98 + i * 30, 85); g.stroke(); }
    g.fillStyle = '#1a1a1a'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 14 : 32, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(200 + r * Math.cos(a), 60 + r * Math.sin(a)); } g.fill(); });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: board })); bd.position.set(-1, 6.2, -8.9); scene.add(bd);
  K.box(3.3, 3.3, 0.15, 0x2a2a2a, -1, 6.2, -9.0, scene);
  // 식판 든 줄(4명) — 카운터 앞, 오른쪽으로 이동
  const Q = [0, 1, 2, 3].map(i => { const p = K.person(scene, { x: -6 + i * 2.6, z: -0.6, rot: -0.15, coat: [0x3d3b39, 0x8f8b84, 0x5e5b57, 0x6f6a64][i], hair: ['short', 'long', 'bun', 'cap'][i], hairC: 0x2a2a2a });
    const tray = K.box(1.3, 0.08, 0.9, 0xb5b2ab, 0, 0, 0, scene); return { p, tray, x0: -6 + i * 2.6 }; });
  // 천장 선풍기
  const fan = new THREE.Group(); fan.position.set(-3, 8.4, -1); scene.add(fan); K.cyl(0.05, 0.05, 0.6, 0x333333, 0, 0.3, 0, fan, 6);
  const blades = new THREE.Group(); fan.add(blades); for (let i = 0; i < 4; i++) { const b = K.box(2.4, 0.05, 0.4, 0x4a4744, 1.2, 0, 0, null); const h = new THREE.Group(); h.rotation.y = i * Math.PI / 2; h.add(b); blades.add(h); }
  cam.fov = 46; K.shot(cam, 'high', [0, 2, -3], 14); cam.position.set(1.5, 13.5, 8.5); cam.lookAt(0, 2.2, -3.4); cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    const lift = Math.sin(Math.PI * u);
    Ck.pose({ headPitch: 0.3, headYaw: -0.3 * lift, armR: { fwd: 1.0 + 0.9 * lift, out: 0.1, elbow: 0.9 - 0.4 * lift }, armL: { fwd: 0.8, out: 0.2, elbow: 1.2 } });
    ladle.position.set(5.6 - 0.8 * lift, 3.9 + 1.4 * lift, -4.3 + 0.6 * lift); ladle.rotation.z = -0.4 + 0.8 * lift;
    steam.forEach((s, i) => { const v = (u + i / 5) % 1; s.position.set(5.8 + Math.sin(v * 6 + i) * 0.4, 3.8 + v * 3.2, -3.6); s.scale.setScalar(0.6 + v); s.material.opacity = 0.6 * (1 - v); });
    // 줄이 한 칸(0.9)씩 앞으로: 반복 끝에 처음 자리로 매끄럽게 돌아가도록 sin 왕복
    const step = 0.9 * (0.5 - 0.5 * Math.cos(ph));
    Q.forEach((q, i) => { const x = q.x0 + step; q.p.root.position.x = x; const pt = i === 1 ? K.win(ph, 0.2, 0.7, 0.1) : 0;
      q.p.pose({ bob: 0.06 * Math.abs(Math.sin(ph * 2 + i)), headYaw: i === 2 ? 0.7 * Math.sin(ph) : 0.1, headPitch: i === 1 ? -0.4 * pt : 0.1,
        armL: { fwd: 1.25, out: -0.1, elbow: 1.2 }, armR: i === 1 ? { fwd: 1.3 + 1.0 * pt, out: 0.1, elbow: 0.2, point: pt > 0.3 } : { fwd: 1.25, out: -0.1, elbow: 1.2 } });
      q.tray.visible = !(i === 1 && pt > 0.3); q.tray.position.set(x - 0.1, 3.0, -1.5); });
    blades.rotation.y = ph * 2;
  };
}
