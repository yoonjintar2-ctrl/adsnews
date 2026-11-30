// 12/01 금로동 사설 「'공감' 버튼이 천 원이 될 때」 — 공감 동전이 보도 틈을 메운다
// 맑은 낮 공원 산책로. 갈라진 보도 틈 양쪽에 두 사람: 한 사람은 틈을 가리키고, 한 사람은 몸을 숙여 들여다본다. 벤치 위 큰 휴대폰 받침대에서 동전이 튀어 올라 틈으로 떨어진다. 로우앵글.
export const secs = 3;
export const meta = { place: '맑은 낮 공원 산책로 갈라진 보도', where: 'outdoor', time: 'day', camera: 'low', floor: 'plain', figures: 'two-facing', motion: ['coin-fall', 'point-down', 'lean-peek', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day', clouds: 3, sun: true });
  K.floor(scene, { style: 'plain', color: '#c9c6bd' });
  // 보도 판석 줄
  for (let i = -5; i <= 5; i++) K.box(0.08, 0.02, 30, 0x8f8c85, i * 2.4, 0.01, -4);
  // 갈라진 틈: 지그재그 검은 판
  const crack = [[-0.2, 3], [0.4, 1.6], [-0.3, 0.2], [0.5, -1.2], [0, -2.6], [0.6, -4]];
  for (let i = 0; i < crack.length - 1; i++) { const [x0, z0] = crack[i], [x1, z1] = crack[i + 1]; const m = K.box(0.55, 0.03, Math.hypot(x1 - x0, z1 - z0) + 0.2, 0x111111, (x0 + x1) / 2, 0.02, (z0 + z1) / 2, scene); m.rotation.y = Math.atan2(x1 - x0, z1 - z0); }
  // 틈 안에 쌓인 동전(일부 메워짐)
  [[-0.1, 2.6], [0.2, 2.0], [0.3, 1.5], [0.0, 0.9]].forEach(([x, z]) => K.cyl(0.24, 0.24, 0.06, 0xd8d4c8, x, 0.05, z, scene, 16));
  // 벤치 + 그 위에 세운 큰 휴대폰(하트 화면)
  K.bench(scene, { x: 6.6, z: -2, rot: -0.4 });
  const phone = new THREE.Group(); phone.position.set(6.2, 2.6, -1.8); phone.rotation.y = -0.5; scene.add(phone);
  K.box(1.3, 2.3, 0.15, 0x1a1a1a, 0, 0, 0, phone);
  const heartT = K.canvasTex(128, 220, (g, w, h) => { g.fillStyle = '#f0eee8'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.beginPath(); g.moveTo(64, 140); g.bezierCurveTo(0, 90, 30, 40, 64, 78); g.bezierCurveTo(98, 40, 128, 90, 64, 140); g.fill(); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.05), new THREE.MeshBasicMaterial({ map: heartT })); scr.position.z = 0.08; phone.add(scr);
  // 떨어지는 동전들 (휴대폰 → 틈)
  const coins = []; for (let i = 0; i < 5; i++) { const c = K.cyl(0.26, 0.26, 0.07, 0xe0dccf, 0, 0, 0, scene, 16); c.rotation.x = Math.PI / 2; coins.push(c); }
  // 사람 둘: 왼쪽은 가리키고, 오른쪽은 숙여 본다
  const A = K.person(scene, { x: -2.6, z: 0.8, coat: 0x9a968e, hair: 'long', rot: -Math.PI / 2 - 0.3 });
  const B = K.person(scene, { x: 2.4, z: 0.2, coat: 0x3a3a3a, hair: 'cap', rot: Math.PI / 2 + 0.3 });
  const T1 = K.tree(scene, { x: -7, z: -6, kind: 'round', h: 7 }), T2 = K.tree(scene, { x: 8, z: -9, kind: 'round', h: 6 });
  K.shot(cam, 'low', [1, 1.2, 0], 13); cam.position.y = 1.4; cam.lookAt(1, 2.2, 0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    coins.forEach((c, i) => { const k = ((u + i / 5) % 1); const x0 = 6.0, y0 = 3.6, z0 = -1.6, x1 = 0.2 - i * 0.05, z1 = 1.2 - i * 0.4;
      c.position.set(x0 + (x1 - x0) * k, y0 + 2.2 * Math.sin(Math.PI * k) * (1 - k) * 2 - (y0 - 0.1) * k * k, z0 + (z1 - z0) * k); c.rotation.z = k * 9; c.visible = k < 0.97; });
    const p = K.win(ph, 0.1, 0.6, 0.12);
    A.pose({ headPitch: 0.35, headYaw: -0.2 * p, lean: 0.12, armL: { fwd: 0.2 }, armR: { fwd: 0.9 + 0.3 * p, point: true, out: 0.1 } });
    const l = 0.5 + 0.5 * Math.sin(ph);
    B.pose({ lean: 0.25 + 0.25 * l, headPitch: 0.3 + 0.2 * l, headYaw: 0.3 * Math.sin(ph * 2), armL: { fwd: 0.4, elbow: 1.2 }, armR: { fwd: 0.4 * l, elbow: 0.8 } });
    T1.update(ph); T2.update(ph, 0.04, 1);
  };
}
