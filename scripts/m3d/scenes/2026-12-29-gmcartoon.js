// 12/29 안광주 미니 사설 '재계약이 성적표다, 크리에이터 명단보다 2년 차' — 지난해 쌓은 데이터가 다음 브리프로 넘어간다
// 맑은 낮 바닷가 언덕 전망대. 셀카봉을 든 크리에이터가 바다를 배경으로 찍고, 옆에서 AE가 작년 지도를 펼쳐
// 지난번 반응이 좋았던 곳(핀 두 개)을 가리킨다. 동전 망원경이 천천히 돌고, 갈매기가 돌고, 깃발이 날린다.
export const secs = 3;
export const meta = { place: '맑은 낮 바닷가 언덕 전망대 난간과 동전 망원경', where: 'outdoor', time: 'day', camera: 'wide', floor: 'grass', figures: 'two-facing', motion: ['selfie-stick-sway', 'map-flutter', 'point-at-pin', 'telescope-turn', 'flag-wave', 'gull-circle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'day', sun: true, clouds: 3 });
  K.floor(scene, { style: 'grass' });
  // 언덕 끝 너머 바다(낮은 수면)와 먼 섬
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 120), K.lam(0x9aa3a8)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -3, -75); scene.add(sea);
  const cliff = K.box(60, 3.2, 2, 0x7d7a72, 0, -1.5, -14, scene);
  [[-22, -60, 6], [18, -70, 9]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(s, s * 0.6, 7), K.lam(0x8d918c)), 30); m.position.set(x, -3 + s * 0.3, z); scene.add(m); });
  // 전망대 데크와 난간
  K.box(16, 0.3, 7, 0xa59a88, 0, 0.15, -9.5, scene);
  for (let i = -7; i <= 7; i += 1.75) K.box(0.18, 2.2, 0.18, 0x4a433b, i, 1.3, -12.8, scene);
  K.box(14.4, 0.18, 0.25, 0x4a433b, 0, 2.4, -12.8, scene); K.box(14.4, 0.12, 0.2, 0x4a433b, 0, 1.5, -12.8, scene);
  // 동전 망원경
  const tp = new THREE.Group(); tp.position.set(-5.2, 0.3, -11.2); scene.add(tp);
  K.cyl(0.18, 0.3, 2.4, 0x333333, 0, 1.2, 0, tp, 10);
  const head = new THREE.Group(); head.position.y = 2.6; tp.add(head);
  K.box(0.9, 0.8, 0.7, 0x55504a, 0, 0, 0, head); const tube = K.cyl(0.28, 0.36, 1.1, 0x55504a, 0, 0.05, -0.75, head, 12); tube.rotation.x = Math.PI / 2;
  // 깃대
  K.cyl(0.06, 0.06, 6, 0x333333, 6.6, 3.3, -11.8, scene, 6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.2, 8, 1), new THREE.MeshLambertMaterial({ color: 0xe8e5dc, side: THREE.DoubleSide })); flag.position.set(7.6, 5.6, -11.8); scene.add(flag);
  // 크리에이터(셀카봉) — 바다를 등지고 카메라 쪽을 본다
  const C = K.person(scene, { x: -1.6, z: -9.2, rot: Math.PI - 0.5, coat: 0x8f8a82, hair: 'cap' });
  const stick = new THREE.Group(); scene.add(stick);
  K.cyl(0.04, 0.04, 2.2, 0x222222, 0, 1.1, 0, stick, 6); const phone = K.box(0.5, 0.85, 0.08, 0x1a1a1a, 0, 2.3, 0, stick);
  // AE: 지도를 펼쳐 들고 크리에이터 쪽을 보며 가리킴
  const A = K.person(scene, { x: 2.4, z: -8.6, rot: 0.9, coat: 0x3d3b39, hair: 'bun', hairC: 0x222222 });
  const map = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2, 8, 4), new THREE.MeshLambertMaterial({ color: 0xece9e0, side: THREE.DoubleSide })); scene.add(map);
  const pins = [0, 1].map(i => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), K.flat(0x222222)); map.add(p); p.position.set(-0.4 + i * 0.6, 0.15 - i * 0.3, 0.02); return p; });
  K.line([[-0.7, -0.4, 0.01], [-0.4, 0.15, 0.01], [0.2, -0.15, 0.01], [0.7, 0.3, 0.01]], map);
  const gull = K.bird(scene, { cx: 0, cy: 9, cz: -18, rx: 9, rz: 3 });
  const gull2 = K.bird(scene, { cx: 4, cy: 11, cz: -24, rx: 7, rz: 2, s: 0.8 });
  cam.fov = 46; K.shot(cam, 'wide', [0, 2.6, -9], 14); cam.position.set(0.6, 4.2, 5.5); cam.lookAt(0.3, 2.6, -10); cam.updateProjectionMatrix();
  return (t, ph) => {
    const sw = Math.sin(ph);
    C.pose({ headYaw: 0.2 * sw, headTilt: 0.1 * Math.sin(ph * 2), armR: { fwd: 2.3 + 0.15 * sw, out: 0.35, elbow: 0.2 }, armL: { fwd: 0.5, out: 0.15, elbow: 1.2 + 0.3 * Math.sin(ph * 2) } });
    // 셀카봉은 크리에이터 오른손 위로
    stick.position.set(-1.6 - 1.0 + 0.2 * sw, 3.3, -9.2 + 0.9); stick.rotation.z = 0.35 + 0.12 * sw; stick.rotation.x = -0.4;
    const pt = K.win(ph, 0.2, 0.75, 0.1);
    A.pose({ headYaw: -0.5 + 0.9 * pt, headPitch: 0.3 * (1 - pt), torsoYaw: -0.2 * pt,
      armL: { fwd: 1.3, out: 0.0, elbow: 1.1 }, armR: { fwd: 1.2 + 0.4 * pt, out: 0.15 - 0.2 * pt, elbow: 1.0 - 0.8 * pt, point: pt > 0.3 } });
    map.position.set(1.9, 3.35, -7.5); map.rotation.set(-0.7, 0.9, 0);
    const p = map.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, 0.06 * Math.sin(ph * 2 + p.getX(k) * 3)); p.needsUpdate = true;
    pins[0].scale.setScalar(1 + 0.6 * pt * (0.5 + 0.5 * Math.sin(ph * 6)));
    head.rotation.y = 0.5 * Math.sin(ph); tube.rotation.z = 0;
    const fp = flag.geometry.attributes.position; for (let k = 0; k < fp.count; k++) { const x = fp.getX(k) + 1; fp.setZ(k, Math.sin(ph * 2 - x * 2.5) * 0.18 * x); } fp.needsUpdate = true;
    gull.update(ph); gull2.update(ph + 2); S.update(ph);
  };
}
