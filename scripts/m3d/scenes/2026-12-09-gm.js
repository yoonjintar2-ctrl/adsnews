// 12/09 안광주 미니 사설(매장 광고판 AI 카메라, '본 사람'과 '산 사람') — 아침 대형마트 시리얼 진열대 통로를 천장에서 내려다본다(탑뷰).
// 통로 끝 광고 화면 위 돔 카메라가 고개를 돌리고, 카트 둘이 통로를 지나가며, 한 손님이 화면 쪽으로 고개를 들었다 다시 매대에서 상자를 집는다. 화면이 깜박.
export const secs = 3;
export const meta = { place: '아침 대형마트 시리얼 진열대 통로', where: 'indoor', time: 'day', camera: 'top', floor: 'plain', figures: 'crowd', motion: ['cart-roll', 'dome-turn', 'screen-blink', 'reach-shelf', 'glance-up'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  scene.background = new THREE.Color(0xcfcfca);
  K.floor(scene, { style: 'plain', color: '#d4d3ce' });
  // 바닥 안내선
  [-1.2, 1.2].forEach(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 30), K.flat(0xa8a7a2)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, 0); scene.add(m); });
  // 진열대 두 줄(양쪽) — 칸마다 상자
  const shelves = [];
  [-4.2, 4.2, -11.5, 11.5].forEach((sx, si) => {
    K.box(2.2, 4.2, 22, 0x8d8b86, sx, 2.1, 0);
    for (let k = 0; k < 18; k++) { const c = [0xe8e6df, 0x6b6965, 0xb5b2ab, 0x3e3d3b][(k + si) % 4];
      const bx = K.box(0.7, 0.18, 1.0, c, sx + (sx > 0 ? -0.9 : 0.9), 4.3, -10 + k * 1.2); shelves.push(bx); }
  });
  // 통로 끝 광고 화면(기둥) + 돔 카메라
  K.box(0.3, 3.2, 0.3, 0x333333, 0, 1.6, -9.5);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), K.flat(0xffffff)); scr.position.set(0, 3.9, -9.4); scr.rotation.x = -0.9; scene.add(scr);
  K.box(3.5, 0.2, 2.3, 0x111111, 0, 3.86, -9.55).rotation.x = -0.9;
  const domeG = new THREE.Group(); domeG.position.set(0, 5.4, -9.8); scene.add(domeG);
  const dome = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x2e2e2e)), 30); dome.rotation.x = Math.PI; domeG.add(dome);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), K.flat(0xf4f4f0)); lens.position.set(0, 0.05, -0.0); lens.rotation.x = -Math.PI / 2; domeG.add(lens);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 5, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, side: THREE.DoubleSide })); beam.position.set(0, -0.2, 2.4); beam.rotation.x = Math.PI / 2; domeG.add(beam);
  // 카트 만들기
  const cart = (c) => { const g = new THREE.Group(); scene.add(g); K.box(1.0, 0.7, 1.5, c, 0, 1.0, 0, g); K.box(1.0, 0.06, 0.1, 0x222222, 0, 1.45, 0.85, g);
    for (let i = 0; i < 2; i++) K.box(0.35, 0.3, 0.4, [0xe8e6df, 0x555555][i], -0.2 + i * 0.4, 1.4, -0.2 + i * 0.3, g); return g; };
  const c1 = cart(0x9a9893), c2 = cart(0x7c7a76);
  const P1 = K.person(scene, { x: 0.8, z: 0, rot: 0, coat: 0x5c5a57, hair: 'bun', hairC: 0x1c1c1c, scale: 0.9 });
  const P2 = K.person(scene, { x: -0.8, z: 0, rot: Math.PI, coat: 0xb9b6b0, hair: 'cap', hairC: 0x2a2a2a, scale: 0.9 });
  // 매대 앞에 멈춘 손님(상자를 집는다)
  const P3 = K.person(scene, { x: 2.3, z: 2.5, rot: -Math.PI / 2, coat: 0x8a8580, hair: 'long', hairC: 0x222222, scale: 0.9 });
  const pick = K.box(0.6, 0.15, 0.85, 0xe8e6df, 0, 0, 0);
  [[-7.9, -4, 0.5], [7.8, 3, -2.2], [-7.7, 6, 2.6]].forEach(([x, z, r], i) => K.person(scene, { x, z, rot: r, coat: [0x6a6a6a, 0x9a9690, 0x4a4a4a][i], hair: ['short', 'bun', 'cap'][i], scale: 0.9 }).pose({ armL: { fwd: 0.6, elbow: 0.8 } }));
  cam.position.set(0.01, 21, 5.5); cam.lookAt(0, 0, -2.2);
  const v = new THREE.Vector3();
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    // 카트 1: 아래→위(화면 쪽), 카트 2: 위→아래 — 한 바퀴에 통로를 정확히 한 번 지나 반복이 이어진다
    const z1 = 10 - u * 20, z2 = -10 + u * 20;
    c1.position.set(0.8, 0, z1 - 1.3); P1.root.position.set(0.8, 0, z1);
    c2.position.set(-0.8, 0, z2 + 1.3); c2.rotation.y = Math.PI; P2.root.position.set(-0.8, 0, z2);
    const w1 = Math.sin(ph * 8), w2 = Math.sin(ph * 8 + 1);
    P1.pose({ bob: Math.abs(w1) * 0.05, headPitch: -0.2, armL: { fwd: 0.9, elbow: 0.6 }, armR: { fwd: 0.9, elbow: 0.6 } });
    P2.pose({ bob: Math.abs(w2) * 0.05, headYaw: 0.4 * Math.sin(ph), armL: { fwd: 0.9, elbow: 0.6 }, armR: { fwd: 0.9, elbow: 0.6 } });
    const look = K.win(ph, 0.1, 0.4, 0.08), reach = K.win(ph, 0.5, 0.85, 0.1);
    P3.pose({ headYaw: -1.0 * look, headPitch: -0.4 * look, torsoYaw: -0.3 * look, armR: { fwd: 1.5 * reach, out: 0.1, elbow: 0.3 }, armL: { fwd: 0.3, elbow: 0.8 } });
    pick.position.set(3.1 + 0.1 * reach, 4.3 + 0.5 * reach, 2.5 - 0.6 * reach);
    domeG.rotation.y = Math.sin(ph) * 0.6;
    scr.material.color.setScalar(0.75 + 0.25 * K.win(ph, 0.0, 0.5, 0.05));
  };
}
