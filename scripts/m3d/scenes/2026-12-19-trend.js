// 12/19 도안나 트렌드 '매장 공연' — 밤, 옷걸이를 양옆으로 밀어 둔 옷 가게 한가운데. 가수가 서서 기타를 치고, 둥근 빛 웅덩이 바깥에서 손님들이 고개를 까딱인다.
// 바닥에 가까운 낮은 카메라로 손님들 어깨 사이를 지나 무대를 올려다본다. 옷걸이에 걸린 옷이 음악에 살짝 흔들린다.
export const secs = 3;
export const meta = { place: '밤 옷 가게 한가운데 옷걸이를 밀어 둔 작은 무대', where: 'indoor', time: 'night', camera: 'low', floor: 'carpet', figures: 'crowd', motion: ['guitar-strum', 'garment-sway', 'audience-head-bob', 'light-pool-breathe', 'notes-rise'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2a2a2a); if (scene.fog) { scene.fog.color = new THREE.Color(0x2a2a2a); scene.fog.near = 20; scene.fog.far = 60; }
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.55;
  const key = scene.children.find(o => o.isDirectionalLight); if (key) { key.position.set(1, 12, 4); key.intensity = 1.0; }
  K.room(scene, { w: 22, d: 14, h: 9, wall: 'panel', wallColor: '#77736d', floorStyle: 'carpet', sides: true });
  const M = (geo, c, x, y, z, p, th = 50) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  // 빛 웅덩이(바닥 원판) + 위쪽 빛 기둥
  const pool = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), K.flat(0xe9e5da)); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.03, -3); scene.add(pool);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 3.2, 9, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xf4f0e4, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); beam.position.set(0, 4.5, -3); scene.add(beam);
  // 천장 레일과 조명 세 개(천장에 바로 붙음)
  K.box(10, 0.2, 0.3, 0x1a1a1a, 0, 8.9, -3, scene);
  [-3.5, 0, 3.5].forEach(x => { const c = M(new THREE.ConeGeometry(0.4, 0.7, 16), 0x1a1a1a, x, 8.45, -3); c.rotation.x = 0; });
  // 옷걸이 랙(양옆으로 밀어 둠)
  const garments = [];
  const rack = (x, z, rot) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
    K.box(0.1, 5, 0.1, 0x222222, -2.6, 2.5, 0, g); K.box(0.1, 5, 0.1, 0x222222, 2.6, 2.5, 0, g); K.box(5.4, 0.1, 0.1, 0x222222, 0, 5, 0, g);
    K.box(1.2, 0.08, 0.6, 0x222222, -2.6, 0.05, 0, g); K.box(1.2, 0.08, 0.6, 0x222222, 2.6, 0.05, 0, g);
    for (let i = 0; i < 7; i++) { const p = new THREE.Group(); p.position.set(-2.1 + i * 0.7, 4.95, 0); g.add(p);
      const L = 2.0 + (i % 3) * 0.5, c = [0x5b5751, 0xb9b4aa, 0x3c3935, 0x8d877d][i % 4];
      K.box(0.12, L, 0.95, c, 0, -L / 2 - 0.2, 0, p); K.box(0.1, 0.06, 1.0, 0x111111, 0, -0.15, 0, p); garments.push([p, i]); } return g; };
  rack(-7.2, -4, 0.5); rack(7.2, -4, -0.5);
  // 작은 앰프와 마이크대
  K.box(1.1, 1.2, 0.8, 0x1d1d1d, 1.9, 0.6, -3.6, scene); const spk = new THREE.Mesh(new THREE.CircleGeometry(0.38, 24), K.flat(0x5a5a5a)); spk.position.set(1.9, 0.65, -3.19); scene.add(spk);
  K.cyl(0.04, 0.04, 3.4, 0x1a1a1a, -1.0, 1.7, -2.2, scene); K.cyl(0.4, 0.4, 0.06, 0x1a1a1a, -1.0, 0.03, -2.2, scene);
  // 가수(정면을 보며 노래, 기타)
  const S = K.person(scene, { x: 0, z: -3.3, rot: Math.PI, coat: 0xcfcac0, pants: 0x2a2826, hair: 'long', hairC: 0x2a2724, scale: 1.0 });
  const scarf = K.box(1.0, 0.3, 0.7, 0x2b2825, 0, 1.5, 0, S.torso);
  const gt = new THREE.Group(); S.torso.add(gt); gt.position.set(-0.05, 0.5, -0.55); gt.rotation.set(0, 0, 0.3);
  const gb = M(new THREE.CylinderGeometry(0.62, 0.62, 0.3, 28), 0x8a7a66, -0.2, 0, 0, gt, 40); gb.rotation.x = Math.PI / 2; gb.scale.set(1, 1, 1);
  const gb2 = M(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 28), 0x8a7a66, 0.45, 0.05, 0, gt, 40); gb2.rotation.x = Math.PI / 2;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.18, 20), K.flat(0x111111)); hole.position.set(0.1, 0.02, -0.16); gt.add(hole);
  K.box(1.9, 0.16, 0.1, 0x2a221a, 1.5, 0.05, 0, gt); K.box(0.4, 0.22, 0.12, 0x1a1a1a, 2.6, 0.05, 0, gt);
  // 손님들(바닥에 앉은 뒷모습, 카메라 바로 앞)
  const aud = [[-3.0, 2.4, 0x4d4945, 'short', 0.95], [-1.5, 3.6, 0x8f8a82, 'bun', 0.9], [1.7, 3.4, 0x35322f, 'cap', 1.0], [3.4, 2.2, 0xa29d94, 'long', 0.92], [-5.0, 1.4, 0x6a655f, 'short', 0.9], [5.2, 1.0, 0x55514c, 'bun', 0.9]]
    .map(([x, z, c, h, s]) => K.person(scene, { x, z, rot: Math.atan2(x - 0, z + 3.3) * 0 + (x * -0.05), coat: c, hair: h, scale: s }));
  // 음표
  const note = () => { const g = new THREE.Group(); M(new THREE.SphereGeometry(0.16, 12, 8), K.flat(0xeeeae0), 0, 0, 0, g, 0).scale.set(1.3, 0.9, 0.6); K.box(0.04, 0.55, 0.04, 0xeeeae0, 0.17, 0.27, 0, g); scene.add(g); return g; };
  const notes = [note(), note(), note()];
  cam.position.set(0.3, 1.2, 8.2); cam.lookAt(0, 3.2, -3);
  return (t, ph) => {
    const beat = Math.sin(ph * 4);
    S.pose({ headYaw: 0.15 * Math.sin(ph * 2), headPitch: -0.12 + 0.06 * beat, headTilt: 0.12 * Math.sin(ph * 2), torsoYaw: 0.05 * beat, lean: 0.03 * beat,
      armL: { fwd: 0.55 + 0.12 * Math.sin(ph * 8), out: 0.05, elbow: 1.25 + 0.2 * Math.sin(ph * 8) }, armR: { fwd: 0.75, out: 0.75, elbow: 0.5 } });
    garments.forEach(([p, i]) => { p.rotation.x = 0.05 * Math.sin(ph * 2 + i * 0.7); p.rotation.z = 0.03 * Math.sin(ph * 4 + i); });
    aud.forEach((A, i) => A.pose({ bob: -1.55, headPitch: 0.1 + 0.12 * Math.max(0, Math.sin(ph * 4 + i * 0.9)), headTilt: 0.12 * Math.sin(ph * 2 + i), torsoYaw: 0.05 * Math.sin(ph * 2 + i), armL: { fwd: 0.1, out: 0.05 }, armR: { fwd: 0.1, out: 0.05 } }));
    const b = 1 + 0.04 * Math.sin(ph * 2); pool.scale.set(b, b, 1); beam.material.opacity = 0.14 + 0.04 * Math.sin(ph * 2);
    notes.forEach((n, i) => { const k = ((ph / 6.2832) + i / 3) % 1; n.position.set(0.8 + i * 0.5 + 0.3 * Math.sin(ph * 2 + i), 5.2 + k * 3, -3.4); n.scale.setScalar(Math.sin(k * Math.PI)); });
  };
}
