// 11/30 오늘의 광고인 하워드 고시지(1917–1969) — 독자가 답장하는 광고, 국제 종이비행기 대회
// 해 질 녘 옛 건물 옥상 난간, 얼굴 없는 실루엣 한 사람이 옆모습으로 서서 종이비행기를 차례로 날리고, 날린 비행기들이 바람을 타고 원을 그리며 돌아온다. 급수탑과 굴뚝, 측면 구도.
export const secs = 3;
export const meta = { place: '해 질 녘 옛 건물 옥상 난간 급수탑 옆', where: 'outdoor', time: 'sunset', camera: 'side', floor: 'plain', figures: 'solo-side', motion: ['paper-planes-glide', 'throw-arm', 'smoke', 'flag-flap'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', sun: true, clouds: 3 });
  // 옥상 바닥판 + 난간
  K.box(40, 1, 12, 0x6f6c68, 0, -0.5, 0, scene);
  for (let i = -9; i <= 9; i++) K.box(0.12, 1.4, 0.12, 0x2a2a2a, i * 1.1, 0.7, -2.2, scene); K.box(20, 0.15, 0.2, 0x2a2a2a, 0, 1.45, -2.2, scene);
  // 아래 멀리 지붕들(낮은 덩어리)
  for (let i = 0; i < 9; i++) K.box(4 + (i % 3), 3 + (i % 4) * 1.5, 4, 0x5a5856, -26 + i * 6.5, -6 + (i % 4) * 0.75, -26 - (i % 2) * 6, scene);
  // 급수탑
  const wt = new THREE.Group(); wt.position.set(-8, 0, -5); scene.add(wt); [-1, 1].forEach(a => [-1, 1].forEach(b => K.cyl(0.1, 0.1, 4, 0x333333, a * 1.1, 2, b * 1.1, wt, 6))); K.cyl(1.7, 1.7, 3, 0x6a5f52, 0, 5.5, 0, wt, 20); const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.2, 20), K.lam(0x3a3a3a)); roof.position.y = 7.6; wt.add(roof);
  // 굴뚝 + 연기
  K.box(1, 5, 1, 0x4a4542, 8, 2.5, -6, scene);
  const smoke = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 8), new THREE.MeshLambertMaterial({ color: 0xd8d6d0, transparent: true, opacity: 0.6 })); scene.add(m); smoke.push(m); }
  // 깃발
  K.cyl(0.05, 0.05, 3, 0x222222, 5, 1.5, -2.2, scene); const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.8, 8, 2), new THREE.MeshLambertMaterial({ color: 0x2a2a2a, side: THREE.DoubleSide })); flag.position.set(5.7, 2.6, -2.2); scene.add(flag);
  // 실루엣 사람 (옆을 보게: -x 방향)
  const P = K.person(scene, { x: 1.2, z: 0.2, rot: Math.PI / 2, coat: 0x262626, pants: 0x1a1a1a, skin: 0x262626, hairC: 0x111111, hair: 'short' });
  // 종이비행기
  const planeGeo = new THREE.BufferGeometry(); planeGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.6, -0.4, 0, 0.4, 0, 0.05, 0.3, 0, 0, -0.6, 0, 0.05, 0.3, 0.4, 0, 0.4, 0, 0, -0.6, 0, -0.18, 0.35, 0, 0.05, 0.3], 3)); planeGeo.computeVertexNormals();
  const planes = []; for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(planeGeo, new THREE.MeshLambertMaterial({ color: 0xf4f2ec, side: THREE.DoubleSide })); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(planeGeo), new THREE.LineBasicMaterial({ color: 0x111111 }))); m.scale.setScalar(2.2); scene.add(m); planes.push(m); }
  cam.position.set(1, 4.2, 17); cam.lookAt(-2, 4.2, -3);
  return (t, ph) => {
    const th = K.win(ph, 0.05, 0.3, 0.07);
    P.pose({ headPitch: -0.15, armR: { fwd: 1.2 + 1.4 * th, elbow: 1.6 * (1 - th) + 0.2, out: 0.1 }, armL: { fwd: 0.3 + 0.4 * K.win(ph, 0.5, 0.9, 0.1), elbow: 0.6 }, lean: -0.05 + 0.1 * th });
    planes.forEach((m, i) => { const a = ph + i * (Math.PI * 2 / planes.length); const rx = 7 + (i % 3) * 1.5;
      m.position.set(-3 + Math.cos(a) * rx, 5.5 + Math.sin(a * 2) * 0.8 + (i % 2) * 1.2, -4 + Math.sin(a) * 4);
      m.rotation.set(0, -a + Math.PI, Math.sin(a) * 0.4); });
    smoke.forEach((m, i) => { const u = ((ph / 6.2832) + i / 5) % 1; m.position.set(8 + u * 3, 5.2 + u * 5, -6); m.scale.setScalar(0.6 + u * 1.4); m.material.opacity = 0.6 * (1 - u); });
    const p = flag.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k); p.setZ(k, Math.sin(ph * 2 + x * 3) * 0.15 * (x + 0.7)); } p.needsUpdate = true;
  };
}
