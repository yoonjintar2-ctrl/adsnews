// 12/23 금로동 트렌드 '금방어' — 줄 서서 먹는 겨울 생선, 먹기 전에 찍는다.
// 겨울밤 포구 횟집 앞: 어깨너머로 보이는 손이 두툼한 회 한 점을 젓가락으로 들어 휴대폰 앞에 갖다 대고,
// 뒤로는 목도리 두른 사람들의 대기 줄이 발을 동동 구르며, 수조 속 물고기가 맴돌고, 차양 위 전구가 깜박이며 눈이 내린다.
export const secs = 3;
export const meta = { place: '겨울밤 포구 횟집 수조 앞 대기 줄', where: 'outdoor', time: 'night', camera: 'ots', floor: 'asphalt', figures: 'crowd-queue', motion: ['chopstick-lift', 'phone-hold', 'queue-stomp', 'fish-circle', 'awning-bulbs', 'snow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', moon: true, stars: 20 });
  K.floor(scene, { style: 'plain', color: '#5e5e5b', size: 140 });
  // 횟집 가게 앞면(창 없는 덩어리) + 차양
  const shop = new THREE.Group(); shop.position.set(1, 0, -10); scene.add(shop);
  K.box(16, 7, 3, 0x6a6864, 0, 3.5, 0, shop); K.box(16.5, 0.3, 2.6, 0x3a3a3a, 0, 5.6, 2.6, shop).rotation.x = 0.25;
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.6), K.flat(0xd6d2c6)); glow.position.set(-2, 2.5, 1.52); shop.add(glow);
  const ab = []; for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), K.flat(0xffffff)); b.position.set(-7.5 + i, 5.2 - Math.sin(i / 15 * Math.PI) * 0.25, 3.7); shop.add(b); ab.push(b); }
  // 수조 + 물고기
  const tank = new THREE.Mesh(new THREE.BoxGeometry(4, 2.2, 1.6), new THREE.MeshLambertMaterial({ color: 0xbfc4c6, transparent: true, opacity: 0.45 })); tank.position.set(5, 2.1, -7.4); scene.add(tank); K.box(4.2, 1.0, 1.8, 0x3a3a3a, 5, 0.5, -7.4, scene);
  const fish = [0, 1, 2].map(i => { const f = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), K.lam(0x5a5f62)), 30); f.scale.set(1.8, 0.7, 0.5); scene.add(f); const tl = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.35, 4), K.lam(0x4a4f52)); tl.rotation.z = Math.PI / 2; tl.position.x = 0.45; f.add(tl); return f; });
  // 대기 줄
  const Q = [[-7.5, 0.5, 'cap', 0x5a5856], [-6.2, -1.6, 'long', 0x7a7672], [-4.9, -3.6, 'short', 0x3e3c3a], [-3.4, -5.4, 'bun', 0x8a8682], [-1.8, -7.0, 'short', 0x55524f]].map(([x, z, h, c], i) => K.person(scene, { x, z, rot: -0.6, coat: c, hair: h, scale: 0.95 }));
  // 앞쪽(카메라 쪽) 사람의 어깨 + 손 + 젓가락 + 회 한 점 + 휴대폰
  const me = K.person(scene, { x: 0.6, z: 3.6, rot: 0.1, coat: 0x2e2e2e, hair: 'short' });
  const piece = new THREE.Group(); scene.add(piece);
  const sl = K.inked(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.32, 0.6), K.lam(0xdcd2c6)), 30); piece.add(sl);
  const stripe = K.box(1.12, 0.06, 0.62, 0x8e8074, 0, 0.1, 0, piece);
  [-0.06, 0.06].forEach(dz => { const c = K.cyl(0.025, 0.025, 2.2, 0x1a1a1a, 0.6, 0.15, dz, piece, 6); c.rotation.z = 1.25; });
  const phone = K.box(0.6, 1.1, 0.06, 0x141414, -0.45, 4.6, 2.2, scene);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.95), K.flat(0xbdbab2)); scr.position.set(-0.45, 4.6, 2.24); scene.add(scr);
  const sn = K.weather(scene, { kind: 'snow', n: 120, box: [30, 14, 18], z0: -4 });
  K.shot(cam, 'ots', [0.6, 4.6, 3.6], 14); cam.position.set(2.3, 6.3, 8.6); cam.lookAt(-0.4, 4.0, -3.0);
  return (t, ph) => {
    const u = ph / 6.2832;
    piece.position.set(0.75 + 0.1 * Math.sin(ph), 4.3 + 0.25 * K.win(ph, 1.0, 4.4, 0.5), 2.0); piece.scale.setScalar(0.6); piece.rotation.set(0.1, 0.3, -0.15 + 0.08 * Math.sin(ph * 2));
    me.pose({ headPitch: -0.25, headYaw: 0.15, armR: { fwd: 1.4 + 0.2 * K.win(ph, 1.0, 4.4, 0.5), elbow: 0.6, out: -0.3 }, armL: { fwd: 1.6, elbow: 0.7, out: 0.25 } });
    Q.forEach((p, i) => { const s = Math.sin(ph * 2 + i * 1.3); p.pose({ bob: Math.max(0, s) * 0.12, headYaw: (i === 2 ? 1.0 * K.win(ph, 2, 4, 0.4) : 0.2 * Math.sin(ph + i)), armL: { fwd: 0.3, elbow: 2.0 }, armR: { fwd: 0.3, elbow: 2.0 } }); });
    fish.forEach((f, i) => { const a = ph + i * 2.1; f.position.set(5 + Math.cos(a) * 1.3, 1.7 + i * 0.35, -7.4 + Math.sin(a) * 0.4); f.rotation.y = -a; });
    ab.forEach((b, i) => b.material.color.setHex(((i + Math.floor(u * 8)) % 3) === 0 ? 0xffffff : 0x6a6864));
    sn.update(ph);
  };
}
