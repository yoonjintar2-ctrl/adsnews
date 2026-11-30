// 12/01 도안나 트렌드 「털이 돌아왔다, 이번엔 테두리로」 #퍼 아우터 — 역광에 빛나는 털 테두리
// 해 질 녘 강둑 갈대밭을 옆에서. 털 테두리 후드를 쓴 모델 뒤로 낮은 해, 후드 둘레 털 가닥이 바람에 떨린다. 마주 선 사진가가 카메라를 들었다 내렸다, 갈대가 일렁인다. 측면.
export const secs = 3;
export const meta = { place: '해 질 녘 강둑 갈대밭', where: 'outdoor', time: 'sunset', camera: 'side', floor: 'grass', figures: 'two-facing', motion: ['fur-flutter', 'reeds-sway', 'camera-raise', 'leaves'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset' });
  K.floor(scene, { style: 'grass' });
  const sun = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), K.flat(0xfbf8ee)); sun.position.set(-7.4, 5.0, -30); scene.add(sun);
  // 강물(먼 쪽) 띠
  const river = new THREE.Mesh(new THREE.PlaneGeometry(200, 14), new THREE.MeshLambertMaterial({ color: 0x8e979c })); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.02, -14); scene.add(river);
  // 모델(왼쪽, 오른쪽=사진가를 봄)과 털 후드
  const M = K.person(scene, { x: -2.6, z: 0, coat: 0x2a2a2a, hair: 'long', rot: -Math.PI / 2 });
  const fur = []; const hood = new THREE.Group(); M.headG.add(hood); hood.position.y = 0.3;
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const f = K.cyl(0.03, 0.06, 0.32, 0xe9e5da, 0, 0, 0, null, 5); const g = new THREE.Group(); g.position.set(Math.cos(a) * 0.52, Math.sin(a) * 0.55, 0.05); g.rotation.z = a - Math.PI / 2; f.position.y = 0.14; g.add(f); hood.add(g); fur.push({ g, a }); }
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.1, 8, 26), K.lam(0xd8d3c6)); ringM.position.z = 0.05; hood.add(ringM);
  // 사진가(오른쪽, 모델을 봄) + 카메라
  const Ph = K.person(scene, { x: 2.8, z: 0.2, coat: 0x7d7a74, hair: 'cap', rot: Math.PI / 2 });
  const camObj = new THREE.Group(); scene.add(camObj); K.box(0.7, 0.5, 0.4, 0x111111, 0, 0, 0, camObj); K.cyl(0.18, 0.2, 0.45, 0x222222, 0, 0, -0.35, camObj, 12).rotation.x = Math.PI / 2;
  // 갈대
  const reeds = []; let s = 9; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 34; i++) { const g = new THREE.Group(); g.position.set((r() - 0.5) * 26, 0, -4 - r() * 8); scene.add(g); const h = 2 + r() * 1.6; K.cyl(0.02, 0.03, h, 0x8f8a80, 0, h / 2, 0, g, 4); const top = K.cyl(0.08, 0.02, 0.6, 0xcbc4b2, 0, h + 0.2, 0, g, 5); reeds.push({ g, k: r() * 6 }); }
  const W = K.weather(scene, { kind: 'leaves', n: 30, box: [24, 9, 6], z0: 0 });
  K.shot(cam, 'side', [0, 3.2, 0], 0); cam.position.set(0.1, 3.7, 9); cam.lookAt(-0.2, 3.4, 0);
  const hand = new THREE.Vector3();
  return (t, ph) => {
    fur.forEach(o => { o.g.rotation.z = o.a - Math.PI / 2 + Math.sin(ph * 3 + o.a * 2) * 0.25; });
    M.pose({ headYaw: 0.1 * Math.sin(ph), headPitch: -0.05, headTilt: 0.06 * Math.sin(ph), armL: { fwd: 0.2 }, armR: { fwd: 0.35, elbow: 1.6 } });
    const up = 0.5 + 0.5 * Math.sin(ph);
    Ph.pose({ lean: 0.1, headPitch: 0.05, armL: { fwd: 1.0 + 0.6 * up, elbow: 1.2 + 0.6 * up }, armR: { fwd: 1.0 + 0.6 * up, elbow: 1.2 + 0.6 * up } });
    Ph.root.updateMatrixWorld(true); Ph.torso.children.filter(o => o.isGroup && o.position.x > 0.5)[0].children.find(o => o.isGroup).children[1].getWorldPosition(hand);
    camObj.position.set(hand.x - 0.25, hand.y + 0.15, hand.z - 0.3); camObj.rotation.y = Math.PI / 2;
    reeds.forEach(o => { o.g.rotation.z = Math.sin(ph + o.k) * 0.08; });
    W.update(ph);
  };
}
