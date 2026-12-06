// 12/07 금로동 트렌드 「하루 한 칸, 12월을 여는 상자」(어드벤트 캘린더) — 새벽, 아파트 베란다 난간 앞 작은 탁자. 어깨 너머로 본다.
// 한 사람이 스물네 칸 상자의 한 칸 문을 열면 안에서 작은 별이 쏙 올라온다. 김 나는 머그, 난간 너머 먼 언덕 위로 새 두 마리, 화분 잎이 살랑.
export const secs = 3;
export const meta = { place: '새벽 아파트 베란다 난간 앞 작은 탁자', where: 'outdoor', time: 'dawn', camera: 'ots', floor: 'plain', figures: 'solo-back', motion: ['door-swing', 'star-pop', 'steam', 'bird-fly', 'leaf-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#b9b6ae' });
  // 먼 언덕
  [[-30, 9], [5, 12], [32, 8]].forEach(([x, r]) => { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x9fa19c)); h.scale.y = 0.45; h.position.set(x, -3, -60); scene.add(h); });
  // 베란다 난간
  K.box(30, 0.25, 0.3, 0x3a3a3a, 0, 3.4, -4);
  for (let i = -14; i <= 14; i++) K.box(0.08, 3.4, 0.08, 0x3a3a3a, i, 1.7, -4);
  K.box(30, 0.4, 0.5, 0x6a6864, 0, 0.2, -4);
  // 화분 + 잎
  K.cyl(0.6, 0.45, 1.0, 0x6a5a4a, 4.2, 0.5, -2.6, scene, 14);
  const leaves = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.set(4.2, 1.0, -2.6); g.rotation.y = i * 1.05; scene.add(g); const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), K.lam(0x7a8474)), 30); l.scale.set(0.4, 1.4, 0.15); l.position.set(0, 0.7, 0.3); l.rotation.x = 0.5; g.add(l); leaves.push(g); }
  // 탁자
  K.cyl(1.6, 1.6, 0.12, 0x8a7a66, 0, 2.6, -1.2, scene, 28); K.cyl(0.12, 0.12, 2.5, 0x3a3a3a, 0, 1.3, -1.2, scene, 8); K.cyl(0.8, 0.8, 0.08, 0x3a3a3a, 0, 0.04, -1.2, scene, 16);
  // 캘린더 상자(6x4 칸)
  const cal = new THREE.Group(); cal.position.set(-0.2, 2.66, -1.8); cal.rotation.y = 0.15; scene.add(cal);
  K.box(2.4, 1.6, 0.6, 0xe8e6e0, 0, 0.8, 0, cal);
  const doors = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const hinge = new THREE.Group(); hinge.position.set(-1.08 + c * 0.38, 0.22 + r * 0.38, 0.31); cal.add(hinge);
    const d = K.box(0.32, 0.32, 0.03, [0x4a4a4a, 0x9a9894, 0x6a6a66][(r * 6 + c) % 3], 0.16, 0, 0, hinge); doors.push(hinge);
  }
  const target = doors[2 * 6 + 3];
  const hole = K.box(0.3, 0.3, 0.02, 0x111111, -1.08 + 3 * 0.38 + 0.16, 0.22 + 2 * 0.38, 0.3, cal);
  const shp = new THREE.Shape(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 0.06 : 0.15, a = k * Math.PI / 5 + Math.PI / 2; k ? shp.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : shp.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const star = new THREE.Mesh(new THREE.ShapeGeometry(shp), K.flat(0xf8f6ee)); cal.add(star);
  // 머그 + 김
  K.cyl(0.25, 0.22, 0.5, 0xf0eee8, 1.1, 2.92, -0.9, scene, 14);
  const steam = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 12, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); m.position.set(1.1 + i * 0.1, 3.4, -0.9); scene.add(m); return m; });
  // 사람(뒷모습, 어깨 너머)
  const P = K.person(scene, { x: 0.3, z: 1.6, coat: 0x5e5a56, hair: 'bun', hairC: 0x2a2a2a });
  // 새
  const b1 = K.bird(scene, { cx: -4, cy: 7, cz: -14, rx: 6, rz: 2, s: 0.7 });
  const b2 = K.bird(scene, { cx: 3, cy: 8, cz: -18, rx: 5, rz: 2, s: 0.6 });
  cam.position.set(2.4, 5.6, 4.6); cam.lookAt(-0.2, 3.1, -1.6);
  return (t, ph) => {
    const op = K.win(ph, 0.15, 0.85, 0.12);
    target.rotation.y = -1.9 * op;
    const up = K.win(ph, 0.3, 0.8, 0.1); star.visible = op > 0.6; star.scale.setScalar(0.3 + 0.9 * up); star.position.set(-1.08 + 3 * 0.38 + 0.16, 0.22 + 2 * 0.38 + 0.3 * up, 0.33); star.rotation.z = Math.sin(ph * 2) * 0.3;
    P.pose({ headPitch: 0.25, headYaw: 0.15, lean: 0.1, armR: { fwd: 1.2 + 0.2 * op, out: -0.35, elbow: 0.6 }, armL: { fwd: 0.9, out: -0.2, elbow: 1.2 } });
    steam.forEach((m, i) => { const u = ((ph / 6.2832) + i * 0.5) % 1; m.position.y = 3.3 + u * 0.8; m.material.opacity = 1 - u; m.rotation.z = Math.PI / 2 + Math.sin(ph * 2 + i); });
    leaves.forEach((g, i) => { g.rotation.z = Math.sin(ph + i) * 0.08; });
    if (b1.update) b1.update(ph); if (b2.update) b2.update(ph, 2);
    sk.update(ph);
  };
}
