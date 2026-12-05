// 12/06 금로동 트렌드 「인형이 된 아이돌, 팝업에 줄 선다」(아이돌 캐릭터) — 흐린 낮, 보행자 거리 한가운데 캐릭터 팝업 부스와 S자로 꺾인 긴 줄을 높은 곳에서 내려다본다.
// 부스 지붕 위 거대한 둥근 캐릭터 인형(지어낸 새싹 머리 방울)이 둥실둥실 고개를 갸웃하고, 줄 선 사람들이 까치발로 들썩, 맨 앞 사람은 위를 가리킨다. 깃발이 펄럭.
export const secs = 3;
export const meta = { place: '흐린 낮 보행자 거리 캐릭터 팝업 부스 앞 S자 줄', where: 'outdoor', time: 'overcast', camera: 'high', floor: 'plain', figures: 'crowd', motion: ['balloon-bob', 'tiptoe-hop', 'point-up', 'flag-wave', 'ear-wiggle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'overcast', clouds: 3 });
  K.floor(scene, { style: 'plain', color: '#b4b2ac' });
  // 보도 블록 줄(옅게)
  // 부스
  K.box(7, 4, 4, 0x8a8680, 0, 2, -6); K.box(5.6, 2.2, 0.1, 0xe8e6e0, 0, 2.2, -3.94); K.box(7.6, 0.5, 4.6, 0x3a3a3a, 0, 4.25, -6); K.box(5, 0.5, 0.12, 0x3a3a3a, 0, 1.2, -3.88);
  // 지붕 위 거대 캐릭터(지어낸 새싹 머리 방울)
  const ch = new THREE.Group(); ch.position.set(0, 7.2, -6); scene.add(ch);
  const bd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(2.4, 26, 18), K.lam(0xf0efea)), 40); bd.scale.y = 0.9; ch.add(bd);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 12), K.lam(0x9a9890)); belly.scale.set(1, 0.6, 0.5); belly.position.set(0, -1.1, 1.6); ch.add(belly);
  [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), K.flat(0x111111)); e.position.set(sd * 0.8, 0.3, 2.2); ch.add(e);
    const bl = new THREE.Mesh(new THREE.CircleGeometry(0.28, 14), K.flat(0x8a8a86)); bl.position.set(sd * 1.35, -0.2, 2.05); bl.rotation.y = sd * 0.5; ch.add(bl); });
  [-1, 1].forEach(sd => { const re = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), K.lam(0x9a9890)), 40); re.position.set(sd * 1.7, 1.6, 0); ch.add(re); });
  const ears = [-1, 1].map(sd => { const g = new THREE.Group(); g.position.set(0, 2.15, 0); ch.add(g); const e = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), K.lam(0x6a6a66)), 40); e.scale.set(1.4, 0.3, 0.7); e.position.set(sd * 0.6, 0.55, 0); e.rotation.z = sd * 0.5; g.add(e); K.cyl(0.06, 0.06, 0.6, 0x4a4a46, 0, 0.3, 0, g, 6); return { g, sd }; });
  // 깃발 기둥 둘
  const flags = [-6, 6].map((x, i) => { K.cyl(0.08, 0.08, 7, 0x333333, x, 3.5, -4, scene, 8); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4, 8, 1), new THREE.MeshLambertMaterial({ color: i ? 0x6a6a6a : 0x9a9a96, side: THREE.DoubleSide })); f.position.set(x + 0.85, 5.6, -4); scene.add(f); return f; });
  // 차단봉 + 줄
  const posts = [[-4, -2], [4, -2], [4, 1.5], [-4, 1.5], [-4, 5], [4, 5]];
  posts.forEach(([x, z]) => { K.cyl(0.08, 0.08, 1.1, 0x222222, x, 0.55, z, scene, 8); K.cyl(0.3, 0.3, 0.06, 0x222222, x, 0.03, z, scene, 12); });
  for (let i = 0; i < posts.length - 1; i++) K.line([[posts[i][0], 1.0, posts[i][1]], [posts[i + 1][0], 1.0, posts[i + 1][1]]], scene);
  // 줄 선 사람들(S자)
  const spots = [[-2.6, -3.0, 0], [0, -3.0, 0], [2.6, -3.0, 0], [5.2, -0.3, 1.57], [2.6, 0.3, 3.14], [0, 0.3, 3.14], [-2.6, 0.3, 3.14], [-5.2, 3.2, 1.57], [-2.6, 3.8, 0], [0.2, 3.8, 0], [2.8, 3.8, 0]];
  const coats = [0x4a4a4a, 0x8a8682, 0x5e5a56, 0xb0aca6, 0x3a3a3a, 0x7a7672];
  const hairs = ['long', 'short', 'bun', 'cap', 'short', 'long'];
  const ppl = spots.map(([x, z, r], i) => ({ P: K.person(scene, { x, z, rot: r === 3.14 ? 3.14 : r === 1.57 ? (z < 0 ? -1.57 : 1.57) : 0, coat: coats[i % 6], hair: hairs[i % 6], scale: 0.62, backpack: i % 4 === 2 }), i }));
  cam.position.set(7, 12.5, 12.5); cam.lookAt(0, 3.4, -2);
  return (t, ph) => {
    ch.position.y = 7.2 + Math.sin(ph) * 0.35; ch.rotation.z = Math.sin(ph) * 0.08; ch.rotation.y = Math.sin(ph * 2) * 0.12;
    ears.forEach(({ g, sd }) => { g.rotation.z = -sd * (0.15 + 0.2 * Math.max(0, Math.sin(ph * 2 + sd))); });
    flags.forEach((f, i) => { const p = f.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k) + 0.8; p.setZ(k, Math.sin(ph * 2 + x * 2.5 + i) * 0.22 * x); } p.needsUpdate = true; });
    ppl.forEach(({ P, i }) => {
      const hop = Math.max(0, Math.sin(ph * 2 + i * 1.3));
      if (i === 0) { const pt = K.win(ph, 0.1, 0.8, 0.1); P.pose({ headPitch: -0.5 * pt - 0.1, armR: { fwd: 0.4 + 2.2 * pt, point: pt > 0.3 }, armL: { fwd: 0.1 }, bob: 0.1 * hop }); return; }
      if (i === 1) { P.pose({ headYaw: 0.9 * K.win(ph, 0.2, 0.7, 0.1), headPitch: -0.4, armL: { fwd: 0.9, elbow: 2.2 }, armR: { fwd: 0.9, elbow: 2.2 } }); return; }
      P.pose({ bob: (i % 3 === 0 ? 0.25 : 0.08) * hop, headPitch: -0.3, headYaw: Math.sin(ph + i) * 0.3, armL: { fwd: 0.1 }, armR: { fwd: i % 5 === 0 ? 1.0 : 0.1, elbow: i % 5 === 0 ? 1.8 : 0 } });
    });
    sk.update(ph);
  };
}
