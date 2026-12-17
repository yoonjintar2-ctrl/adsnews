// 12/18 금로동 트렌드 '라이팅힙' — 해 질 녘 호숫가 나무 잔교 끝. 걸터앉은 사람이 무릎 위 공책에 문장을 옮겨 적고,
// 다 쓴 종이는 종이배가 되어 물결을 타고 나간다. 낚싯대 대신 펜이다.
export const secs = 3;
export const meta = { place: '해 질 녘 호숫가 나무 잔교 끝 공책과 종이배', where: 'outdoor', time: 'sunset', camera: 'side', floor: 'water', figures: 'solo-seated', motion: ['pen-stroke', 'paper-boat-drift', 'water-ring', 'legs-swing', 'cattail-sway', 'heron-dip'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset' });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.95; const key = scene.children.find(o => o.isDirectionalLight); if (key) { key.position.set(8, 9, 12); key.intensity = 1.1; }
  const M = (geo, c, x, y, z, p, th = 60) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  // 물, 해, 먼 산
  const wt = M(new THREE.PlaneGeometry(240, 120), K.flat(0xb9b3a4), 0, 0, -20, scene, 0); wt.rotation.x = -Math.PI / 2;
  M(new THREE.CircleGeometry(5, 48), K.flat(0xfdf9ea), 13, 5.2, -70, scene, 0);
  const hill = (pts, c, z) => { const s = new THREE.Shape(); s.moveTo(-60, -2); pts.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(60, -2); M(new THREE.ShapeGeometry(s), K.flat(c), 0, 0, z, scene, 0); };
  hill([[-60, 9], [-42, 14], [-30, 8], [-18, 12], [-4, 5], [10, 3], [26, 7], [44, 12], [60, 8]], 0x8d867a, -66); hill([[-60, 5], [-45, 6.5], [-28, 3.5], [-12, 4.6], [4, 1.2], [20, 1.5], [38, 4.6], [60, 6]], 0x5e5850, -60);
  const gl = []; for (let i = 0; i < 12; i++) gl.push(M(new THREE.PlaneGeometry(6.5 - i * 0.35, 0.16), K.flat(0xfdf9ea), 13 - i * 0.55, 0.03 , -54 + i * 4.2, scene, 0)); gl.forEach(g => { g.rotation.x = -Math.PI / 2; g.scale.y = 3; });
  // 잔교
  for (let i = 0; i < 13; i++) K.box(0.92, 0.2, 3.6, i % 2 ? 0x9a8a72 : 0x87775f, -12.4 + i, 2.0, 0, scene);
  K.box(13, 0.3, 0.25, 0x5b4d3b, -6, 1.75, 1.5, scene); [[-10, 1.5], [-5.2, 1.5], [-0.3, 1.5], [-0.3, -1.5], [-5.2, -1.5]].forEach(([x, z]) => K.cyl(0.22, 0.26, 3.4, 0x4d4132, x, 1.0, z, scene, 12)); K.cyl(0.26, 0.26, 1.1, 0x4d4132, -0.3, 2.6, -1.5, scene, 12);
  // 사람: 다리를 떼고 걸터앉은 다리로
  const P = K.person(scene, { x: -0.6, z: 0.2, rot: -Math.PI / 2, coat: 0xe3dccd, pants: 0x3b352e, hair: 'long', hairC: 0x2a2521, scale: 1.25 });
  P.root.children.filter(o => o !== P.torso).forEach(o => { o.visible = false; });
  const seat = 0.35; const legs = [-0.24, 0.24].map(sx => { const th = M(new THREE.CapsuleGeometry(0.23, 0.95, 6, 12), 0x3b352e, sx, seat + 0.02, -0.6, P.root); th.rotation.x = Math.PI / 2; const k = new THREE.Group(); k.position.set(sx, seat, -1.2); P.root.add(k); M(new THREE.CapsuleGeometry(0.19, 0.95, 6, 12), 0x3b352e, 0, -0.6, 0, k); const s = M(new THREE.SphereGeometry(0.24, 14, 10), 0x1d1a17, 0, -1.25, -0.14, k); s.scale.set(0.85, 0.65, 1.5); return k; });
  const sc = M(new THREE.TorusGeometry(0.36, 0.17, 12, 24), 0x5f574c, 0, 1.52, 0, P.torso, 0); sc.rotation.x = Math.PI / 2; const st = M(new THREE.BoxGeometry(0.3, 1.1, 0.08), 0x5f574c, 0.2, 1.0, 0.64, P.torso); 
  // 공책과 펜(옆에서 읽히게 크게)
  const nb = new THREE.Group(); nb.position.set(0.98, 2.62, 0.35); nb.rotation.z = 0.2; nb.scale.setScalar(1.3); scene.add(nb);
  const pg = K.canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, W, H); g.strokeStyle = '#4a443c'; g.lineWidth = 7; for (let i = 0; i < 5; i++) { g.beginPath(); for (let x = 25; x < (i === 4 ? 120 : 230); x += 4) g.lineTo(x, 40 + i * 42 + Math.sin(x * 0.35) * 8); g.stroke(); } });
  K.box(1.3, 0.12, 1.9, 0x3a332b, 0, 0, 0, nb); const p1 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.8), new THREE.MeshBasicMaterial({ map: pg })); p1.rotation.x = -Math.PI / 2; p1.position.y = 0.08; nb.add(p1);
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.75, 8, 1), new THREE.MeshLambertMaterial({ color: 0xfbf8ee, side: THREE.DoubleSide })); fp.geometry.rotateX(-Math.PI / 2); fp.geometry.translate(-0.57, 0, 0); fp.position.set(0.6, 0.1, 0); nb.add(fp);
  const pen = new THREE.Group(); scene.add(pen); M(new THREE.CylinderGeometry(0.09, 0.09, 1.25, 12), 0x26221e, 0, 0.95, 0, pen); M(new THREE.ConeGeometry(0.09, 0.32, 12), 0xd8d0bf, 0, 0.17, 0, pen, 0).rotation.x = Math.PI; M(new THREE.BoxGeometry(0.04, 0.6, 0.06), 0xd8d0bf, 0.1, 1.2, 0, pen, 0);
  // 엎어 둔 휴대폰, 보온병
  const ph0 = K.box(0.6, 0.09, 1.1, 0x1e1b18, -3.4, 2.16, 0.7, scene); const tm = K.cyl(0.3, 0.3, 1.1, 0x6e665a, -4.7, 2.65, 0.6, scene, 18); K.cyl(0.24, 0.3, 0.3, 0xd8d0bf, -4.7, 3.35, 0.6, scene, 18);
  // 종이배 셋
  const boat = s => { const g = new THREE.Group(); scene.add(g); g.scale.setScalar(s); const mat = new THREE.MeshLambertMaterial({ color: 0xfcfaf2, side: THREE.DoubleSide, flatShading: true }); const tri = v => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v.flat()), 3)); b.computeVertexNormals(); const m = new THREE.Mesh(b, mat); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(b, 1), new THREE.LineBasicMaterial({ color: 0x0b0b0b }))); g.add(m); };
    const a = [-1.5, 0.85, 0], b = [1.5, 0.85, 0], c = [-0.75, 0, 0], d = [0.75, 0, 0], e = [0, 0.62, 0.55], f = [0, 0.62, -0.55]; tri([a, c, e]); tri([c, d, e]); tri([d, b, e]); tri([a, f, c]); tri([c, f, d]); tri([d, f, b]); tri([[-0.62, 0.55, 0.1], [0.62, 0.55, 0.1], [0, 1.65, 0]]); tri([[-0.62, 0.55, -0.1], [0, 1.65, 0], [0.62, 0.55, -0.1]]); return g; };
  const bs = [0, 1, 2].map(() => boat(0.95));
  const rg = [0, 1, 2].map(() => { const r = M(new THREE.RingGeometry(0.94, 1, 40), new THREE.MeshBasicMaterial({ color: 0x6d675c, side: THREE.DoubleSide }), 0, 0.04, 0, scene, 0); r.rotation.x = -Math.PI / 2; return r; });
  // 부들
  const ct = []; [[6.7, 3.4, 3.0], [7.4, 3.9, 3.8], [8.1, 3.2, 2.7], [-9.6, 4.6, 4.0], [-8.8, 4.9, 4.9], [-10.4, 4.2, 5.4]].forEach(([x, z, h]) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); M(new THREE.CylinderGeometry(0.04, 0.06, h, 6), 0x4b4538, 0, h / 2 - 0.5, 0, g, 0); M(new THREE.CapsuleGeometry(0.16, 0.7, 6, 10), 0x2f2921, 0, h - 0.6, 0, g, 0); [-1, 1].forEach(s => { const l = M(new THREE.ConeGeometry(0.1, h * 0.75, 4), 0x6f6858, s * 0.35, h * 0.33, 0, g, 0); l.rotation.z = -s * 0.16; }); ct.push(g); });
  // 왜가리
  const hr = new THREE.Group(); hr.position.set(13.2, 0, -13); scene.add(hr); [-0.2, 0.2].forEach(x => K.cyl(0.05, 0.05, 2.2, 0x2a2622, x, 1, 0, hr, 6)); const hb = M(new THREE.SphereGeometry(0.8, 18, 12), 0x8d867a, 0, 2.5, 0, hr); hb.scale.set(1.5, 0.75, 0.7); const hn = new THREE.Group(); hn.position.set(-0.95, 2.8, 0); hr.add(hn); const nk = K.cyl(0.11, 0.17, 1.6, 0xe9e3d4, -0.2, 0.75, 0, hn, 10); nk.rotation.z = 0.25; M(new THREE.SphereGeometry(0.26, 12, 10), 0xe9e3d4, -0.42, 1.6, 0, hn); const bk = M(new THREE.ConeGeometry(0.1, 1, 8), 0x2a2622, -1.05, 1.52, 0, hn, 0); bk.rotation.z = Math.PI / 2;
  const v = new THREE.Vector3(), hR = P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.7)[1].children[1].children[1];
  cam.position.set(2.2, 4.5, 12.6); cam.lookAt(1.3, 2.35, 0);
  return (t, ph) => {
    const s = Math.sin(ph * 5) * K.win(ph, 0.02, 0.7, 0.06);
    P.root.position.y = 0; P.pose({ bob: 1.0, headPitch: -0.42 + 0.3 * K.win(ph, 0.74, 0.96, 0.07), headYaw: -0.25, lean: -0.14, armR: { fwd: 0.8 + 0.04 * s, out: -0.05, elbow: 1.0 + 0.06 * s }, armL: { fwd: 0.55, out: -0.05, elbow: 1.15 } }); P.torso.position.y = 0.55;
    legs.forEach((k, i) => { k.rotation.x = 0.28 * Math.sin(ph * 2 + i * Math.PI); });
    const u0 = K.win(ph, 0.02, 0.7, 0.06); P.root.updateMatrixWorld(true); hR.getWorldPosition(v); pen.position.set(v.x + 0.16, v.y - 0.22, v.z + 0.14); pen.rotation.set(0.2, 0, 0.28 + 0.12 * s); pen.scale.setScalar(0.85);
    const f = K.win(ph, 0.74, 0.97, 0.1); fp.rotation.z = -0.02 - 0.55 * f; 
    const u = ph / 6.2832; bs.forEach((b, i) => { const k = (i + u) / 3; const x = 2.9 + k * 12, z = 2.6 - k * 13; b.position.set(x, 0.02 + 0.07 * Math.sin(ph * 2 + i * 2), z); b.rotation.set(0.05 * Math.sin(ph * 2 + i), 0.35, 0.07 * Math.cos(ph * 2 + i)); b.scale.setScalar(0.95 * Math.min(1, k * 7, (1 - k) * 7)); });
    rg.forEach((r, i) => { const k = (i / 3 + u) % 1; r.position.set(2.4, 0.04, 1.2); r.scale.setScalar(0.3 + k * 2.6); r.material.transparent = true; r.material.opacity = 1 - k; });
    gl.forEach((g, i) => { g.scale.x = 0.85 + 0.25 * Math.sin(ph * 2 + i * 1.3); });
    ct.forEach((g, i) => { g.rotation.z = 0.06 * Math.sin(ph + i * 0.7); });
    hn.rotation.z = 0.95 * K.win(ph, 0.35, 0.6, 0.1);
  };
}
