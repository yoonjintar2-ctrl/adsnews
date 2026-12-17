// 12/18 도안나 트렌드 '케꾸' — 하얀 케이크가 공사장만 하다. 작은 사람 셋이 올라가 딸기를 굴려 올리고, 짤주머니를 끌어안아 짜고, 초를 일으켜 세운다.
export const secs = 3;
export const meta = { place: '낮 부엌 조리대 위 공사장만 한 하얀 케이크', where: 'indoor', time: 'day', camera: 'high', floor: 'plain', figures: 'tiny-crew', motion: ['strawberry-roll', 'cream-squeeze', 'candle-raise', 'cherry-bounce', 'foreman-direct'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xa9a59c); scene.fog = null;
  const M = (geo, c, x, y, z, p, th = 60) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  const ck = K.canvasTex(512, 512, (g, W, H) => { g.fillStyle = '#bcb7ac'; g.fillRect(0, 0, W, H); g.fillStyle = '#9d978b'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 128, j * 128, 128, 128); }); ck.wrapS = ck.wrapT = THREE.RepeatWrapping; ck.repeat.set(4, 4);
  const tb = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshLambertMaterial({ map: ck })); tb.rotation.x = -Math.PI / 2; tb.rotation.z = 0.3; scene.add(tb);
  // 접시 받침 + 케이크
  M(new THREE.CylinderGeometry(10.4, 10, 0.5, 64), 0x6f685c, 0, 0.3, 0, scene, 40); M(new THREE.CylinderGeometry(8.4, 8.4, 4, 72), [K.flat(0xc9c2b4), K.flat(0xfbf9f3), K.flat(0xfbf9f3)], 0, 2.5, 0, scene, 40);
  const top = 4.5, star = (n, r1, r2) => { const s = new THREE.Shape(); for (let i = 0; i <= n * 2; i++) { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(r, 0); } return s; };
  const dollop = (x, y, z, s, c = 0xfdfcf8, p) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); (p || scene).add(g); [[0.85, 0.3, 0], [0.62, 0.3, 0.28], [0.38, 0.3, 0.55], [0.16, 0.35, 0.83]].forEach(([r, h, yy], i) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(star(8, r, r * 0.78), { depth: h, bevelEnabled: false }), K.lam(c)); m.rotation.x = -Math.PI / 2; m.rotation.z = i * 0.3; m.position.y = yy; g.add(i < 3 ? K.inked(m, 50) : m); }); return g; };
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.2832; dollop(Math.cos(a) * 8.6, 0.55, Math.sin(a) * 8.6, 0.85, i % 2 ? 0xfdfcf8 : 0xb9b1a4); }
  const ring = []; for (let i = 0; i < 18; i++) { const a = 0.95 + i / 22 * 6.2832; ring.push(dollop(Math.cos(a) * 7.3, top, Math.sin(a) * 7.3, 0.95)); }
  // 옆면 리본 무늬
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; const t = M(new THREE.TorusGeometry(1.6, 0.14, 8, 22, Math.PI), 0x8c8375, Math.cos(a) * 8.45, 3.9, Math.sin(a) * 8.45, scene, 0); t.rotation.set(Math.PI, -a + Math.PI / 2, 0, 'YXZ'); }
  // 딸기
  const berry = (p, s) => { const g = new THREE.Group(); p.add(g); g.scale.setScalar(s); const b = M(new THREE.LatheGeometry([[0, -1], [0.35, -0.85], [0.75, -0.2], [0.86, 0.35], [0.6, 0.75], [0, 0.85]].map(a => new THREE.Vector2(...a)), 26), 0x5c544d, 0, 0, 0, g); for (let i = 0; i < 18; i++) { const a = i * 2.4, y = -0.6 + (i % 6) * 0.22, r = y < 0 ? 0.5 + (y + 0.6) * 0.5 : 0.82; M(new THREE.SphereGeometry(0.06, 6, 5), K.flat(0xf3eee0), Math.cos(a) * r, y, Math.sin(a) * r, g, 0); } for (let i = 0; i < 6; i++) { const l = M(new THREE.ConeGeometry(0.2, 0.7, 5), 0xc9cbb8, Math.cos(i * 1.05) * 0.42, 0.88, Math.sin(i * 1.05) * 0.42, g, 0); l.rotation.set(Math.sin(i * 1.05) * 1.4, 0, -Math.cos(i * 1.05) * 1.4); } return g; };
  const B = new THREE.Group(); scene.add(B); const roll = new THREE.Group(); B.add(roll); berry(roll, 1.45);
  [[-2.4, -4.4, 0.4], [0.2, -5.1, -0.3], [2.6, -4.2, 0.7]].forEach(([x, z, r]) => { const g = new THREE.Group(); g.position.set(x, top + 1.1, z); g.rotation.set(Math.PI, r, 0.12); scene.add(g); berry(g, 1.25); });
  // 초(밧줄로 일으켜 세우기)
  const cn = new THREE.Group(); cn.position.set(4.4, top, -1.2); scene.add(cn);
  const ct = K.canvasTex(64, 256, (g, W, H) => { g.fillStyle = '#f7f3e8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#6f675c'; g.lineWidth = 16; for (let i = -2; i < 9; i++) { g.beginPath(); g.moveTo(-10, i * 40 + 40); g.lineTo(W + 10, i * 40); g.stroke(); } });
  const cb = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 5, 20), new THREE.MeshLambertMaterial({ map: ct })); cb.position.y = 2.5; cn.add(K.inked(cb, 40)); M(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), 0x111111, 0, 5.2, 0, cn, 0);
  const rope = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)), new THREE.LineBasicMaterial({ color: 0x111111 })); rope.frustumCulled = false; scene.add(rope);
  // 사람들
  const face0 = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));
  const A = K.person(scene, { x: -4.8, z: 1.2, rot: face0(-4.8, 1.2, 0, 1.2), coat: 0x8d8578, hair: 'cap', scale: 0.95 });
  const C = K.person(scene, { x: 1.2, z: -1.2, rot: face0(1.2, -1.2, 4.4, -1.2), coat: 0x3d3832, hair: 'short', scale: 0.95 });
  const D = K.person(scene, { x: 4.0, z: 4.5, rot: 1.45, coat: 0x9b9283, hair: 'bun', scale: 0.95 });
  [A, C, D].forEach(p => { p.root.position.y = 0; const g = new THREE.Group(); g.position.y = top; scene.add(g); g.add(p.root); p.g = g; });
  // 짤주머니(안은 사람 앞, 주둥이 아래로)
  const bag = new THREE.Group(); scene.add(bag); const bg = M(new THREE.LatheGeometry([[0.16, 0], [0.2, 0.5], [0.85, 2.0], [0.95, 2.7], [0.4, 3.2], [0.3, 3.35], [0.6, 3.8]].map(a => new THREE.Vector2(...a)), 22), new THREE.MeshLambertMaterial({ color: 0xd2c9b8, side: THREE.DoubleSide }), 0, 0, 0, bag, 50); M(new THREE.CylinderGeometry(0.3, 0.14, 0.6, 14), 0x57514a, 0, 0, 0, bag);
  bag.position.set(1.95, top + 1.2, 4.2); const nd = dollop(1.95, top, 4.2, 1.1);
  const ch = M(new THREE.SphereGeometry(0.5, 18, 14), 0x2c2825, 0, 0, 0); const cs = M(new THREE.TorusGeometry(0.7, 0.05, 6, 14, 1.4), 0x222222, 0, 0, 0, ch, 0); cs.position.set(-0.65, 0.5, 0);
  cam.position.set(-1.2, 16.6, 15.4); cam.lookAt(0, 3.3, 0.2);
  return (t, ph) => {
    const go = 0.5 - 0.5 * Math.cos(ph); const bx = -2.7 + go * 1.5; B.position.set(bx, top + 1.15, 1.2); roll.rotation.z = -(bx + 2.7) / 1.2; roll.rotation.x = 1.2;
    A.root.position.x = bx - 2.05; A.pose({ lean: -0.35 + 0.08 * Math.sin(ph * 2), headPitch: 0.1, bob: 0.05 * Math.abs(Math.sin(ph * 4)), armL: { fwd: 1.5 + 0.1 * Math.sin(ph * 2), out: 0.05, elbow: 0.3 }, armR: { fwd: 1.5 - 0.1 * Math.sin(ph * 2), out: 0.05, elbow: 0.3 } });
    const u = K.win(ph, 0.1, 0.8, 0.3); cn.rotation.z = -1.05 + 0.98 * u; const tipx = 4.4 + Math.sin(1.05 - 0.98 * u) * 4.4, tipy = top + Math.cos(1.05 - 0.98 * u) * 4.4;
    C.root.position.x = 1.2 - 0.5 * u; C.pose({ lean: 0.18 + 0.2 * u, armL: { fwd: 1.45, out: -0.1, elbow: 0.5 + 0.4 * Math.abs(Math.sin(ph * 3)) }, armR: { fwd: 1.45, out: -0.1, elbow: 0.9 - 0.4 * Math.abs(Math.sin(ph * 3)) } });
    const rp = rope.geometry.attributes.position; rp.setXYZ(0, C.root.position.x + 1.1, top + 2.9, -1.2); rp.setXYZ(1, tipx, tipy, -1.2); rp.needsUpdate = true;
    const q = K.win(ph, 0.1, 0.6, 0.12); bg.scale.set(1 - 0.16 * q, 1, 1 - 0.1 * q); bag.position.y = top + 1.15 + 0.3 * q; bag.rotation.z = 0.06 * Math.sin(ph); nd.scale.setScalar(0.35 + 0.7 * K.win(ph, 0.2, 0.93, 0.2));
    D.pose({ headPitch: -0.25, headTilt: 0.12 * Math.sin(ph * 2), lean: -0.1 - 0.06 * q, armL: { fwd: 1.5, out: 0.25 - 0.2 * q, elbow: 0.7 }, armR: { fwd: 1.5, out: 0.25 - 0.2 * q, elbow: 0.7 } });
    ch.position.set(-0.9 + 0.5 * Math.sin(ph), top + 0.5 + 1.1 * Math.abs(Math.sin(ph * 2)), -1.6); ch.rotation.z = ph;
  };
}
