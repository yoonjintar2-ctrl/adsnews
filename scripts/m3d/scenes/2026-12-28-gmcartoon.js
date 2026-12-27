// 12/28 안광주 미니 사설 — K-뷰티 해외 광고비 4년 새 23배, 브리프 첫 줄에 '어느 나라'가 적힌다
// 새벽 항구 부두. 크레인이 작은 상자 팔레트를 들어 바다 쪽 배로 옮기고, 태블릿을 든 AE가 배를 가리키자
// 작업복 차림 동료가 고개를 끄덕인다. 갈매기가 돌고 부두 깃발이 펄럭인다. (상자에는 글자·로고 없음)
export const secs = 3;
export const meta = { place: '새벽 항구 컨테이너 부두 크레인 아래 상자 팔레트', where: 'outdoor', time: 'dawn', camera: 'wide', floor: 'asphalt', figures: 'two-facing', motion: ['crane-hook-swing', 'pallet-lower', 'ae-point-ship', 'worker-nod', 'gull-circle', 'flag-flutter'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  K.floor(scene, { style: 'water' });
  // 부두(아스팔트 판)
  const pier = new THREE.Mesh(new THREE.BoxGeometry(40, 0.8, 16), K.lam(0x6f6f6c)); pier.position.set(-6, 0.4, 2); scene.add(pier);
  K.box(40, 0.25, 0.4, 0x3a3a3a, -6, 0.9, -5.9, scene);
  // 배(오른쪽 물 위)
  const ship = new THREE.Group(); ship.position.set(12, 0, -12); scene.add(ship);
  K.box(18, 3.2, 5, 0x55524e, 0, 1.4, 0, ship); K.box(4, 3, 4, 0xd8d5cd, -6, 4.5, 0, ship); K.box(1, 2.2, 1, 0x3a3a3a, -6, 7, 0, ship);
  [[-1.5, 0x8a867e], [1.6, 0xb5b1a8], [4.7, 0x7a766f]].forEach(([x, c]) => K.box(2.8, 2, 4, c, x, 4, 0, ship));
  // 쌓인 컨테이너(왼쪽 뒤)
  [[-11, 0, 0x7d7a74], [-11, 2.2, 0x9c9890], [-5.5, 0, 0xb3afa6], [-16.5, 0, 0x5e5b57]].forEach(([x, y, c]) => K.box(5.2, 2.2, 2.4, c, x, 1.9 + y, -7, scene));
  // 크레인
  const cr = new THREE.Group(); cr.position.set(3, 0.8, -4); scene.add(cr);
  [-2, 2].forEach(x => K.box(0.5, 12, 0.5, 0x4a4744, x, 6, 0, cr));
  K.box(4.5, 0.6, 0.6, 0x4a4744, 0, 11.8, 0, cr);
  const boom = K.box(16, 0.6, 0.8, 0x4a4744, 4, 12.4, 0, cr);
  const trolley = K.box(1.2, 0.6, 1.2, 0x2f2f2f, 5, 11.8, 0, cr);
  const hook = new THREE.Group(); hook.position.set(5, 11.5, 0); cr.add(hook);
  const rope = K.cyl(0.04, 0.04, 1, 0x222222, 0, -0.5, 0, hook, 6);
  const pallet = new THREE.Group(); hook.add(pallet);
  K.box(2.6, 0.2, 2, 0x6a5f52, 0, 0, 0, pallet);
  for (let i = 0; i < 6; i++) K.box(0.75, 0.6, 0.85, i % 2 ? 0xe8e5dc : 0xc9c5bb, -0.85 + (i % 3) * 0.85, 0.4, i < 3 ? -0.45 : 0.45, pallet);
  // 깃발
  K.cyl(0.07, 0.07, 5, 0x333333, -3.5, 3.3, -5, scene, 6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1, 6, 1), new THREE.MeshLambertMaterial({ color: 0xe6e3da, side: THREE.DoubleSide })); flag.position.set(-2.7, 5.2, -5); scene.add(flag);
  // 두 사람
  const AE = K.person(scene, { x: -4.6, z: 2.2, rot: -0.9, coat: 0x3d3b39, hair: 'bun', hairC: 0x222222 });
  AE.root.position.y = 0.8;
  const W = K.person(scene, { x: -1.6, z: 3.2, rot: 1.3, coat: 0x8f8b84, pants: 0x4a4a4a, hair: 'cap' });
  W.root.position.y = 0.8;
  const gulls = [K.bird(scene, { cx: 8, cy: 14, cz: -14, rx: 9, rz: 3, s: 1 }), K.bird(scene, { cx: 2, cy: 16, cz: -18, rx: 6, rz: 3, s: 0.8 })];
  cam.fov = 48; cam.position.set(-2.5, 5, 13.5); cam.lookAt(0.5, 5.6, -3); cam.updateProjectionMatrix();
  return (t, ph) => {
    const p = K.win(ph, 0.18, 0.7, 0.12);
    hook.rotation.z = 0.06 * Math.sin(ph); hook.rotation.x = 0.04 * Math.cos(ph);
    const drop = 2.5 + 2.2 * (0.5 - 0.5 * Math.cos(ph));
    rope.scale.y = drop; rope.position.y = -drop / 2; pallet.position.y = -drop - 0.15;
    trolley.position.x = 5 + 1.5 * Math.sin(ph); hook.position.x = trolley.position.x;
    AE.pose({ torsoYaw: -0.3 * p, headYaw: -0.6 * p + 0.5 * (1 - p), headPitch: -0.25 * p,
      armR: { fwd: 1.6 + 0.9 * p, out: -0.1, elbow: 0.2, point: true }, armL: { fwd: 0.9, out: 0.1, elbow: 1.6 } });
    const nod = K.win(ph, 0.45, 0.85, 0.08);
    W.pose({ headPitch: 0.25 * nod * Math.abs(Math.sin(ph * 4)), headYaw: 0.4 - 0.7 * p, armL: { fwd: 0.3, elbow: 0.6 }, armR: { fwd: 0.5 + 0.4 * nod, elbow: 1.8 } });
    const fp = flag.geometry.attributes.position; for (let k = 0; k < fp.count; k++) { const x = fp.getX(k) + 0.8; fp.setZ(k, Math.sin(ph * 2 + x * 3) * 0.15 * x); } fp.needsUpdate = true;
    gulls.forEach(g => g.update && g.update(ph)); S.update(ph);
  };
}
