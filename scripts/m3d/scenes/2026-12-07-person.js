// 12/07 오늘의 광고인 에드워드 버네이스 — 흐린 오후 옛 강당, 비누 조각 대회 탁자를 바로 위에서 내려다본다.
// 왼쪽 두 손이 조각칼로 비누 덩이를 깎으면 부스러기가 떨어지고, 오른쪽 손은 다 깎은 코끼리 비누를 돌림판 위에서 천천히 돌린다. 리본 상장이 바람에 살짝 들썩.
export const secs = 3;
export const meta = { place: '흐린 오후 옛 강당 비누 조각 대회 탁자', where: 'indoor', time: 'overcast', camera: 'top', floor: 'wood', figures: 'hands-only', motion: ['knife-carve', 'shavings-fall', 'turntable-spin', 'ribbon-flutter'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  scene.background = new THREE.Color(0x8e8c88);
  K.floor(scene, { style: 'wood', color: '#9a8f7e' });
  // 탁자 상판(밝은 천)
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), K.lam(0xdedbd3)); cloth.rotation.x = -Math.PI / 2; cloth.position.y = 0.02; scene.add(cloth);
  // 비누 덩이(깎는 중)
  const soap = new THREE.Group(); soap.position.set(-2.6, 0, 0.6); scene.add(soap);
  K.box(2.2, 0.9, 1.4, 0xf2f1ec, 0, 0.45, 0, soap);
  const notch = K.box(0.7, 0.5, 1.42, 0xc9c6be, 0.75, 0.7, 0, soap);
  // 조각칼 + 두 손(소매)
  const knife = new THREE.Group(); scene.add(knife);
  K.box(1.6, 0.12, 0.18, 0x6a5848, 0, 0, 0, knife); K.box(0.8, 0.05, 0.12, 0xb8b8b4, 1.15, 0, 0, knife);
  const mkHand = (c) => { const g = new THREE.Group(); scene.add(g); const sl = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 2.4, 4, 10), K.lam(c)), 40); sl.rotation.z = Math.PI / 2; sl.position.x = -1.6; g.add(sl);
    const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), K.lam(0xc8c4bc)), 40); hd.scale.set(1.2, 0.7, 1); g.add(hd); return g; };
  const H1 = mkHand(0x5a5a5a), H2 = mkHand(0x5a5a5a), H3 = mkHand(0x8a8680);
  // 부스러기(작은 둥근 조각들)
  const sh = []; for (let i = 0; i < 9; i++) { const m = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.04, 6, 10, 4), K.lam(0xf4f3ee)), 40); scene.add(m); sh.push(m); }
  // 돌림판 + 코끼리 비누
  const tt = K.cyl(1.4, 1.4, 0.15, 0x5a5048, 2.8, 0.08, 0.4, scene, 28);
  const el = new THREE.Group(); el.position.set(2.8, 0.15, 0.4); el.scale.setScalar(1.25); scene.add(el);
  const body = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.75, 18, 12), K.lam(0xf2f1ec)), 40); body.scale.set(1.3, 0.85, 0.9); body.position.y = 0.8; el.add(body);
  const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), K.lam(0xf2f1ec)), 40); hd.position.set(1.0, 1.1, 0); el.add(hd);
  const trunk = K.cyl(0.12, 0.08, 0.8, 0xf2f1ec, 1.4, 0.75, 0, el, 8); trunk.rotation.z = 0.4;
  [-1, 1].forEach(sx => [-1, 1].forEach(sz => K.cyl(0.18, 0.18, 0.5, 0xf2f1ec, sx * 0.5, 0.25, sz * 0.35, el, 8)));
  [-1, 1].forEach(sd => { const ear = new THREE.Mesh(new THREE.CircleGeometry(0.35, 14), K.lam(0xe4e2dc, { side: THREE.DoubleSide })); ear.position.set(0.85, 1.15, sd * 0.42); ear.rotation.y = Math.PI / 2; el.add(ear); });
  // 리본 상장
  const ros = new THREE.Group(); ros.position.set(0.2, 0.06, -2.6); scene.add(ros);
  const disc = K.cyl(0.6, 0.6, 0.08, 0xeeeeea, 0, 0, 0, ros, 20); const inn = K.cyl(0.3, 0.3, 0.1, 0x3a3a3a, 0, 0.02, 0, ros, 16);
  const tails = [-1, 1].map(sd => { const g = new THREE.Group(); g.position.set(sd * 0.2, 0.05, 0.4); ros.add(g); K.box(0.3, 0.03, 1.2, 0x4a4a4a, 0, 0, 0.6, g); return g; });
  // 연필·종이 몇 장
  const pap = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.6), K.lam(0xf6f5f0)); pap.rotation.x = -Math.PI / 2; pap.rotation.z = 0.25; pap.position.set(-4.6, 0.03, -2.3); scene.add(pap);
  const pc = K.box(1.8, 0.1, 0.1, 0x6a6a66, -3.8, 0.1, -1.4); pc.rotation.y = 0.7;
  cam.up.set(0, 0, -1); cam.position.set(0, 11.5, 0.3); cam.lookAt(0, 0, 0.3);
  return (t, ph) => {
    const s = Math.sin(ph * 3);
    knife.position.set(-0.55 + 0.35 * s, 0.95, 0.55); knife.rotation.y = Math.PI + 0.12 * s; knife.rotation.z = 0.2;
    H1.position.set(-0.25 + 0.35 * s, 1.0, 0.6); H1.rotation.y = Math.PI / 2 + 0.5;
    H2.position.set(-3.3, 0.9, -0.55); H2.rotation.y = 0.5;
    sh.forEach((m, i) => { const u = ((ph / 6.2832) * 3 + i / 9) % 1; m.position.set(-1.3 + Math.sin(i * 2.1) * 0.6 + u * 0.4, 0.9 - u * 0.85, 0.3 + Math.cos(i * 1.7) * 0.7); m.rotation.set(u * 6 + i, i, u * 3); m.visible = u < 0.98; });
    el.rotation.y = ph; tt.rotation.y = ph;
    H3.position.set(4.6, 0.5, 1.6); H3.rotation.y = 2.4 + Math.sin(ph) * 0.1;
    tails.forEach((g, i) => { g.rotation.x = 0.1 * Math.sin(ph * 2 + i); g.rotation.y = (i ? 0.25 : -0.25) + 0.08 * Math.sin(ph + i); });
  };
}
