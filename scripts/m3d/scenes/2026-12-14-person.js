// 12/14 오늘의 광고인 스탠 프레버그(라디오 광고 풍자) — 밤, 옛 라디오 방송국 녹음 부스를 옆에서 본다.
// 왼쪽 부스 안 성우(옆모습)가 대본을 들고 옛 리본 마이크에 대고 손짓하며 말하고, 오른쪽 유리창 너머 조정실 기술자가 배를 잡고 웃어 몸이 들썩인다. 녹음 중 램프가 깜박이고, 마이크가 살짝 흔들리고, 대본 장이 넘어간다.
export const secs = 3;
export const meta = { place: '밤 옛 라디오 방송국 녹음 부스와 조정실 유리창', where: 'indoor', time: 'night', camera: 'side', floor: 'carpet', figures: 'two-facing', motion: ['onair-onair', 'script-page-flip', 'engineer-laugh-bob', 'mic-sway', 'hand-gesture'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x3a3937);
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.6;
  K.floor(scene, { style: 'carpet' });
  // 뒷벽: 흡음 패널 격자
  const pt = K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#8f8c86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#7d7a74' : '#a19e97'; g.fillRect(i * 64 + 4, j * 64 + 4, 56, 56); } });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshLambertMaterial({ map: pt })); wall.position.set(0, 6, -6); scene.add(wall);
  // 칸막이 벽 + 유리창 (부스 | 조정실)
  K.box(0.5, 9, 8, 0x5c5a56, 2.5, 4.5, -2, scene);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshBasicMaterial({ color: 0xd8d6cf, transparent: true, opacity: 0.35 })); glass.rotation.y = Math.PI / 2; glass.position.set(2.8, 4.6, -1.5); scene.add(glass);
  // 조정실 콘솔
  K.box(2.4, 1.3, 5, 0x3a3a3a, 5.2, 0.65, -1.5, scene);
  const knobs = []; for (let i = 0; i < 6; i++) knobs.push(K.cyl(0.12, 0.12, 0.2, 0xdddddd, 4.6, 1.4, -3.5 + i * 0.8, scene, 8));
  // 기술자(조정실, 성우 쪽을 보며 웃음)
  const E = K.person(scene, { x: 6.8, z: -1.2, rot: Math.PI / 2 + 0.25, coat: 0x7a7672, hair: 'short', hairC: 0x333333 });
  // 성우(부스 안, 마이크 앞 옆모습)
  const P = K.person(scene, { x: -3.6, z: -1.0, rot: -Math.PI / 2, coat: 0x2e2d2b, pants: 0x2a2a2a, hair: 'short', hairC: 0x2a2826 });
  const spL = P.torso.children.find(c => c.isGroup && c.position.x < 0); const elL = spL.children.find(c => c.isGroup);
  const scriptG = new THREE.Group(); scriptG.position.set(0, -0.9, -0.2); elL.add(scriptG);
  K.box(0.9, 1.2, 0.04, 0xf2f0ea, 0, 0, 0, scriptG); scriptG.rotation.x = -0.5;
  const pg = new THREE.Group(); pg.position.set(-0.35, 0, 0.03); scriptG.add(pg);
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshLambertMaterial({ color: 0xe6e3da, side: THREE.DoubleSide })); page.position.x = 0.35; pg.add(page);
  // 옛 리본 마이크 + 스탠드
  const micG = new THREE.Group(); micG.position.set(-1.6, 0, -1.0); scene.add(micG);
  K.cyl(0.5, 0.6, 0.12, 0x222222, 0, 0.06, 0, micG, 16); K.cyl(0.05, 0.05, 3.6, 0x2a2a2a, 0, 1.8, 0, micG, 6);
  const head = new THREE.Group(); head.position.y = 3.9; micG.add(head);
  const cap = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.5, 6, 12), K.lam(0x9a9893)); head.add(K.inked(cap, 30));
  for (let i = -2; i <= 2; i++) K.box(0.6, 0.02, 0.02, 0x333333, 0, i * 0.15, -0.3, head).rotation.y = Math.PI / 2;
  K.box(0.5, 0.08, 0.08, 0x222222, 0, -0.5, 0, head);
  // 녹음 중 램프(글자 없음)
  const onairG = new THREE.Group(); onairG.position.set(-1, 7.8, -5.8); scene.add(onairG);
  K.box(1.6, 0.8, 0.3, 0x1a1a1a, 0, 0, 0, onairG);
  const onair = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), K.flat(0x555555)); onair.position.set(0, 0, 0.17); onairG.add(onair);
  K.shot(cam, 'side', [0.5, 3.4, -1.2], 4);
  cam.position.set(-3.5, 4.6, 8.5); cam.lookAt(1.4, 3.0, -1.4);
  return (t, ph) => {
    const talk = Math.sin(ph * 4);
    const g = K.win(ph, 0.15, 0.5, 0.08);
    P.pose({ headYaw: 0.05, headPitch: 0.05 + 0.05 * talk, lean: 0.06,
      armR: { fwd: 0.6 + 0.9 * g, out: 0.25 + 0.2 * g, elbow: 1.2 - 0.6 * g, point: g > 0.5 },
      armL: { fwd: 1.0, out: 0.0, elbow: 1.7 } });
    const flip = K.win(ph, 0.62, 0.86, 0.06); pg.rotation.y = -Math.PI * 0.85 * flip;
    const laugh = K.win(ph, 0.3, 0.9, 0.1);
    E.pose({ headYaw: -0.3, headPitch: -0.3 * laugh + 0.05 * Math.sin(ph * 8) * laugh, lean: 0.25 * laugh, bob: 0.08 * laugh * Math.abs(Math.sin(ph * 8)),
      armL: { fwd: 0.5 + 0.2 * laugh, out: -0.15, elbow: 1.8 * laugh + 0.4 }, armR: { fwd: 0.5 + 0.2 * laugh, out: -0.15, elbow: 1.8 * laugh + 0.4 } });
    head.rotation.z = 0.04 * Math.sin(ph * 2); head.rotation.x = 0.03 * Math.sin(ph * 3);
    onair.material.color.setScalar(K.win(ph, 0.0, 0.5, 0.03) > 0.5 ? 0.95 : 0.3);
    knobs.forEach((k, i) => k.rotation.y = Math.sin(ph + i));
  };
}
