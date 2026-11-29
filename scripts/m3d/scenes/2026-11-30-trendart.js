// 11/30 금로동 트렌드 「"출근용 패딩 골라줘", AI에게 묻는 쇼핑」
// 눈 오는 아침 시골 길가 전봇대 옆, 한 사람이 휴대폰에 대고 말하자 휴대폰 위로 패딩 점퍼 한 벌이 떠올라 빙글 돌며 그 사람 쪽으로 다가온다. 어깨너머(ots) 구도.
export const secs = 3;
export const meta = { place: '눈 오는 아침 시골 길가 전봇대 옆', where: 'outdoor', time: 'day', camera: 'ots', floor: 'plain', figures: 'solo-back', motion: ['snow', 'jacket-float', 'speech-rings', 'nod', 'wire-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#e6e5e0' });
  // 길과 밭 이랑
  const road = new THREE.Mesh(new THREE.PlaneGeometry(4, 120), K.lam(0x9a9994)); road.rotation.x = -Math.PI / 2; road.position.set(-2, 0.01, -20); scene.add(road);
  for (let i = 0; i < 8; i++) K.box(30, 0.35, 0.5, 0xd2d1cc, 18, 0.17, -4 - i * 3, scene);
  [-14, -22, -32].forEach((z, i) => K.tree(scene, { x: 6 + i * 4, z, h: 6, kind: 'bare' }));
  K.tree(scene, { x: -10, z: -18, h: 7, kind: 'pine' });
  // 작은 집
  K.box(5, 3, 4, 0x8a8782, -11, 1.5, -26, scene); const rf = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2, 4), K.lam(0x3a3a3a)); rf.position.set(-11, 4, -26); rf.rotation.y = Math.PI / 4; scene.add(rf);
  // 전봇대와 전선
  const poles = [[5.5, -2], [5.5, -22]]; poles.forEach(([x, z]) => { K.cyl(0.18, 0.22, 9, 0x4a443c, x, 4.5, z, scene, 8); K.box(2.2, 0.15, 0.15, 0x333333, x, 8.4, z, scene); });
  const wires = [-0.9, 0.9].map(dx => { const pts = []; for (let i = 0; i <= 12; i++) pts.push(new THREE.Vector3(5.5 + dx, 8.4, -2 - i * 20 / 12)); const geo = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x222222 })); scene.add(l); return l; });
  const snow = K.weather(scene, { kind: 'snow', n: 160, box: [26, 14, 20], z0: -4 });
  // 사람 (등 보이게, 휴대폰 앞에)
  const P = K.person(scene, { x: 0, z: 1, coat: 0x6a6a6a, hair: 'long', backpack: true });
  const phone = new THREE.Group(); scene.add(phone); K.box(0.26, 0.48, 0.06, 0x111111, 0, 0, 0, phone); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.42), K.flat(0xe8e8e2)); scr.position.z = -0.035; scr.rotation.y = Math.PI; phone.add(scr);
  // 떠오르는 패딩 점퍼
  const J = new THREE.Group(); scene.add(J);
  for (let i = 0; i < 4; i++) { const seg = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.62 - i * 0.02, 0.15, 4, 14), K.lam(0x2e2e2e)), 40); seg.position.y = -i * 0.42; seg.scale.z = 0.7; J.add(seg); }
  [-1, 1].forEach(sd => { const sl = new THREE.Group(); sl.position.set(sd * 0.7, 0.05, 0); J.add(sl); for (let i = 0; i < 3; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), K.lam(0x2e2e2e)), 40); s.position.set(sd * 0.12 * i, -0.35 * i - 0.1, 0); s.scale.set(1, 0.9, 0.8); sl.add(s); } });
  const hood = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.16, 8, 16, Math.PI), K.lam(0x3a3a3a)), 40); hood.position.y = 0.4; J.add(hood);
  const zip = K.box(0.04, 1.4, 0.05, 0xdcdcd6, 0, -0.6, -0.45, J);
  // 말소리 고리
  const rings = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 6, 24), new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true })); scene.add(m); rings.push(m); }
  cam.position.set(1.9, 4.5, 6.6); cam.lookAt(-0.6, 3.0, -3.5);
  const hand = (side) => { const v = new THREE.Vector3(); P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.5).find(o => Math.sign(o.position.x) === side).children.find(o => o.isGroup).children[1].getWorldPosition(v); return v; };
  return (t, ph) => {
    snow.update(ph);
    const nod = K.win(ph, 0.6, 0.85, 0.06);
    P.pose({ headPitch: 0.25 - 0.35 * K.win(ph, 0.35, 0.95, 0.1) + 0.12 * nod, headYaw: 0.1, armR: { fwd: 1.25, elbow: 1.5, out: -0.15 }, armL: { fwd: 0.2 } });
    P.root.updateMatrixWorld(true); const h = hand(1); phone.position.set(h.x, h.y + 0.22, h.z - 0.05); phone.rotation.x = -0.6;
    const up = K.win(ph, 0.25, 0.95, 0.18);
    J.position.set(phone.position.x - 1.4 * up, phone.position.y + 0.3 + 0.9 * up + Math.sin(ph * 2) * 0.05 * up, phone.position.z - 2.2 * up);
    J.scale.setScalar(0.1 + 0.9 * up); J.rotation.y = Math.PI + Math.sin(ph) * 0.6;
    rings.forEach((m, i) => { const u = ((ph / 6.2832) * 2 + i / 3) % 1; const on = 1 - K.win(ph, 0.3, 0.95, 0.1); m.position.set(phone.position.x, phone.position.y + 0.3 + u * 0.6, phone.position.z - 0.1); m.rotation.x = 0; m.scale.setScalar(0.6 + u * 1.5); m.material.opacity = (1 - u) * (0.4 + 0.6 * on); });
    wires.forEach((w, i) => { const p = w.geometry.attributes.position; for (let k = 0; k <= 12; k++) { const u = k / 12; p.setY(k, 8.4 - Math.sin(u * Math.PI) * (1.2 + Math.sin(ph + i) * 0.12)); } p.needsUpdate = true; });
  };
}
