// 12/24 금로동 사설 「광고 75만 편의 서고, 31일 밤 불이 꺼진다」
// 밤 지하 자료실의 이동식 서가 통로를 바닥 높이에서 올려다본다. 양쪽 서가가 천천히 좁혀 들어오고,
// 통로 안 젊은 카피라이터는 테이프 상자 하나를 꺼내 공책에 급히 받아 적는다. 통로 끝 관리인은 벽시계를 가리킨다.
export const secs = 3;
export const meta = { place: '밤 지하 광고 자료실 이동식 서가 통로', where: 'indoor', time: 'night', camera: 'low', floor: 'plain', figures: 'two-apart', motion: ['shelf-close-open', 'notebook-scribble', 'clerk-point-clock', 'clock-hand-spin', 'tape-pull'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x16171a); scene.fog = new THREE.Fog(0x16171a, 18, 46);
  K.floor(scene, { style: 'plain', color: '#6c6a66', size: 80 });
  // 뒤 벽 + 큰 벽시계
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), K.lam(0x8d8a84)); wall.position.set(0, 7, -16); scene.add(wall);
  const clock = new THREE.Group(); clock.position.set(0, 9.2, -15.8); scene.add(clock);
  const cf = K.cyl(1.5, 1.5, 0.2, 0xf0eee6, 0, 0, 0, clock, 32); cf.rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.box(0.08, 0.28, 0.05, 0x222222, Math.sin(a) * 1.2, Math.cos(a) * 1.2, 0.12, clock).rotation.z = -a; }
  const hh = new THREE.Group(); hh.position.z = 0.16; clock.add(hh); K.box(0.12, 0.8, 0.04, 0x111111, 0, 0.38, 0, hh); hh.rotation.z = -0.5;
  const mh = new THREE.Group(); mh.position.z = 0.2; clock.add(mh); K.box(0.07, 1.2, 0.04, 0x111111, 0, 0.58, 0, mh);
  // 서가: 세로로 길게 놓인 장(측판 + 칸 + 테이프 상자) — 양쪽에서 통로 쪽으로 미끄러진다
  const tapeC = [0xd8d4ca, 0x4a4844, 0xa09c94, 0x2c2c2c, 0xbcb8ae];
  const shelf = (side) => { const g = new THREE.Group(); scene.add(g);
    K.box(0.25, 7, 16, 0x3c3a36, side * 3.3, 3.5, -4, g);           // 서가 뒤판
    K.box(1.6, 7.2, 0.3, 0x3c3a36, side * 2.5, 3.6, 4.1, g);           // 앞 끝 패널
    K.box(1.8, 0.3, 16, 0x3c3a36, side * 2.5, 7.1, -4, g);            // 위 덮개
    for (let r = 0; r < 5; r++) { K.box(1.6, 0.12, 16, 0x55524c, side * 2.5, 0.4 + r * 1.35, -4, g);
      for (let c = 0; c < 15; c++) { const h = 0.8 + ((c * 7 + r * 3) % 4) * 0.1; K.box(1.1, h, 0.7, tapeC[(c + r * 2) % 5], side * 2.4, 0.46 + r * 1.35 + h / 2, 3.2 - c * 1.0, g); } }
    return g; };
  // 통로 바깥쪽에 측면판이 보이도록, 통로 쪽 끝판은 가리지 않게 앞쪽 상자 배치만
  const SL = shelf(-1), SR = shelf(1);
  // 젊은 카피라이터: 통로 중간, 왼쪽 서가에서 상자 하나를 빼서 공책에 적는다
  const C = K.person(scene, { x: -0.1, z: -0.6, rot: 1.1, coat: 0x9a968e, hair: 'long', hairC: 0x222222 });
  const tape = K.box(1.0, 0.9, 0.6, 0xf0ece2, -1.6, 3.2, -1.2, scene);
  const note = K.box(0.7, 0.05, 0.5, 0xf4f2ea, 0, 0, 0, null);
  // 관리인: 통로 끝, 모자, 벽시계를 가리킨다
  const M = K.person(scene, { x: 1.0, z: -8.5, rot: -0.3, coat: 0x3a3a3a, hair: 'cap' });
  // 먼지
  const dust = K.motes(scene, { n: 30, box: [3, 6, 14], z0: -4, size: 0.06 });
  cam.position.set(0.3, 0.7, 13); cam.lookAt(0, 4.2, -8); cam.fov = 58; cam.updateProjectionMatrix();
  return (t, ph) => {
    const close = 0.5 - 0.5 * Math.cos(ph);                     // 0→1→0
    SL.position.x = close * 0.55; SR.position.x = -close * 0.55;
    const pull = K.win(ph, 0.06, 0.38, 0.05);
    tape.position.set(-1.6 + close * 0.55 + pull * 0.7, 3.2, -1.2);
    C.pose({ headYaw: -0.4 + 0.5 * K.win(ph, 0.45, 0.73, 0.05), headPitch: 0.35, torsoYaw: -0.2, lean: 0.1,
      armL: { fwd: 1.0 + 0.4 * pull, out: 0.2, elbow: 0.6 }, armR: { fwd: 0.9, elbow: 1.9 + 0.25 * Math.sin(ph * 9) } });
    M.pose({ headYaw: Math.PI - 0.5, torsoYaw: 0.6, armL: { fwd: 0.3 }, armR: { fwd: -2.2 - 0.15 * Math.sin(ph * 4), out: 0.25, point: true } });
    mh.rotation.z = -ph * 2; hh.rotation.z = -0.5 - ph / 6;
    dust.update && dust.update(ph);
  };
}
