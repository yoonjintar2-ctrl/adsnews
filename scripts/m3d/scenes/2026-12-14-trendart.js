// 12/14 금로동 트렌드 '초저가 크리스마스' — 맑은 낮, 동네 시장 골목 좌판을 낮은 데서 올려다본다.
// 좌판 위 손바닥만 한 탁상 트리들이 줄지어 있고, 옆모습 손님이 작은 트리 하나를 들어 올려 이리저리 돌려 보며, 다른 손바닥 위 동전 하나가 반짝 튀어 오른다. 트리 장식 방울이 흔들리고, 차양 끝 술이 살랑이며, 새 한 마리가 지나간다.
export const secs = 3;
export const meta = { place: '맑은 낮 동네 시장 골목 좌판 위 탁상 트리 줄', where: 'outdoor', time: 'day', camera: 'low', floor: 'asphalt', figures: 'solo-side', motion: ['lift-tree-turn', 'coin-flip', 'ornament-swing', 'awning-fringe', 'bird'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', clouds: 2, sun: true });
  K.floor(scene, { style: 'asphalt' });
  // 좌판(접이식 탁자) + 천
  K.box(12, 0.25, 3, 0x8a8478, 0, 2.2, -2, scene);
  [-5.6, 5.6].forEach(x => [-3.2, -0.8].forEach(z => K.cyl(0.08, 0.08, 2.2, 0x333333, x, 1.1, z, scene, 6)));
  K.box(12.2, 0.8, 0.05, 0xd8d4ca, 0, 1.75, -0.48, scene);
  // 차양 + 술
  K.box(13, 0.15, 4.5, 0x5a5854, 0, 6.2, -2.2, scene).rotation.x = -0.15;
  const fr = []; for (let i = 0; i < 18; i++) { const g = new THREE.Group(); g.position.set(-6.2 + i * 0.73, 5.85, 0.0); scene.add(g); K.box(0.18, 0.6, 0.04, i % 2 ? 0x2a2a2a : 0xe6e3dc, 0, -0.3, 0, g); fr.push(g); }
  // 차양 기둥
  [-6.4, 6.4].forEach(x => K.cyl(0.1, 0.1, 6.2, 0x333333, x, 3.1, 0, scene, 6));
  // 탁상 트리 줄
  const balls = [];
  const mini = (x, z, h, parent) => { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
    K.cyl(0.25, 0.3, 0.35, 0x4a4440, 0, 0.17, 0, g, 10);
    for (let k = 0; k < 3; k++) { const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.75 * h - k * 0.18 * h, 0.7 * h, 10), K.lam(0x5e6a58)), 30); c.position.y = 0.55 * h + k * 0.38 * h; g.add(c); }
    const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.15 * h), K.flat(0xf0eee6)); st.position.y = 1.65 * h; g.add(st);
    for (let k = 0; k < 3; k++) { const bg = new THREE.Group(); bg.position.set(Math.cos(k * 2.1) * 0.45 * h, 0.75 * h + k * 0.25 * h, Math.sin(k * 2.1) * 0.45 * h + 0.2); g.add(bg); const b = new THREE.Mesh(new THREE.SphereGeometry(0.09 * h + 0.03, 8, 6), K.lam(k % 2 ? 0xeeeeee : 0x333333)); b.position.y = -0.12; bg.add(b); balls.push(bg); }
    return g; };
  const row = new THREE.Group(); row.position.y = 2.33; scene.add(row);
  [-5, -3.6, -2.2, -0.8, 2.2, 3.6, 5].forEach((x, i) => mini(x, -2 + (i % 2) * 0.6, 0.9 + (i % 3) * 0.2, row));
  // 손님(옆모습, 좌판 앞 오른쪽 → 왼쪽을 봄)
  const P = K.person(scene, { x: 1.2, z: 0.9, rot: -Math.PI / 2 + 0.35, coat: 0x6e6b66, hair: 'bun', hairC: 0x2a2a2a });
  const spR = P.torso.children.find(c => c.isGroup && c.position.x > 0); const elR = spR.children.find(c => c.isGroup);
  const held = new THREE.Group(); held.position.set(0, -1.05, -0.15); elR.add(held); held.scale.setScalar(0.55);
  const ht = mini(0, 0, 1.0, held);
  const spL = P.torso.children.find(c => c.isGroup && c.position.x < 0); const elL = spL.children.find(c => c.isGroup);
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 18), K.lam(0xe8e6de)); coin.position.set(0, -1.0, -0.1); elL.add(K.inked(coin, 20));
  // 뒤 골목 벽
  K.box(40, 8, 0.5, 0x9b9891, 0, 4, -8, scene);
  for (let i = 0; i < 4; i++) K.box(2.2, 2.6, 0.2, 0x6f6c66, -12 + i * 8, 3.6, -7.7, scene);
  const bird = K.bird(scene, { cx: -2, cy: 9.5, cz: -6, rx: 9, rz: 2, s: 0.8 });
  cam.position.set(-1.0, 1.1, 10.5); cam.lookAt(0.2, 3.4, -1.5);
  return (t, ph) => {
    const lift = K.win(ph, 0.1, 0.75, 0.12);
    P.pose({ headYaw: 0.1 + 0.25 * lift, headPitch: 0.15 * lift - 0.1, torsoYaw: 0.1 * lift,
      armR: { fwd: 0.9 + 0.7 * lift, out: 0.15, elbow: 1.0 - 0.3 * lift },
      armL: { fwd: 0.8, out: -0.05, elbow: 1.5 } });
    held.rotation.y = Math.sin(ph * 2) * 0.9 * lift;
    const c = K.win(ph, 0.78, 0.98, 0.04); coin.position.y = -1.0 + 0.6 * Math.sin(Math.PI * c); coin.rotation.x = c * Math.PI * 4;
    balls.forEach((b, i) => { b.rotation.z = 0.35 * Math.sin(ph * 2 + i); b.rotation.x = 0.2 * Math.cos(ph * 2 + i * 0.7); });
    fr.forEach((g, i) => { g.rotation.x = 0.25 * Math.sin(ph + i * 0.5); });
    bird.update(ph); sk.update(ph, 2);
  };
}
