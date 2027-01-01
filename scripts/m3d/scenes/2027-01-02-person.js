// 01/02 오늘의 광고인 정철 — "화려한 수사보다 읽는 사람의 하루를 먼저 떠올리라"는 카피라이터.
// 눈 내리는 흐린 아침 시골 버스 정류장. 작은 수첩을 든 카피라이터(뒷모습, 가상 인물)가 지붕 아래 서서 맞은편 사람들을 본다.
// 장바구니를 든 어른 곁의 아이가 손을 뻗어 눈송이를 가리키자 카피라이터가 고개를 들었다가 수첩에 한 줄을 적는다. 정류장 표지판이 바람에 흔들린다.
export const secs = 3;
export const meta = { place: '눈 내리는 흐린 아침 시골 버스 정류장 표지판 옆 벤치와 맞은편 논둑길', where: 'outdoor', time: 'overcast', camera: 'high', floor: 'grass', figures: 'solo-back-plus-family', motion: ['snow', 'pencil-write', 'head-lift', 'child-point-up', 'sign-sway', 'bag-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast', clouds: 0 });
  K.floor(scene, { style: 'grass', color: '#c9cac4', size: 100 });
  // 포장길(가운데 띠)
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(60, 4.2), K.lam(0x8a8985)); rd.rotation.x = -Math.PI / 2; rd.position.set(0, 0.01, -1.5); scene.add(rd);
  // 정류장 지붕(이쪽)
  const sh = new THREE.Group(); sh.position.set(-2.2, 0, 4.2); scene.add(sh);
  K.box(4.2, 0.12, 0.8, 0x6a5f52, 0, 1.0, 0.4, sh); [-1.8, 1.8].forEach(x => K.box(0.1, 1.0, 0.7, 0x333333, x, 0.5, 0.4, sh));
  // 흔들리는 정류장 표지판(둥근 판 + 기둥)
  K.cyl(0.06, 0.06, 3.6, 0x333333, 3.0, 1.8, 3.2, scene, 8);
  const sg = new THREE.Group(); sg.position.set(3.0, 3.6, 3.2); scene.add(sg);
  const disc = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 24), K.lam(0xe4e2dc)), 30); disc.rotation.x = Math.PI / 2; disc.position.y = -0.55; sg.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 6, 24), K.flat(0x222222)); ring.position.set(0, -0.55, 0.05); sg.add(ring);
  // 맞은편: 나목 두 그루, 낮은 담장, 전봇대
  const t1 = K.tree(scene, { x: -5.5, z: -7, h: 7, kind: 'bare' }); const t2 = K.tree(scene, { x: 6.5, z: -8, h: 6, kind: 'bare' });
  K.box(14, 0.9, 0.3, 0x7a766f, 0, 0.45, -5.2, scene);
  K.cyl(0.12, 0.15, 8, 0x4a443c, 3.5, 4, -6, scene, 8); K.line([[3.5, 7.6, -6], [-12, 7.0, -6.5]], scene); K.line([[3.5, 7.6, -6], [16, 7.1, -5.5]], scene);
  // 카피라이터(가상 인물) — 지붕 아래 서서 맞은편을 본다(뒷모습)
  const W = K.person(scene, { x: 1.2, z: 4.6, rot: 0.35, coat: 0x3b3936, pants: 0x262626, skin: 0xb0a698, hair: 'short', hairC: 0x55524d, scale: 1 });
  const nb = new THREE.Group(); scene.add(nb); K.box(0.55, 0.05, 0.75, 0xf2f0ea, 0, 0, 0, nb); const pen = K.cyl(0.025, 0.025, 0.5, 0x222222, 0.1, 0.18, 0.05, nb, 6); pen.rotation.z = 0.6;
  const wSp = W.torso.children.filter(c => c.isGroup && c.position.x < -0.5)[0]; const wHand = wSp.children.find(c => c.isGroup).children[1];
  // 맞은편 어른 + 아이(앞모습)
  const A = K.person(scene, { x: -5.2, z: -2.0, rot: Math.PI - 0.7, coat: 0x7b7771, pants: 0x3a3a3a, skin: 0xb7ac9e, hair: 'long', hairC: 0x2a2724 });
  const bag = new THREE.Group(); scene.add(bag); K.box(0.7, 0.6, 0.35, 0x5a5650, 0, -0.35, 0, bag); K.line([[-0.25, -0.05, 0], [0, 0.25, 0], [0.25, -0.05, 0]], bag);
  const aSp = A.torso.children.filter(c => c.isGroup && c.position.x > 0.5)[0]; const aHand = aSp.children.find(c => c.isGroup).children[1];
  const C = K.person(scene, { x: -2.6, z: -0.9, rot: Math.PI - 0.2, coat: 0xa19d96, pants: 0x3a3a3a, skin: 0xbcb2a4, hair: 'cap', hairC: 0x333333, scale: 0.7 });
  const snow = K.weather(scene, { kind: 'snow', n: 160, box: [26, 12, 14], z0: -1 });
  cam.fov = 44; cam.position.set(4.2, 7.2, 11.6); cam.lookAt(-2.2, 1.8, -0.8); cam.updateProjectionMatrix();
  return (t, ph) => {
    snow.update(ph); t1.update(ph, 0.03); t2.update(ph, 0.03, 1);
    sg.rotation.z = 0.18 * Math.sin(ph * 2); sg.rotation.x = 0.05 * Math.cos(ph * 2);
    const look = K.win(ph, 0.2, 0.55, 0.1), write = 1 - look;
    W.pose({ headPitch: 0.45 * write - 0.05 * look, headYaw: 0.15 * look, lean: 0.08 * write, armL: { fwd: 0.9, out: -0.05, elbow: 1.2 }, armR: { fwd: 0.95, out: -0.15, elbow: 1.3 + 0.12 * Math.sin(ph * 10) * write } });
    scene.updateMatrixWorld(true); const hp = new THREE.Vector3(); wHand.getWorldPosition(hp); nb.position.set(hp.x + 0.35, hp.y + 0.1, hp.z - 0.1); nb.rotation.set(0.5, 0.1, 0); pen.position.x = 0.1 + 0.08 * Math.sin(ph * 10) * write;
    const pt = K.win(ph, 0.1, 0.6, 0.12);
    C.pose({ headPitch: -0.5 * pt, headYaw: 0.2, armR: { fwd: 2.7 * pt + 0.2, out: 0.1, elbow: 0.05, point: pt > 0.4 }, lean: -0.15 * pt, armL: { fwd: 2.7 * pt + 0.2, out: 0.1, elbow: 0.05, point: pt > 0.4 }, bob: 0.05 * Math.abs(Math.sin(ph * 4)) * pt });
    A.pose({ headYaw: -0.6 * pt, headPitch: -0.2 * pt, armR: { fwd: 0.15 + 0.1 * Math.sin(ph * 2), elbow: 0.2 }, armL: { fwd: 0.5, out: 0.4, elbow: 0.6 } });
    wHand.getWorldPosition(hp); aHand.getWorldPosition(hp); bag.position.copy(hp); bag.rotation.z = 0.15 * Math.sin(ph * 2);
  };
}
