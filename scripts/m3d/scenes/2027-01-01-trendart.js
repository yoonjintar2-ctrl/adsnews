// 01/01 금로동 트렌드 노트 '사람 프리미엄' — AI 얘기할수록 사람이 귀해진다. 만든 사람의 얼굴·손글씨·검수한 사람의 이름.
// 흐린 오후 강변 주말 장터 좌판. 왼쪽 작은 기계가 똑같은 컵을 쉼 없이 찍어 컨베이어로 밀어내고(움직임),
// 오른쪽 도공이 손으로 빚은 컵 하나를 들어 바닥에 새긴 표식을 손님에게 보여 주고, 손님은 몸을 숙여 들여다보며 가리킨다. 천막 자락이 바람에 흔들린다.
export const secs = 3;
export const meta = { place: '흐린 오후 강변 주말 장터 도자기 좌판과 컵 찍는 작은 기계', where: 'outdoor', time: 'overcast', camera: 'dutch', floor: 'sand', figures: 'two-facing', motion: ['press-stamp', 'conveyor-cups', 'mug-turn-show', 'lean-point', 'awning-flap'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast', clouds: 3 });
  K.floor(scene, { style: 'sand', size: 90 });
  // 멀리 강과 둑
  const river = new THREE.Mesh(new THREE.PlaneGeometry(120, 14), K.lam(0x8e979c)); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.02, -22); scene.add(river);
  K.tree(scene, { x: -12, z: -14, kind: 'bare', h: 7 }); K.tree(scene, { x: 10, z: -16, kind: 'bare', h: 6 });
  // 좌판 탁자
  K.box(9, 0.2, 2.4, 0x7a6e60, 0, 2.0, 0, scene);
  [[-4.3, -1.1], [4.3, -1.1], [-4.3, 1.1], [4.3, 1.1]].forEach(([x, z]) => K.box(0.15, 2.0, 0.15, 0x3a3631, x, 1.0, z, scene));
  // 천막: 기둥 + 흔들리는 천 자락
  [[-4.5, -1.6], [4.5, -1.6]].forEach(([x, z]) => K.box(0.12, 6, 0.12, 0x3a3631, x, 3, z, scene));
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 3.2, 16, 4), new THREE.MeshLambertMaterial({ color: 0xd8d5cc, side: THREE.DoubleSide })); aw.rotation.x = -Math.PI / 2 + 0.35; aw.position.set(0, 6.2, -0.4); scene.add(aw); K.inked(aw, 20);
  const flaps = [-3.6, -1.2, 1.2, 3.6].map(x => { const f = K.box(2.3, 0.7, 0.03, 0x9a958c, x, 5.55, 1.05, scene); return f; });
  // 컵 찍는 기계(왼쪽)
  const mach = new THREE.Group(); mach.position.set(-3.0, 2.1, -0.2); scene.add(mach);
  K.box(1.4, 1.6, 1.2, 0x55524d, 0, 0.8, 0, mach); K.box(1.4, 0.25, 1.4, 0x3a3835, 0, 2.6, 0, mach); K.box(0.2, 1.0, 0.2, 0x3a3835, -0.6, 2.1, 0, mach);
  const ram = K.cyl(0.32, 0.32, 0.6, 0x2e2c2a, 0.35, 2.1, 0, mach, 14);
  // 컨베이어와 똑같은 컵들
  K.box(3.2, 0.12, 0.8, 0x2f2d2a, -0.4, 2.18, 0.45, scene);
  const cups = []; for (let i = 0; i < 6; i++) cups.push(K.cyl(0.22, 0.18, 0.42, 0xe6e4dc, 0, 2.45, 0.45, scene, 14));
  // 손으로 빚은 컵 몇 개(울퉁불퉁 크기·기울기 제각각)
  [[1.6, 0.6, 0.26, 0.5, 0.08], [2.3, 0.2, 0.3, 0.38, -0.1], [3.0, 0.7, 0.22, 0.56, 0.05]].forEach(([x, z, r, h, tilt]) => { const c = K.cyl(r * 1.08, r * 0.86, h, 0xb8b0a2, x, 2.1 + h / 2, z, scene, 9); c.rotation.z = tilt; });
  // 도공(앞치마) — 좌판 뒤, 손님을 향해 옆으로
  const A = K.person(scene, { x: 2.0, z: -2.1, rot: -2.5, coat: 0x6b655d, pants: 0x2a2a2a, skin: 0x9a8a7a, hair: 'bun', hairC: 0x2a2724 });
  K.box(1.1, 1.4, 0.06, 0xcfcac0, 0, 2.6, -0.62, A.torso).position.set(0, 0.6, -0.62);
  const mug = K.cyl(0.3, 0.24, 0.55, 0xb8b0a2, 0, 0, 0, scene, 9);
  const mark = new THREE.Mesh(new THREE.CircleGeometry(0.14, 5), new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.DoubleSide })); mark.rotation.x = Math.PI / 2; mark.position.y = -0.29; mug.add(mark);
  // 손님 — 좌판 앞, 도공 쪽을 보며 몸을 숙임
  const B = K.person(scene, { x: 4.5, z: 2.0, rot: 0.8, coat: 0x3f3d3a, pants: 0x55524d, skin: 0xb3a597, hair: 'short', backpack: true });
  cam.fov = 42; cam.position.set(-1.5, 4.0, 10.5); cam.lookAt(1.6, 3.1, 0); cam.rotation.z += 0.12; cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ph / 6.2832;
    // 기계: 1초에 두 번 찍는다
    const hit = Math.max(0, Math.sin(ph * 6)); ram.position.y = 2.1 - 0.6 * hit;
    cups.forEach((c, i) => { const q = ((u * 3 + i / 6) % 1); c.position.x = -2.4 + q * 3.2; c.visible = q < 0.96; });
    // 천막 자락
    flaps.forEach((f, i) => { f.rotation.x = 0.25 * Math.sin(ph * 2 + i * 0.9); });
    // 도공: 컵을 들어 바닥을 돌려 보여 줌
    const show = K.win(ph, 0.2, 0.75, 0.12);
    A.pose({ headYaw: -0.3 + 0.5 * show, headPitch: 0.1, torsoYaw: -0.2, armR: { fwd: 1.3 + 0.4 * show, out: 0.15, elbow: 1.4 - 0.5 * show }, armL: { fwd: 0.9 + 0.5 * show, out: 0.05, elbow: 0.9 - 0.2 * show } });
    mug.position.set(2.6 + 0.4 * show, 3.5 + 0.6 * show, -1.2 + 0.5 * show); mug.rotation.set(1.9 * show, 0, -0.9 * show);
    // 손님: 몸을 숙여 들여다보다 가리키며 놀람
    const pt = K.win(ph, 0.45, 0.85, 0.1);
    B.pose({ lean: -0.3 * show, headPitch: -0.1 + 0.2 * pt, headYaw: 0.2 * Math.sin(ph * 2), armR: { fwd: 0.4 + 1.1 * pt, out: 0.1, elbow: 0.3, point: pt > 0.5 }, armL: { fwd: 0.3 + 0.9 * pt, out: 0.2, elbow: 2.2 * pt } });
  };
}
