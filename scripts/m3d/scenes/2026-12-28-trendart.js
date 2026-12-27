// 12/28 금로동 트렌드 노트 '퇴근 후 로블록스' — 퇴근한 2030이 블록 놀이터에 '출석'한다
// 해 질 녘 지하철역 출구 앞 광장. 사람 키보다 큰 네모 블록 탑 앞에서 서류 가방을 든 직장인 셋이 논다:
// 한 명은 블록 하나를 들어 탑 꼭대기에 올리고, 한 명은 손을 흔들며 콩콩 뛰고, 한 명은 탑을 가리키며 놀란다. 새가 돌고 가로등이 켜진다.
export const secs = 3;
export const meta = { place: '해 질 녘 지하철역 출구 앞 광장의 커다란 블록 탑', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'plain', figures: 'crowd', motion: ['block-lift-stack', 'hop-wave', 'point-surprise', 'bag-jiggle', 'bird-circle', 'lamp-on'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'sunset', sun: true, clouds: 3 });
  K.floor(scene, { style: 'plain', color: '#a5a29b' });
  // 지하철역 출구(지붕 달린 계단 입구) — 왼쪽 뒤
  const ex = new THREE.Group(); ex.position.set(-9, 0, -8); scene.add(ex);
  K.box(6, 0.3, 4, 0x4a4744, 0, 3.6, 0, ex); [-2.8, 2.8].forEach(x => K.box(0.25, 3.6, 0.25, 0x3a3a3a, x, 1.8, 1.8, ex)); K.box(5.4, 1.2, 0.2, 0x5a5650, 0, 0.6, -1.8, ex);
  const sign = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), K.flat(0xe8e5dc)); sign.position.set(-2.8, 4.6, 1.95); ex.add(sign); K.cyl(0.06, 0.06, 1, 0x333333, -2.8, 4.0, 1.9, ex, 6);
  // 블록 탑
  const cols = [0xd8d5cd, 0x8f8b84, 0xb3afa6, 0x5e5b57, 0xc9c5bb];
  const stack = [[0, 0], [1.6, 0], [3.2, 0], [0.8, 1], [2.4, 1], [1.6, 2]];
  stack.forEach(([x, l], i) => K.box(1.5, 1.5, 1.5, cols[i % 5], x - 1.6, 0.75 + l * 1.5, -4, scene));
  const top = K.box(1.5, 1.5, 1.5, 0xf0eee8, 0, 0, 0, scene);
  // 가로등
  const bulb = K.streetLamp(scene, { x: 6.5, z: -6, h: 6 });
  K.tree(scene, { x: 10, z: -10, kind: 'bare', h: 7 });
  // 사람 셋 (서류 가방)
  const A = K.person(scene, { x: 2.9, z: -2.4, rot: 0.8, coat: 0x3d3b39, hair: 'short' });
  const B = K.person(scene, { x: -3.8, z: -0.6, rot: -0.5, coat: 0x8f8b84, hair: 'long', hairC: 0x2a2a2a });
  const C = K.person(scene, { x: 6.2, z: 0.6, rot: 0.9, coat: 0x5e5b57, hair: 'bun' });
  const bag = K.box(0.9, 0.7, 0.25, 0x2a2a2a, -4.6, 0.35, 0.3, scene);
  const bird = K.bird(scene, { cx: 0, cy: 13, cz: -14, rx: 10, rz: 3 });
  cam.fov = 52; K.shot(cam, 'low', [0, 2, -2], 14); cam.position.set(0.8, 1.3, 13); cam.lookAt(0, 4.4, -4); cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    // A: 블록을 들어 꼭대기에 올린다 (0→0.6 들어 올림, 0.6→0.9 놓임, 끝에 사라졌다 다시 손에)
    const lift = Math.min(1, u / 0.6);
    const ease = lift * lift * (3 - 2 * lift);
    const handPos = new THREE.Vector3(1.9 - 1.9 * ease, 4.0 + 1.25 * ease, -3.2 - 0.8 * ease);
    if (u < 0.6) top.position.copy(handPos); else top.position.set(0, 0.75 + 3 * 1.5, -4);
    top.visible = u < 0.95;
    A.pose({ headPitch: 0.5 * ease, armL: { fwd: 2.2 + 0.7 * ease, out: -0.05, elbow: 0.4 * (1 - ease) }, armR: { fwd: 2.2 + 0.7 * ease, out: -0.05, elbow: 0.4 * (1 - ease) } });
    // B: 콩콩 뛰며 손 흔들기
    B.pose({ bob: 0.35 * Math.abs(Math.sin(ph * 3)), headYaw: -0.6, headTilt: 0.15 * Math.sin(ph * 3), armR: { fwd: 2.6, out: 0.4 + 0.35 * Math.sin(ph * 6), elbow: 0.4 }, armL: { fwd: 0.3, elbow: 0.3 } });
    // C: 탑을 가리키며 놀람
    const pt = K.win(ph, 0.25, 0.85, 0.1);
    C.pose({ lean: -0.15 * pt, headYaw: 0.9 * pt, headPitch: -0.3 * pt, torsoYaw: 0.4 * pt,
      armL: { fwd: 1.5 + 0.6 * pt, out: 0.2, point: true, elbow: 0.1 }, armR: { fwd: 0.2 + 0.2 * Math.sin(ph * 2), elbow: 0.3 } });
    bag.rotation.z = 0.05 * Math.sin(ph * 6) * Math.abs(Math.sin(ph * 3));
    bulb.material.color.setScalar(u < 0.15 ? 0.45 : 0.96);
    bird.update(ph); S.update(ph);
  };
}
