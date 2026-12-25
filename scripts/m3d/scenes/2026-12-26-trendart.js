// 12/26 금로동 트렌드 '초단기 유행' — 버터떡 10일, 두쫀쿠 17일. 유행이 일력 넘기듯 빨리 바뀐다
// 맑은 낮 제과 공방 작업대 위를 바짝 다가가 본다(손만). 케이크 받침 위 디저트가 쏙 들어가고 다른 디저트가 쏙 올라오며 바뀌고,
// 벽의 일력 낱장이 한 장씩 뜯겨 날아가며, 주방 타이머 바늘이 돈다. 오른손이 새 디저트를 받침에 올리고 왼손은 휴대폰을 들어 찍는다.
export const secs = 3;
export const meta = { place: '맑은 낮 제과 공방 작업대 위 케이크 받침과 일력', where: 'indoor', time: 'day', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['dessert-swap', 'calendar-page-fly', 'timer-spin', 'hand-place', 'phone-raise'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.room(scene, { w: 16, d: 10, h: 8, wall: 'panel', floorStyle: 'wood', windowAt: [-5, 4.4, 3.4, 2.6] });
  // 작업대
  K.box(12, 0.35, 4.5, 0x8d877c, 0, 3.0, 0, scene);
  K.box(11.6, 2.8, 4.2, 0x5f5a52, 0, 1.4, 0, scene);
  // 케이크 받침(유리 돔 없이)
  const stand = new THREE.Group(); stand.position.set(0, 3.17, 0.2); scene.add(stand);
  K.cyl(0.35, 0.5, 0.9, 0xdedbd3, 0, 0.45, 0, stand, 18); K.cyl(1.5, 1.5, 0.1, 0xe9e7e1, 0, 0.95, 0, stand, 28);
  // 디저트 세 종(떡 덩어리 / 둥근 쿠키 / 롤) — 번갈아 올라온다
  const ds = [];
  const d1 = new THREE.Group(); K.box(1.3, 0.55, 0.9, 0xe3d8bf, 0, 0.28, 0, d1); K.box(1.32, 0.12, 0.92, 0xb59b6a, 0, 0.6, 0, d1); ds.push(d1);
  const d2 = new THREE.Group(); [[-0.45, 0], [0.45, 0], [0, 0.45]].forEach(([x, z]) => { K.cyl(0.42, 0.42, 0.45, 0x6b5a48, x, 0.23, z, d2, 16); }); ds.push(d2);
  const d3 = new THREE.Group(); const r = K.cyl(0.45, 0.45, 1.5, 0xf1efe9, 0, 0.45, 0, d3, 20); r.rotation.z = Math.PI / 2; const sp = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.05, 6, 16), K.lam(0x9a8f80)), 30); sp.position.set(0.76, 0.45, 0); sp.rotation.y = Math.PI / 2; d3.add(sp); ds.push(d3);
  ds.forEach(d => { d.position.y = 1.0; stand.add(d); });
  // 벽 일력(낱장 여러 장)
  const cal = new THREE.Group(); cal.position.set(3.6, 5.6, -4.85); scene.add(cal);
  K.box(2.0, 0.3, 0.2, 0x2d2d2d, 0, 1.25, 0, cal);
  const pageTex = (n) => K.canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#efede7'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; for (let i = 0; i < n; i++) g.fillRect(28 + (i % 3) * 26, 34 + Math.floor(i / 3) * 26, 16, 16); });
  K.box(1.9, 2.2, 0.08, new THREE.MeshLambertMaterial({ map: pageTex(5) }), 0, 0, 0.02, cal);
  const flyers = []; for (let i = 0; i < 3; i++) { const pg = K.inked(new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.2), new THREE.MeshLambertMaterial({ map: pageTex(2 + i), side: THREE.DoubleSide })), 20); cal.add(pg); flyers.push(pg); }
  // 주방 타이머
  const tm = new THREE.Group(); tm.position.set(-3.4, 3.17, 0.9); scene.add(tm);
  K.cyl(0.6, 0.65, 0.7, 0xd9d6cf, 0, 0.35, 0, tm, 22);
  const dial = new THREE.Group(); dial.position.y = 0.72; tm.add(dial); K.box(0.08, 0.04, 0.5, 0x111111, 0, 0, -0.22, dial);
  // 손(소매 + 손) 두 개
  function hand(c) { const g = new THREE.Group(); scene.add(g); const s = K.cyl(0.2, 0.24, 3.2, c, 0, 0, 1.6, g, 12); s.rotation.x = Math.PI / 2; K.box(0.42, 0.18, 0.55, 0xb8b4ae, 0, 0, -0.25, g); K.box(0.14, 0.14, 0.35, 0xb8b4ae, -0.32, 0.05, -0.15, g); return g; }
  const HR = hand(0x2f2f2f); const held = new THREE.Group(); HR.add(held); held.position.set(0, -0.2, -0.75);
  K.box(0.9, 0.35, 0.6, 0xd8cfbd, 0, -0.2, 0, held); K.box(0.92, 0.1, 0.62, 0x6b5a48, 0, 0.0, 0, held);
  const HL = hand(0x5c5a56); const phone = K.box(0.6, 1.1, 0.08, 0x151515, 0, 0.55, -0.5, HL);
  // 가까이(클로즈업)
  cam.position.set(0.4, 6.0, 7.2); cam.lookAt(0.2, 3.9, -0.8); cam.fov = 46; cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ((ph / 6.2832) % 1 + 1) % 1;
    // 디저트 교대: 한 번에 하나, 1/3 구간씩
    ds.forEach((d, i) => { const w = K.win(ph, i / 3 + 0.02, i / 3 + 0.31, 0.05); d.position.y = 1.0 - 1.2 * (1 - w); d.visible = w > 0.02; d.rotation.y = 0.6 * u; });
    // 일력: 한 장씩 뜯겨 날아감
    flyers.forEach((pg, i) => { const a = ((u * 3 - i + 3) % 3) / 3; const f = Math.min(1, a * 1.6); pg.position.set(f * 2.2, -f * 1.4, 0.06 + f * 1.8); pg.rotation.set(-f * 1.0, -f * 0.8, -f * 1.4); pg.visible = a < 0.62; });
    dial.rotation.y = -ph;
    // 오른손: 빈 받침에 새 디저트를 올리는 동작
    const pr = K.win(ph, 0.62, 0.95, 0.06);
    HR.position.set(2.2 - 1.6 * pr, 4.6 - 0.25 * pr, 1.6 - 1.0 * pr); HR.rotation.set(0.15, 0.5, 0);
    held.visible = pr > 0.05;
    const up = K.win(ph, 0.05, 0.55, 0.1);
    HL.position.set(-2.4, 4.3 + 0.7 * up, 2.4); HL.rotation.set(-0.2 - 0.3 * up, -0.5, 0.1);
  };
}
