// 11/30 도안나 미니 사설 「손목의 모양을 얼굴로 옮기는 일」 — 시계 모양을 안경으로 옮기는 번역
// 해 질 녘 안경 공방 작업대 클로즈업: 앞쪽에 각진 손목시계, 그 옆에서 같은 각진 테가 반쯤 그려진 안경이 천천히 회전하고, 컴퍼스 다리가 테의 모서리를 따라 돈다. 뒤 거울 앞엔 옆모습 한 사람이 안경을 써 보다 고개를 갸웃.
export const secs = 3;
export const meta = { place: '해 질 녘 안경 공방 작업대', where: 'indoor', time: 'sunset', camera: 'close', floor: 'wood', figures: 'solo-side', motion: ['glasses-turn', 'compass-trace', 'try-on', 'watch-hand', 'curtain'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset' });
  const R = K.room(scene, { w: 22, d: 18, h: 9, wall: 'panel', wallColor: '#8e8a82', floorStyle: 'wood', windowAt: [-6, 5, 4, 3.6] });
  // 작업대
  K.box(9, 0.3, 4.2, 0x6a5f52, 0, 3.0, 2.5, scene); [-4, 4].forEach(x => K.box(0.3, 3, 3.6, 0x4a4238, x, 1.5, 2.5, scene));
  const cut = K.box(3.2, 0.06, 2.4, 0x3a3a38, 0.3, 3.18, 2.6, scene);
  // 각진 손목시계(앞 왼쪽)
  const W = new THREE.Group(); W.position.set(-2.1, 3.3, 3.0); scene.add(W);
  K.box(1.0, 0.18, 1.0, 0x2a2a2a, 0, 0, 0, W); K.box(0.82, 0.2, 0.82, 0xe4e2dc, 0, 0.02, 0, W);
  [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]].forEach(([a, b]) => K.cyl(0.06, 0.06, 0.24, 0x888888, a, 0.05, b, W, 8));
  K.box(0.5, 0.06, 1.6, 0x444444, 0, -0.04, 1.2, W); K.box(0.5, 0.06, 1.6, 0x444444, 0, -0.04, -1.2, W);
  const hand = new THREE.Group(); hand.position.y = 0.14; W.add(hand); K.box(0.04, 0.03, 0.34, 0x111111, 0, 0, -0.15, hand);
  // 각진 안경(가운데) — 사각 렌즈 두 개 + 다리
  const G = new THREE.Group(); G.position.set(-0.1, 3.6, 2.6); G.scale.setScalar(0.6); scene.add(G);
  const sq = (x) => { const s = new THREE.Shape(); s.moveTo(-0.7, -0.55); s.lineTo(0.7, -0.55); s.lineTo(0.7, 0.55); s.lineTo(-0.7, 0.55); s.closePath(); const h = new THREE.Path(); h.moveTo(-0.56, -0.42); h.lineTo(-0.56, 0.42); h.lineTo(0.56, 0.42); h.lineTo(0.56, -0.42); h.closePath(); s.holes.push(h); const m = K.inked(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }), K.lam(0x222222)), 30); m.position.x = x; G.add(m);
    [[-0.62, -0.47], [0.62, -0.47], [-0.62, 0.47], [0.62, 0.47]].forEach(([a, b]) => { const sc = K.cyl(0.05, 0.05, 0.16, 0x9a9a9a, x + a, b, 0.1, G, 8); sc.rotation.x = Math.PI / 2; }); };
  sq(-0.85); sq(0.85); K.box(0.3, 0.1, 0.1, 0x222222, 0, 0.3, 0.06, G);
  [-1, 1].forEach(sd => K.box(0.08, 0.08, 2.0, 0x222222, sd * 1.52, 0.35, 1.0, G));
  // 컴퍼스(모서리 따라 돌기)
  const comp = new THREE.Group(); comp.position.set(-0.9, 3.2, 3.7); scene.add(comp);
  const legA = K.cyl(0.04, 0.02, 1.6, 0x777777, 0, 0.8, 0, comp, 6); const legB = new THREE.Group(); comp.add(legB); const lb = K.cyl(0.04, 0.02, 1.6, 0x555555, 0, 0, 0, legB, 6); lb.position.set(0.35, 0.8, 0); lb.rotation.z = 0.45; K.cyl(0.1, 0.1, 0.3, 0x333333, 0, 1.65, 0, comp, 8);
  // 거울 + 옆모습 사람(뒤 오른쪽)
  K.box(2.2, 4.4, 0.2, 0x2a2a2a, 6.8, 4.2, -7.6, scene); const mir = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 4.1), K.flat(0xcfcfcb)); mir.position.set(6.8, 4.2, -7.48); scene.add(mir);
  const P = K.person(scene, { x: 4.6, z: -6.0, coat: 0x6f6b66, hair: 'bun', rot: -Math.PI / 2 + 0.15 });
  const pg = new THREE.Group(); P.headG.add(pg); pg.position.set(0, 0.36, -0.42); [-0.17, 0.17].forEach(x => K.box(0.26, 0.18, 0.04, 0x111111, x, 0, 0, pg));
  K.shot(cam, 'close', [0.2, 3.4, 2.4], 15); cam.position.set(-0.6, 5.0, 8.4); cam.lookAt(1.4, 3.9, -1.0);
  return (t, ph) => {
    G.rotation.y = Math.sin(ph) * 0.55; G.rotation.x = -0.15 + Math.cos(ph) * 0.05;
    hand.rotation.y = -ph;
    comp.rotation.y = ph; legB.rotation.y = 0;
    const on = K.win(ph, 0.15, 0.75, 0.12);
    P.pose({ headTilt: 0.25 * K.win(ph, 0.5, 0.75, 0.06), headYaw: -0.15 * on, armL: { fwd: 0.4 + 1.7 * on, elbow: 2.2 * on, out: 0.05 }, armR: { fwd: 0.4 + 1.7 * on, elbow: 2.2 * on, out: 0.05 } });
    R.update(ph, 0.1);
  };
}
