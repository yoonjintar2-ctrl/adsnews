// 12/13 금로동 트렌드 '붉은 양'(2027 정미년 새해 한정판) — 새벽, 눈 덮인 산비탈 목장. 땅에 가까운 낮은 카메라.
// 흰 양들 사이 리본을 단 짙은 양 한 마리가 앞에 서 있고, 양들이 고개를 숙였다 들며 풀을 뜯고, 리본 끝이 바람에 날리고, 눈이 내리고, 먼 해가 떠오르며 빛이 번진다.
export const secs = 3;
export const meta = { place: '새벽 눈 덮인 산비탈 목장 울타리 앞 양 떼', where: 'outdoor', time: 'dawn', camera: 'low', floor: 'plain', figures: 'none', motion: ['sheep-graze', 'ribbon-flutter', 'snowfall', 'sun-glow', 'ear-flick'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'dawn', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#e6e5df' });
  // 먼 산비탈(완만한 언덕 둘)
  [[-18, -40, 22, 0xb7b6b0], [16, -46, 26, 0xa9a8a2]].forEach(([x, z, r, c]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(c)); m.scale.y = 0.35; m.position.set(x, 0, z); scene.add(K.inked(m, 50)); });
  // 떠오르는 해(언덕 사이) + 번지는 빛 고리
  const sun = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), K.flat(0xfaf8ef)); sun.position.set(-3, 10, -60); scene.add(sun);
  const glow = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.2, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); glow.position.copy(sun.position); scene.add(glow);
  // 나무 울타리
  for (let i = -7; i <= 7; i++) K.box(0.25, 1.8, 0.25, 0x4a443c, i * 2.4, 0.9, -9, scene);
  [0.7, 1.4].forEach(y => K.box(34, 0.14, 0.1, 0x4a443c, 0, y, -9, scene));
  K.tree(scene, { x: 12, z: -14, h: 8, kind: 'pine', s: 1.1 }); K.tree(scene, { x: -14, z: -16, h: 7, kind: 'pine', s: 1 });
  // 양 만들기
  const sheep = ({ x, z, rot = 0, s = 1, dark = false }) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(s); scene.add(g);
    const wool = dark ? 0x3b3936 : 0xf3f2ee;
    [[0, 1.3, 0, 0.95], [0.6, 1.4, 0.4, 0.7], [-0.6, 1.4, 0.4, 0.7], [0.5, 1.35, -0.5, 0.7], [-0.5, 1.35, -0.5, 0.7], [0, 1.85, 0, 0.6], [0, 1.3, 0.9, 0.6], [0, 1.3, -0.9, 0.6]]
      .forEach(([a, b, c, r]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), K.lam(wool)); m.position.set(a, b, c); g.add(K.inked(m, 30)); });
    [[-0.4, -0.6], [0.4, -0.6], [-0.4, 0.6], [0.4, 0.6]].forEach(([a, c]) => K.cyl(0.12, 0.1, 1.0, 0x1e1e1e, a, 0.5, c, g, 8));
    const neck = new THREE.Group(); neck.position.set(0, 1.5, -1.1); g.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), K.lam(0x1f1f1f)); head.scale.set(0.8, 0.9, 1.3); head.position.set(0, 0, -0.35); neck.add(K.inked(head, 40));
    const ears = [-1, 1].map(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), K.lam(0x1f1f1f)); e.scale.set(1.6, 0.5, 0.7); e.position.set(sd * 0.45, 0.15, -0.2); neck.add(e); return e; });
    return { g, neck, ears };
  };
  const flock = [
    sheep({ x: -6.5, z: -3, rot: -1.3, s: 0.9 }), sheep({ x: -3, z: -6, rot: 1.5, s: 0.85 }),
    sheep({ x: 5, z: -4.5, rot: 1.6, s: 0.9 }), sheep({ x: 8.5, z: -1.5, rot: -1.7, s: 0.95 }), sheep({ x: 1.5, z: -7.5, rot: -1.2, s: 0.8 })];
  const red = sheep({ x: 0.5, z: 2.2, rot: 1.15, s: 1.2, dark: true });
  // 짙은 양 목의 리본(흰 리본 + 늘어진 끈 둘)
  const bow = new THREE.Group(); bow.position.set(0, 0.35, -0.1); red.neck.add(bow);
  [-1, 1].forEach(sd => { const l = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 4), K.lam(0xf4f2ea)); l.rotation.z = sd * Math.PI / 2; l.position.x = sd * 0.28; bow.add(K.inked(l, 20)); });
  const tails = [-1, 1].map(sd => { const tg = new THREE.Group(); tg.position.set(sd * 0.12, -0.05, 0); bow.add(tg); const tl = K.box(0.12, 0.6, 0.03, 0xf4f2ea, 0, -0.3, 0, tg); return tg; });
  // 앞쪽 눈밭 소품: 건초 더미, 리본 묶은 선물 상자, 발자국
  const hay = K.cyl(1.1, 1.1, 1.6, 0x9c927c, 5.6, 1.1, 2.5, scene, 20); hay.rotation.z = Math.PI / 2;
  const gift = new THREE.Group(); gift.position.set(-3.8, 0, 4.2); gift.rotation.y = 0.5; scene.add(gift);
  K.box(1.3, 1.0, 1.3, 0xd8d5cd, 0, 0.5, 0, gift); K.box(1.34, 1.04, 0.22, 0x2a2a2a, 0, 0.5, 0, gift); K.box(0.22, 1.04, 1.34, 0x2a2a2a, 0, 0.5, 0, gift);
  const gbow = new THREE.Group(); gbow.position.y = 1.08; gift.add(gbow);
  [-1, 1].forEach(sd => { const l = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 12), K.lam(0x2a2a2a)); l.position.x = sd * 0.2; l.rotation.y = Math.PI / 2; gbow.add(l); });
  for (let i = 0; i < 7; i++) K.box(0.35, 0.02, 0.2, 0xbdbcb6, -1.2 + (i % 2) * 0.6 + i * 0.2, 0.01, 8.5 - i * 1.1, scene);
  const snow = K.weather(scene, { kind: 'snow', n: 110, box: [36, 14, 20], z0: -2 });
  cam.position.set(-1.5, 1.1, 11.5); cam.lookAt(0.5, 2.9, -4);
  return (t, ph) => {
    flock.forEach((sh, i) => { const gz = K.win(ph, (i * 0.19) % 1, ((i * 0.19) % 1) + 0.35, 0.08); sh.neck.rotation.x = -0.9 * gz + 0.05 * Math.sin(ph + i);
      sh.ears.forEach((e, k) => e.rotation.z = 0.25 * Math.sin(ph * 3 + i + k)); });
    red.neck.rotation.x = 0.1 * Math.sin(ph); red.neck.rotation.y = 0.25 * Math.sin(ph + 0.8);
    red.ears.forEach((e, k) => e.rotation.z = 0.35 * K.win(ph, 0.4 + k * 0.1, 0.48 + k * 0.1, 0.03));
    tails.forEach((tg, k) => { tg.rotation.z = (k ? 1 : -1) * (0.2 + 0.2 * Math.sin(ph * 3 + k)); tg.rotation.x = 0.3 * Math.sin(ph * 2 + k); });
    glow.scale.setScalar(1 + 0.12 * Math.sin(ph)); glow.material.opacity = 0.35 + 0.2 * Math.sin(ph);
    gbow.rotation.z = 0.15 * Math.sin(ph * 2);
    snow.update(ph); sk.update(ph, 2);
  };
}
