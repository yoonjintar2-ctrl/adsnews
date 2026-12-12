// 12/13 오늘의 광고인 줄리언 쾨니그('Think Small') — 맑은 낮, 끝없이 넓은 바닷가 모래밭 한가운데 아주 작은 차 한 대.
// 앞쪽의 흰머리 카피라이터(옆모습)가 수첩을 든 채 저 멀리 작은 차를 손가락으로 가리켰다 내리고, 갈매기가 돌고, 구름이 흐르며, 차 안테나 깃발이 펄럭인다.
export const secs = 3;
export const meta = { place: '맑은 낮 끝없이 넓은 바닷가 모래밭 한가운데 작은 차', where: 'outdoor', time: 'day', camera: 'wide', floor: 'sand', figures: 'solo-side', motion: ['point-far', 'notebook-flip', 'gull-circle', 'antenna-flag', 'cloud-drift'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', clouds: 3, sun: true });
  K.floor(scene, { style: 'sand' });
  // 먼 수평선의 바다 띠
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 60), K.lam(0x9aa1a4)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.02, -95); scene.add(sea);
  // 작은 차(멀리, 작게) + 안테나 깃발
  const car = new THREE.Group(); car.position.set(6, 0, -30); car.rotation.y = -0.5; car.scale.setScalar(0.55); scene.add(car);
  const body = new THREE.Mesh(new THREE.SphereGeometry(1.4, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x6a6864)); body.scale.set(1.6, 1.1, 1); body.position.y = 0.6; car.add(K.inked(body, 40));
  K.box(4.4, 0.5, 2.0, 0x5a5854, 0, 0.6, 0, car);
  [-1.4, 1.4].forEach(a => [-1, 1].forEach(b => { const w = K.cyl(0.5, 0.5, 0.3, 0x222222, a, 0.45, b * 1.0, car, 14); w.rotation.x = Math.PI / 2; }));
  K.cyl(0.03, 0.03, 2.2, 0x222222, -1.2, 2.4, 0, car, 6);
  const flagG = new THREE.Group(); flagG.position.set(-1.2, 3.3, 0); car.add(flagG);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.45, 6, 1), new THREE.MeshLambertMaterial({ color: 0x2b2a28, side: THREE.DoubleSide })); flag.position.x = 0.42; flagG.add(flag);
  // 모래 위 바퀴 자국(옅게)
  for (let i = 0; i < 14; i++) K.box(0.15, 0.01, 0.6, 0xb9b2a2, 6.5 - i * 0.25 + 0.6, 0.01, -28 + i * 1.6, scene);
  // 카피라이터: 화면 왼쪽 앞, 오른쪽(차 쪽)을 보며 옆모습
  const P = K.person(scene, { x: -3.2, z: 4.0, rot: -1.15, coat: 0xd9d6cf, pants: 0x3a3936, hairC: 0xd8d5ce, hair: 'short' });
  const spL = P.torso.children.find(c => c.isGroup && c.position.x < 0); const elL = spL.children.find(c => c.isGroup);
  const note = K.box(0.5, 0.65, 0.06, 0xf2f0ea, 0, -0.85, -0.2, elL);
  // 말뚝 몇 개(원근 단서)
  [[-8, -6], [-12, -18], [12, -14]].forEach(([x, z]) => K.cyl(0.12, 0.12, 1.4, 0x4a443c, x, 0.7, z, scene, 6));
  const gulls = [K.bird(scene, { cx: 2, cy: 9, cz: -12, rx: 6, rz: 3, s: 0.8 }), K.bird(scene, { cx: 8, cy: 11, cz: -20, rx: 5, rz: 2, s: 0.7 })];
  cam.position.set(0, 3.0, 13); cam.lookAt(1.5, 1.8, -6);
  return (t, ph) => {
    const pt = K.win(ph, 0.12, 0.62, 0.1);
    P.pose({ headYaw: 0.15 * (1 - pt), headPitch: -0.05, torsoYaw: -0.1 * pt, lean: 0.03,
      armR: { fwd: 0.3 + 1.25 * pt, out: 0.1, elbow: 0.15 + 0.6 * (1 - pt), point: pt > 0.4 },
      armL: { fwd: 0.9, out: -0.1, elbow: 1.9 + 0.15 * Math.sin(ph * 2) } });
    note.rotation.x = 0.1 + 0.15 * K.win(ph, 0.7, 0.9, 0.05);
    const p = flag.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 3 + p.getX(k) * 6) * 0.08 * (p.getX(k) + 0.4)); p.needsUpdate = true;
    gulls.forEach(g => g.update && g.update(ph));
    sk.update(ph, 2);
  };
}
