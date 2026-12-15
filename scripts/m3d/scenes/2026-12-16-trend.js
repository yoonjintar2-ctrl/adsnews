// 12/16 도안나 트렌드 '핑크마스' — 낮 공방 작업대를 바로 위에서 내려다본다. 진한 물감 두 통은 뚜껑이 닫혀 구석에 밀려나 있고,
// 연한 물감 통만 열려 있다. 한 손은 받침에 꽂힌 방울 장식을 잡아 돌리고, 다른 손은 붓으로 연한 색을 입힌다.
export const secs = 3;
export const meta = { place: '낮 장식 공방 작업대 위 방울 오너먼트 채색', where: 'indoor', time: 'day', camera: 'top', floor: 'wood', figures: 'hands-only', motion: ['ornament-spin', 'brush-dab', 'paint-ripple', 'ribbon-curl', 'bead-roll'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xb7ab98);
  K.floor(scene, { style: 'wood', color: '#b9ad99', size: 60 });
  const ring = (R, r, c, x, y, z, p) => { const m = new THREE.Mesh(new THREE.TorusGeometry(R, r, 8, 28), K.lam(c)); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); (p || scene).add(m); return m; };
  // 작업 매트
  K.box(10.6, 0.08, 7.4, 0xe9e5da, 0, 0.05, 0, scene);
  // 방울 장식: 붓이 닿은 쪽은 연하고 나머지는 진한 무늬
  const tex = K.canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#4b4742'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3efe6'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.quadraticCurveTo(i * w / 8 + 110, h / 2, i * w / 8, h); g.lineTo(i * w / 8 + 60, h); g.quadraticCurveTo(i * w / 8 + 170, h / 2, i * w / 8 + 60, 0); g.fill(); } });
  const orn = new THREE.Group(); orn.position.set(0, 1.5, -0.2); orn.rotation.x = 0.35; scene.add(orn);
  const spin = new THREE.Group(); orn.add(spin);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1.55, 36, 24), new THREE.MeshLambertMaterial({ map: tex })); spin.add(ball);
  K.cyl(0.36, 0.42, 0.4, 0xd9d5ca, 0, 1.62, 0, spin, 14); const hook = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 8, 18), K.lam(0x1f1f1f)); hook.position.y = 1.95; spin.add(hook);
  K.cyl(1.0, 1.2, 0.4, 0x6f675b, 0, 0.2, -0.2, scene, 24);
  // 물감 통
  const jar = (x, z, c, open) => { K.cyl(0.95, 0.95, 1.1, 0xdad6cb, x, 0.6, z, scene, 26); if (open) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.8, 28), K.flat(c)); p.rotation.x = -Math.PI / 2; p.position.set(x, 1.17, z); scene.add(p); ring(0.86, 0.09, 0x2a2a2a, x, 1.17, z); } else { K.cyl(0.98, 0.98, 0.25, c, x, 1.25, z, scene, 26); ring(0.6, 0.04, 0x8a8a8a, x, 1.39, z); } };
  jar(-5.6, -3.2, 0x1f1f1f, false); jar(-3.5, -3.75, 0x3a3835, false); jar(4.4, -1.4, 0xf1ede4, true);
  const rp = [0.25, 0.5].map(R => ring(R, 0.03, 0x9a958b, 4.4, 1.2, -1.4));
  // 위에서 본 작은 탁상 트리(연한색)
  const tr = new THREE.Group(); tr.position.set(-4.9, 0.1, 0.9); scene.add(tr);
  [[1.5, 0.9, 0.5], [1.1, 0.9, 1.2], [0.7, 0.9, 1.9]].forEach(([r, h, y], i) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), K.lam([0xcfc9bc, 0xdcd7cb, 0xebe7dc][i])), 20); m.position.y = y; m.rotation.y = i * 0.4; tr.add(m); });
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const R = i % 2 ? 0.16 : 0.38, a = i * Math.PI / 5; st[i ? 'lineTo' : 'moveTo'](R * Math.sin(a), R * Math.cos(a)); } tr.scale.set(1.1, 0.35, 1.1); const star = new THREE.Mesh(new THREE.ShapeGeometry(st), K.flat(0x222222)); star.rotation.x = -Math.PI / 2; star.position.y = 2.5; tr.add(star);
  // 완성된 방울 세 개
  const beads = [[2.9, -3.9, 0.55], [4.3, -4.0, 0.45], [5.9, -3.6, 0.6]].map(([x, z, r], i) => { const g = new THREE.Group(); g.position.set(x, r, z); scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), K.lam([0xefeade, 0x8d877b, 0xf4f0e6][i])), 80); g.add(b); K.cyl(0.13, 0.15, 0.2, 0x333333, 0, 0, r + 0.06, g, 10).rotation.x = Math.PI / 2; return g; });
  // 리본 띠
  const rib = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.42, 40, 1), new THREE.MeshLambertMaterial({ color: 0x3a3733, side: THREE.DoubleSide })); rib.rotation.x = -Math.PI / 2; rib.position.set(-1.2, 0.35, -4.15); rib.rotation.z = 0.12; scene.add(rib);
  const rb = rib.geometry.attributes.position, r0 = rb.array.slice();
  // 손: 소매 + 손바닥 + 손가락
  const hand = (side) => { const g = new THREE.Group(); scene.add(g);
    const sl = K.cyl(0.78, 1.0, 4.6, side > 0 ? 0x5a5650 : 0x5a5650, 0, 0, 3.6, g, 18); sl.rotation.x = Math.PI / 2; const cu = K.cyl(0.86, 0.86, 0.5, 0xe6e2d7, 0, 0, 1.35, g, 18); cu.rotation.x = Math.PI / 2;
    const pm = new THREE.Mesh(new THREE.SphereGeometry(0.72, 18, 14), K.lam(0xd0cabd)); pm.scale.set(0.95, 0.6, 1.15); pm.position.z = 0.45; g.add(pm);
    const fs = [-0.45, -0.15, 0.15, 0.45].map((x, i) => { const f = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.62, 4, 10), K.lam(0xd0cabd)), 60); f.rotation.x = Math.PI / 2; f.position.set(x * 1.15, 0.02, -0.5 - (i === 1 || i === 2 ? 0.14 : 0)); g.add(f); return f; });
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.55, 4, 10), K.lam(0xd0cabd)); th.rotation.set(Math.PI / 2, 0, side * 0.75); th.position.set(-side * 0.78, 0.05, 0.1); g.add(th); return g; };
  const L = hand(-1), Rr = hand(1);
  // 붓(오른손)
  const br = new THREE.Group(); Rr.add(br); br.position.set(-0.3, 0.42, -0.55); br.rotation.y = 0.5;
  const h = K.cyl(0.09, 0.13, 3.0, 0x2a2622, 0, 0, 0.2, br, 10); h.rotation.x = Math.PI / 2; const fe = K.cyl(0.14, 0.12, 0.4, 0xbdb8ad, 0, 0, -1.45, br, 10); fe.rotation.x = Math.PI / 2; const tp = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.6, 12), K.lam(0xf4f0e6)); tp.rotation.x = -Math.PI / 2; tp.position.z = -1.9; br.add(K.inked(tp, 40));
  cam.position.set(0.01, 13.2, 0.9); cam.lookAt(0, 0, 0.0);
  return (t, ph) => {
    spin.rotation.y = -ph; // 한 바퀴
    const d = Math.sin(ph * 3);
    Rr.position.set(2.55 + 0.12 * d, 2.3, 1.75 + 0.28 * d); Rr.rotation.y = 0.35 + 0.05 * d;
    L.position.set(-1.95 - 0.06 * Math.sin(ph * 2), 1.2, 1.35 + 0.1 * Math.sin(ph * 2)); L.rotation.y = -0.5 + 0.07 * Math.sin(ph * 2);
    rp.forEach((m, i) => { const s = 1 + 0.25 * Math.sin(ph * 2 - i * 1.4); m.scale.set(s, s, 1); });
    for (let i = 0; i < rb.count; i++) { const x = r0[i * 3]; rb.setZ(i, 0.16 * Math.sin(x * 2.2 + ph)); rb.setY(i, r0[i * 3 + 1] + 0.16 * Math.sin(x * 1.6 + ph)); } rb.needsUpdate = true;
    beads.forEach((b, i) => { b.rotation.y = 0.4 * Math.sin(ph + i * 2); b.position.x = [2.9, 4.3, 5.9][i] + 0.09 * Math.sin(ph + i * 2); });
  };
}
