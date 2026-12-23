// 12/24 금로동 트렌드 「혼자 쉬는 연말 — 송년회 대신 1인 소파」 도안나 그림
// 새벽, 원룸 창가 1인 소파를 바짝 다가가 본다. 담요를 덮은 사람이 책장을 넘기고, 옆 작은 탁자의 머그에서 김이 오른다.
// 담요가 숨 따라 오르내리고, 창밖에는 눈이 내리며, 소파 아래 슬리퍼 한 짝이 까딱인다.
export const secs = 3;
export const meta = { place: '새벽 원룸 창가 1인 소파와 머그 탁자', where: 'indoor', time: 'dawn', camera: 'close', floor: 'carpet', figures: 'solo-seated', motion: ['mug-steam', 'blanket-breathe', 'page-turn', 'window-snow', 'slipper-tap'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x8e8f90); scene.fog = null;
  const rm = K.room(scene, { w: 16, d: 10, h: 8, wall: 'stripe', wallColor: '#a7a39c', floorStyle: 'carpet', windowAt: [-2.2, 4.4, 4.4, 4.2], curtain: true, sides: false });
  // 창밖 눈(창 뒤에만)
  const snow = K.weather(scene, { kind: 'snow', n: 70, box: [4.2, 4.4, 1], z0: -5.7 });
  snow.mesh.position.set(-2.2, 2.2, 0);
  const winBack = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.2), K.flat(0xd9dad8)); winBack.position.set(-2.2, 4.4, -5.9); scene.add(winBack);
  // 1인 소파
  const so = new THREE.Group(); so.position.set(0.6, 0, -1.6); so.rotation.y = 0.45; scene.add(so);
  K.box(3.0, 1.0, 2.6, 0x5e5a55, 0, 0.5, 0, so); K.box(3.0, 0.5, 2.4, 0x6c6863, 0, 1.25, -0.1, so);
  K.box(3.0, 2.8, 0.6, 0x5e5a55, 0, 2.4, -1.15, so);
  [-1.65, 1.65].forEach(x => K.box(0.5, 1.9, 2.6, 0x55514c, x, 1.0, 0, so));
  // 앉은 사람(다리는 소파·담요 아래)
  const P = K.person(scene, { x: 0, z: 0, coat: 0x9a958d, hair: 'bun', hairC: 0x2a2a2a });
  so.add(P.root); P.root.position.set(0, -0.35, -0.35); P.root.rotation.y = Math.PI;
  // 담요(무릎~가슴)
  const bl = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.2, 1.8, 6, 2, 4), K.lam(0xd8d4ca)); bl.position.set(0, 1.85, 0.35); so.add(K.inked(bl, 30));
  // 책
  const book = new THREE.Group(); book.position.set(0, 2.95, 0.95); book.rotation.x = -0.6; book.rotation.y = Math.PI; so.add(book);
  K.box(0.6, 0.8, 0.06, 0xefece4, -0.31, 0, 0, book);
  const pg = new THREE.Group(); book.add(pg); K.box(0.6, 0.8, 0.04, 0xf6f4ee, 0.31, 0, 0.02, pg);
  // 작은 탁자 + 머그 + 김
  const tb = new THREE.Group(); tb.position.set(-2.2, 0, 0.6); scene.add(tb);
  K.cyl(0.9, 0.9, 0.12, 0x4a443c, 0, 2.0, 0, tb, 24); K.cyl(0.1, 0.1, 2.0, 0x333333, 0, 1.0, 0, tb, 8);
  K.cyl(0.32, 0.28, 0.6, 0xe8e5dd, 0.1, 2.36, 0.2, tb, 18); const hnd = K.cyl(0.14, 0.14, 0.08, 0xe8e5dd, 0.48, 2.38, 0.2, tb, 12); hnd.rotation.z = Math.PI / 2;
  const steam = [0, 1, 2].map(i => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfafaf8, transparent: true, opacity: 0.7 })); tb.add(s); return s; });
  // 슬리퍼 한 짝(소파 앞 바닥)
  const sl = new THREE.Group(); sl.position.set(1.6, 0, 1.0); scene.add(sl); const slip = K.box(0.5, 0.18, 1.0, 0x3c3a36, 0, 0.09, 0, sl);
  cam.position.set(2.6, 3.9, 6.2); cam.lookAt(-0.5, 2.6, -1.4); cam.fov = 46; cam.updateProjectionMatrix();
  return (t, ph) => {
    const br = Math.sin(ph * 2);
    bl.scale.y = 1 + 0.05 * br; P.torso.position.y = 1.8 + 0.03 * br;
    const turn = K.win(ph, 0.32, 0.57, 0.05); pg.rotation.y = -Math.PI * 0.95 * turn;
    P.pose({ headPitch: 0.45, headTilt: 0.08 * Math.sin(ph), armL: { fwd: 1.1, elbow: 1.3 }, armR: { fwd: 1.1 + 0.2 * turn, elbow: 1.3 } });
    steam.forEach((s, i) => { const u = ((ph / 6.2832) + i / 3) % 1; s.position.set(0.1 + 0.12 * Math.sin(ph * 2 + i * 2), 2.8 + u * 1.6, 0.2); s.scale.setScalar(0.6 + u * 1.4); s.material.opacity = 0.75 * (1 - u); });
    snow.update(ph); rm.update(ph, 0.05);
    sl.rotation.x = -0.25 * Math.max(0, Math.sin(ph * 3)); sl.position.y = 0.05 * Math.max(0, Math.sin(ph * 3));
  };
}
