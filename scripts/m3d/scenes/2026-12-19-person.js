// 12/19 광고인 존 케이플즈(쿠폰 응답 수를 세어 헤드라인을 비교한 카피라이터) — 해 질 녘 시골길의 우체통 두 개.
// 동그라미 표시 우체통에서는 답장 봉투가 줄줄이 튀어나오고, 세모 표시 우체통은 봉투 한 장만 들썩인다. 집배원이 놀라 동그라미 쪽을 가리킨다.
export const secs = 3;
export const meta = { place: '해 질 녘 시골길 갈림목 우체통 두 개', where: 'outdoor', time: 'sunset', camera: 'high', floor: 'sand', figures: 'solo-front', motion: ['envelope-burst', 'flap-open', 'postman-point', 'lone-envelope-wiggle', 'tree-sway', 'bird-circle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 3 });
  K.floor(scene, { style: 'sand' });
  const M = (geo, c, x, y, z, p, th = 50) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  // 갈림길: 두 갈래 흙길(옅은 띠)
  [[-0.5, -0.35], [0.5, 0.35]].forEach(([x, r]) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 40), K.lam(0xd8d2c4)); s.rotation.x = -Math.PI / 2; s.rotation.z = r; s.position.set(x * 6, 0.02, -18); scene.add(s); });
  // 울타리 말뚝
  for (let i = 0; i < 9; i++) { K.box(0.18, 1.1, 0.18, 0x5f574c, -12 + i * 3, 0.55, -6.5, scene); } K.box(24, 0.1, 0.08, 0x5f574c, 0, 0.85, -6.5, scene);
  // 먼 언덕
  [[-16, -40, 14], [10, -46, 18]].forEach(([x, z, r]) => { const h = M(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0x8c877c, x, -2, z, scene, 0); h.scale.y = 0.35; });
  const tr = K.tree(scene, { x: 8.5, z: -11, h: 7, kind: 'round', s: 1.2 });
  // 우체통 두 개 (표시는 도형만)
  const mailbox = (x, mark) => { const g = new THREE.Group(); g.position.set(x, 0, 0); scene.add(g);
    K.box(0.3, 2.6, 0.3, 0x4a443c, 0, 1.3, 0, g);
    const body = M(new THREE.CylinderGeometry(0.85, 0.85, 2.2, 24, 1, false, 0, Math.PI), 0x5a5550, 0, 2.9, 0, g); body.rotation.z = Math.PI / 2; body.rotation.y = Math.PI / 2;
    K.box(1.7, 0.6, 2.2, 0x5a5550, 0, 2.6, 0, g);
    const flap = new THREE.Group(); flap.position.set(0, 2.3, 1.12); g.add(flap); K.box(1.7, 1.25, 0.08, 0x3f3b37, 0, 0.62, 0, flap);
    const sign = new THREE.Mesh(mark === 'o' ? new THREE.RingGeometry(0.22, 0.34, 28) : new THREE.RingGeometry(0.18, 0.36, 3), K.flat(0xf6f4ee)); sign.position.set(0.86, 2.85, 0); sign.rotation.y = Math.PI / 2; g.add(sign);
    const flag = new THREE.Group(); flag.position.set(-0.9, 2.6, -0.4); g.add(flag); K.box(0.06, 1.0, 0.08, 0x1a1a1a, 0, 0.5, 0, flag); K.box(0.06, 0.32, 0.45, 0xeeeae2, 0, 0.88, 0.2, flag);
    return { g, flap, flag }; };
  const A = mailbox(-3.6, 'o'), B = mailbox(3.6, 'tri');
  // 봉투
  const envG = new THREE.BoxGeometry(0.75, 0.05, 0.5);
  const env = () => { const m = K.inked(new THREE.Mesh(envG, K.lam(0xf4f1e8)), 30); const v = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.04), K.flat(0x444444)); v.position.set(0, 0.01, -0.05); m.add(v); scene.add(m); return m; };
  const N = 14, E = []; for (let i = 0; i < N; i++) E.push(env());
  const pile = []; for (let i = 0; i < 11; i++) { const p = env(); p.position.set(-3.6 + Math.sin(i * 2.1) * 1.1, 0.06 + (i % 4) * 0.06, 1.9 + Math.cos(i * 1.7) * 0.7); p.rotation.y = i * 0.9; pile.push(p); }
  const lone = env();
  // 집배원(정면, 모자)
  const P = K.person(scene, { x: 0, z: 2.2, rot: Math.PI, coat: 0x6c675f, pants: 0x34312d, hair: 'cap', scale: 1.0 });
  const bag = K.box(0.9, 0.8, 0.35, 0x4c463f, 0.75, 1.75, -0.1, P.root); bag.rotation.z = 0.1;
  const birds = [K.bird(scene, { cx: -4, cy: 11, cz: -14, rx: 8, rz: 3 }), K.bird(scene, { cx: 3, cy: 13, cz: -18, rx: 10, rz: 4, s: 0.8 })];
  cam.position.set(0.5, 7.2, 13.5); cam.lookAt(0, 2.2, 0);
  return (t, ph) => {
    sk.update(ph); tr.update(ph, 0.06); birds.forEach((b, i) => b.update && b.update(ph + i * 2));
    const u = ph / 6.2832;
    A.flap.rotation.x = -0.9 - 0.35 * Math.sin(ph * 6); A.flag.rotation.z = 0.2 * Math.sin(ph * 3);
    E.forEach((m, i) => { const k = ((u * 2 + i / N) % 1); const sx = Math.sin(i * 3.3) * 1.6, sz = 1.3 + Math.cos(i * 2.1) * 0.6;
      m.position.set(-3.6 + sx * k, 2.6 + 3.2 * k - 5.0 * k * k + 0.1, 1.15 + sz * k); m.rotation.set(k * 5 + i, i, k * 3); m.visible = k > 0.03 && k < 0.97; });
    B.flap.rotation.x = -0.12 - 0.12 * Math.max(0, Math.sin(ph * 2));
    lone.position.set(3.6, 2.42 + 0.12 * Math.max(0, Math.sin(ph * 2)), 1.2); lone.rotation.set(-1.2, 0, 0.1 * Math.sin(ph * 4));
    const look = K.win(ph, 0.12, 0.88, 0.12);
    P.pose({ headYaw: -0.9 * look + 0.25 * (1 - look), headPitch: -0.12, torsoYaw: -0.35 * look, lean: 0.05 * Math.sin(ph * 2),
      armL: { fwd: 0.15, out: 0.15, elbow: 0.6 },
      armR: { fwd: 1.4 * look + 0.1, out: 0.5 * look, elbow: 0.15, point: look > 0.4 } });
    P.headG.position.y = 1.68 + 0.03 * Math.sin(ph * 4);
  };
}
