// 12/21 안광주 미니 사설 「마감이 하루뿐인 브리프, 동지에 팥죽 대신 '사람'을 판다」(본죽 '동지데이')
// 눈 내리는 밤, 골목 죽집 창가 2인 테이블을 옆에서 본 구도: 큰 팥죽 한 그릇을 사이에 두고 마주 앉은 두 사람이 번갈아 숟가락을 뜨고,
// 김이 오르며, 창밖으로 눈이 내린다. 벽에는 작은 둥근 달력 그림(글자 없음).
export const secs = 3;
export const meta = { place: '눈 오는 밤 골목 죽집 창가 2인 테이블', where: 'indoor', time: 'night', camera: 'side', floor: 'wood', figures: 'two-facing-seated', motion: ['reach-alternate', 'steam-rise', 'window-snow', 'nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2a2a2a);
  const R = K.room(scene, { w: 16, d: 10, h: 8, wall: 'brick', wallColor: '#a9a49c', floorStyle: 'wood', windowAt: [0, 4.6, 6, 3.4], curtain: false, sides: false });
  // 창밖 밤(어두운 면)과 눈
  const night = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), K.flat(0x1c1d1e)); night.position.set(0, 4.6, -4.8); scene.add(night);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.35, 24), K.flat(0xf2f0e8)); moon.position.set(2.1, 5.7, -4.78); scene.add(moon);
  const S = K.weather(scene, { kind: 'snow', n: 70, box: [5.6, 3.2, 0.05], z0: -4.76 }); S.mesh.position.set(0, 3.0, 0);
  K.box(6.4, 0.15, 0.6, 0x5a5650, 0, 2.85, -4.7, scene); K.box(0.12, 3.4, 0.1, 0x3a3a3a, 0, 4.6, -4.72, scene);
  // 테이블
  K.box(4.6, 0.16, 2.0, 0x7a6e60, 0, 2.2, -3.0, scene); [-2, 2].forEach(x => K.box(0.16, 2.2, 0.16, 0x3a3a3a, x, 1.1, -3.0, scene));
  // 팥죽 그릇 + 새알심
  const bowl = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.lam(0xe4e0d8)), 40); bowl.position.set(0, 3.1, -3.0); scene.add(bowl);
  const soup = new THREE.Mesh(new THREE.CircleGeometry(0.8, 24), K.lam(0x4a3c36)); soup.rotation.x = -Math.PI / 2; soup.position.set(0, 3.02, -3.0); scene.add(soup);
  [[0.3, 0.1], [-0.25, 0.2], [0.05, -0.3], [-0.35, -0.2], [0.4, -0.25]].forEach(([x, z]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), K.lam(0xf4f2ec)); b.position.set(x, 3.06, -3.0 + z); scene.add(b); });
  const steam = []; for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf4f4f0, transparent: true, opacity: 0.35 })); scene.add(s); steam.push(s); }
  // 숟가락 두 개(손에 붙어 움직임)
  const spoon = () => { const g = new THREE.Group(); K.box(0.06, 0.04, 0.9, 0xcfccc4, 0, 0, 0.45, g); const h = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), K.lam(0xcfccc4)); h.scale.y = 0.4; g.add(h); scene.add(g); return g; };
  // 마주 앉은 두 사람(다리는 바닥 아래로 숨김)
  const A = K.person(scene, { x: -2.9, z: -3.0, rot: -Math.PI / 2, coat: 0x5e5a56, hair: 'bun', scale: 0.95 });
  const B = K.person(scene, { x: 2.9, z: -3.0, rot: Math.PI / 2, coat: 0x34322f, hair: 'short', scale: 0.98 });
  [-2.9, 2.9].forEach(x => { K.box(1.2, 0.15, 1.2, 0x5a5048, x, 1.25, -3.0, scene); K.box(1.1, 1.25, 1.1, 0x4a423a, x, 0.62, -3.0, scene); });
  K.shot(cam, 'side', [0, 3, -3], 12); cam.position.set(0.6, 4.4, 6.5); cam.lookAt(0, 3.5, -3.2);
  return (t, ph) => {
    S.update(ph);
    const u = ph / (Math.PI * 2);
    steam.forEach((s, i) => { const k = (i / steam.length + u) % 1; s.position.set(Math.sin(i * 2 + ph) * 0.3, 3.2 + k * 1.2, -3.0 + Math.cos(i) * 0.25); s.material.opacity = 0.4 * (1 - k); s.scale.setScalar(0.7 + k); });
    const a = K.win(ph, 0.05, 0.45, 0.1), b = K.win(ph, 0.55, 0.95, 0.1);
    A.pose({ bob: -0.55, lean: 0.12 + 0.12 * a, headPitch: 0.25 * a - 0.05, headYaw: 0, armR: { fwd: 0.9 + 0.5 * a, elbow: 1.2 - 0.6 * a }, armL: { fwd: 0.7, elbow: 1.3 } });
    B.pose({ bob: -0.55, lean: 0.12 + 0.12 * b, headPitch: 0.25 * b - 0.05 + 0.08 * Math.max(0, Math.sin(ph * 4)) * a, armL: { fwd: 0.9 + 0.5 * b, elbow: 1.2 - 0.6 * b }, armR: { fwd: 0.7, elbow: 1.3 } });
  };
}
