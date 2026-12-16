// 12/17 금로동 트렌드 '총알여행' — 새벽 활주로. 퇴근 차림의 여행자가 바퀴 가방을 끌고 이륙하는 비행기와 나란히 달린다.
// 활주로 불빛과 흰 선이 뒤로 흐르고, 넥타이와 가방이 들썩이고, 비행기 앞머리가 슬쩍 들린다.
export const secs = 3;
export const meta = { place: '새벽 활주로에서 이륙하는 비행기 옆', where: 'outdoor', time: 'dawn', camera: 'side', floor: 'asphalt', figures: 'solo-side', motion: ['run-cycle', 'suitcase-bounce', 'tie-flutter', 'runway-lights-flow', 'plane-nose-up'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'dawn', clouds: 3, sun: true });
  K.floor(scene, { style: 'plain', color: '#77746f' });
  K.box(120, 0.02, 2.6, 0xb8b3a7, 0, 0.02, 3.6, scene);
  const add = (m, p) => { (p || scene).add(m); return m; };
  // 먼 산
  [[-34, 6, 20], [-6, 4.5, 24], [30, 7, 22]].forEach(([x, h, r]) => { const m = add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), K.lam(0x9a9892))); m.scale.y = h / r; m.position.set(x, -0.5, -55); });
  // 흐르는 흰 선과 유도등
  const dash = []; for (let i = 0; i < 9; i++) dash.push(K.box(2.6, 0.04, 0.4, 0xf6f2e6, 0, 0.05, -2.6, scene));
  const lit = []; for (let i = 0; i < 9; i++) { const g = add(new THREE.Group()); K.cyl(0.16, 0.22, 0.35, 0x33302c, 0, 0.17, 0, g, 12); const b = add(new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), K.flat(0xffffff)), g); b.position.y = 0.45; lit.push(g); }
  // 비행기(+x로 진행)
  const A = add(new THREE.Group()); A.position.set(1.2, 0, -11);
  const PL = add(new THREE.Group(), A); PL.position.set(-5, 3.3, 0);
  const fus = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(1.75, 15, 12, 28), K.lam(0xf1ede2)), 60); fus.rotation.z = Math.PI / 2; fus.position.set(5, 1.1, 0); PL.add(fus);
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(1.77, 15, 12, 28, Math.PI), K.lam(0x77726a)); belly.rotation.z = Math.PI / 2; belly.scale.set(0.45, 1, 1); belly.position.set(5, 0.35, 0); PL.add(belly);
  for (let i = 0; i < 12; i++) { const w = K.box(0.42, 0.56, 0.08, 0x1d1d1d, -1.2 + i * 0.98, 1.6, 1.68, PL); } K.box(0.8, 1.7, 0.08, 0xc9c3b4, 11.2, 1.2, 1.7, PL);
  const ck = K.box(0.85, 0.5, 0.1, 0x161616, 12.95, 1.75, 1.62, PL); ck.rotation.set(0, 0.35, -0.12);
  const tail = new THREE.Shape(); tail.moveTo(0, 0); tail.lineTo(3.2, 0); tail.lineTo(0.5, 4.2); tail.lineTo(-1, 4.2); tail.closePath(); const tm = K.inked(new THREE.Mesh(new THREE.ExtrudeGeometry(tail, { depth: 0.3, bevelEnabled: false }), K.lam(0x34312c))); tm.position.set(-4, 2.5, -0.15); PL.add(tm);
  const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.lineTo(4, 0); wing.lineTo(-0.5, 7); wing.lineTo(-2.2, 7); wing.closePath(); const wm = K.inked(new THREE.Mesh(new THREE.ExtrudeGeometry(wing, { depth: 0.28, bevelEnabled: false }), K.lam(0xb5afa1))); wm.rotation.x = Math.PI / 2 - 0.12; wm.position.set(3.2, 0.5, 1.2); wm.scale.y = 0.62; PL.add(wm);
  const en = K.cyl(0.75, 0.6, 2.2, 0x4b4740, 4.6, -0.35, 3, PL, 22); en.rotation.z = -Math.PI / 2; const fan = K.cyl(0.6, 0.6, 0.06, 0x141414, 5.75, -0.35, 3, PL, 22); fan.rotation.z = Math.PI / 2;
  const gear = [[2.8, 1], [11, 0]].map(([x, z]) => { K.cyl(0.12, 0.12, 2, 0x2a2825, x, -1.4, z, PL, 8); const w = K.cyl(0.62, 0.62, 0.45, 0x1b1a18, x, -2.5, z, PL, 18); w.rotation.x = Math.PI / 2; return w; });
  const bea = add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), K.flat(0xffffff)), PL); bea.position.set(4, 3.05, 0);
  // 달리는 여행자
  const P = K.person(scene, { x: 0.6, z: 2.6, rot: -Math.PI / 2, coat: 0x4b4842, pants: 0x2a2825, hair: 'short', scale: 1.25 });
  P.root.children.slice(0, 4).forEach(m => { m.visible = false; });
  const legs = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(s * 0.24, 1.85, 0); P.root.add(h); const u = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.62, 5, 12), K.lam(0x2a2825)), 60); u.position.y = -0.42; h.add(u); const k = new THREE.Group(); k.position.y = -0.88; h.add(k); const l = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.6, 5, 12), K.lam(0x2a2825)), 60); l.position.y = -0.4; k.add(l); K.box(0.32, 0.2, 0.66, 0xf1ece0, 0, -0.86, -0.14, k); return { h, k }; });
  K.box(0.5, 0.62, 0.06, 0xf4efe2, 0, 1.1, -0.6, P.torso);
  const tie = []; let par = new THREE.Group(); par.position.set(0.12, 1.4, -0.66); P.torso.add(par); for (let i = 0; i < 4; i++) { const b = K.box(0.06, 0.18 + i * 0.05, 0.42, 0x111111, 0, 0, 0.2, par); tie.push(par); const n = new THREE.Group(); n.position.z = 0.4; par.add(n); par = n; }
  // 바퀴 가방
  const bag = add(new THREE.Group()); const body = add(new THREE.Group(), bag); body.position.y = 0.35; body.rotation.z = 0.62;
  K.box(1.15, 2, 1.2, 0xd8d1c1, 0, 1.05, 0, body); [-0.3, 0, 0.3].forEach(x => K.box(0.06, 1.8, 1.24, 0x8c8577, x, 1.05, 0, body)); const st = K.box(0.5, 0.4, 0.04, 0x2a2825, 0.05, 1.35, 0.64, body);
  [-0.4, 0.4].forEach(z => K.box(0.07, 1.35, 0.07, 0x222222, 0, 2.7, z, body)); K.box(0.12, 0.12, 0.95, 0x222222, 0, 3.4, 0, body); const wh = [-0.45, 0.45].map(z => { const w = K.cyl(0.24, 0.24, 0.16, 0x161616, 0, 0, z, body, 14); w.rotation.x = Math.PI / 2; return w; });
  // 속도선
  const sp = [0, 1, 2, 3].map(i => K.box(1.6, 0.05, 0.05, 0x2a2825, 0, 0, 3, scene));
  cam.position.set(1, 3.6, 13.6); cam.lookAt(1, 3.35, 0);
  return (t, ph) => {
    const u = ph / 6.2832, r = ph * 4;
    dash.forEach((d, i) => { d.position.x = -24 + (((i * 6 - u * 24) % 54) + 54) % 54; }); lit.forEach((g, i) => { g.position.set(-24 + (((i * 6 + 3 - u * 24) % 54) + 54) % 54, 0, 5.2); });
    legs.forEach(({ h, k }, i) => { const a = r + i * Math.PI; h.rotation.x = 0.2 + 0.85 * Math.sin(a); k.rotation.x = -0.35 - 0.85 * Math.max(0, Math.cos(a)); });
    P.pose({ lean: -0.28, headPitch: 0.16, headYaw: 0.35 * K.win(ph, 0.35, 0.75, 0.1), bob: 0.02 + 0.17 * Math.abs(Math.cos(r)), armR: { fwd: 0.9 * Math.sin(r), out: 0.1, elbow: 1.5 }, armL: { fwd: -0.95 + 0.05 * Math.sin(r), out: 0.15, elbow: 0.12 } });
    bag.position.set(-3.45, 0.06 + 0.12 * Math.abs(Math.sin(r * 0.5)), 1.75); body.rotation.z = -0.66 + 0.06 * Math.sin(r); wh.forEach(w => { w.rotation.y = -r; });
    tie.forEach((g, i) => { g.rotation.x = (i ? 0 : -0.15) + 0.28 * Math.sin(ph * 4 - i * 0.9); g.rotation.y = i ? 0.06 : 0.35; });
    PL.rotation.z = 0.05 + 0.035 * Math.sin(ph); PL.position.y = 3.45 + 0.1 * Math.sin(ph); bea.visible = Math.sin(ph * 2) > 0; fan.rotation.x = ph * 2;
    sp.forEach((s, i) => { const v = (u * 2 + i * 0.27) % 1; s.position.set(-5.5 - v * 3, 1.4 + i * 0.95, 2.6); s.scale.x = Math.max(0.01, Math.sin(Math.PI * v) * 1.3); });
    sk.update(ph, 2);
  };
}
