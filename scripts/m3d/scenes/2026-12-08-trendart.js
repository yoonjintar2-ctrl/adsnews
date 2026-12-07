// 12/08 금로동 트렌드 「겨울 딸기, 호텔부터 편의점까지」 — 새벽, 비닐하우스 딸기 고랑. 손 높이 가까이 붙어서 본다.
// 높은 재배대에 매달린 딸기, 장갑 낀 손이 한 알을 살짝 들어 올려 따 가는 순간. 잎이 흔들리고, 비닐 천장 아래 새벽 김이 떠다닌다. 바구니가 살짝 흔들.
export const secs = 3;
export const meta = { place: '새벽 비닐하우스 딸기 고랑 높은 재배대', where: 'indoor', time: 'dawn', camera: 'close', floor: 'plain', figures: 'hands-only', motion: ['hand-pick', 'leaf-sway', 'mist', 'basket-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'dawn' });
  K.floor(scene, { style: 'plain', color: '#a8a49a' });
  // 비닐하우스 아치 골조
  for (let i = 0; i < 7; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(6, 0.06, 6, 40, Math.PI), K.lam(0x444444)); a.position.set(0, 0, 2 - i * 4); scene.add(a); }
  const film = new THREE.Mesh(new THREE.CylinderGeometry(6.02, 6.02, 28, 30, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshLambertMaterial({ color: 0xe6e4de, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })); film.rotation.x = Math.PI / 2; film.rotation.y = Math.PI / 2; film.position.set(0, 0, -11); film.rotation.set(Math.PI / 2, 0, 0); film.rotation.z = Math.PI/2; scene.add(film);
  // 높은 재배대 두 줄
  const beds = [-2.2, 2.2];
  beds.forEach(x => { K.box(1.6, 0.6, 26, 0x5a524a, x, 1.6, -10); [0, -6, -12, -18].forEach(z => { K.box(0.08, 1.3, 0.08, 0x333333, x - 0.7, 0.65, z); K.box(0.08, 1.3, 0.08, 0x333333, x + 0.7, 0.65, z); }); });
  // 잎과 딸기(가까운 쪽 재배대 위주)
  const leaves = [], berries = [];
  const berryGeo = new THREE.SphereGeometry(0.15, 12, 10);
  for (let k = 0; k < 16; k++) beds.forEach((x, s) => {
    const z = 1 - k * 1.5; const g = new THREE.Group(); g.position.set(x, 1.95, z); scene.add(g); leaves.push(g);
    for (let j = 0; j < 3; j++) { const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), K.lam(0x6f7a68)), 30); l.scale.set(1, 0.25, 0.8); l.position.set(Math.cos(j * 2.1) * 0.3, 0.15, Math.sin(j * 2.1) * 0.3); g.add(l); }
    for (let j = 0; j < 2; j++) { const side = x < 0 ? 1 : -1; const b = K.inked(new THREE.Mesh(berryGeo, K.lam(0x4a3a3a)), 30); b.scale.set(1, 1.3, 1); b.position.set(x + side * 0.85, 1.4 - j * 0.15, z + j * 0.4); scene.add(b); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.08, 6), K.lam(0x2f3a2a)); cap.rotation.x = Math.PI; cap.position.set(0, 0.17, 0); b.add(cap); berries.push(b); }
  });
  const target = berries[1]; const home = target.position.clone();
  // 장갑 낀 손(화면 오른쪽에서 들어옴)
  const arm = new THREE.Group(); scene.add(arm);
  const sleeve = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 1.4, 4, 10), K.lam(0x5e5a56)), 40); sleeve.rotation.z = Math.PI / 2; sleeve.position.set(0.95, 0, 0); arm.add(sleeve);
  const glove = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), K.lam(0xd8d6d0)), 40); glove.scale.set(1.2, 0.8, 1); arm.add(glove);
  [0, 1, 2].forEach(i => { const f = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.14, 3, 6), K.lam(0xd8d6d0)), 40); f.rotation.z = Math.PI / 2; f.position.set(-0.22, 0.05 - i * 0.05, 0.03 * i); arm.add(f); });
  // 바구니(재배대 끝에 걸림)
  const bk = new THREE.Group(); bk.position.set(-1.0, 1.3, -1.6); scene.add(bk);
  K.cyl(0.55, 0.42, 0.5, 0x8a7a62, 0, -0.6, 0, bk, 16); K.line([[-0.55, -0.35, 0], [0, 0, 0], [0.55, -0.35, 0]], bk);
  for (let i = 0; i < 4; i++) { const b = K.inked(new THREE.Mesh(berryGeo, K.lam(0x4a3a3a)), 30); b.position.set(Math.cos(i * 1.6) * 0.25, -0.32, Math.sin(i * 1.6) * 0.25); bk.add(b); }
  const mist = K.motes(scene, { n: 30, box: [10, 4, 10], z0: -4, size: 0.1 });
  cam.position.set(0.4, 2.5, 4.4); cam.lookAt(-1.4, 1.5, -1.4);
  return (t, ph) => {
    const reach = K.win(ph, 0.08, 0.92, 0.18), lift = K.win(ph, 0.4, 0.92, 0.12);
    const hx = home.x + 0.25, hy = home.y + 0.05;
    arm.position.set(hx + (1 - reach) * 1.6, hy + 0.5 * lift - (1 - reach) * 0.3, home.z + 0.15);
    arm.rotation.z = -0.25 * lift;
    target.position.set(home.x + 0.12 * lift, home.y + 0.5 * lift, home.z);
    leaves.forEach((g, i) => { g.rotation.z = Math.sin(ph + i * 0.5) * 0.06; });
    bk.rotation.z = Math.sin(ph) * 0.05;
    if (mist && mist.update) mist.update(ph);
    sk.update(ph);
  };
}
