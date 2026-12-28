// 12/29 금로동 사설 '내 목소리가 케이스를 판다, 동의는 어디에' — 목소리를 빌리는 순간 신뢰까지 빌린다
// 밤 녹음 스튜디오 조정실. 유리창 너머 부스에서 성우(가상 인물)가 마이크 앞에서 손짓하며 말하고,
// 옆 부스의 속 빈 철사 마네킹이 반 박자 늦게 똑같은 손짓을 따라 한다. 조정실 콘솔 위엔 서명 칸이 빈 종이 한 장,
// 엔지니어가 그 종이를 가리키며 고개를 돌린다. 레벨 미터가 뛰고, 페이더가 오르내린다.
export const secs = 3;
export const meta = { place: '밤 녹음 스튜디오 조정실 콘솔과 유리창 너머 두 부스', where: 'indoor', time: 'night', camera: 'side', floor: 'carpet', figures: 'voice-and-mimic-mannequin', motion: ['speak-gesture', 'mannequin-delayed-mimic', 'level-meter-bounce', 'fader-slide', 'point-at-blank-form'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x1c1d1f); if (scene.fog) scene.fog.color = new THREE.Color(0x1c1d1f);
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.55;
  K.floor(scene, { style: 'carpet', color: '#5a5754', size: 80 });
  // 조정실과 부스 사이 벽(유리창 둘) — x = -2 평면, 카메라(+x)를 향함
  const wallM = K.lam(0x45423f);
  const mkWall = (w, h, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, h, w), wallM); m.position.set(-2, y, z); scene.add(m); };
  mkWall(30, 1.6, 0.8, -2); mkWall(1.2, 5, 4, -2); mkWall(1.2, 5, 4, -9.4); mkWall(1.2, 5, 4, 5.4);
  [[-5.4, 0], [1.6, 0]].forEach(([z]) => { const fr = K.box(0.2, 4.6, 6.6, 0x2a2a2a, -2, 4, z, scene); fr.material.transparent = true; fr.material.opacity = 0.0; });
  // 부스 안(어두운 벽 + 흡음 패널)
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(30, 9), K.lam(0x6b6862)); bw.rotation.y = Math.PI / 2; bw.position.set(-10, 4.5, -2); scene.add(bw);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) K.box(0.2, 1.4, 1.4, 0x55524e, -9.8, 3 + j * 2, -9 + i * 3, scene);
  // 부스 1: 성우, 부스 2: 철사 마네킹 (둘 다 카메라 쪽(+x)을 비스듬히 본다)
  const V = K.person(scene, { x: -6.6, z: -5.4, rot: -Math.PI / 2 + 0.35, coat: 0x8f8a82, hair: 'long', hairC: 0x2a2724 });
  const Mn = K.person(scene, { x: -6.6, z: 1.6, rot: -Math.PI / 2 - 0.35, coat: 0xd9d7d0, pants: 0xbdbab3, skin: 0xd9d7d0, hair: 'short', hairC: 0xd9d7d0 });
  Mn.root.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.wireframe = true; } });
  const mic = (z) => { K.cyl(0.05, 0.05, 3.6, 0x222222, -5.2, 1.8, z, scene, 6); const h = K.cyl(0.22, 0.22, 0.6, 0x333333, -5.2, 3.9, z, scene, 12); h.rotation.z = 1.2; K.cyl(0.4, 0.4, 0.05, 0x777777, -5.0, 3.9, z, scene, 16).rotation.z = Math.PI / 2; };
  mic(-5.4); mic(1.6);
  // 조정실 콘솔
  const con = new THREE.Group(); con.position.set(2.2, -1.0, -2); scene.add(con);
  K.box(2.4, 1.6, 12, 0x3a3836, 0, 0.8, 0, con);
  const top = K.box(2.8, 0.3, 12.4, 0x2e2c2a, -0.2, 2.75, 0, con); top.rotation.z = 0.18;
  const faders = []; for (let i = 0; i < 10; i++) { K.box(0.9, 0.05, 0.08, 0x111111, 0.2, 2.95, -4.5 + i * 0.6, con); faders.push(K.box(0.25, 0.18, 0.3, 0xdedbd2, 0.2, 3.02, -4.5 + i * 0.6, con)); }
  // 레벨 미터(두 줄: 진짜 목소리 / 복제 목소리)
  const meters = []; [-1.2, 1.2].forEach((dz, k) => { for (let i = 0; i < 2; i++) { const m = K.box(0.15, 1, 0.3, k ? 0xbdbab3 : 0xf0ede6, -0.9, 3.6, dz + i * 0.45, con); meters.push(m); } });
  K.box(0.1, 1.8, 3.2, 0x111111, -1.0, 3.9, 0, con);
  // 서명 칸이 빈 동의서와 펜
  const paper = K.box(1.3, 0.03, 0.95, 0xf4f2ec, -0.2, 3.02, 4.8, con); paper.rotation.z = 0.18;
  K.box(0.8, 0.02, 0.05, 0x333333, -0.25, 3.05, 4.95, con).rotation.z = 0.18;
  const pen = K.cyl(0.04, 0.04, 0.9, 0x222222, -0.2, 3.4, 4.4, con, 6); pen.rotation.x = 1.2;
  // 엔지니어(옆모습, 의자에 앉은 듯 낮게)
  const E = K.person(scene, { x: 4.2, z: 4.0, rot: 0.15, coat: 0x3d3b39, hair: 'short' });
  E.root.position.y = -0.7;
  K.cyl(0.7, 0.7, 0.2, 0x2a2a2a, 4.2, 1.05, 4.3, scene, 16);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.flat(0xf2efe6)); lamp.position.set(-2, 7.0, -5.4); scene.add(lamp);
  const lamp2 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.flat(0xf2efe6)); lamp2.position.set(-2, 7.0, 1.6); scene.add(lamp2);
  cam.fov = 48; cam.position.set(14.0, 6.8, 1.2); cam.lookAt(-4, 3.6, -1.8); cam.updateProjectionMatrix();
  return (t, ph) => {
    const g = (p) => ({ headYaw: 0.25 * Math.sin(p), headPitch: -0.05 + 0.08 * Math.sin(p * 2), lean: 0.08 * Math.sin(p),
      armR: { fwd: 1.2 + 0.5 * Math.sin(p * 2), out: 0.25 + 0.2 * Math.sin(p), elbow: 1.3 + 0.4 * Math.sin(p * 2) },
      armL: { fwd: 0.7 + 0.3 * Math.sin(p * 2 + 1), out: 0.1, elbow: 1.6 } });
    V.pose(g(ph)); Mn.pose(g(ph - 0.9));
    meters.forEach((m, i) => { const v = 0.4 + 0.6 * Math.abs(Math.sin(ph * (3 + (i % 2)) + i * 0.7 - (i >= 2 ? 0.9 : 0))); m.scale.y = v; m.position.y = 3.1 + v * 0.5; });
    faders.forEach((f, i) => { f.position.x = 0.2 + 0.3 * Math.sin(ph + i * 0.6); });
    const pt = K.win(ph, 0.3, 0.8, 0.1);
    E.pose({ headYaw: 0.5 * pt, headPitch: 0.35 * pt, torsoYaw: -0.25 * pt, lean: 0.12 * pt,
      armR: { fwd: 0.9 + 0.5 * pt, out: -0.1, point: pt > 0.4, elbow: 0.8 - 0.6 * pt }, armL: { fwd: 0.9, out: 0.05, elbow: 1.4 } });
    pen.rotation.z = 0.15 * Math.sin(ph * 2);
  };
}
