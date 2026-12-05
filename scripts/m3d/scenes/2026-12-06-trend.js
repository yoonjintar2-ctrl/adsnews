// 12/06 도안나 트렌드 「연말 팝업이 우체국 창구로」(연말 우체국) — 밤, 오래된 우체국 창구 나무 카운터 클로즈업.
// 한 손은 봉투를 누르고 다른 손이 둥근 도장을 '쾅' 찍으면 소인 동그라미가 찍힌다. 봉투는 옆 투입구로 쓱 밀려가고, 벽시계 진자가 흔들린다. 창밖은 밤, 커튼이 살짝.
export const secs = 3;
export const meta = { place: '밤 우체국 창구 나무 카운터', where: 'indoor', time: 'night', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['stamp-press', 'postmark-appear', 'envelope-slide', 'clock-pendulum'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const rm = K.room(scene, { w: 14, d: 8, h: 7, wall: 'panel', wallColor: '#a7a39b', floorStyle: 'wood', windowAt: [3.6, 4.4, 2.6, 2.2] });
  scene.background = new THREE.Color(0x2a2a2a);
  // 창밖 밤(어두운 판 + 달)
  const nightG = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), K.flat(0x1c1d1f)); nightG.position.set(3.6, 4.4, -3.8); scene.add(nightG);
  const mn = new THREE.Mesh(new THREE.CircleGeometry(0.25, 20), K.flat(0xeeeeea)); mn.position.set(4.3, 5.0, -3.78); scene.add(mn);
  // 카운터
  K.box(9, 0.3, 3.2, 0x8a7a64, 0, 2.6, 0.6); K.box(9, 2.45, 0.2, 0x6a5c4a, 0, 1.25, 2.1);
  // 칸칸이 우편함(뒤 벽)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) K.box(0.7, 0.55, 0.4, r === 1 && c === 2 ? 0x3a3a3a : 0x7a6e5e, -4.4 + c * 0.78, 3.6 + r * 0.62, -3.7);
  // 벽시계 + 진자
  const ck = new THREE.Group(); ck.position.set(-0.4, 5.4, -3.75); scene.add(ck);
  K.box(0.9, 2.0, 0.3, 0x5a4c3e, 0, 0, 0, ck); const face = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), K.flat(0xeeeeea)); face.position.set(0, 0.55, 0.16); ck.add(face);
  const hand1 = K.box(0.04, 0.26, 0.02, 0x111111, 0, 0.66, 0.18, ck); const pend = new THREE.Group(); pend.position.set(0, 0.1, 0.17); ck.add(pend);
  K.box(0.03, 0.75, 0.02, 0x222222, 0, -0.37, 0, pend); const bob = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), K.flat(0x222222)); bob.position.y = -0.78; pend.add(bob);
  // 봉투(소인 자리) + 우표
  const env = new THREE.Group(); env.position.set(0, 2.77, 0.9); env.rotation.x = -Math.PI / 2; scene.add(env);
  const ep = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.25), K.lam(0xf0eee6)); env.add(ep);
  K.line([[-1, 0.62, 0.002], [0, 0, 0.002], [1, 0.62, 0.002]], env);
  const stp = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.44), K.flat(0x5a5a5a)); stp.position.set(0.72, 0.32, 0.003); env.add(stp);
  const mark = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 28), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true })); mark.position.set(0.42, 0.28, 0.004); env.add(mark);
  const wav = [0, 1, 2].map(i => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.03), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true })); w.position.set(-0.05, 0.36 - i * 0.08, 0.004); env.add(w); return w; });
  // 투입구 상자
  K.box(1.3, 0.8, 1.2, 0x4a4a4a, -3.4, 3.15, 0.7); K.box(0.9, 0.08, 0.2, 0x111111, -3.4, 3.3, 1.31);
  // 도장 + 잉크패드
  K.box(0.9, 0.12, 0.6, 0x222222, 2.4, 2.81, 1.3);
  const st = new THREE.Group(); scene.add(st);
  K.cyl(0.24, 0.24, 0.16, 0x2a2a2a, 0, 0, 0, st, 20); K.cyl(0.07, 0.09, 0.55, 0x6a5848, 0, 0.35, 0, st, 10);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), K.lam(0x6a5848)); knob.position.y = 0.7; st.add(knob);
  // 손 두 개(소매 + 주먹) — 화면 아래서 들어온다
  const mkArm = (sd) => { const g = new THREE.Group(); scene.add(g); const sl = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 1.8, 4, 10), K.lam(sd < 0 ? 0x5a5a5a : 0x7a7670)), 40); sl.rotation.x = Math.PI / 2; sl.position.z = 1.0; g.add(sl);
    const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), K.lam(0xc4c0b8)), 40); hd.scale.set(1, 0.7, 1.2); g.add(hd); return g; };
  const LA = mkArm(-1), RA = mkArm(1);
  LA.position.set(-0.85, 2.95, 1.3); LA.rotation.y = -0.5;
  cam.position.set(0.2, 4.6, 3.9); cam.lookAt(-0.1, 2.75, 0.5);
  return (t, ph) => {
    const u = (ph / 6.2832) % 1;
    // 0~0.2 패드에서 들어올림 → 0.2~0.38 봉투 위로 → 0.4 쾅 → 0.5 들어올림 → 0.6~0.9 패드로 복귀
    const press = K.win(ph, 0.38, 0.46, 0.03);
    const over = K.win(ph, 0.2, 0.62, 0.09);
    const sx = 2.4 + (0.42 - 2.4 + 0.0) * over, sz = 1.3 + (0.62 - 1.3) * over;
    const lift = 0.9 * K.win(ph, 0.08, 0.92, 0.1) * (1 - press);
    st.position.set(sx, 2.95 + lift, sz);
    RA.position.set(sx + 0.05, 3.7 + lift, sz + 0.25); RA.rotation.y = 0.45; RA.rotation.x = -0.6;
    const shown = u > 0.42 ? 1 : 0; const slide = K.win(ph, 0.66, 0.97, 0.08);
    mark.material.opacity = shown * (1 - slide * 0.0); wav.forEach(w => w.material.opacity = shown);
    if (u < 0.42) { mark.material.opacity = 0; wav.forEach(w => w.material.opacity = 0); }
    env.position.x = -1.4 * slide; env.position.z = 0.9 - 0.15 * slide;
    LA.position.x = -0.85 - 1.4 * slide; LA.position.y = 2.95 - 0.05 * press;
    pend.rotation.z = Math.sin(ph * 2) * 0.35; hand1.rotation.z = -ph;
    rm.update(ph, 0.08);
  };
}
