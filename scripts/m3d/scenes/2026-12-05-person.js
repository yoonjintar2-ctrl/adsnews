// 12/05 오늘의 광고인 에드 매케이브 — 맑은 낮 농가 마당, 나무 탁자 위 타자기 앞에 앉은 카피라이터(옆모습)가 한 줄을 치고 종이가 올라온다.
// 발치에선 닭 세 마리가 모이를 쪼고, 뒤에는 각진 상자형 자동차가 서 있다. 바람에 나무가 살랑. 와이드.
export const secs = 3;
export const meta = { place: '맑은 낮 농가 마당 타자기 놓인 나무 탁자', where: 'outdoor', time: 'day', camera: 'wide', floor: 'grass', figures: 'solo-side', motion: ['type-hands', 'paper-rise', 'chicken-peck', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', sun: true, clouds: 3 });
  K.floor(scene, { style: 'grass' });
  // 헛간 (단순한 박공 지붕)
  K.box(9, 5, 5, 0x9c968c, -7, 2.5, -14);
  [-1, 1].forEach(sd => { const r = K.box(9.6, 0.25, 3.4, 0x5a5650, -7, 6.0, -14 + sd * 1.3); r.rotation.x = sd * 0.62; });
  K.box(2, 3.2, 0.2, 0x3a3836, -7, 1.6, -11.4);
  // 울타리
  for (let i = 0; i < 9; i++) K.box(0.18, 1.4, 0.18, 0x6a6258, 3 + i * 1.6, 0.7, -9);
  [0.5, 1.1].forEach(y => K.box(13, 0.12, 0.1, 0x6a6258, 9.4, y, -9));
  // 각진 상자형 자동차(로고 없음)
  const car = K.car(scene, { x: 4.5, z: -11, rot: 0.35, c: 0x6a6a68 });
  const tr = K.tree(scene, { x: -14, z: -8, h: 8, kind: 'round', s: 1.2 });
  const tr2 = K.tree(scene, { x: 15, z: -16, h: 7, kind: 'round' });
  // 탁자 + 타자기
  K.box(3.4, 0.2, 1.8, 0x7a6a58, 0, 2.2, 0); [-1.5, 1.5].forEach(x => [-0.7, 0.7].forEach(z => K.box(0.16, 2.2, 0.16, 0x5a4c3e, x, 1.1, z)));
  const tw = new THREE.Group(); tw.position.set(-0.3, 2.3, 0); scene.add(tw);
  K.box(1.4, 0.35, 1.0, 0x2a2a2a, 0, 0.18, 0, tw); K.box(1.4, 0.3, 0.4, 0x333333, 0, 0.5, 0.25, tw);
  const platen = K.cyl(0.14, 0.14, 1.6, 0x1a1a1a, 0, 0.72, 0.3, tw, 12); platen.rotation.z = Math.PI / 2;
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), K.flat(0xf6f5f0)); paper.position.set(0, 1.2, 0.36); paper.rotation.x = -0.2; tw.add(paper);
  const lineMk = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.05), K.flat(0x222222)); lineMk.position.set(-0.05, -0.3, 0.005); paper.add(lineMk);
  // 의자 + 카피라이터(옆모습)
  K.box(1.1, 0.15, 1.1, 0x5a4c3e, 0, 1.55, 2.1); K.box(1.1, 1.4, 0.12, 0x5a4c3e, 0, 2.3, 2.65);
  const P = K.person(scene, { x: 0, z: 1.9, rot: 0, coat: 0xd8d6d0, pants: 0x3a3a3a, hair: 'short', hairC: 0x8a8884 });
  P.root.position.y = -0.3; [0, 1, 2, 3].forEach(i => { P.root.children[i].visible = false; });
  // 닭 세 마리
  const hens = [[-3, 2.5, 0.6], [-4.4, 1.2, -0.4], [2.6, -2.8, 2.2]].map(([x, z, r], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
    const bd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), K.lam(i === 1 ? 0x8a8680 : 0xefeee8)), 40); bd.scale.set(1.2, 0.9, 0.9); bd.position.y = 0.75; g.add(bd);
    const tail = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 8), K.lam(i === 1 ? 0x6a6660 : 0xe2e0da)), 40); tail.position.set(-0.6, 1.0, 0); tail.rotation.z = 0.7; g.add(tail);
    [-0.12, 0.12].forEach(zz => K.cyl(0.03, 0.03, 0.4, 0xc8b070, 0, 0.2, zz, g, 5));
    const hd = new THREE.Group(); hd.position.set(0.5, 1.05, 0); g.add(hd);
    const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), K.lam(i === 1 ? 0x8a8680 : 0xefeee8)), 40); h.position.set(0.12, 0.2, 0); hd.add(h);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 6), K.lam(0xc8a050)); beak.rotation.z = -Math.PI / 2; beak.position.set(0.42, 0.18, 0); hd.add(beak);
    const comb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.05), K.lam(0x3a3a3a)); comb.position.set(0.12, 0.45, 0); hd.add(comb);
    const ey = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), K.flat(0x111111)); ey.position.set(0.26, 0.26, 0.15); hd.add(ey);
    return { hd, i };
  });
  // 바닥 모이
  for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.05, 5), K.flat(0x5a554c)); d.rotation.x = -Math.PI / 2; d.position.set(-3.8 + Math.sin(i * 7.1) * 1.6, 0.02, 1.4 + Math.cos(i * 3.3) * 1.2); scene.add(d); }
  cam.position.set(6.5, 3.8, 8.5); cam.lookAt(-1.2, 2.4, -2.5);
  return (t, ph) => {
    const k1 = Math.max(0, Math.sin(ph * 6)), k2 = Math.max(0, Math.sin(ph * 6 + 1.6));
    const ret = K.win(ph, 0.78, 0.9, 0.04);
    P.pose({ lean: 0.18, headPitch: 0.35 - 0.25 * ret, headYaw: 0.05, armL: { fwd: 1.1 + 0.15 * k1, elbow: 0.7 - 0.25 * k1 }, armR: { fwd: 1.1 + 0.15 * k2 + 0.4 * ret, elbow: 0.7 - 0.25 * k2, out: 0.25 * ret } });
    const u = ((ph / 6.2832) % 1);
    paper.position.y = 1.0 + 0.35 * Math.min(1, u / 0.78) - 0.35 * K.win(ph, 0.9, 1.0, 0.03);
    lineMk.scale.x = Math.min(1, u / 0.75) + 0.001; lineMk.position.x = -0.35 + 0.3 * lineMk.scale.x;
    hens.forEach(({ hd, i }) => { const pk = Math.max(0, Math.sin(ph * 2 * (i + 1) + i * 2)); hd.rotation.z = -1.0 * pk; hd.position.y = 1.05 - 0.35 * pk; });
    tr.update(ph, 0.05); tr2.update(ph, 0.04, 1); sk.update(ph);
  };
}
