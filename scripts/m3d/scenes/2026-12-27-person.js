// 12/27 오늘의 광고인 알렉스 보거스키 — 광고를 '보는 것'에서 '노는 것'으로 바꾼 크리에이티브 디렉터
// 늦은 밤 오락실, 큰 버튼 게임기 앞에 선 사내(가상 묘사, 뒷모습)를 어깨 너머로 본다. 그가 버튼을 누를 때마다
// 유리 진열창 안의 인형이 팔을 들고 고개를 갸웃하며 명령을 따라 한다. 꼭대기 전구가 번갈아 깜박이고, 옆 기계의 바람개비가 돈다.
export const secs = 3;
export const meta = { place: '늦은 밤 오락실 큰 버튼 게임기와 유리 진열창 인형', where: 'indoor', time: 'night', camera: 'ots', floor: 'carpet', figures: 'solo-back-plus-puppet', motion: ['button-press', 'puppet-mimic', 'marquee-blink', 'pinwheel-spin'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2b2b2b); if (scene.fog) scene.fog.color = new THREE.Color(0x2b2b2b);
  K.room(scene, { w: 22, d: 16, h: 9, wall: 'brick', wallColor: '#6a6764', floorStyle: 'carpet', sides: true });
  // 게임기 몸통
  const cab = new THREE.Group(); cab.position.set(0, 0, -4); scene.add(cab);
  K.box(4.6, 2.2, 2.2, 0x3e3c39, 0, 1.1, 0, cab);              // 아래 받침
  const panel = K.box(4.6, 0.25, 1.4, 0x55524d, 0, 2.35, 0.55, cab); panel.rotation.x = 0.25;
  K.box(4.6, 4.6, 1.2, 0x3e3c39, 0, 4.7, -0.5, cab);            // 위 몸통
  // 유리 진열창(밝은 상자) 안 인형 무대
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.6), new THREE.MeshLambertMaterial({ color: 0x8f8b84 })); glass.position.set(0, 4.7, 0.11); cab.add(glass);
  const puppet = K.person(scene, { x: 0, z: 0, coat: 0xf2f0ea, pants: 0xcfcac0, hair: 'short', hairC: 0x8a857d, scale: 0.55 });
  const stage = new THREE.Group(); stage.position.set(0, 3.0, -3.75); scene.add(stage); stage.add(puppet.root); puppet.root.position.set(0, 0, 0); puppet.root.rotation.y = Math.PI; // 인형은 관객(카메라) 쪽을 본다
  // 꼭대기 전구 띠
  const bulbs = []; for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.flat(0xf4f2ea)); b.position.set(-2 + i * 0.5, 7.25, -3.9); scene.add(b); bulbs.push(b); }
  K.box(4.8, 0.7, 1.3, 0x2a2a2a, 0, 7.4, -4.5, scene);
  // 큰 버튼 셋 (원기둥)
  const btns = [-1.1, 0, 1.1].map((x, i) => { const g = new THREE.Group(); g.position.set(x, 2.55, -3.3); scene.add(g); K.cyl(0.36, 0.36, 0.08, 0x222222, 0, 0, 0, g, 18); const top = K.cyl(0.3, 0.3, 0.22, i === 1 ? 0xf0eee8 : 0x8a857d, 0, 0.13, 0, g, 18); return top; });
  // 옆 기계(어두운 실루엣)와 바람개비
  K.box(3, 6.5, 2, 0x2f2e2c, -6.5, 3.25, -5, scene); K.box(3, 6.5, 2, 0x2f2e2c, 6.5, 3.25, -5, scene);
  const pw = new THREE.Group(); pw.position.set(-5.6, 7.1, -3.8); scene.add(pw);
  for (let i = 0; i < 4; i++) { const bl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), new THREE.MeshLambertMaterial({ color: 0xd8d4ca, side: THREE.DoubleSide })); bl.geometry.translate(0.45, 0, 0); bl.rotation.z = i * Math.PI / 2; pw.add(bl); }
  // 사내(뒷모습)
  const P = K.person(scene, { x: 0.5, z: -1.4, coat: 0x4a4744, hair: 'short', hairC: 0x2a2a2a });
  cam.fov = 50; cam.position.set(3.0, 5.0, 5.2); cam.lookAt(-0.2, 4.0, -4); cam.updateProjectionMatrix();
  return (t, ph) => {
    const p1 = K.win(ph, 0.08, 0.28, 0.05), p2 = K.win(ph, 0.4, 0.6, 0.05), p3 = K.win(ph, 0.72, 0.9, 0.05);
    btns[0].position.y = 0.13 - 0.1 * p1; btns[1].position.y = 0.13 - 0.1 * p2; btns[2].position.y = 0.13 - 0.1 * p3;
    // 사내 오른손이 버튼을 차례로 누른다
    P.pose({ lean: -0.12, headPitch: -0.1, headYaw: 0.15 * Math.sin(ph), torsoYaw: 0.25 * p1 - 0.2 * p3,
      armR: { fwd: 0.9 + 0.25 * (p1 + p2 + p3), out: 0.05 + 0.2 * p1 - 0.1 * p3, elbow: 0.9 - 0.3 * (p1 + p2 + p3) },
      armL: { fwd: 0.6 + 0.9 * p2, out: 0.1, elbow: 1.2 - 0.6 * p2 } });
    // 인형이 따라 한다: 1번 → 오른팔 번쩍, 2번 → 두 팔, 3번 → 고개 갸웃
    puppet.pose({ headTilt: 0.4 * p3, headYaw: 0.2 * Math.sin(ph * 2), bob: 0.05 * p2,
      armR: { fwd: 2.8 * (p1 + p2), out: 0.2 }, armL: { fwd: 2.8 * p2, out: 0.2 } });
    bulbs.forEach((b, i) => { b.material.color.setHex(((i + Math.floor(ph / 6.2832 * 6)) % 2) ? 0xf4f2ea : 0x555555); });
    pw.rotation.z = -ph;
  };
}
