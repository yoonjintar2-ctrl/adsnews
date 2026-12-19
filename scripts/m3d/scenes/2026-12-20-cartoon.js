// 12/20 금로동 사설(톱스타의 피부 고백과 화장품 홍보, '광고 문법이 먼저 읽혔다') — 밤 원룸, 링라이트와 삼각대 휴대폰 앞.
// 어깨 너머로 보면 한 사람이 병을 들어 보이고, 링라이트가 깜박이며 휴대폰 위로 반응 방울이 줄줄이 떠오른다. 왼손은 뺨 근처로 갔다 내려온다.
export const secs = 3;
export const meta = { place: '밤 원룸 창가 링라이트와 삼각대 휴대폰 앞', where: 'indoor', time: 'night', camera: 'ots', floor: 'carpet', figures: 'solo-back', motion: ['jar-raise', 'ring-flicker', 'reaction-bubbles', 'curtain-sway', 'cheek-touch'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const rm = K.room(scene, { w: 16, d: 12, h: 8, wall: 'stripe', wallColor: '#8d8a86', floorStyle: 'carpet', windowAt: [4.6, 4.6, 3.2, 3.0] });
  // 밤 창밖
  const nightG = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.0), K.flat(0x2a2b2d)); nightG.position.set(4.6, 4.6, -5.8); scene.add(nightG);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.35, 24), K.flat(0xeeeeea)); moon.position.set(5.4, 5.4, -5.78); scene.add(moon);
  // 링라이트 + 삼각대 휴대폰
  const ringMat = K.flat(0xf4f2ea);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.12, 12, 48), ringMat); ring.position.set(-0.4, 3.6, -2.4); scene.add(ring);
  K.cyl(0.05, 0.05, 3.0, 0x222222, -0.4, 1.5, -2.4, scene, 8);
  [0, 2.1, 4.2].forEach(a => { const l = K.cyl(0.04, 0.04, 1.6, 0x222222, -0.4 + Math.sin(a) * 0.5, 0.6, -2.4 + Math.cos(a) * 0.5, scene, 6); l.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35); });
  const phone = K.box(0.55, 1.0, 0.08, 0x111111, -0.4, 3.6, -2.38, scene);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.85), K.flat(0xdcdad4)); scr.position.set(-0.4, 3.6, -2.33); scene.add(scr);
  // 화장대
  K.box(3.4, 0.15, 1.4, 0x6b625a, 1.9, 2.0, -1.6, scene); [[0.4, -2.1], [3.4, -2.1], [0.4, -1.1], [3.4, -1.1]].forEach(([x, z]) => K.box(0.12, 2.0, 0.12, 0x4a443c, x, 1.0, z, scene));
  [[1.2, 0.35, 0xe8e4dc], [1.7, 0.5, 0x7a746c], [2.3, 0.3, 0xcfcac2]].forEach(([x, h, c]) => { K.cyl(0.16, 0.16, h, c, x, 2.08 + h / 2, -1.6, scene, 14); });
  const mirror = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), K.lam(0x77746f)); mirror.position.set(2.8, 3.2, -2.25); scene.add(K.inked(mirror, 40));
  // 사람(뒷모습, 화면 안쪽을 본다)
  const P = K.person(scene, { x: 0.5, z: 1.2, coat: 0x5e5a56, pants: 0x2a2826, hair: 'short', scale: 1.0 });
  const spR = P.torso.children.find(o => o.isGroup && o.position.x > 0.5);
  const elR = spR.children.find(o => o.isGroup);
  const jar = new THREE.Group(); jar.position.y = -0.98; elR.add(jar);
  K.cyl(0.2, 0.2, 0.42, 0xf0ede6, 0, 0, 0, jar, 16); K.cyl(0.23, 0.23, 0.14, 0x1d1d1d, 0, 0.27, 0, jar, 16);
  // 반응 방울
  const bub = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); const a = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), K.lam(0xf2f0ea)); a.position.x = -0.08; const b = a.clone(); b.position.x = 0.08; const c = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.22, 10), K.lam(0xf2f0ea)); c.rotation.x = Math.PI; c.position.y = -0.12; g.add(a, b, c); scene.add(g); bub.push(g); }
  cam.position.set(2.3, 4.6, 5.6); cam.lookAt(-0.1, 3.3, -2.2);
  return (t, ph) => {
    rm.update(ph, 0.08);
    const u = ph / 6.2832;
    const f = 0.85 + 0.15 * Math.max(0, Math.sin(ph * 6)); ringMat.color.setRGB(f, f * 0.99, f * 0.95);
    const up = K.win(ph, 0.1, 0.7, 0.12);
    const touch = K.win(ph, 0.55, 0.9, 0.1);
    P.pose({ headYaw: 0.15 * Math.sin(ph), headPitch: -0.05, headTilt: 0.08 * Math.sin(ph * 2), lean: 0.03,
      armR: { fwd: 0.6 + 1.1 * up, out: 0.15, elbow: 0.9 - 0.4 * up },
      armL: { fwd: 0.3 + 1.0 * touch, out: 0.05, elbow: 0.4 + 1.7 * touch } });
    jar.rotation.y = ph; jar.rotation.z = 0.15 * Math.sin(ph * 2);
    bub.forEach((g, i) => { const k = (u * 1.5 + i / bub.length) % 1; g.position.set(-0.4 + Math.sin(i * 2.7 + k * 4) * 0.7, 4.3 + k * 3.2, -2.3); g.scale.setScalar(0.6 + 0.6 * Math.sin(Math.PI * k)); g.visible = k > 0.05 && k < 0.95; });
  };
}
