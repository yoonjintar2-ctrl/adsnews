// 12/09 오늘의 광고인 어니스트 엘모 콜킨스(글자만 빽빽하던 광고에 그림을 들임, 철도 광고) — 흐린 오후, 옛 기차역 승강장의 포스터 벽.
// 사다리 위 광고인의 어깨 너머로 본다. 붓으로 그림 포스터를 쓸어 붙이고, 아직 안 붙은 아래 귀퉁이가 바람에 펄럭, 멀리 기관차 굴뚝에서 김이 몽글몽글, 승객이 올려다보며 가리킨다.
export const secs = 3;
export const meta = { place: '흐린 오후 옛 기차역 승강장 포스터 벽 앞 사다리', where: 'outdoor', time: 'overcast', camera: 'ots', floor: 'plain', figures: 'two-apart', motion: ['brush-paste', 'poster-flap', 'steam-puff', 'point', 'head-turn'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  K.sky(scene, { time: 'overcast', clouds: 0 });
  K.floor(scene, { style: 'plain', color: '#a9a8a3' });
  // 승강장 턱과 선로
  K.box(40, 1.0, 9, 0x9c9b96, 0, 0.5, -1.5);
  K.box(40, 0.25, 0.3, 0x444444, 0, 0.15, 5.2); K.box(40, 0.25, 0.3, 0x444444, 0, 0.15, 7.2);
  for (let i = -18; i <= 18; i += 1.6) K.box(0.5, 0.12, 3.2, 0x5c5750, i, 0.06, 6.2);
  // 역 지붕 기둥(무쇠) + 지붕
  [-12, -5, 12].forEach(x => { K.cyl(0.22, 0.28, 8, 0x2e2e2e, x, 5, 2.5); });
  K.box(40, 0.4, 7, 0x5a5856, 0, 9.2, 0.5);
  // 포스터 벽(벽돌 대신 판자)
  K.box(18, 7.5, 0.5, 0x8a857c, 0, 4.75, -5.6);
  for (let i = 0; i < 9; i++) K.box(0.12, 7.5, 0.55, 0x6f6a62, -8 + i * 2, 4.75, -5.55);
  // 포스터: 해와 언덕과 기차를 그린 그림 (글자 대신 굵은 띠)
  const tex = K.canvasTex(512, 640, (g, w, h) => { g.fillStyle = '#efece3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = '#1a1a1a'; g.fillRect(50, 50, 260, 28); g.fillRect(50, 92, 170, 16);
    g.beginPath(); g.arc(360, 210, 70, 0, 7); g.lineWidth = 8; g.stroke(); for (let a = 0; a < 12; a++) { g.beginPath(); g.moveTo(360 + Math.cos(a / 6 * Math.PI) * 90, 210 + Math.sin(a / 6 * Math.PI) * 90); g.lineTo(360 + Math.cos(a / 6 * Math.PI) * 115, 210 + Math.sin(a / 6 * Math.PI) * 115); g.stroke(); }
    g.fillStyle = '#7d7a73'; g.beginPath(); g.moveTo(18, 470); g.quadraticCurveTo(160, 360, 280, 440); g.quadraticCurveTo(400, 380, 494, 450); g.lineTo(494, 622); g.lineTo(18, 622); g.fill();
    g.fillStyle = '#1a1a1a'; g.fillRect(70, 470, 200, 50); g.fillRect(70, 430, 60, 40); g.fillRect(230, 440, 30, 30); g.fillStyle = '#efece3'; [100, 160, 230].forEach(x => { g.beginPath(); g.arc(x, 525, 16, 0, 7); g.fill(); }); });
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 6.0), new THREE.MeshBasicMaterial({ map: tex })); poster.position.set(-1.5, 4.6, -5.2); scene.add(poster);
  // 아래 귀퉁이 펄럭이는 조각(같은 그림의 아랫부분이 접혀 있음)
  const flapG = new THREE.Group(); flapG.position.set(0.9, 1.6, -5.18); scene.add(flapG);
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: 0xe6e2d8, side: THREE.DoubleSide })); flap.position.set(-0.8, 0.7, 0); flapG.add(flap);
  // 풀 통
  K.cyl(0.35, 0.3, 0.6, 0x555555, 3.0, 1.3, -4.3);
  // 사다리
  [-0.6, 0.6].forEach(dx => { const r = K.box(0.15, 6, 0.15, 0x4a4036, 1.6 + dx, 3.8, -4.2); r.rotation.x = 0.18; });
  for (let i = 0; i < 6; i++) K.box(1.3, 0.1, 0.12, 0x4a4036, 1.6, 1.5 + i * 0.85, -4.0 - i * 0.15);
  // 광고인(중절모) — 사다리 위, 뒷모습
  const A = K.person(scene, { x: 1.6, z: -3.5, rot: 0.35, coat: 0x3e3c3a, hair: 'short', hairC: 0x2a2a2a, scale: 0.92 });
  A.root.position.y = 2.6;
  const hat = new THREE.Group(); hat.position.y = 0.66; A.headG.add(hat); K.cyl(0.64, 0.64, 0.05, 0x1e1e1e, 0, 0, 0, hat, 20); K.cyl(0.38, 0.42, 0.42, 0x1e1e1e, 0, 0.22, 0, hat, 16);
  const brush = new THREE.Group(); scene.add(brush); K.cyl(0.05, 0.05, 1.2, 0x5a4a3a, 0, 0.6, 0, brush, 6); K.box(0.6, 0.22, 0.12, 0x222222, 0, 1.2, 0, brush);
  // 승객(긴 치마 대신 긴 외투, 올림머리) — 왼쪽 앞, 올려다보며 가리킴
  const B = K.person(scene, { x: -5.4, z: -2.4, rot: -0.9, coat: 0x8c8780, hair: 'bun', hairC: 0x1a1a1a });
  K.cyl(0.62, 1.05, 1.8, 0x8c8780, -5.4, 1.1, -2.4);
  // 멀리 기관차(오른쪽 선로) + 김
  K.box(6, 2.6, 2.4, 0x2f2f2f, 13, 2.1, 6.2); K.cyl(1.1, 1.1, 4.5, 0x3a3a3a, 10.5, 2.6, 6.2).rotation.z = Math.PI / 2; K.cyl(0.3, 0.4, 1.4, 0x222222, 9.2, 4.4, 6.2);
  const puffs = []; for (let i = 0; i < 6; i++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8), K.lam(0xe9e8e3)), 30); scene.add(p); puffs.push(p); }
  cam.position.set(5.6, 6.6, 5.2); cam.lookAt(-1.2, 4.0, -5);
  const v = new THREE.Vector3();
  return (t, ph) => {
    const sw = Math.sin(ph * 2);
    A.pose({ headYaw: 0.25, headPitch: -0.1, torsoYaw: 0.25, lean: 0.1, armL: { fwd: 2.0 + 0.5 * sw, out: 0.45 - 0.25 * sw, elbow: 0.5 }, armR: { fwd: 0.7, out: 0.2, elbow: 1.4 } });
    A.headG.getWorldPosition(v);
    brush.position.set(v.x - 1.6 - 0.5 * sw, v.y + 0.0 + 0.6 * sw, -4.95); brush.rotation.z = 0.9 + 0.3 * sw;
    flapG.rotation.x = -0.4 - 0.35 * Math.max(0, Math.sin(ph * 3)); flapG.rotation.z = 0.08 * Math.sin(ph * 2);
    puffs.forEach((p, i) => { const u = ((ph / (Math.PI * 2)) * 2 + i / puffs.length) % 1; p.position.set(9.2 - u * 3, 5.2 + u * 4, 6.2 - u); p.scale.setScalar(0.4 + u * 1.6); });
    const pt = K.win(ph, 0.2, 0.8, 0.1);
    B.pose({ headYaw: 0.2, headPitch: -0.45 * pt, torsoYaw: 0.1, armR: { fwd: 2.2 * pt + 0.2, out: 0.25, elbow: 0.15, point: pt > 0.5 }, armL: { fwd: 0.4, out: 0.1, elbow: 1.8 } });
  };
}
