// 12/23 안광주 미니 사설 「치킨이 '어린이 기호식품'이 되면, 미디어 플랜부터 다시 짠다」
// 맑은 낮 동네 보도 위 사람 키만 한 양팔 저울: 한쪽엔 커다란 닭다리 모형, 다른 쪽엔 숫자 칸만 있는 영양표 판.
// 저울이 천천히 기우뚱거리고, 서류판을 든 AE(옆모습)가 고개를 갸웃하며 펜으로 저울을 가리킨다. 입간판이 바람에 흔들리고 낙엽이 날린다.
export const secs = 3;
export const meta = { place: '맑은 낮 동네 보도 위 사람 키만 한 양팔 저울', where: 'outdoor', time: 'day', camera: 'low', floor: 'asphalt', figures: 'solo-side', motion: ['scale-teeter', 'pen-point', 'aframe-sign-sway', 'leaves', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day', clouds: 3 });
  K.floor(scene, { style: 'plain', color: '#b9b7b0', size: 120 });
  // 보도블록 경계석과 낮은 담장(창문 없는 덩어리)
  K.box(60, 0.3, 0.6, 0x8a8782, 0, 0.15, 4.5, scene);
  K.box(60, 2.6, 0.5, 0xa9a6a0, 0, 1.3, -9, scene);
  for (let i = -6; i <= 6; i++) K.box(0.5, 3.0, 0.6, 0x8f8c86, i * 4.6, 1.5, -9, scene);
  const trees = [[-12, -11, 'round'], [11, -11.5, 'bare'], [-4, -12, 'pine']].map(([x, z, k]) => K.tree(scene, { x, z, h: 7, kind: k }));
  // 양팔 저울
  const S = new THREE.Group(); S.position.set(0.5, 0, -2.5); scene.add(S);
  K.cyl(1.4, 1.8, 0.4, 0x3a3a3a, 0, 0.2, 0, S, 24); K.cyl(0.18, 0.22, 5.2, 0x3a3a3a, 0, 2.8, 0, S, 12);
  const beam = new THREE.Group(); beam.position.y = 5.4; S.add(beam);
  const bar = K.box(7.2, 0.22, 0.3, 0x2c2c2c, 0, 0, 0, beam); K.cyl(0.35, 0.35, 0.4, 0x2c2c2c, 0, 0, 0, beam, 16).rotation.x = Math.PI / 2;
  const pans = [-1, 1].map(sd => { const g = new THREE.Group(); g.position.set(sd * 3.4, 0, 0); beam.add(g);
    [[0.7, 0], [-0.35, 0.6], [-0.35, -0.6]].forEach(([x, z]) => K.line([[0, 0, 0], [x, -2.2, z]], g));
    K.cyl(1.0, 0.8, 0.18, 0x5a5854, 0, -2.25, 0, g, 24); return g; });
  // 왼쪽 접시: 닭다리 모형
  const leg = new THREE.Group(); leg.position.set(0, -1.6, 0); pans[0].add(leg);
  const meat = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 12), K.lam(0x9a8a74)), 40); meat.scale.set(1.25, 0.85, 0.85); leg.add(meat);
  const bone = K.cyl(0.13, 0.13, 1.0, 0xeeeae0, 1.15, 0.15, 0, leg, 8); bone.rotation.z = Math.PI / 2 - 0.3;
  [-1, 1].forEach(s => { const k = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), K.lam(0xeeeae0)); k.position.set(1.65, 0.3 + s * 0.12, 0); leg.add(k); });
  // 오른쪽 접시: 숫자 칸 영양표 판(글자 없이 막대와 칸)
  const labT = K.canvasTex(160, 220, (g, w, h) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#1a1a1a'; g.fillRect(16, 18, w - 32, 18);
    for (let i = 0; i < 6; i++) { const y = 56 + i * 26; g.fillRect(18, y, 50 + (i * 23) % 60, 8); g.fillRect(w - 40, y, 22, 8); g.fillRect(14, y + 16, w - 28, 2); } });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.06), new THREE.MeshLambertMaterial({ map: labT, side: THREE.DoubleSide })); lab.position.set(0, -1.1, 0); pans[1].add(lab);
  // 입간판(A자) — 닭다리 실루엣 기호만
  const af = new THREE.Group(); af.position.set(-5.0, 0, 0.8); af.rotation.y = 0.35; scene.add(af);
  const sgT = K.canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#efede6'; g.beginPath(); g.ellipse(56, 80, 30, 22, -0.5, 0, 7); g.fill(); g.fillRect(74, 52, 30, 9); g.beginPath(); g.arc(106, 50, 8, 0, 7); g.fill(); });
  const panel = new THREE.Group(); panel.position.y = 2.6; af.add(panel);
  const p1 = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4), new THREE.MeshLambertMaterial({ map: sgT, side: THREE.DoubleSide })); p1.position.set(0, -1.2, 0.35); p1.rotation.x = -0.28; panel.add(p1);
  const p2 = K.box(1.8, 2.4, 0.05, 0x2a2a2a, 0, -1.2, -0.35, panel); p2.rotation.x = 0.28;
  // AE(옆모습, 서류판 + 펜)
  const P = K.person(scene, { x: 5.4, z: 0.2, rot: Math.PI / 2 - 0.15, coat: 0x55534f, hair: 'short' });
  const lv = K.weather(scene, { kind: 'leaves', n: 30, box: [30, 10, 10], z0: -3 });
  K.shot(cam, 'low', [0.5, 3, -2.5], 16); cam.position.set(1.5, 0.9, 11.5); cam.lookAt(0.6, 4.0, -2.5);
  return (t, ph) => {
    const tilt = 0.18 * Math.sin(ph) + 0.05 * Math.sin(ph * 3);
    beam.rotation.z = tilt; pans.forEach(p => p.rotation.z = -tilt);
    panel.rotation.x = 0.06 * Math.sin(ph * 2);
    const pt = K.win(ph, 0.4, 3.0, 0.3);
    P.pose({ headYaw: 0.1, headTilt: 0.22 * Math.sin(ph), headPitch: -0.15, armL: { fwd: 1.2, elbow: 1.4 }, armR: { fwd: 0.6 + 0.9 * pt, out: -0.1, point: pt > 0.5 } });
    lv.update(ph);
    trees.forEach((tr, i) => { if (tr.group) tr.group.rotation.z = 0.02 * Math.sin(ph + i); });
  };
}
