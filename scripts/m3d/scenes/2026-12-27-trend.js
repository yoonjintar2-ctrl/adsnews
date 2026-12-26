// 12/27 도안나 트렌드 '겔 제형' — 짜고 누르고 굴리는 약, 용기가 먼저 사용법을 말한다
// 맑은 아침 욕실 세면대 선반을 바짝 다가가 본다. 왼손 엄지가 튜브를 눌러 겔 한 방울이 맺히고,
// 오른손 검지가 펌프 머리를 눌렀다 놓는다. 선반 끝 롤온 병은 구르듯 기울었다 돌아오고, 수도꼭지 물방울이 떨어진다.
export const secs = 3;
export const meta = { place: '맑은 아침 욕실 세면대 선반 위 튜브·펌프·롤온 용기', where: 'indoor', time: 'day', camera: 'close', floor: 'plain', figures: 'hands-only', motion: ['tube-squeeze', 'gel-drop-grow', 'pump-press', 'rollon-tilt', 'faucet-drip'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xdcdad4); if (scene.fog) { scene.fog.color = new THREE.Color(0xdcdad4); scene.fog.near = 30; }
  // 뒷벽(큰 줄눈 없는 판) + 거울
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), K.lam(0xc9c6bf)); wall.position.set(0, 6, -3); scene.add(wall);
  K.box(7, 5, 0.15, 0x3a3a3a, 0.5, 7.2, -2.9, scene);
  const mir = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 4.6), K.flat(0xeceae4)); mir.position.set(0.5, 7.2, -2.8); scene.add(mir);
  // 세면대 상판·선반
  K.box(16, 0.5, 5, 0xe8e6e0, 0, 2.75, 0, scene);
  K.box(16, 2.5, 4.6, 0x8a867f, 0, 1.25, 0, scene);
  // 세면볼 테두리 + 수도꼭지
  const basin = K.inked(new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.12, 8, 30), K.lam(0xf2f0ea)), 30); basin.rotation.x = Math.PI / 2; basin.position.set(-4.8, 3.05, 0.3); scene.add(basin);
  K.cyl(0.18, 0.2, 1.2, 0x9a9a9a, -4.8, 3.6, -1.6, scene, 12); const sp = K.cyl(0.14, 0.14, 1.0, 0x9a9a9a, -4.8, 4.15, -1.15, scene, 12); sp.rotation.x = Math.PI / 2;
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), K.lam(0x7d8790)); scene.add(drop);
  // 튜브(납작한 원기둥 + 뚜껑)
  const tube = new THREE.Group(); tube.position.set(-1.6, 3.35, 1.0); tube.rotation.z = Math.PI / 2; scene.add(tube);
  const tb = K.cyl(0.42, 0.42, 2.4, 0xf4f2ea, 0, 0, 0, tube, 16); tb.scale.z = 0.55; K.box(0.9, 0.12, 0.25, 0xd8d5cd, 0, 1.25, 0, tube);
  K.cyl(0.18, 0.2, 0.35, 0x333333, 0, -1.35, 0, tube, 12);
  const gel = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), K.lam(0xb9c2c6)); K.inked(gel, 30); scene.add(gel);
  // 펌프 병
  const pump = new THREE.Group(); pump.position.set(2.4, 3.0, -0.2); scene.add(pump);
  K.cyl(0.75, 0.75, 2.2, 0xa9a59d, 0, 1.1, 0, pump, 20); K.cyl(0.3, 0.35, 0.3, 0x333333, 0, 2.35, 0, pump, 12);
  const head = new THREE.Group(); head.position.y = 2.6; pump.add(head);
  K.cyl(0.12, 0.12, 0.5, 0x333333, 0, 0, 0, head, 8); K.box(0.42, 0.22, 0.42, 0x2b2b2b, 0, 0.3, 0, head); const noz = K.box(0.12, 0.12, 0.6, 0x2b2b2b, 0, 0.3, 0.45, head);
  // 롤온 병
  const roll = new THREE.Group(); roll.position.set(5.2, 3.0, 0.6); scene.add(roll);
  K.cyl(0.38, 0.42, 1.6, 0x6e6a64, 0, 0.8, 0, roll, 16); const ball = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), K.lam(0xe9e7e0)), 30); ball.position.y = 1.7; roll.add(ball);
  // 손 만들기: 손바닥 + 손가락 4 + 엄지
  function hand(x, y, z, rz) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = rz; scene.add(g);
    const palm = K.inked(new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.1, 0.42), K.lam(0xc4beb6)), 30); g.add(palm);
    const fingers = [-0.33, -0.11, 0.11, 0.33].map((fx, i) => { const f = new THREE.Group(); f.position.set(fx, 0.55, 0); g.add(f); const m = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.55 - Math.abs(i - 1.5) * 0.08, 4, 8), K.lam(0xc4beb6)), 30); m.position.y = 0.35; f.add(m); return f; });
    const th = new THREE.Group(); th.position.set(0.5, 0.05, 0.1); g.add(th); const tm = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.45, 4, 8), K.lam(0xc4beb6)), 30); tm.position.y = 0.3; th.add(tm); th.rotation.z = -0.7;
    const sleeve = K.cyl(0.55, 0.6, 1.6, 0x5a5650, 0, -1.3, 0, g, 14);
    return { g, fingers, th }; }
  const LH = hand(-1.9, 4.95, 1.0, Math.PI);     // 왼손: 튜브를 감싸 쥔다
  const RH = hand(2.4, 6.75, -0.2, Math.PI);       // 오른손: 위에서 펌프를 누른다
  RH.g.rotation.x = -0.25; LH.g.rotation.x = -0.25;
  cam.fov = 42; cam.position.set(0.6, 5.8, 9.5); cam.lookAt(0.6, 4.2, 0); cam.updateProjectionMatrix();
  return (t, ph) => {
    const sq = K.win(ph, 0.05, 0.45, 0.1), pr = K.win(ph, 0.5, 0.78, 0.06);
    tb.scale.x = 1 - 0.3 * sq; LH.g.position.y = 4.95 - 0.2 * sq; LH.th.rotation.z = -0.7 + 0.4 * sq; LH.fingers.forEach(f => f.rotation.x = -0.4 - 0.3 * sq);
    // 겔: 튜브 입구에서 맺혔다가(크기) 다음 바퀴에 처음으로
    const nx = -1.2 + Math.sin(0.25) * -1.35 * -1, ny = 3.55 - Math.cos(0.25) * 1.55;
    gel.position.set(-1.6 + 1.55 + 0.2 + 0.25 * sq, 3.2, 1.0); gel.scale.setScalar(0.05 + sq * 1.1);
    head.position.y = 2.6 - 0.28 * pr; RH.g.position.y = 6.75 - 0.28 * pr; RH.fingers.forEach((f, i) => { f.rotation.x = i === 2 ? 0 : -1.4; });
    roll.rotation.z = 0.35 * Math.sin(ph); ball.rotation.x = ph * 2;
    const u = (ph / 6.2832 * 2) % 1; drop.position.set(-4.8, 4.05 - u * 1.0, -0.65); drop.scale.setScalar(u < 0.1 ? u * 10 : 1);
  };
}
