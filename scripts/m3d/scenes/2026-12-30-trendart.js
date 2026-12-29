// 12/30 금로동 트렌드 '집 송년회' — 술집 대신 거실
// 저녁 아파트 거실 낮은 상을 가까이서 본다. 사람은 손과 팔만: 양쪽에서 뻗은 두 손이 잔을 부딪치고,
// 가운데 배달 상자 뚜껑이 들썩이며 김이 오르고, 작은 초가 흔들린다. 뒤로 창문 커튼이 살짝 움직인다.
export const secs = 3;
export const meta = { place: '저녁 아파트 거실 좌식 낮은 상 위 배달 상자와 밀키트 냄비', where: 'indoor', time: 'night', camera: 'close', floor: 'carpet', figures: 'two-facing', motion: ['glass-clink', 'box-lid-lift', 'steam-rise', 'candle-flicker', 'curtain-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night' });
  const R = K.room(scene, { w: 16, d: 10, h: 6, wall: 'stripe', wallColor: '#a8a39b', floorStyle: 'carpet', windowAt: [3.5, 3.2, 3.2, 2.4] });
  // 소파 등받이(뒤쪽)
  K.box(7, 1.6, 1.4, 0x6c6762, -3, 0.8, -3.6, scene); K.box(7, 1.2, 0.5, 0x5e5955, -3, 2.0, -4.2, scene);
  // 낮은 상
  K.box(5.2, 0.18, 3.0, 0x8b7c69, 0, 1.1, 0, scene);
  [[-2.3, -1.3], [2.3, -1.3], [-2.3, 1.3], [2.3, 1.3]].forEach(([x, z]) => K.box(0.2, 1.0, 0.2, 0x5a4f43, x, 0.5, z, scene));
  // 배달 상자 + 뚜껑
  K.box(1.4, 0.55, 1.1, 0xd8d3c7, -0.5, 1.47, -0.3, scene);
  const lid = new THREE.Group(); lid.position.set(-0.5, 1.75, -0.85); scene.add(lid);
  K.box(1.44, 0.06, 1.14, 0xe7e3d9, 0, 0, 0.57, lid);
  // 밀키트 냄비
  K.cyl(0.65, 0.55, 0.5, 0x4a4845, 1.1, 1.45, 0.1, scene, 20);
  K.cyl(0.6, 0.6, 0.04, 0x8f8a80, 1.1, 1.69, 0.1, scene, 20);
  // 접시·젓가락
  [[-1.6, 0.8], [0.4, 0.9]].forEach(([x, z]) => { K.cyl(0.42, 0.36, 0.06, 0xeeeae0, x, 1.22, z, scene, 18); K.box(0.04, 0.03, 0.9, 0x3a3a3a, x + 0.5, 1.22, z, scene); });
  // 초
  K.cyl(0.12, 0.12, 0.4, 0xf0ede6, 1.9, 1.4, -0.8, scene, 10);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), K.flat(0xfbf9f2)); flame.position.set(1.9, 1.72, -0.8); scene.add(flame);
  // 김(작은 공들이 올라감)
  const steam = Array.from({ length: 14 }, (_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false })); scene.add(m); return { m, k }; });
  // 상 건너편 바닥에 앉은 두 사람(다리는 바닥 아래로 숨김) + 잔
  const P1 = K.person(scene, { x: -1.5, z: -2.0, rot: Math.PI - 0.45, coat: 0x5c5955, hair: 'long' });
  const P2 = K.person(scene, { x: 1.6, z: -2.1, rot: Math.PI + 0.45, coat: 0x34322f, hair: 'short' });
  const handsOf = P => { const out = []; P.torso.traverse(o => { if (o.isMesh && o.geometry.type === 'SphereGeometry' && Math.abs(o.geometry.parameters.radius - 0.15) < 1e-6) out.push(o); }); return out; };
  const mkGlass = () => { const g = new THREE.Group(); scene.add(g);
    K.cyl(0.2, 0.15, 0.55, new THREE.MeshLambertMaterial({ color: 0xe9eef0, transparent: true, opacity: 0.8 }), 0, 0, 0, g, 14);
    K.cyl(0.18, 0.14, 0.3, 0xc9b98f, 0, -0.1, 0, g, 14); return g; };
  const H1 = handsOf(P1), H2 = handsOf(P2), G1 = mkGlass(), G2 = mkGlass();
  const v = new THREE.Vector3();
  cam.fov = 40; K.shot(cam, 'close', [0, 1.6, 0], 12); cam.position.set(0.6, 4.6, 7.4); cam.lookAt(0.1, 1.5, -0.6); cam.updateProjectionMatrix();
  return (t, ph) => {
    const c = K.win(ph, 0.35, 0.6, 0.12); // 짠
    const ping = K.win(ph, 0.5, 0.58, 0.02);
    P1.pose({ bob: -1.05, lean: 0.15 + 0.1 * c, torsoYaw: 0.2 * c, headYaw: 0.5 * c + 0.15 * Math.sin(ph), headPitch: 0.15, headTilt: 0.1 * ping,
      armL: { fwd: 0.7 + 0.5 * c, out: -0.2 - 0.45 * c, elbow: 1.0 - 0.7 * c }, armR: { fwd: 0.6, out: 0.1, elbow: 1.4 } });
    P2.pose({ bob: -1.05, lean: 0.15 + 0.1 * c, torsoYaw: -0.2 * c, headYaw: -0.5 * c - 0.15 * Math.sin(ph), headPitch: 0.1, headTilt: -0.1 * ping,
      armR: { fwd: 0.7 + 0.5 * c, out: -0.2 - 0.45 * c, elbow: 1.0 - 0.7 * c }, armL: { fwd: 0.5, out: 0.15, elbow: 1.6 + 0.3 * Math.sin(ph * 2) } });
    scene.updateMatrixWorld(true);
    // 앞으로 뻗은 손(P1 오른손 = H1[1], P2 왼손 = H2[0])에 잔을 붙인다
    H1[0].getWorldPosition(v); G1.position.set(v.x, v.y + 0.22, v.z); G1.rotation.z = -0.2 * ping;
    H2[1].getWorldPosition(v); G2.position.set(v.x, v.y + 0.22, v.z); G2.rotation.z = 0.2 * ping;
    lid.rotation.x = -0.35 - 0.25 * (0.5 + 0.5 * Math.sin(ph * 2));
    steam.forEach(({ m, k }) => { const u = ((ph / 6.2832) + k / 14) % 1; const ox = k % 2 ? 1.1 : -0.5, oz = k % 2 ? 0.1 : -0.3; m.position.set(ox + 0.25 * Math.sin(u * 6 + k), 1.8 + u * 2.0, oz + 0.15 * Math.cos(u * 5 + k)); m.material.opacity = 0.55 * (1 - u); m.scale.setScalar(0.6 + u * 1.1); });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 9), 1 + 0.3 * Math.sin(ph * 7 + 1), 1); flame.rotation.z = 0.15 * Math.sin(ph * 5);
    R.update(ph, 0.1);
  };
}
