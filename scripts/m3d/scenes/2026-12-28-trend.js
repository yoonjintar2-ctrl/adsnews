// 12/28 도안나 트렌드 노트 — 2027 그래픽 전망 '완벽은 가고 개성이 온다'
// 늦은 밤 다락방 화실 작업대를 바로 위에서 내려다본다. 한 손이 굵은 붓으로 종이에 구불구불한 획을 긋는 동안
// 다른 손은 반듯한 자와 각도기를 옆으로 밀어낸다. 먹물 접시에 물결이 일고, 종이 모서리가 들썩이고, 스탠드 불빛이 깜박인다.
export const secs = 3;
export const meta = { place: '늦은 밤 다락방 화실 작업대 위 큰 종이와 먹 접시', where: 'indoor', time: 'night', camera: 'top', floor: 'wood', figures: 'hands-only', motion: ['brush-stroke-grow', 'ruler-push-away', 'ink-ripple', 'paper-corner-lift', 'lamp-flicker'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2e2c2a);
  K.floor(scene, { style: 'wood', color: '#7d7264' });
  // 작업대 판
  K.box(16, 0.4, 11, 0x8a7d6c, 0, 0.2, 0, scene);
  // 종이
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(9, 6.4, 8, 8), K.lam(0xf2f0ea, { side: THREE.DoubleSide })); paper.rotation.x = -Math.PI / 2; paper.position.set(-0.8, 0.42, 0.2); scene.add(paper);
  // 획: 짧은 원통 구슬 여러 개가 차례로 나타난다(손맛 나는 굵기 변화)
  const dots = []; const N = 46;
  for (let i = 0; i < N; i++) { const u = i / (N - 1); const x = -4.4 + u * 7.4, z = 0.8 + Math.sin(u * 7.5) * 1.3 + Math.sin(u * 19) * 0.12; const r = 0.22 + 0.16 * Math.sin(u * 5 + 1) ** 2;
    const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.03, 12), K.flat(0x161616)); d.position.set(x, 0.45, z); scene.add(d); dots.push(d); }
  // 반듯한 자와 각도기
  const tools = new THREE.Group(); tools.position.set(5.6, 0.45, -2.6); scene.add(tools);
  K.box(5.5, 0.06, 0.6, 0xd8d5cd, 0, 0, 0, tools);
  for (let i = 0; i < 11; i++) K.box(0.03, 0.02, i % 5 ? 0.15 : 0.3, 0x333333, -2.5 + i * 0.5, 0.05, -0.2, tools);
  const pro = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24, 0, Math.PI), K.lam(0xc9c5bb, { side: THREE.DoubleSide })); pro.rotation.x = -Math.PI / 2; pro.position.set(0.5, 0.05, 1.4); tools.add(pro);
  // 먹 접시
  K.cyl(1.0, 0.9, 0.3, 0xe5e2da, -5.6, 0.55, -3.3, scene, 22);
  const ink = new THREE.Mesh(new THREE.CircleGeometry(0.8, 24), K.flat(0x1a1a1a)); ink.rotation.x = -Math.PI / 2; ink.position.set(-5.6, 0.71, -3.3); scene.add(ink);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 24), K.flat(0x555555)); ring.rotation.x = -Math.PI / 2; ring.position.set(-5.6, 0.72, -3.3); scene.add(ring);
  // 스탠드(갓 위에서 본 원) — 바닥 받침 고정
  K.cyl(0.6, 0.7, 0.2, 0x333333, 6.4, 0.5, 3.8, scene, 16); const shade = K.cyl(1.0, 1.3, 0.9, 0x3a3a3a, 5.6, 4.2, 2.8, scene, 18);
  const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), K.flat(0xf4f2ea)); bulb.rotation.x = -Math.PI / 2; bulb.position.set(5.6, 3.7, 2.8); scene.add(bulb);
  // 붓 든 오른손(소매 + 손 + 붓대)
  const handR = new THREE.Group(); scene.add(handR);
  const slR = K.cyl(0.55, 0.6, 4, 0x4a4744, 0, 0, 2.4, handR, 14); slR.rotation.x = Math.PI / 2 - 0.25;
  const hR = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), K.lam(0xb8b4ae)); hR.scale.set(1, 0.7, 1.2); hR.position.set(0, 0.2, 0.2); handR.add(hR);
  const brush = K.cyl(0.08, 0.1, 2.6, 0x6a5f52, 0, 0.9, -0.2, handR, 8); brush.rotation.x = 0.35;
  K.cyl(0.16, 0.02, 0.5, 0x111111, 0, -0.3, -0.55, handR, 8);
  // 자를 미는 왼손
  const handL = new THREE.Group(); scene.add(handL);
  const slL = K.cyl(0.55, 0.6, 4, 0x4a4744, 0, 0, -2.4, handL, 14); slL.rotation.x = Math.PI / 2 + 0.25;
  const hL = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), K.lam(0xb8b4ae)); hL.scale.set(1.1, 0.6, 1.1); hL.position.set(0, 0.2, 0); handL.add(hL);
  cam.fov = 50; K.shot(cam, 'top', [0, 0.4, 0], 13); cam.position.set(0.01, 12.5, 0.5); cam.lookAt(0, 0.4, 0); cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    const prog = Math.min(1, u / 0.8); const shown = Math.floor(prog * N);
    dots.forEach((d, i) => { d.visible = i < shown && u < 0.95; });
    const k = Math.min(N - 1, Math.max(0, shown)); const tip = dots[k].position;
    handR.position.set(tip.x + 0.2, 1.2 + 0.15 * Math.sin(ph * 6), tip.z + 0.9);
    if (u >= 0.8) handR.position.set(dots[N - 1].position.x + 0.4 * (u - 0.8) * 5, 1.5 + (u - 0.8) * 3, dots[N - 1].position.z + 0.9);
    const push = K.win(ph, 0.1, 0.6, 0.12);
    tools.position.x = 5.6 + 1.6 * push; tools.rotation.y = 0.12 * push;
    handL.position.set(2.6 + 1.6 * push, 1.0, -2.6 + 0.2 * Math.sin(ph));
    ring.scale.setScalar(1 + 1.2 * (u % 0.5) * 2); ring.material.color.setScalar(0.33 + 0.4 * ((u % 0.5) * 2));
    const pp = paper.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i); const c = Math.max(0, (x - 3) / 1.5) * Math.max(0, (y - 2) / 1.2); pp.setZ(i, c * 0.6 * (0.5 + 0.5 * Math.sin(ph))); } pp.needsUpdate = true;
    bulb.material.color.setScalar(0.85 + 0.12 * Math.sin(ph * 8) * K.win(ph, 0.3, 0.45, 0.04));
  };
}
