// 01/02 금로동 사설 '월요일부터 ETF 광고는 심사를 먼저 받는다' — 운용사 유튜브 채널 촬영장에 들어온 사전심사.
// 늦은 밤 작은 유튜브 촬영 스튜디오. 진행자가 화이트보드의 오르는 막대 차트를 손가락으로 짚는데, 심사 담당자(어깨 너머)가 큰 도장을 들고
// 고개를 갸웃하며 보드 한쪽을 가리킨다. 링라이트가 숨 쉬듯 밝아지고, 카메라 녹화 불이 깜박이며, 도장이 허공에서 오르내린다.
export const secs = 3;
export const meta = { place: '늦은 밤 작은 유튜브 촬영 스튜디오 막대 차트 보드와 링라이트', where: 'indoor', time: 'night', camera: 'ots', floor: 'carpet', figures: 'two-facing', motion: ['chart-point', 'stamp-hover', 'ringlight-pulse', 'tally-blink', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2a2a2a);
  K.room(scene, { w: 16, d: 12, h: 7, wall: 'panel', wallColor: '#5d5a56', floorStyle: 'carpet', sides: true });
  // 흡음판 줄(벽)
  for (let i = 0; i < 5; i++) K.box(1.3, 1.3, 0.2, 0x47443f, -6 + i * 1.5, 5.3, -5.85, scene);
  // 차트 보드(이젤)
  const board = new THREE.Group(); board.position.set(-1.6, 0, -2.6); board.rotation.y = 0.25; scene.add(board);
  K.box(0.12, 4.6, 0.12, 0x2a2a2a, -1.4, 2.3, 0.1, board); K.box(0.12, 4.6, 0.12, 0x2a2a2a, 1.4, 2.3, 0.1, board);
  K.box(3.6, 2.6, 0.1, 0xeeeeea, 0, 3.2, 0.2, board);
  const bars = [0.5, 0.8, 0.65, 1.1, 1.6].map((h, i) => K.box(0.42, h, 0.06, 0x2b2b2b, -1.2 + i * 0.6, 2.05 + h / 2, 0.3, board));
  const arrow = K.box(2.8, 0.06, 0.06, 0x111111, 0, 3.6, 0.32, board); arrow.rotation.z = 0.32;
  // 링라이트 + 카메라 삼각대
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.09, 10, 40), K.flat(0xf6f4ee)); ring.position.set(-3.6, 3.5, -0.8); ring.rotation.y = 0.7; scene.add(ring);
  K.cyl(0.04, 0.04, 3.5, 0x222222, -3.6, 1.75, -0.8, scene, 8);
  [[-0.4, 0], [0.3, 0.3], [0.2, -0.35]].forEach(([dx, dz]) => { const l = K.cyl(0.03, 0.03, 1.2, 0x222222, -3.6 + dx * 0.6, 0.5, -0.8 + dz * 0.6, scene, 6); l.rotation.z = dx; l.rotation.x = dz; });
  const camG = new THREE.Group(); camG.position.set(0.9, 2.5, 1.6); camG.rotation.y = -0.4; scene.add(camG);
  K.box(0.7, 0.45, 0.4, 0x1c1c1c, 0, 0, 0, camG); K.cyl(0.14, 0.16, 0.35, 0x111111, 0, 0, -0.35, camG, 12).rotation.x = Math.PI / 2;
  const tally = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.flat(0xffffff)); tally.position.set(0.25, 0.28, 0); camG.add(tally);
  // 진행자 — 보드 옆에서 카메라 쪽을 보며 차트를 짚는다(화면 쪽으로 돌아섬)
  const H = K.person(scene, { x: 0.4, z: -2.0, rot: Math.PI - 0.35, coat: 0x55534f, pants: 0x2a2a2a, skin: 0xb5aa9c, hair: 'short', hairC: 0x222222 });
  // 심사 담당자 — 카메라 앞 어깨 너머 뒷모습, 큰 도장을 든다
  const R = K.person(scene, { x: 3.5, z: 1.3, rot: 0.6, coat: 0x8a8782, pants: 0x3a3a3a, skin: 0xb0a698, hair: 'bun', hairC: 0x1c1c1c });
  const rSp = R.torso.children.filter(c => c.isGroup && c.position.x > 0.5)[0]; const rHand = rSp.children.find(c => c.isGroup).children[1];
  const stamp = new THREE.Group(); scene.add(stamp);
  K.cyl(0.12, 0.12, 0.6, 0x4a3f34, 0, 0.35, 0, stamp, 10); K.cyl(0.24, 0.24, 0.12, 0x222222, 0, 0.73, 0, stamp, 14); K.cyl(0.42, 0.42, 0.22, 0x2e2e2e, 0, -0.02, 0, stamp, 18);
  // 바닥 케이블
  K.cyl(0.04,0.04,2.5,0x222222,0.9,1.25,1.6,scene,8);
  K.line([[0.9, 0.02, 1.6], [0.2, 0.02, 2.2], [-2.5, 0.02, 1.4]], scene);
  cam.fov = 46; cam.position.set(4.2, 4.5, 7.6); cam.lookAt(-0.3, 2.6, -1.8); cam.updateProjectionMatrix();
  return (t, ph) => {
    const pt = K.win(ph, 0.05, 0.55, 0.1);
    H.pose({ headYaw: -0.5 * pt + 0.25, headPitch: 0.05, torsoYaw: -0.25 * pt, armL: { fwd: 1.2 + 0.9 * pt, out: 0.55 * pt, elbow: 0.3, point: true }, armR: { fwd: 0.5 + 0.3 * Math.sin(ph * 2), elbow: 1.2 }, bob: 0.02 * Math.sin(ph * 4) });
    const q = K.win(ph, 0.45, 0.95, 0.1);
    R.pose({ headYaw: 0.35 - 0.2 * q, headTilt: 0.25 * q, headPitch: -0.05, torsoYaw: 0.1, armR: { fwd: 2.3 + 0.3 * Math.abs(Math.sin(ph * 2)), out: 0.1, elbow: 0.6 }, armL: { fwd: 1.6 * q + 0.2, out: -0.1 * q, elbow: 0.2, point: q > 0.4 } });
    // 도장은 오른손 위에서 오르내린다
    scene.updateMatrixWorld(true); const hp = new THREE.Vector3(); rHand.getWorldPosition(hp); stamp.position.set(hp.x, hp.y + 0.25 + 0.0 * ph, hp.z); stamp.rotation.z = 0.15 * Math.sin(ph * 2);
    ring.material.color.setScalar(0.82 + 0.18 * (0.5 + 0.5 * Math.sin(ph * 2)));
    tally.material.color.setScalar(Math.sin(ph * 6) > 0 ? 1 : 0.25);
    bars[4].scale.y = 1 + 0.12 * Math.sin(ph); 
  };
}
