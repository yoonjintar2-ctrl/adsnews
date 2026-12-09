// 12/10 도안나 트렌드 '시즌그리팅 팝업' — 눈 내리는 해 질 녘, 지붕에 눈 쌓인 집 모양 팝업 부스 현관 앞.
// 문이 살짝 열렸다 닫히며 불빛이 새고, 굴뚝 연기가 오르고, 한 사람이 달력 상자를 들어 흔들어 보이고, 친구가 창문을 가리킨다. 기울인(더치) 구도.
export const secs = 3;
export const meta = { place: '눈 내리는 해 질 녘 집 모양 팝업 부스 현관 앞', where: 'outdoor', time: 'sunset', camera: 'dutch', floor: 'plain', figures: 'two-facing', motion: ['snow', 'door-swing', 'chimney-smoke', 'box-wave', 'window-point'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', sun: false, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#e6e4de' });
  const tr = [K.tree(scene, { x: -9, z: -6, h: 7, kind: 'pine' }), K.tree(scene, { x: 9.5, z: -8, h: 8, kind: 'pine' })];
  // 집 몸체
  const H = new THREE.Group(); H.position.set(0, 0, -5); scene.add(H);
  K.box(9, 5.5, 6, 0x8a847c, 0, 2.75, 0, H);
  // 박공 지붕 + 눈
  const roofL = K.box(5.6, 0.35, 6.8, 0x3e3a36, -2.2, 6.9, 0, H); roofL.rotation.z = 0.62;
  const roofR = K.box(5.6, 0.35, 6.8, 0x3e3a36, 2.2, 6.9, 0, H); roofR.rotation.z = -0.62;
  const snL = K.box(5.4, 0.25, 6.9, 0xf4f4f0, -2.15, 7.15, 0, H); snL.rotation.z = 0.62; const snR = K.box(5.4, 0.25, 6.9, 0xf4f4f0, 2.15, 7.15, 0, H); snR.rotation.z = -0.62;
  const gable = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-4.5, 5.5, 3.01), new THREE.Vector3(4.5, 5.5, 3.01), new THREE.Vector3(0, 8.6, 3.01)]), K.lam(0x8a847c)); gable.geometry.computeVertexNormals(); H.add(gable);
  K.box(1, 2.4, 1, 0x4a4642, 2.6, 8.2, -1, H);
  // 창문 불빛(밝게 깜박) 둘 + 둥근 창
  const wins = [-2.8, 2.8].map(x => { K.box(2.0, 1.8, 0.15, 0x2a2a2a, x, 3.4, 3.02, H); const g = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.5), K.flat(0xf6f0dc)); g.position.set(x, 3.4, 3.12); H.add(g); K.box(0.1, 1.5, 0.05, 0x2a2a2a, x, 3.4, 3.14, H); K.box(1.7, 0.1, 0.05, 0x2a2a2a, x, 3.4, 3.14, H); return g; });
  const rnd = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), K.flat(0xf6f0dc)); rnd.position.set(0, 6.6, 3.05); H.add(rnd);
  // 현관 문(경첩 회전) + 문틈 빛
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.8), K.flat(0xfbf6e6)); glow.position.set(0, 1.4, 3.03); H.add(glow);
  const hinge = new THREE.Group(); hinge.position.set(0.8, 0, 3.05); H.add(hinge);
  const door = K.box(1.6, 2.8, 0.12, 0x5a524a, -0.8, 1.4, 0, hinge);
  const wreath = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.09, 8, 18), K.lam(0x3a3a36)), 30); wreath.position.set(-0.8, 2.0, 0.1); hinge.add(wreath);
  // 굴뚝 연기
  const puffs = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshLambertMaterial({ color: 0xd8d6d0, transparent: true, opacity: 0.8 })); scene.add(m); return m; });
  // 두 사람: 왼쪽은 달력 상자를 들고 오른쪽 친구를 보며 흔든다, 오른쪽은 창문을 가리킴
  const A = K.person(scene, { x: -2.4, z: 2.2, rot: -0.5, coat: 0xd0ccc4, hair: 'long' });
  const B = K.person(scene, { x: 4.4, z: 2.0, rot: 0.7, coat: 0x5a5854, hair: 'bun' });
  const cal = K.box(1.0, 0.7, 0.25, 0xf2f0ea, 0, 0, 0, scene); K.box(1.02, 0.14, 0.27, 0x2a2a2a, 0, 0.3, 0, cal);
  const sn = K.weather(scene, { kind: 'snow', n: 150, box: [26, 14, 14], z0: 0 });
  cam.position.set(6.5, 3.2, 13); cam.lookAt(0, 4.0, -2); cam.rotation.z += 0.12;
  return (t, ph) => {
    const op = K.win(ph, 0.15, 0.7, 0.15); hinge.rotation.y = -1.0 * op;
    wins.forEach((g, i) => g.scale.setScalar(1 + 0.02 * Math.sin(ph * 4 + i)));
    puffs.forEach((m, i) => { const u = ((ph / 6.2832) + i / 4) % 1; m.position.set(2.6 + u * 1.2, 9.6 + u * 3, -6); m.scale.setScalar(0.6 + u * 1.2); m.material.opacity = 0.8 * (1 - u); });
    const wv = Math.sin(ph * 2);
    A.pose({ headYaw: -0.9, torsoYaw: -0.3, armR: { fwd: 2.2, out: 0.2 + 0.15 * wv, elbow: 0.6 }, armL: { fwd: 0.8, elbow: 1.6 }, bob: Math.abs(wv) * 0.06 });
    cal.position.set(-1.55 + 0.25 * wv, 4.9, 2.0); cal.rotation.z = 0.2 * wv; cal.rotation.y = -0.5;
    const pt = K.win(ph, 0.35, 0.95, 0.1);
    B.pose({ headYaw: 1.0 - 0.9 * pt, headPitch: -0.2 * pt, torsoYaw: 0.4 - 0.4 * pt, armL: { fwd: 0.3 + 1.6 * pt, out: 0.4 * pt, point: pt > 0.5 }, armR: { fwd: 0.4, elbow: 1.8 } });
    sn.update(ph); tr.forEach((x, i) => x.update(ph, 0.03, i)); sk.update(ph);
  };
}
