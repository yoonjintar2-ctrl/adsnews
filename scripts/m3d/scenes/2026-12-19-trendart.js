// 12/19 금로동 트렌드 '브랜드 살리기'에 붙는 그림 — 흐린 아침 상가 골목, 내려오던 작은 음료 가게 셔터를 손님 넷이 두 팔로 밀어 올린다.
// 셔터 아랫단이 오르내리고, 가게 지붕 위 커다란 음료 컵 모형이 천천히 돈다. 줄무늬 차양 끝이 바람에 펄럭인다.
export const secs = 3;
export const meta = { place: '흐린 아침 상가 골목 작은 음료 가게 셔터 앞', where: 'outdoor', time: 'overcast', camera: 'wide', floor: 'asphalt', figures: 'crowd-back-push', motion: ['shutter-lift', 'arms-push-up', 'cup-sign-spin', 'awning-flutter', 'snow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast' });
  K.floor(scene, { style: 'asphalt' });
  const M = (geo, c, x, y, z, p, th = 50) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  // 인도 턱
  K.box(30, 0.25, 4, 0xb4b1aa, 0, 0.12, -3.5, scene);
  // 가게 정면(벽 + 가운데 큰 입구)
  const wallC = 0x9c978e, z0 = -5.4;
  K.box(3.2, 8.4, 0.6, wallC, -5.6, 4.2, z0, scene); K.box(3.2, 8.4, 0.6, wallC, 5.6, 4.2, z0, scene); K.box(14.4, 1.6, 0.6, wallC, 0, 7.6, z0, scene);
  // 이웃 가게(양옆, 낮고 닫힘)
  K.box(6, 5, 0.6, 0x7d7973, -10.6, 2.5, z0 - 0.2, scene); K.box(6, 5.6, 0.6, 0x86827b, 10.6, 2.8, z0 - 0.2, scene);
  // 가게 안: 밝은 안쪽 + 카운터 + 컵들
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(8, 6.8), K.flat(0xe4e0d4)); inside.position.set(0, 3.4, z0 - 1.2); scene.add(inside);
  K.box(7.6, 1.3, 0.8, 0x4a4540, 0, 0.65, z0 - 0.8, scene);
  [-2.4, -1.2, 1.4, 2.6].forEach((x, i) => { const c = M(new THREE.CylinderGeometry(0.28, 0.22, 0.8, 16), 0xf0ece2, x, 1.7, z0 - 0.8); });
  // 셔터: 위에서 내려오는 판(줄무늬), 아랫단 높이를 매 프레임 바꾼다
  const st = K.canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#8b8780'; g.fillRect(0, 0, W, H); g.strokeStyle = '#3a3835'; g.lineWidth = 4; for (let y = 0; y < H; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } });
  st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(1, 3);
  const shutter = new THREE.Mesh(new THREE.PlaneGeometry(8, 1), new THREE.MeshLambertMaterial({ map: st })); shutter.geometry.translate(0, -0.5, 0); shutter.position.set(0, 6.8, z0 + 0.32); scene.add(shutter);
  const bar = K.box(8.2, 0.22, 0.3, 0x2a2826, 0, 3, z0 + 0.4, scene);
  const box_ = K.box(8.4, 0.7, 0.7, 0x3a3835, 0, 7.05, z0 + 0.35, scene);
  // 줄무늬 차양(끝단이 펄럭임)
  const aw = new THREE.Group(); aw.position.set(0, 7.5, z0 + 0.4); scene.add(aw);
  const flaps = []; for (let i = 0; i < 9; i++) { const f = new THREE.Group(); f.position.set(-4 + i * 1.0 + 0.5, 0, 0); aw.add(f);
    const p = K.box(1.0, 0.08, 1.8, i % 2 ? 0xf1eee6 : 0x2c2a27, 0, -0.45, 0.85, f); p.rotation.x = 0.5;
    const tip = new THREE.Group(); tip.position.set(0, -0.9, 1.65); f.add(tip); const t = M(new THREE.CircleGeometry(0.5, 16, Math.PI, Math.PI), i % 2 ? 0xf1eee6 : 0x2c2a27, 0, 0, 0, tip, 0); flaps.push([tip, i]); }
  // 지붕 위 커다란 컵 모형
  const cup = new THREE.Group(); cup.position.set(0, 8.5, z0); scene.add(cup);
  M(new THREE.CylinderGeometry(0.9, 0.65, 1.9, 24), 0xeeeae0, 0, 0.95, 0, cup); M(new THREE.SphereGeometry(0.92, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xd8d3c8, 0, 1.9, 0, cup);
  const straw = K.cyl(0.08, 0.08, 1.6, 0x2a2826, 0.25, 2.8, 0, cup, 8); straw.rotation.z = -0.25;
  for (let i = 0; i < 9; i++) M(new THREE.SphereGeometry(0.15, 10, 8), 0x1f1d1b, Math.cos(i * 2.1) * 0.5, 0.25 + (i % 3) * 0.17, Math.sin(i * 2.1) * 0.5, cup, 0);
  K.box(0.2, 0.6, 0.2, 0x3a3835, 0, -0.1, 0, cup);
  // 손님 넷(뒷모습, 팔을 위로)
  const ppl = [[-2.7, -3.2, 0x55514c, 'short', 1, true], [-0.9, -3.0, 0xa7a297, 'long', 0.93, false], [0.95, -3.1, 0xd6d2c8, 'bun', 0.95, false], [2.75, -3.3, 0x403c38, 'cap', 1.02, true]]
    .map(([x, z, c, h, s, bp]) => K.person(scene, { x, z, coat: c, hair: h, scale: s, backpack: bp }));
  K.streetLamp(scene, { x: -8.2, z: -2.2, h: 6.5 });
  const sn = K.weather(scene, { kind: 'snow', n: 90, box: [26, 12, 10], z0: 0 });
  cam.position.set(0.6, 3.4, 10.5); cam.lookAt(0, 4.3, -4);
  return (t, ph) => {
    const lift = 0.5 + 0.5 * Math.sin(ph - 0.6);            // 0..1 밀어 올림
    const bottom = 4.35 + 0.75 * lift;                         // 셔터 아랫단 높이
    const L = 6.8 - bottom; shutter.scale.y = L; st.repeat.set(1, L * 0.6); bar.position.y = bottom;
    ppl.forEach((P, i) => { const push = lift + 0.08 * Math.sin(ph * 4 + i);
      P.pose({ bob: 0.15 * lift, lean: -0.08 - 0.06 * lift, headPitch: -0.35 - 0.1 * lift, headYaw: 0.1 * Math.sin(ph * 2 + i),
        armL: { fwd: 2.55 + 0.25 * push, out: 0.12, elbow: 0.35 - 0.25 * push }, armR: { fwd: 2.55 + 0.25 * push, out: 0.12, elbow: 0.35 - 0.25 * push } }); });
    cup.rotation.y = ph; cup.position.y = 8.5 + 0.08 * Math.sin(ph * 2);
    flaps.forEach(([f, i]) => { f.rotation.x = 0.25 * Math.sin(ph * 3 + i * 0.6); });
    sn.update(ph);
  };
}
