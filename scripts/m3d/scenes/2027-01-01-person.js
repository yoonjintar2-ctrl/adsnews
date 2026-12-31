// 01/01 오늘의 광고인 제리 델라 페미나 — 회의실 농담 한 줄을 책 제목으로 삼은 카피라이터, 노래하듯 '미아우'를 부르는 사료 광고.
// 해 질 녘 1960년대풍 옥상, 물탱크 아래 접이식 탁자에 타자기를 놓은 카피라이터(뒷모습)가 자판을 두드리다
// 나무 상자 위에서 입을 벌려 '노래하는' 고양이를 돌아보며 웃는다. 고양이 머리·꼬리가 박자에 맞춰 흔들리고, 원고지가 날린다.
export const secs = 3;
export const meta = { place: '해 질 녘 1960년대풍 옥상 물탱크 아래 타자기 탁자와 노래하는 고양이', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'plain', figures: 'solo-back-plus-cat', motion: ['typewriter-keys', 'cat-sing-head-sway', 'tail-swing', 'paper-flutter', 'laugh-turn'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#a9a6a0', size: 80 });
  // 옥상 난간(뒤)과 물탱크
  K.box(30, 1.1, 0.4, 0x7d7a74, 0, 0.55, -7, scene);
  const tank = new THREE.Group(); tank.position.set(-7.5, 0, -15); scene.add(tank);
  [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]].forEach(([x, z]) => K.box(0.18, 5, 0.18, 0x3c3934, x, 2.5, z, tank));
  K.cyl(2.2, 2.2, 3.6, 0x6b5f52, 0, 6.8, 0, tank, 20);
  const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.3, 20), K.lam(0x4a4540)), 30); roof.position.set(0, 9.25, 0); tank.add(roof);
  // 멀리 굴뚝 두 개
  K.box(0.9, 3.5, 0.9, 0x5c5853, 6, 1.75, -12, scene); K.box(0.7, 2.6, 0.7, 0x5c5853, 7.4, 1.3, -12.5, scene);
  // 접이식 탁자 + 타자기
  K.box(2.6, 0.1, 1.5, 0x6a5f52, 0, 2.2, 0, scene);
  [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]].forEach(([x, z]) => K.box(0.08, 2.2, 0.08, 0x333333, x, 1.1, z, scene));
  const tw = new THREE.Group(); tw.position.set(0.1, 2.25, 0); scene.add(tw);
  K.box(1.3, 0.35, 0.9, 0x2f2d2a, 0, 0.18, 0.05, tw);
  K.box(1.5, 0.22, 0.22, 0x3a3835, 0, 0.5, -0.35, tw); // 캐리지
  const sheet = K.box(0.9, 0.85, 0.02, 0xf4f3ee, 0, 0.92, -0.38, tw); sheet.rotation.x = -0.15;
  const keys = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) keys.push(K.cyl(0.06, 0.06, 0.06, 0xdedcd5, -0.45 + c * 0.18, 0.4, 0.12 + r * 0.14, tw, 8));
  // 의자
  K.box(1.0, 0.12, 1.0, 0x55504a, 0.1, 1.5, 1.55, scene); K.box(1.1, 1.0, 0.1, 0x55504a, 0.1, 2.15, 2.1, scene); K.box(0.08, 0.8, 0.08, 0x333333, -0.4, 1.9, 2.1, scene); K.box(0.08, 0.8, 0.08, 0x333333, 0.6, 1.9, 2.1, scene);
  [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(([x, z]) => K.box(0.07, 1.5, 0.07, 0x333333, 0.1 + x, 0.75, 1.55 + z, scene));
  // 카피라이터(가상 인물) — 탁자를 향해(-x) 앉은 옆모습
  const P = K.person(scene, { x: 0.1, z: 1.5, rot: 0, coat: 0x4a4845, pants: 0x2a2a2a, skin: 0xa89c8e, hair: 'short', hairC: 0x2a2724, scale: 1 });
  P.root.position.y = -0.3;
  // 나무 상자 위 고양이
  K.box(1.4, 1.5, 1.2, 0x8a7a66, 2.5, 0.75, 0.9, scene);
  const cat = new THREE.Group(); cat.position.set(2.5, 1.5, 0.9); cat.rotation.y = Math.PI + 0.42; cat.scale.setScalar(1.15); scene.add(cat);
  const cb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), K.lam(0x3a3836)), 40); cb.scale.set(0.85, 1.05, 1.1); cb.position.y = 0.55; cat.add(cb);
  const ch = new THREE.Group(); ch.position.set(0.15, 1.3, 0); cat.add(ch);
  const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), K.lam(0x3a3836)), 40); ch.add(hd);
  [-1, 1].forEach(s => { const e = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.28, 4), K.lam(0x3a3836)), 30); e.position.set(0.05, 0.36, s * 0.2); e.rotation.x = s * -0.25; ch.add(e);
    const ey = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.flat(0xefeee8)); ey.position.set(0.32, 0.08, s * 0.14); ch.add(ey); });
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.18), K.flat(0x0c0c0c)); jaw.position.set(0.36, -0.1, 0); ch.add(jaw);
  const tail = new THREE.Group(); tail.position.set(-0.4, 0.3, 0); cat.add(tail);
  const tl = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.9, 4, 8), K.lam(0x3a3836)), 30); tl.position.y = 0.45; tail.add(tl);
  // 날리는 원고지 석 장
  const papers = [0, 1, 2].map(i => K.box(0.5, 0.01, 0.65, 0xf4f3ee, 0, 0, 0, scene));
  cam.fov = 42; cam.position.set(-3.0, 1.7, 7.4); cam.lookAt(0.9, 2.8, 0.5); cam.updateProjectionMatrix();
  return (t, ph) => {
    const sing = 0.5 + 0.5 * Math.sin(ph * 6);
    ch.rotation.z = 0.25 + 0.12 * Math.sin(ph * 3); ch.rotation.x = 0.18 * Math.sin(ph * 3);
    jaw.position.y = -0.1 - 0.04 * sing; jaw.scale.y = 1 + 2.5 * sing;
    tail.rotation.x = 0.5 * Math.sin(ph * 2); tail.rotation.z = -0.6 + 0.2 * Math.cos(ph * 2);
    keys.forEach((k, i) => { k.position.y = 0.4 - 0.04 * Math.max(0, Math.sin(ph * 12 + i * 1.7)); });
    tw.children[1].position.x = 0.25 * Math.sin(ph);
    const look = K.win(ph, 0.45, 0.9, 0.12);
    P.pose({ headYaw: -0.6 * look, headPitch: -0.25 * (1 - look), headTilt: 0.12 * look + 0.06 * Math.sin(ph * 6) * look, torsoYaw: -0.3 * look, lean: 0.18 * (1 - look),
      armR: { fwd: 0.95 + 0.5 * look, out: 0.6 * look, elbow: 0.9 + 0.2 * Math.max(0, Math.sin(ph * 12)) * (1 - look) - 0.7 * look, point: look > 0.5 }, armL: { fwd: 0.95, out: 0.0, elbow: 0.9 } });
    papers.forEach((p, i) => { const u = ((ph / 6.2832) + i / 3) % 1; p.position.set(-0.8 - u * 4 + i * 0.3, 3.4 + u * 3.5 + 0.3 * Math.sin(ph * 2 + i), -1.5 - u * 2); p.rotation.set(ph * 2 + i, i, Math.sin(ph + i)); });
  };
}
