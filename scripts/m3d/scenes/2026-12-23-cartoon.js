// 12/23 금로동 사설 「시안 먼저, 계약서는 반년 뒤…늦게 온 종이 한 장」
// 밤 촬영 스튜디오: 콘티 보드의 시안 종이가 한 장씩 넘어가고, 감독은 보드를 가리키며 재촉한다.
// 아트 담당은 새 시안을 들고 고개를 갸웃. 저 뒤편 어둠에서 종이비행기(계약서) 하나가 아주 느리게 날아오지만 아직 반도 못 왔다.
export const secs = 3;
export const meta = { place: '밤 광고 촬영 스튜디오 콘티 보드와 소프트박스 조명', where: 'indoor', time: 'night', camera: 'dutch', floor: 'plain', figures: 'two-facing', motion: ['storyboard-flip', 'director-point', 'paper-plane-glide', 'softbox-breathe', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x1c1c1c); scene.fog = new THREE.Fog(0x1c1c1c, 20, 60);
  K.floor(scene, { style: 'plain', color: '#77756f', size: 80 });
  // 사이클로라마(휘어진 흰 벽) 대신 뒤쪽 큰 흰 천
  const cyc = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), K.lam(0xcfccc4)); cyc.position.set(5, 4.5, -9); cyc.rotation.y = -0.3; scene.add(cyc);
  // 소프트박스 조명(스탠드 + 상자)
  const sb = new THREE.Group(); sb.position.set(-7, 0, -3); scene.add(sb);
  K.cyl(0.08, 0.08, 6, 0x2a2a2a, 0, 3, 0, sb, 6); [0, 2.1, 4.2].forEach(a => { const l = K.cyl(0.05, 0.05, 1.8, 0x2a2a2a, Math.cos(a) * 0.6, 0.6, Math.sin(a) * 0.6, sb, 6); l.rotation.z = Math.cos(a) * 0.6; l.rotation.x = -Math.sin(a) * 0.6; });
  const boxL = K.box(2.6, 2.6, 0.9, 0x2a2a2a, 0, 6.2, 0, sb); boxL.rotation.y = 0.7;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), K.flat(0xf4f2ea)); face.position.set(0.32, 6.2, 0.4); face.rotation.y = 0.7; sb.add(face);
  // 카메라 삼각대
  const camG = new THREE.Group(); camG.position.set(6.5, 0, 1.5); camG.rotation.y = 0.6; scene.add(camG);
  [0, 2.1, 4.2].forEach(a => { const l = K.cyl(0.06, 0.06, 3.6, 0x222222, Math.cos(a) * 0.5, 1.7, Math.sin(a) * 0.5, camG, 6); l.rotation.z = Math.cos(a) * 0.28; l.rotation.x = -Math.sin(a) * 0.28; });
  K.box(1.2, 0.9, 1.8, 0x262626, 0, 3.9, 0, camG); const lens = K.cyl(0.35, 0.4, 0.9, 0x111111, 0, 3.9, -1.3, camG, 14); lens.rotation.x = Math.PI / 2;
  // 콘티 보드(이젤) — 시안 종이 3장이 차례로 위로 넘어간다
  const easel = new THREE.Group(); easel.position.set(0.2, 0, -3.2); scene.add(easel);
  [-1, 1].forEach(s => { const l = K.cyl(0.07, 0.07, 5.2, 0x3a3a3a, s * 1.3, 2.5, 0.2, easel, 6); l.rotation.z = s * 0.1; });
  K.box(3.4, 2.6, 0.1, 0x4a4844, 0, 4.0, 0, easel);
  const sketchT = i => K.canvasTex(256, 192, (g, w, h) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 3;
    for (let c = 0; c < 3; c++) { g.strokeRect(14 + c * 80, 30, 68, 52); g.strokeRect(14 + c * 80, 110, 68, 52); }
    g.beginPath(); g.arc(48 + i * 60, 56, 12, 0, 7); g.stroke(); g.beginPath(); g.moveTo(100, 150 - i * 10); g.lineTo(140, 125); g.lineTo(180, 150); g.stroke(); });
  const sheets = [0, 1, 2].map(i => { const p = new THREE.Group(); p.position.set(0, 5.3, 0.08 + i * 0.03); easel.add(p);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshLambertMaterial({ map: sketchT(i), side: THREE.DoubleSide })); m.position.y = -1.2; p.add(m); return p; });
  // 감독(왼쪽, 보드를 가리킴) / 아트 담당(오른쪽, 시안 종이를 들고 갸웃)
  const D = K.person(scene, { x: -2.6, z: -0.4, rot: 0.5, coat: 0x3c3c3c, hair: 'cap' });
  const A = K.person(scene, { x: 2.9, z: -0.2, rot: -0.55, coat: 0x8a8782, hair: 'bun', hairC: 0x2a2a2a });
  const held = K.box(1.3, 1.0, 0.03, 0xf2f0e8, 0, -1.0, -0.25, A.torso.children.find(c => c.isGroup && c.position.x > 0) || A.torso); held.rotation.x = -0.3;
  // 종이비행기(계약서) — 뒤 어둠에서 아주 느리게
  const plane = new THREE.Group(); scene.add(plane);
  const pm = K.lam(0xfaf8f0, { side: THREE.DoubleSide });
  const wingGeo = new THREE.BufferGeometry(); wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.9, -0.55, 0, 0.6, 0, -0.08, 0.6, 0, 0, -0.9, 0.55, 0, 0.6, 0, -0.08, 0.6], 3)); wingGeo.computeVertexNormals();
  plane.add(K.inked(new THREE.Mesh(wingGeo, pm), 20)); plane.scale.setScalar(2.4);
  K.shot(cam, 'dutch', [0, 3.6, -1.5], 15); cam.position.set(6.2, 3.4, 11.5); cam.lookAt(-0.3, 3.8, -2); cam.rotation.z += 0.11;
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    sheets.forEach((s, i) => { const k = Math.min(1, Math.max(0, (u - 0.12 - (2 - i) * 0.22) / 0.14)); s.rotation.x = -Math.PI * 0.92 * k * (1 - K.win(ph, 0.9, 1.3, 0.04)); });
    const tap = K.win(ph, 0.1, 0.8, 0.06);
    D.pose({ headYaw: -0.5, torsoYaw: -0.3, lean: 0.05, armR: { fwd: 1.5 + 0.12 * Math.sin(ph * 6) * tap, out: -0.1, point: true }, armL: { fwd: 0.4, elbow: 1.6 } });
    A.pose({ headYaw: 0.7 + 0.2 * Math.sin(ph), headTilt: 0.25 * Math.sin(ph), torsoYaw: 0.2, armR: { fwd: 1.1, elbow: 0.8 }, armL: { fwd: 0.2 + 0.4 * K.win(ph, 2.5, 4.5, 0.3), elbow: 2.2 } });
    const pu = 0.5 - 0.5 * Math.cos(ph);
    plane.position.set(9 - pu * 4.5, 7.5 + 0.3 * Math.sin(ph * 2), -12 + pu * 4); plane.rotation.set(0.1 * Math.sin(ph * 2), -2.2, 0.25 * Math.sin(ph * 2));
    face.material.color.setScalar(0.88 + 0.08 * Math.sin(ph));
  };
}
