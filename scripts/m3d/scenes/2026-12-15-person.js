// 12/15 오늘의 광고인 닐 프렌치('인쇄 광고는 신성하다') — 해 질 녘 열대 항구 도시 강변 산책로의 신문 가판대 앞.
// 흰머리 카피라이터(뒷모습, 얼굴 세부 없음)가 커다란 신문 지면 한 장을 펼쳐 들고 젊은 동료에게 손가락으로 가리키며 보여 주고, 동료는 몸을 돌려 들여다보다 놀라 고개를 끄덕인다.
// 지면이 바람에 들썩이고, 야자수가 살랑이며, 강 위로 새가 돈다. 카메라는 낮게 올려다본다.
export const secs = 3;
export const meta = { place: '해 질 녘 열대 항구 도시 강변 산책로 신문 가판대 앞', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'plain', figures: 'two-facing', motion: ['paper-flutter', 'point-page', 'nod-surprise', 'palm-sway', 'bird-circle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#a8a49c' });
  // 강물 띠와 난간
  const river = new THREE.Mesh(new THREE.PlaneGeometry(300, 60), K.lam(0x86898a)); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.03, -42); scene.add(river);
  for (let i = -8; i <= 8; i++) K.cyl(0.07, 0.07, 1.2, 0x333333, i * 2.2, 0.6, -10, scene, 6);
  K.box(36, 0.12, 0.12, 0x333333, 0, 1.2, -10, scene);
  // 강 건너 낮은 가게집 줄(창문 없이 덩어리만)
  [[-22, 3, 5], [-14, 4, 6], [-6, 2.5, 4], [4, 5, 7], [14, 3.5, 5], [24, 4.5, 6]].forEach(([x, h, w]) => { const b = K.box(w, h, 3, 0x6c6a66, x, h / 2, -60, scene); K.box(w + 0.6, 0.4, 3.6, 0x4a4845, x, h + 0.2, -60, scene); });
  // 신문 가판대(오른쪽)
  const kiosk = new THREE.Group(); kiosk.position.set(5.2, 0, -2.5); kiosk.rotation.y = -0.4; scene.add(kiosk);
  K.box(3.2, 2.2, 1.6, 0x5d5a55, 0, 1.1, 0, kiosk); K.box(3.8, 0.2, 2.2, 0x2b2a28, 0, 3.4, 0.2, kiosk);
  [-1.6, 1.6].forEach(x => K.cyl(0.06, 0.06, 1.2, 0x2b2a28, x, 2.8, 0.9, kiosk, 6));
  for (let i = 0; i < 4; i++) K.box(0.65, 0.85, 0.04, i % 2 ? 0xe6e3dc : 0xbdb9b1, -1.1 + i * 0.73, 1.6, 0.82, kiosk);
  // 야자수 둘
  const palms = [K.tree(scene, { x: -7, z: -6, h: 9, kind: 'palm' }), K.tree(scene, { x: 10, z: -8, h: 8, kind: 'palm' })];
  // 두 사람: 왼쪽 흰머리 카피라이터(뒷모습에서 오른쪽으로 몸을 돌림), 오른쪽 젊은 동료(왼쪽을 봄)
  const A = K.person(scene, { x: -1.3, z: 1.5, rot: 0.25, coat: 0xd8d4cc, pants: 0x3a3936, hairC: 0xdcd9d2, hair: 'short' });
  const B = K.person(scene, { x: 1.4, z: 1.0, rot: -0.35, coat: 0x4a4946, pants: 0x2a2a2a, hairC: 0x1e1e1e, hair: 'bun', scale: 0.95 });
  // 펼친 신문 지면(카피라이터 왼손에 붙임)
  const spL = A.torso.children.find(c => c.isGroup && c.position.x < 0); const elL = spL.children.find(c => c.isGroup);
  const tex = K.canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#efede6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1e1e1e'; g.fillRect(20, 20, w - 40, 18); g.fillRect(20, 46, w - 90, 10); g.fillStyle = '#6d6b66'; g.fillRect(20, 70, w - 40, 120); g.fillStyle = '#2a2a2a'; for (let i = 0; i < 9; i++) g.fillRect(20, 206 + i * 11, (i % 3 === 2) ? 120 : w - 40, 4); });
  const paperG = new THREE.Group(); paperG.position.set(0.05, 2.75, 0.9); scene.add(paperG);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.65, 6, 6), new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide })); paper.position.set(0, 0, 0); paper.rotation.y = 0.15; paper.scale.setScalar(1.15); paperG.add(paper); K.inked(paper, 80);
  const bird = K.bird(scene, { cx: 0, cy: 9, cz: -20, rx: 9, rz: 3, s: 0.8 });
  cam.position.set(0.4, 0.8, 8.5); cam.lookAt(0.2, 2.6, -2);
  const pos = paper.geometry.attributes.position; const base = Array.from(pos.array);
  return (t, ph) => {
    const pt = K.win(ph, 0.15, 0.6, 0.1), wow = K.win(ph, 0.45, 0.85, 0.08);
    A.pose({ headYaw: -0.9 + 0.5 * pt, torsoYaw: -0.35, lean: 0.02,
      armL: { fwd: 0.5, out: 0.1, elbow: 0.8 },
      armR: { fwd: 1.0 + 0.5 * pt, out: -0.5, elbow: 0.5 * (1 - pt) + 0.1, point: pt > 0.35 } });
    B.pose({ headYaw: 1.2, headPitch: -0.15 - 0.15 * Math.sin(ph * 4) * wow, torsoYaw: 0.45, lean: 0.06 + 0.06 * wow, bob: 0.04 * wow,
      armL: { fwd: 0.3 + 1.6 * wow, out: 0.1, elbow: 2.2 * wow }, armR: { fwd: 0.15, elbow: 0.2 } });
    for (let k = 0; k < pos.count; k++) { const x = base[k * 3], y = base[k * 3 + 1]; pos.setZ(k, Math.sin(ph * 2 + x * 3 + y) * 0.05 * (x + 0.65)); }
    pos.needsUpdate = true; paperG.rotation.z = 0.05 * Math.sin(ph); paperG.position.y = 2.75 + 0.05 * Math.sin(ph * 2);
    palms.forEach((p, i) => p.update(ph, 0.06, i));
    bird.update && bird.update(ph); sk.update(ph, 1.5);
  };
}
