// 12/04 안광주 미니 사설 「재집행 40%」 — 낮 쇼핑몰 아트리움 바닥에 누운 거대한 휴대폰 화면, 상자를 든 광고주들이 둥근 길을 따라 돌아와 배너 칸에 다시 상자를 꽂는다. 탑뷰에 가까운 높은 구도.
export const secs = 3;
export const meta = { place: '낮 쇼핑몰 아트리움 바닥에 누운 거대한 휴대폰', where: 'indoor', time: 'day', camera: 'top', floor: 'plain', figures: 'crowd', motion: ['walk-loop', 'banner-slide', 'box-carry', 'checkmark-pulse'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p);
  scene.background = new THREE.Color(0xd8d6d0);
  K.floor(scene, { style: 'plain', color: '#cfcdc6' });
  // 둥근 길(링)
  const ring = new THREE.Mesh(new THREE.RingGeometry(7.2, 8.4, 64), K.lam(0xb2afa8)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; scene.add(ring);
  // 바닥에 누운 휴대폰
  B(6.2, 0.5, 11, 0x1e1e1e, 0, 0.25, 0);
  const scr = B(5.4, 0.1, 9.8, 0xe6e4de, 0, 0.55, 0.1);
  const slots = [];
  [-3.6, -1.6, 0.4, 2.4, 4.2].forEach((z, i) => { const s = B(4.6, 0.12, i % 2 ? 1.6 : 1.1, i % 2 ? 0xf2f0ea : 0x6a6762, 0, 0.66, z); slots.push(s); });
  const bn = B(4.2, 0.14, 0.9, 0x3a3a3a, 0, 0.72, 0.4);
  // 체크 원판
  const ck = new THREE.Group(); ck.position.set(-6, 0.1, -6.5); scene.add(ck);
  const disc = K.cyl(1.1, 1.1, 0.2, 0xf2f0ea, 0, 0.1, 0, ck, 24);
  B(0.3, 0.25, 1.1, 0x1a1a1a, -0.35, 0.25, 0.15, ck).rotation.y = 0.8; B(0.3, 0.25, 1.8, 0x1a1a1a, 0.3, 0.25, -0.1, ck).rotation.y = -0.6;
  // 링을 도는 광고주들
  const n = 6, Ps = [];
  for (let i = 0; i < n; i++) { const P = K.person(scene, { coat: [0x4a4845, 0x6a6662, 0x3a3836][i % 3], hair: ['bun', 'cap', 'short', 'long'][i % 4], scale: 0.85 }); const bx = B(0.9, 0.7, 0.7, 0xbdb7a8, 0, 2.2, -0.75, P.root); Ps.push({ P, bx }); }
  // AE (가운데 옆에서 고개 끄덕)
  const AE = K.person(scene, { x: 4.6, z: -5, rot: -0.9, coat: 0x2c2c2c, hair: 'short' });
  const clip = B(0.7, 0.9, 0.08, 0xeeeeea, 0, 0.9, -0.7, AE.torso);
  K.shot(cam, 'top', [0, 0, 0], 17); cam.position.set(0.01, 21, 6); cam.lookAt(0, 0, 0.6);
  return (t, p) => {
    Ps.forEach(({ P, bx }, i) => { const a = p + i * Math.PI * 2 / n; const r = 7.8; P.root.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); P.root.rotation.y = -a; P.pose({ bob: Math.abs(Math.sin(p * 4 + i)) * 0.08, armL: { fwd: 1.3, elbow: 1.0 }, armR: { fwd: 1.3, elbow: 1.0 } }); });
    bn.position.z = 0.4 + Math.sin(p) * 2.6;
    const s = 1 + 0.12 * K.win(p, 0.4, 0.6); disc.scale.set(s, 1, s);
    AE.pose({ headPitch: 0.15 + 0.15 * Math.sin(p * 2), armR: { fwd: 1.2, elbow: 1.6 }, armL: { fwd: 0.6 + 0.4 * K.win(p, 0.4, 0.6), point: true } });
  };
}
