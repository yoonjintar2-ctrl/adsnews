// 12/17 광고인 김도향(CM송 작곡가) — 해 질 녘 산동네 옥상. 평상 위 커다란 라디오에서 노래가 흘러나오고,
// 빨랫줄 이불이 부풀고, 아이가 두 팔로 지휘하며 따라 부른다. 음표가 라디오에서 아이 쪽으로 떠오른다. (실존 인물은 그리지 않는다)
export const secs = 3;
export const meta = { place: '해 질 녘 산동네 옥상 평상 위 커다란 라디오', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'plain', figures: 'solo-front', motion: ['laundry-billow', 'speaker-pulse', 'dial-sweep', 'child-conduct', 'notes-rise'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#a8a39a' });
  const sph = (r, c, x, y, z, p, ink = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), K.lam(c)); m.position.set(x, y, z); (p || scene).add(ink ? K.inked(m, 60) : m); return m; };
  // 옥상 난간과 그 너머 층층이 낮은 지붕들
  K.box(40, 1.1, 0.4, 0x8d8880, 0, 0.55, -5, scene);
  const gable = (x, y, z, w, c) => { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); K.box(w, 2.2, 3, 0xbdb7aa, 0, 0, 0, g); const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.4, 0); s.lineTo(0, 1.7); s.lineTo(w / 2 + 0.4, 0); s.closePath(); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 3.4, bevelEnabled: false }), K.lam(c)); r.position.set(0, 1.1, -1.7); g.add(K.inked(r)); K.box(0.8, 0.8, 0.1, 0xf6edd2, -w / 5, 0.1, 1.55, g); };
  [[-19, 1.6, -14, 5.5, 0x5c564d], [-12.5, 2.6, -17, 5, 0x77705f], [-6, 2, -15, 5.2, 0x4d4841], [0.6, 3.1, -19, 5.4, 0x6c6558], [7, 2.1, -15, 5, 0x595348], [13.5, 3, -18, 5.6, 0x7a7363], [20, 1.9, -15, 5.2, 0x4d4841], [-9, 5.6, -25, 6, 0x666054], [3, 6.2, -27, 6, 0x57514a], [14, 5.8, -26, 6, 0x6d6759]].forEach(a => gable(...a));
  // 평상
  K.box(6.2, 0.28, 3.2, 0x7b6c55, -2.6, 0.95, 1.2, scene); for (let i = 0; i < 6; i++) K.box(0.05, 0.02, 3.2, 0x3c342a, -5 + i * 0.95, 1.1, 1.2, scene);
  [[-5.3, 0], [0.1, 0], [-5.3, 2.5], [0.1, 2.5]].forEach(([x, z]) => K.box(0.3, 0.85, 0.3, 0x54493a, x, 0.42, z, scene));
  // 라디오
  const rd = new THREE.Group(); rd.position.set(-2.7, 2.5, 1.2); rd.rotation.y = 0.16; scene.add(rd);
  K.box(4.6, 2.7, 1.3, 0x3a3631, 0, 0, 0, rd); K.box(4.25, 2.35, 0.1, 0xd9d1bf, 0, 0, 0.68, rd);
  const cone = K.cyl(0.92, 0.92, 0.12, 0x2c2925, -1.05, -0.05, 0.76, rd, 30); cone.rotation.x = Math.PI / 2;
  const rings = [0.72, 0.5, 0.28].map((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 8, 30), K.flat(0xc9c0ac)); m.position.set(-1.05, -0.05, 0.85 + i * 0.03); rd.add(m); return m; });
  K.box(1.9, 0.6, 0.06, 0xf7f1e0, 1.05, 0.65, 0.75, rd); for (let i = 0; i < 9; i++) K.box(0.03, i % 2 ? 0.16 : 0.28, 0.02, 0x222222, 0.25 + i * 0.2, 0.72, 0.79, rd);
  const needle = K.box(0.07, 0.56, 0.04, 0x111111, 1.05, 0.65, 0.82, rd);
  const knobs = [0.55, 1.5].map(x => { const k = new THREE.Group(); k.position.set(x, -0.4, 0.82); rd.add(k); const c = K.cyl(0.36, 0.4, 0.26, 0x55504a, 0, 0, 0, k, 20); c.rotation.x = Math.PI / 2; K.box(0.07, 0.3, 0.04, 0xf0e8d6, 0, 0.16, 0.15, k); return k; });
  const ant = K.cyl(0.04, 0.05, 3, 0x2b2b2b, 2.5, 2.6, -0.2, rd, 8); ant.rotation.z = -0.35; K.box(2, 0.16, 0.3, 0x24211e, 0, 1.72, 0, rd); K.box(0.16, 0.4, 0.3, 0x24211e, -0.95, 1.52, 0, rd); K.box(0.16, 0.4, 0.3, 0x24211e, 0.95, 1.52, 0, rd);
  // 빨랫줄
  K.cyl(0.1, 0.12, 6.4, 0x4a4239, -9, 3.2, -2.6, scene, 8); K.cyl(0.1, 0.12, 6.4, 0x4a4239, 9, 3.2, -2.6, scene, 8);
  K.line([[-9, 6.2, -2.6], [-3, 5.95, -2.6], [3, 5.95, -2.6], [9, 6.2, -2.6]], scene);
  const cloth = (x, w, h, stripe) => { const t = K.canvasTex(128, 128, (g, W, H) => { g.fillStyle = '#f3eee1'; g.fillRect(0, 0, W, H); g.fillStyle = '#6b655b'; if (stripe === 1) for (let i = 8; i < W; i += 32) g.fillRect(i, 0, 12, H); if (stripe === 2) { g.fillRect(0, 0, W, 22); g.fillRect(0, H - 22, W, 22); } });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 10, 8), new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide })); m.position.set(x, 5.95 - h / 2, -2.6); scene.add(m); const base = m.geometry.attributes.position.array.slice(); return { m, base, h, x }; };
  const cl = [cloth(-6.4, 2.6, 2.9, 1), cloth(1.9, 2.4, 2.4, 2), cloth(6.6, 3, 3.1, 1)];
  // 아이
  const P = K.person(scene, { x: 3.7, z: 1.4, rot: Math.PI - 0.35, coat: 0xe4dccb, pants: 0x3a3630, hair: 'short', scale: 0.9 });
  [-0.32, 0.32].forEach(x => { const s = K.box(0.13, 1.25, 0.06, 0x3a3630, x, 0.85, -0.6, P.torso); s.rotation.x = 0.08; }); K.cyl(0.63, 0.5, 0.55, 0x3a3630, 0, 0.05, 0, P.torso, 24); P.headG.scale.setScalar(1.4);
  const mouth = sph(0.1, 0x111111, 0, 0.12, -0.36, P.headG, 0);
  // 음표
  const notes = [0, 1, 2, 3, 4].map(i => { const g = new THREE.Group(); scene.add(g); const b = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), K.flat(0x111111)); b.scale.set(1.25, 0.85, 0.6); g.add(b); const st = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.05, 0.07), K.flat(0x111111)); st.position.set(0.26, 0.5, 0); g.add(st); const fl = new THREE.Mesh(new THREE.BoxGeometry(i % 2 ? 0.8 : 0.42, 0.16, 0.07), K.flat(0x111111)); fl.position.set(i % 2 ? 0.62 : 0.42, 0.98, 0); fl.rotation.z = i % 2 ? 0 : -0.6; g.add(fl); if (i % 2) { const b2 = b.clone(); b2.position.set(0.74, 0, 0); g.add(b2); const s2 = st.clone(); s2.position.x = 1; g.add(s2); } return g; });
  cam.position.set(0.4, 1.25, 10.6); cam.lookAt(0.3, 3.45, 0);
  return (t, ph) => {
    const b = Math.sin(ph * 4);
    rings.forEach((r, i) => r.scale.setScalar(1 + 0.09 * Math.sin(ph * 4 + i * 0.9))); rd.position.y = 2.46 + 0.04 * Math.abs(b); rd.rotation.z = 0.012 * Math.sin(ph * 2);
    needle.position.x = 1.05 + 0.6 * Math.sin(ph); knobs[0].rotation.z = 0.9 * Math.sin(ph); knobs[1].rotation.z = -0.5 * Math.sin(ph + 1); ant.rotation.z = -0.35 + 0.02 * b;
    cl.forEach(({ m, base, h }, k) => { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const d = (h / 2 - base[i * 3 + 1]) / h; p.setZ(i, d * (0.35 + 0.5 * Math.sin(ph + k + base[i * 3] * 0.9 + d * 2))); p.setX(i, base[i * 3] + d * 0.22 * Math.sin(ph + k)); } p.needsUpdate = true; m.geometry.computeVertexNormals(); });
    P.pose({ headYaw: 0.35 + 0.15 * Math.sin(ph), headTilt: 0.16 * Math.sin(ph * 2), headPitch: 0.12, torsoYaw: 0.12 * Math.sin(ph), bob: 0.1 * Math.abs(Math.sin(ph * 2)), armL: { fwd: 1.9 + 0.5 * Math.sin(ph * 2), out: 0.5 + 0.25 * Math.cos(ph * 2), elbow: 0.6 }, armR: { fwd: 1.9 - 0.5 * Math.sin(ph * 2), out: 0.5 + 0.25 * Math.cos(ph * 2), elbow: 0.6 } });
    mouth.scale.set(1, 0.5 + 0.9 * Math.abs(Math.sin(ph * 2)), 0.6);
    notes.forEach((g, i) => { const u = (ph / 6.2832 + i / 5) % 1; g.position.set(-2.6 + u * 5.2, 4.2 + 1.9 * Math.sin(u * 3.0) + 0.12 * Math.sin(ph * 2 + i), 2.2 - u); g.rotation.z = 0.25 * Math.sin(ph * 2 + i * 1.7); g.scale.setScalar(Math.max(0.001, 0.85 * Math.min(1, Math.sin(Math.PI * u) * 2))); });
    sk.update(ph, 1);
  };
}
