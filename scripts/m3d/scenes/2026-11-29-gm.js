// 11/29 안광주 미니 사설 「'AI 의사' 컷이 빠진 콘티, 무엇으로 채울까」
// 흐린 날 옥상 빨랫줄, 흰 가운이 옷걸이째 바람에 흔들리고 정장 차림 AE가 옆에서 그것을 걷어 내려 한다. 옆 줄엔 수건들이 나부끼고 비둘기가 지나간다. 측면 구도.
export const secs = 3;
export const meta = { place: '흐린 날 옥상 빨랫줄', where: 'outdoor', time: 'overcast', camera: 'side', floor: 'plain', figures: 'solo-side', motion: ['coat-sway', 'towel-flap', 'reach-arm', 'pigeon', 'clouds'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const S = K.sky(scene, { time: 'overcast', clouds: 4 });
  K.floor(scene, { style: 'plain', color: '#b0aea8' });
  // 난간·물탱크
  for (let z = -12; z <= 12; z += 2) K.box(0.15, 1.6, 0.15, 0x555555, -6, 0.8, z, scene);
  K.box(0.15, 0.15, 24, 0x555555, -6, 1.6, 0, scene);
  K.cyl(1.6, 1.6, 3, 0x8a8884, -3, 1.5, -9, scene, 18);
  // 빨랫줄 기둥
  [-6, 6].forEach(z => { K.cyl(0.1, 0.1, 5, 0x333333, 0, 2.5, z, scene, 8); });
  K.line([[0, 4.8, -6], [0, 4.6, 0], [0, 4.8, 6]], scene);
  K.line([[0.8, 4.5, -6], [0.8, 4.3, 0], [0.8, 4.5, 6]], scene);
  // 흰 가운(옷걸이)
  const coat = new THREE.Group(); coat.position.set(0, 4.6, 0.8); scene.add(coat);
  K.line([[0, 0, -0.6], [0, -0.3, 0], [0, 0, 0.6]], coat);
  const body = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 2.4, 14, 1, true), new THREE.MeshLambertMaterial({ color: 0xf2f0ea, side: THREE.DoubleSide })), 30); body.position.y = -1.5; coat.add(body);
  [-1, 1].forEach(sd => { const sl = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.4, 8), K.lam(0xf2f0ea)), 30); sl.position.set(0, -1.0, sd * 0.75); sl.rotation.x = sd * 0.35; coat.add(sl); });
  K.box(0.05, 1.4, 0.06, 0x999999, -0.56, -1.6, 0, coat);
  // 수건들
  const towels = [-4, -2.6, 3, 4.4].map((z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6, 1, 6), new THREE.MeshLambertMaterial({ color: [0xcfcdc6, 0x8f8c86, 0xbdbab3, 0x6e6c68][i], side: THREE.DoubleSide })); m.geometry.translate(0, -0.8, 0); m.position.set(0.8, 4.35, z); m.rotation.y = Math.PI / 2; scene.add(m); return m; });
  // AE(옆모습, 화면 오른쪽 → 가운 쪽을 본다)
  const P = K.person(scene, { x: 0.3, z: 3.0, coat: 0x2e2e2e, hair: 'short', rot: 0 });
  const phone = K.box(0.12, 0.5, 0.28, 0x111111, 0, 0, 0, null);
  const bird = K.bird(scene, { cx: -2, cy: 9, cz: 0, rx: 3, rz: 10, s: 1.2 });
  cam.position.set(8.5, 3.8, 1.6); cam.lookAt(0, 3.3, 1.4);
  return (t, ph) => {
    S.update(ph, 1.2);
    coat.rotation.x = 0.18 * Math.sin(ph * 2); coat.rotation.z = 0.06 * Math.sin(ph * 2 + 1);
    towels.forEach((m, i) => { const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 2 + p.getY(k) * 2 + i) * 0.25 * (-p.getY(k) / 1.6)); p.needsUpdate = true; });
    const r = K.win(ph, 0.2, 0.75, 0.15);
    P.pose({ headPitch: -0.35 * r - 0.1, lean: -0.05 * r, armL: { fwd: 2.6 * r + 0.1, elbow: 0.5 * (1 - r) }, armR: { fwd: 0.4, elbow: 1.9 }, bob: 0.05 * r });
    bird.update(ph);
  };
}
