// 12/30 도안나 트렌드 '카운트다운 쇼' — 자정 전 10초를 잡아라
// 자정 직전 호숫가 나무 잔교. 관람객들이 난간에 기대 휴대폰을 들어 올리고, 호수 위 하늘에는
// 드론 불빛 고리가 한 칸씩 꺼져 가며(카운트다운) 0이 되는 순간 불꽃이 터진다. 물결이 일렁인다.
export const secs = 3;
export const meta = { place: '자정 직전 호숫가 나무 잔교 위 관람객과 호수 위 드론 불빛 고리', where: 'outdoor', time: 'night', camera: 'wide', floor: 'water', figures: 'crowd', motion: ['drone-ring-countdown', 'firework-burst', 'phones-raise', 'water-ripple', 'head-turn'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'night', stars: 60, moon: false });
  // 호수면(물결)
  const wg = new THREE.PlaneGeometry(160, 120, 60, 40);
  const water = new THREE.Mesh(wg, new THREE.MeshLambertMaterial({ color: 0x4b5053, flatShading: true })); water.rotation.x = -Math.PI / 2; water.position.set(0, -0.6, -40); scene.add(water);
  const base = wg.attributes.position.array.slice();
  // 먼 기슭 언덕
  [[-30, -75, 14], [5, -85, 20], [36, -78, 12]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(s, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x2a2c2e)), 30); m.scale.y = 0.35; m.position.set(x, -0.6, z); scene.add(m); });
  // 잔교(앞에서 안쪽으로 뻗음)
  K.box(7, 0.3, 14, 0x7c7266, 0, 0, -4, scene);
  for (let i = 0; i < 7; i++) K.line([[-3.5, 0.16, 2.5 - i * 2], [3.5, 0.16, 2.5 - i * 2]], scene);
  [-3.4, 3.4].forEach(x => { for (let z = 2; z >= -10; z -= 3) K.box(0.18, 1.4, 0.18, 0x3d3833, x, 0.85, z, scene); K.box(0.15, 0.12, 13, 0x3d3833, x, 1.55, -4, scene); });
  K.box(7, 0.12, 0.15, 0x3d3833, 0, 1.55, -10.8, scene);
  // 관람객(뒷모습·옆모습 섞어)
  const crowd = [[-2.2, -8.8, 0.1, 'long'], [-0.6, -9.4, -0.1, 'short'], [1.1, -9.0, 0.2, 'bun'], [2.5, -8.2, -0.3, 'cap'], [-1.4, -6.4, 0.3, 'short'], [1.8, -5.8, -0.4, 'long']].map(([x, z, r, h], i) =>
    ({ P: K.person(scene, { x, z, rot: r, coat: [0x5a5753, 0x7a766f, 0x3f3d3a, 0x6a665f, 0x8a857c, 0x4d4b47][i], hair: h, scale: 0.95 }), i }));
  const phones = crowd.filter(c => c.i % 2 === 0).map(c => { const ph = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.55, 0.05), K.flat(0xf2f0e8)); scene.add(ph); return { c, ph }; });
  // 드론 고리(24개 불빛) — 한 칸씩 꺼짐
  const ring = new THREE.Group(); ring.position.set(0, 16, -46); scene.add(ring);
  const N = 24, dots = [];
  for (let k = 0; k < N; k++) { const a = Math.PI / 2 - k / N * Math.PI * 2; const d = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); d.position.set(Math.cos(a) * 8, Math.sin(a) * 8, 0); ring.add(d); dots.push(d); }
  const core = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); ring.add(core);
  // 불꽃(바깥으로 퍼지는 점들)
  const fw = [[-18, 20, -55], [17, 22, -58]].map(([x, y, z]) => { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); const sp = [];
    for (let k = 0; k < 30; k++) { const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(); const m = new THREE.Mesh(new THREE.SphereGeometry(0.28, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); g.add(m); sp.push({ m, v }); } return sp; });
  cam.fov = 50; K.shot(cam, 'wide', [0, 5, -20], 18); cam.position.set(0.5, 3.6, 7.5); cam.lookAt(0, 8.5, -30); cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    // 0~0.7 동안 고리가 한 칸씩 꺼지고, 0.7~1 불꽃
    const lit = Math.max(0, Math.round(N * (1 - u / 0.7)));
    dots.forEach((d, k) => { d.material.opacity = k < lit ? 1 : 0.12; d.scale.setScalar(k === lit - 1 ? 1.4 : 1); });
    const boom = K.win(ph, 0.7, 0.99, 0.03);
    core.material.opacity = boom; core.scale.setScalar(1 + 3 * boom);
    const fu = Math.max(0, (u - 0.7) / 0.3);
    fw.forEach((sp, j) => sp.forEach(({ m, v }) => { const r = (2 + j) * 3.5 * Math.min(1, fu * 1.4); m.position.copy(v).multiplyScalar(r); m.position.y -= fu * fu * 2; m.material.opacity = u > 0.7 ? 1 - fu * 0.9 : 0; }));
    // 물결
    const p = wg.attributes.position; for (let k = 0; k < p.count; k++) { const x = base[k * 3], y = base[k * 3 + 1]; p.setZ(k, 0.25 * Math.sin(ph * 2 + x * 0.3 + y * 0.2)); } p.needsUpdate = true;
    // 관람객: 카운트다운 동안 위를 보고, 불꽃 때 팔을 든다
    crowd.forEach(({ P, i }) => {
      const hold = i % 2 === 0;
      const cheer = boom;
      P.pose({ headPitch: -0.35 - 0.1 * Math.sin(ph + i), headYaw: (i === 4 ? 0.9 * K.win(ph, 0.2, 0.55, 0.1) : 0) + 0.1 * Math.sin(ph + i),
        armR: hold ? { fwd: 2.5, out: 0.1, elbow: 0.5 } : { fwd: 0.3 + 2.4 * cheer, out: 0.2 + 0.3 * cheer, elbow: 0.2 },
        armL: hold ? { fwd: 0.2, out: 0.05 } : { fwd: 0.3 + 2.2 * cheer, out: 0.3 * cheer, elbow: 0.3 }, bob: 0.08 * cheer * Math.abs(Math.sin(ph * 8)) });
    });
    phones.forEach(({ c, ph: m }) => { const r = c.P.root; const sx = Math.sin(r.rotation.y), cx = Math.cos(r.rotation.y); const lx = 0.85, ly = 3.95, lz = -0.9; m.position.set(r.position.x + (lx * cx + lz * sx) * 0.95, ly * 0.95 + r.position.y, r.position.z + (-lx * sx + lz * cx) * 0.95); m.rotation.set(0.25, r.rotation.y, 0); });
    S.update && S.update(ph);
  };
}
