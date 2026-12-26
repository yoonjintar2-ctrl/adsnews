// 12/27 금로동 트렌드 'AI 사주' — 점집 대신 AI에게 묻는 새해
// 동틀 녘 산비탈 돌계단, 비어 있는 운세 천막 옆에서 한 사람(가상 인물, 옆모습)이 휴대폰을 들여다본다.
// 휴대폰 위로 카드 석 장이 차례로 떠올라 뒤집히고, 그는 놀라 고개를 든다. 빈 천막 자락이 바람에 펄럭이고 눈발이 날린다. 낮은 앵글.
export const secs = 3;
export const meta = { place: '동틀 녘 산비탈 돌계단 옆 비어 있는 운세 천막', where: 'outdoor', time: 'dawn', camera: 'low', floor: 'plain', figures: 'solo-side', motion: ['cards-rise-flip', 'look-up-surprise', 'tent-flap', 'snow', 'sign-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#cfccc4', size: 160 });
  // 먼 산(겹 능선)
  [[-30, -55, 16], [-8, -60, 22], [18, -58, 18], [40, -62, 20]].forEach(([x, z, h]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(h * 1.1, h, 6), K.lam(0xa7a59f)), 30); m.position.set(x, h / 2, z); scene.add(m); });
  // 돌계단(뒤로 올라가는)
  for (let i = 0; i < 7; i++) K.box(5, 0.5, 1.4, 0x8e8b84, -1.5, 0.25 + i * 0.5, -3 - i * 1.4, scene);
  [-4.3, 1.3].forEach(x => { for (let i = 0; i < 7; i++) K.box(0.6, 0.9, 1.4, 0x6f6c66, x, 0.45 + i * 0.5, -3 - i * 1.4, scene); });
  // 소나무 둘
  const trees = [K.tree(scene, { x: -9, z: -10, h: 9, kind: 'pine' }), K.tree(scene, { x: 8, z: -16, h: 10, kind: 'pine' })];
  // 운세 천막(빈 탁자 + 접이 의자) — 글자 없이 둥근 문양만
  const tent = new THREE.Group(); tent.position.set(5.2, 0, -4); tent.rotation.y = -0.4; scene.add(tent);
  [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]].forEach(([a, b]) => K.cyl(0.07, 0.07, 3.2, 0x2a2a2a, a, 1.6, b, tent, 6));
  const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.3, 4), K.lam(0x5f5b55)), 30); roof.rotation.y = Math.PI / 4; roof.position.y = 3.85; tent.add(roof);
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.9, 12, 2), new THREE.MeshLambertMaterial({ color: 0x8a857d, side: THREE.DoubleSide })); flap.position.set(0, 2.85, 1.25); tent.add(flap); const fb = flap.geometry.attributes.position.array.slice();
  K.box(2.2, 0.1, 1.2, 0x6e6a63, 0, 1.3, 0, tent); [-0.9, 0.9].forEach(a => K.box(0.08, 1.3, 1.0, 0x2a2a2a, a, 0.65, 0, tent));
  const crystal = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), K.lam(0xdedad2)); crystal.position.set(0, 1.62, 0); tent.add(crystal);
  // 기둥에 건 둥근 간판(문양만)
  const sign = new THREE.Group(); sign.position.set(-1.4, 3.3, 1.25); tent.add(sign);
  K.line([[0, 0.02, 0], [0.01, -0.4, 0]], sign);
  const disc = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 20), K.lam(0xe8e4da)), 30); disc.rotation.x = Math.PI / 2; disc.position.y = -0.85; sign.add(disc);
  const sym = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 18, Math.PI * 1.5), K.flat(0x222222)); sym.position.set(0, -0.85, 0.05); sign.add(sym);
  // 사람: 계단 아래에서 오른쪽(+x)을 향한 옆모습, 휴대폰을 든다
  const P = K.person(scene, { x: -1.6, z: 0.5, rot: -1.5, coat: 0x3f3c39, hair: 'long', hairC: 0x2a2826 });
  // 휴대폰(손 근처) + 카드 석 장
  const phone = new THREE.Group(); phone.position.set(-0.25, 3.05, 0.5); scene.add(phone);
  K.box(0.12, 0.62, 0.36, 0x1a1a1a, 0, 0, 0, phone); const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.55), K.flat(0xf4f2ea)); glow.rotation.y = -Math.PI / 2; glow.position.x = -0.07; phone.add(glow);
  const cards = [0, 1, 2].map(i => { const c = new THREE.Group(); scene.add(c); const front = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.78, 0.03), K.lam(i === 1 ? 0xf2f0ea : 0xd9d5cc)), 20); c.add(front);
    const mark = new THREE.Mesh(i === 0 ? new THREE.CircleGeometry(0.12, 16) : i === 1 ? new THREE.RingGeometry(0.08, 0.15, 5) : new THREE.CircleGeometry(0.14, 3), K.flat(0x222222)); mark.position.z = 0.02; c.add(mark); return c; });
  const snow = K.weather(scene, { kind: 'snow', n: 110, box: [26, 12, 12], z0: -3 });
  cam.fov = 52; cam.position.set(0.8, 1.1, 8.5); cam.lookAt(1.0, 3.4, -3); cam.updateProjectionMatrix();
  return (t, ph) => {
    const up = K.win(ph, 0.35, 0.85, 0.1);
    P.pose({ headPitch: 0.35 - 0.6 * up, headYaw: 0.1 * Math.sin(ph), lean: -0.05 + 0.08 * up,
      armR: { fwd: 1.2, out: 0.05, elbow: 1.3 }, armL: { fwd: 1.0 + 0.5 * K.win(ph, 0.45, 0.7, 0.06), out: 0.25, elbow: 1.0 } });
    cards.forEach((c, i) => { const u = K.win(ph, 0.08 + i * 0.12, 0.88, 0.12); c.position.set(0.2 + i * 0.75 * u, 3.3 + u * (1.4 + (i === 1 ? 0.4 : 0)), 0.5 - i * 0.05); c.rotation.y = -Math.PI + Math.PI * u + 0.15 * (i - 1); c.scale.setScalar(0.3 + 1.0 * u); });
    const f = flap.geometry.attributes.position; for (let k = 0; k < f.count; k++) { const x = fb[k * 3]; const y = fb[k * 3 + 1]; f.setZ(k, (0.45 - y) * 0.35 * Math.sin(ph * 2 + x * 1.5)); } f.needsUpdate = true;
    sign.rotation.z = 0.18 * Math.sin(ph); trees.forEach((tr, i) => tr.update(ph, 0.04, i)); snow.update(ph);
  };
}
