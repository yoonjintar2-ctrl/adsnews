// 12/23 도안나 트렌드 '탁상 트리' — 거실 대신 신발장 위로 작아진 트리.
// 흐린 오후 아파트 현관: 신발장 위 손바닥만 한 트리에 전구가 차례로 깜박이고 꼭대기 별이 천천히 돈다.
// 한 사람이 쪼그려 앉아 휴대폰을 들었다 내렸다 하며 구도를 잡고, 문 옆 우산꽂이 위 목도리 끝이 흔들린다.
export const secs = 3;
export const meta = { place: '흐린 오후 아파트 현관 신발장 위 손바닥 트리', where: 'indoor', time: 'overcast', camera: 'high', floor: 'wood', figures: 'solo-crouch', motion: ['bulb-chase', 'star-spin', 'phone-raise', 'scarf-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x8e8c88); scene.fog = null;
  const R = K.room(scene, { w: 16, d: 12, h: 8, wall: 'stripe', wallColor: '#bdb9b1', floorStyle: 'wood', windowAt: [-5, 5, 2.6, 2.4] });
  // 현관 문
  K.box(3.0, 6.0, 0.2, 0x4e4b47, 5.0, 3.0, -5.85, scene); K.cyl(0.12, 0.12, 0.3, 0x222222, 3.9, 3.0, -5.7, scene, 8).rotation.x = Math.PI / 2;
  // 신발장(긴 수납장) + 위 트리
  const cab = new THREE.Group(); cab.position.set(-0.8, 0, -4.6); scene.add(cab);
  K.box(6.5, 3.0, 2.0, 0xd8d4cc, 0, 1.5, 0, cab); [-1.6, 1.6].forEach(x => K.box(0.08, 2.6, 0.05, 0x8a8782, x, 1.5, 1.02, cab));
  [-2.6, -0.4, 2.0].forEach((x, i) => { K.box(1.2, 0.5, 0.9, 0x3a3a3a, x, 0.25, 1.8 + (i % 2) * 0.3, scene).rotation.y = 0.2 * i; });
  const T = new THREE.Group(); T.position.set(-0.6, 3.0, -4.4); scene.add(T);
  K.cyl(0.35, 0.28, 0.4, 0x5a5650, 0, 0.2, 0, T, 12);
  [[0.9, 0.9, 0.6], [0.7, 0.8, 1.2], [0.45, 0.7, 1.75]].forEach(([r, h, y]) => { const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), K.lam(0x4a5048)), 30); c.position.y = y; T.add(c); });
  const star = new THREE.Group(); star.position.y = 2.25; T.add(star);
  const sg = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = i % 2 ? 0.08 : 0.2; i ? sg.lineTo(Math.sin(a) * r, Math.cos(a) * r) : sg.moveTo(0, r); }
  star.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sg, { depth: 0.05, bevelEnabled: false }), K.flat(0xf2f0e8)));
  const bulbs = []; for (let i = 0; i < 14; i++) { const a = i * 1.3, y = 0.55 + i * 0.1, r = 0.85 - i * 0.045; const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.flat(0xffffff)); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); T.add(b); bulbs.push(b); }
  // 작은 오너먼트 상자와 사진 액자
  K.box(0.6, 0.4, 0.5, 0xeeeae2, 1.4, 3.2, -4.3, scene); K.box(0.9, 1.1, 0.08, 0x2a2a2a, 2.3, 3.55, -4.9, scene).rotation.x = -0.15;
  // 우산꽂이와 목도리
  K.cyl(0.4, 0.4, 1.4, 0x5a5854, 6.7, 0.7, -3.6, scene, 12);
  const scarf = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 2.2, 1, 8), new THREE.MeshLambertMaterial({ color: 0x6a6662, side: THREE.DoubleSide })); scarf.position.set(6.7, 1.9, -3.25); scene.add(scarf);
  // 쪼그려 앉아 찍는 사람
  const P = K.person(scene, { x: -0.4, z: -0.6, rot: 0.15, coat: 0x6c6964, hair: 'long', hairC: 0x2a2a2a });
  P.torso.position.y = 0.85; P.root.children.slice(0, 4).forEach(m => { m.scale.y = 0.5; m.position.y *= 0.5; });
  const phone = K.box(0.45, 0.8, 0.06, 0x151515, 0, 0, 0, scene);
  K.shot(cam, 'high', [-0.5, 2.5, -2.5], 13); cam.position.set(2.2, 11.5, 6.5); cam.lookAt(-0.6, 2.4, -3.0);
  return (t, ph) => {
    const u = ph / 6.2832;
    bulbs.forEach((b, i) => b.material.color.setHex(((i + Math.floor(u * 14)) % 4) === 0 ? 0xffffff : 0x55534f));
    star.rotation.y = ph;
    const up = K.win(ph, 0.6, 4.6, 0.5);
    P.pose({ headPitch: -0.1 - 0.15 * up, headYaw: -0.1, lean: 0.25, armR: { fwd: 1.2 + 0.4 * up, elbow: 0.9 }, armL: { fwd: 1.2 + 0.4 * up, elbow: 0.9 } });
    const hp = new THREE.Vector3(0, 3.0 + 0.6 * up, -1.6); phone.position.copy(hp); phone.rotation.set(-0.2, 0.15, 0);
    const p = scarf.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const yy = p.getY(k); p.setZ(k, Math.sin(ph + yy * 2) * 0.12 * (1.1 - yy) ); } p.needsUpdate = true;
    R.update(ph, 0.08);
  };
}
