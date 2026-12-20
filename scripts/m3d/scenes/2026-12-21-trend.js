// 12/21 도안나 트렌드 노트 「트리에 색 대신 빛을 건다」(#투명 오너먼트)
// 새벽 눈 덮인 정원의 전나무를 가지 끝까지 가까이 당긴 구도: 속이 비치는 유리공 세 개가 흔들리며 빛을 받고,
// 장갑 낀 손 하나가 아래에서 작은 유리공을 가지에 걸었다 놓는다. 눈발이 가볍게 날린다.
export const secs = 3;
export const meta = { place: '새벽 눈 덮인 마당 전나무 가지 끝', where: 'outdoor', time: 'dawn', camera: 'close', floor: 'plain', figures: 'hands-only', motion: ['glass-bauble-swing', 'gloved-hand-hang', 'sparkle-twinkle', 'light-snowfall'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'dawn', sun: true });
  K.floor(scene, { style: 'plain', color: '#e8e8e4' });
  const pines = [[-6, -10], [7, -14], [-12, -18], [14, -9]].map(([x, z], i) => K.tree(scene, { x, z, h: 9 + i, kind: 'pine' }));
  // 가까운 가지 몇 개(바늘 무늬 원뿔)
  const branch = (x, y, z, rz, len) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = rz; scene.add(g);
    K.cyl(0.08, 0.14, len, 0x4a443c, 0, 0, 0, g, 6).rotation.z = Math.PI / 2;
    for (let i = 0; i < len * 3; i++) { const n = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.9, 6), K.lam(0x5f6b5a)), 30); n.position.set(-len / 2 + i / 3, 0, 0); n.rotation.z = (i % 2 ? 0.9 : -0.9); n.rotation.x = 0.6; g.add(n);
      const sn = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), K.lam(0xf4f4f0)); sn.position.set(-len / 2 + i / 3, 0.2, 0); g.add(sn); } return g; };
  const B1 = branch(-1.2, 6.3, -1, -0.12, 7), B2 = branch(1.5, 4.4, -2, 0.15, 6), B3 = branch(-2.5, 3.0, -3, 0.05, 5);
  const glass = new THREE.MeshPhongMaterial({ color: 0xf6f6f2, transparent: true, opacity: 0.35, shininess: 90, specular: 0xffffff });
  const bauble = (x, y, z, r) => { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); K.line([[0, 0, 0], [0, -0.7, 0]], g);
    K.cyl(0.12, 0.12, 0.18, 0x444444, 0, -0.75, 0, g, 10); const s = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), glass); s.position.y = -0.85 - r; g.add(s);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 6, 40), K.flat(0x2a2a2a)); ring.position.copy(s.position); g.add(ring);
    const hi = new THREE.Mesh(new THREE.SphereGeometry(r * 0.18, 10, 8), K.flat(0xffffff)); hi.position.set(-r * 0.4, s.position.y + r * 0.45, r * 0.6); g.add(hi); return { g, hi }; };
  const bs = [bauble(-2.8, 6.1, -0.9, 0.75), bauble(0.4, 6.2, -1.1, 0.55), bauble(2.9, 4.6, -1.9, 0.85)];
  // 장갑 낀 손 + 작은 유리공
  const hand = new THREE.Group(); scene.add(hand);
  const sleeve = K.cyl(0.32, 0.38, 3.2, 0x5a5650, 0, -1.6, 0, hand, 12);
  const glove = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), K.lam(0x2e2e2e)), 40); glove.scale.set(1, 1.2, 0.8); hand.add(glove);
  const small = bauble(0, 0, 0, 0.35); small.g.scale.setScalar(0.9);
  const S = K.weather(scene, { kind: 'snow', n: 60, box: [16, 10, 6], z0: 0 });
  const sparks = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), K.flat(0xffffff)); m.position.set(-4 + i * 1.6, 3 + (i % 3) * 1.3, -0.5); scene.add(m); sparks.push(m); }
  cam.position.set(0, 4.6, 7.2); cam.lookAt(0, 4.4, -1.2);
  return (t, ph) => {
    sk.update(ph); S.update(ph); pines.forEach((p, i) => p.update(ph, 0.02, i));
    bs.forEach((b, i) => { b.g.rotation.z = 0.12 * Math.sin(ph * 2 + i * 1.7); b.hi.scale.setScalar(1 + 0.4 * Math.max(0, Math.sin(ph * 2 + i))); });
    B2.rotation.x = 0.05 * Math.sin(ph * 2);
    const up = K.win(ph, 0.1, 0.6, 0.12);
    hand.position.set(0.9, 1.6 + 1.6 * up, 0.6); hand.rotation.z = -0.15;
    const hang = up > 0.95;
    small.g.position.set(0.9, hand.position.y + 0.9, 0.6); small.g.rotation.z = hang ? 0 : 0.1 * Math.sin(ph * 4);
    sparks.forEach((s, i) => { s.scale.setScalar(0.3 + Math.max(0, Math.sin(ph * 3 + i * 1.3)) * 1.3); s.rotation.y = ph + i; });
  };
}
