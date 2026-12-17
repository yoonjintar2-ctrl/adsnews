// 12/18 광고인 해든 선드블롬(산타를 그린 광고 화가) — 눈 쌓인 밤 지붕 위. 화가가 이젤을 펴고 앉았고, 굴뚝에서 모델이 쏙 올라와 손을 흔든다.
// 화폭 속 얼굴도 같이 윙크한다. (화가는 뒷모습, 화폭은 특정 브랜드 그림이 아닌 흰 수염 할아버지)
export const secs = 3;
export const meta = { place: '눈 쌓인 밤 지붕 위 굴뚝 앞 이젤', where: 'outdoor', time: 'night', camera: 'ots', floor: 'plain', figures: 'painter-and-model', motion: ['brush-dab', 'model-pop-up', 'canvas-wink', 'model-wave', 'palette-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', stars: 16 });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 1.0; const key = scene.children.find(o => o.isDirectionalLight); if (key) { key.position.set(5, 9, 12); key.intensity = 0.9; }
  const M = (geo, c, x, y, z, p, th = 60) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  M(new THREE.CircleGeometry(4.6, 48), K.flat(0xf2eee2), -9.5, 12.5, -40, scene, 0); M(new THREE.CircleGeometry(0.8, 24), K.flat(0xd6d0c0), -10.8, 13.6, -39.8, scene, 0); M(new THREE.CircleGeometry(0.5, 24), K.flat(0xd6d0c0), -8.2, 11, -39.8, scene, 0);
  // 지붕: 앞이 높고 뒤로 흘러내리는 눈 비탈 + 처마
  K.box(17, 0.6, 11, 0xe9e9e6, 0, -0.3, -1, scene); K.box(17.6, 0.5, 0.5, 0x5a534a, 0, -0.35, -6.7, scene);
  for (let i = 0; i < 9; i++) { const c = M(new THREE.ConeGeometry(0.16, 0.5 + (i % 3) * 0.3, 8), 0xf4f4f0, -7.5 + i * 1.9, -0.8 - (i % 3) * 0.15, -6.9, scene, 0); c.rotation.x = Math.PI; }
  // 멀리 눈 덮인 숲
  for (let i = 0; i < 13; i++) { const x = -25 + i * 4.2, h = 4 + (i * 5 % 4); M(new THREE.ConeGeometry(2, h, 7), 0x4d514d, x, -3 + h / 2, -24 - (i % 3) * 3, scene, 30); M(new THREE.ConeGeometry(1, h * 0.42, 7), 0xe8e8e4, x, -2.95 + h * 0.8, -23.95 - (i % 3) * 3, scene, 0); }
  // 굴뚝과 모델
  const bt = K.canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#a89c8e'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1f1a16'; g.lineWidth = 8; for (let y = 0; y <= H; y += 43) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); for (let x = (y / 43 % 2) * 42; x <= W; x += 85) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 43); g.stroke(); } } });
  const ch = new THREE.Group(); ch.position.set(3.9, 0, -3); scene.add(ch);
  const bm = new THREE.MeshLambertMaterial({ map: bt }); K.box(3, 3, 2.4, bm, 0, 1.5, 0, ch);
  [[0, 1.25, 3.5, 0.5], [0, -1.25, 3.5, 0.5], [1.55, 0, 0.5, 2.6], [-1.55, 0, 0.5, 2.6]].forEach(([x, z, w, d]) => { K.box(w, 0.35, d, 0x6a6057, x, 3.1, z, ch); K.box(w, 0.28, d, 0xf6f6f2, x, 3.4, z, ch); });
  const S = new THREE.Group(); ch.add(S);
  const R = 0x57504a, W_ = 0xf7f6f1, sk = K.flat(0xb5aa9c);
  const bd = M(new THREE.SphereGeometry(1.05, 24, 18), R, 0, 0, 0, S); bd.scale.set(1, 1.2, 0.85); M(new THREE.TorusGeometry(0.62, 0.24, 12, 26), W_, 0, 0.95, 0.05, S, 0).rotation.x = Math.PI / 2;
  const hd = new THREE.Group(); hd.position.set(0, 1.25, 0.1); S.add(hd);
  M(new THREE.SphereGeometry(0.72, 24, 18), sk, 0, 0.45, 0, hd); const brd = M(new THREE.SphereGeometry(0.72, 24, 18), K.flat(0xfdfcf8), 0, -0.1, 0.3, hd); brd.scale.set(1.05, 0.95, 0.75);
  [-1, 1].forEach(s => { const m = M(new THREE.SphereGeometry(0.24, 14, 10), K.flat(0xfdfcf8), s * 0.2, 0.36, 0.8, hd, 0); m.scale.set(1.3, 0.55, 0.6); m.rotation.z = -s * 0.35; M(new THREE.SphereGeometry(0.1, 10, 8), K.flat(0x111111), s * 0.25, 0.64, 0.64, hd, 0); });
  M(new THREE.SphereGeometry(0.15, 14, 10), 0xa99a8c, 0, 0.52, 0.78, hd, 0);
  const brim = M(new THREE.TorusGeometry(0.64, 0.19, 12, 28), W_, 0, 0.98, -0.02, hd, 0); brim.rotation.x = Math.PI / 2 - 0.12;
  const cone = M(new THREE.ConeGeometry(0.62, 1.2, 22), R, 0.12, 1.55, -0.05, hd); cone.rotation.z = -0.35; const pom = M(new THREE.SphereGeometry(0.24, 14, 10), W_, 0.42, 2.1, -0.05, hd, 0);
  const wa = new THREE.Group(); wa.position.set(-0.85, 0.55, 0.15); S.add(wa); M(new THREE.CapsuleGeometry(0.27, 1, 6, 12), R, 0, 0.65, 0, wa); M(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 16), W_, 0, 1.25, 0, wa, 0); M(new THREE.SphereGeometry(0.32, 16, 12), 0x2a2622, 0, 1.62, 0, wa); M(new THREE.CapsuleGeometry(0.1, 0.25, 4, 8), 0x2a2622, 0.3, 1.6, 0, wa, 0).rotation.z = -0.9;
  // 이젤 + 화폭(두 장: 뜬 눈 / 윙크)
  const face = wink => K.canvasTex(512, 640, (g, W, H) => { g.fillStyle = '#f5f1e6'; g.fillRect(0, 0, W, H); g.lineWidth = 9; g.strokeStyle = '#1b1b1b'; g.lineJoin = g.lineCap = 'round';
    const el = (x, y, a, b, c, s = 1) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fillStyle = c; g.fill(); if (s) g.stroke(); };
    g.beginPath(); g.moveTo(95, 240); g.quadraticCurveTo(170, 60, 350, 70); g.quadraticCurveTo(440, 90, 455, 190); g.quadraticCurveTo(400, 150, 380, 160); g.lineTo(420, 250); g.closePath(); g.fillStyle = '#6e655c'; g.fill(); g.stroke(); el(452, 208, 38, 38, '#fff');
    el(256, 320, 150, 120, '#d8cdbd'); g.beginPath(); g.moveTo(105, 330); g.quadraticCurveTo(80, 560, 256, 610); g.quadraticCurveTo(432, 560, 407, 330); g.quadraticCurveTo(330, 400, 256, 396); g.quadraticCurveTo(182, 400, 105, 330); g.fillStyle = '#fff'; g.fill(); g.stroke();
    g.beginPath(); g.roundRect(85, 212, 342, 58, 28); g.fillStyle = '#fff'; g.fill(); g.stroke(); el(165, 362, 30, 20, '#b7a796', 0); el(347, 362, 30, 20, '#b7a796', 0);
    if (wink) { g.beginPath(); g.arc(195, 325, 24, 3.4, 6.1); g.stroke(); } else el(195, 318, 12, 17, '#111', 0); el(317, 318, 12, 17, '#111', 0); el(256, 362, 28, 23, '#a08f7f');
    g.beginPath(); g.moveTo(256, 396); g.quadraticCurveTo(200, 380, 150, 425); g.quadraticCurveTo(215, 450, 256, 408); g.quadraticCurveTo(297, 450, 362, 425); g.quadraticCurveTo(312, 380, 256, 396); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.beginPath(); g.arc(256, 440, 34, 0.2, 2.94); g.stroke(); });
  const tA = face(0), tB = face(1), ea = new THREE.Group(); ea.position.set(-1.9, 0, -2.2); ea.rotation.y = 0.12; scene.add(ea);
  [[-1.2, 0.12], [1.2, -0.12]].forEach(([x, r]) => { const l = K.cyl(0.09, 0.09, 6.2, 0x6f5d48, x, 2.9, 0, ea, 8); l.rotation.z = r * -1; }); const bl = K.cyl(0.08, 0.08, 6, 0x5b4c3a, 0, 2.7, -0.9, ea, 8); bl.rotation.x = 0.28;
  K.box(3.6, 0.2, 0.5, 0x6f5d48, 0, 1.45, 0.15, ea); K.box(3.3, 4.1, 0.16, 0x3b342c, 0, 3.6, 0.1, ea);
  const pm = new THREE.MeshBasicMaterial({ map: tA }); const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 3.9), pm); pl.position.set(0, 3.6, 0.2); ea.add(pl);
  // 화가(뒷모습), 둥근 의자, 팔레트
  const P = K.person(scene, { x: 1.35, z: 2.3, rot: 0.5, coat: 0xd9d3c6, pants: 0x35312c, hair: 'short', hairC: 0x2a2724, scale: 1.12 });
  const br = new THREE.Group(); P.headG.add(br); const be = M(new THREE.SphereGeometry(0.52, 22, 14), 0x3a3530, 0, 0.62, 0.04, br); be.scale.set(1.15, 0.36, 1.1);
  const pal = new THREE.Group(); scene.add(pal); const pd = M(new THREE.CylinderGeometry(0.72, 0.72, 0.08, 28), 0xb39c7c, 0, 0, 0, pal, 40); pd.scale.z = 0.75; [[0.3, 0.2, 0x222222], [0, 0.32, 0x77706a], [-0.32, 0.15, 0xffffff], [-0.2, -0.22, 0x55504a]].forEach(([x, z, c]) => M(new THREE.SphereGeometry(0.11, 10, 8), c, x, 0.07, z, pal, 0));
  // 붓은 오른손 자리에 붙인다
  const bh = new THREE.Group(); scene.add(bh); M(new THREE.CylinderGeometry(0.035, 0.05, 1.3, 8), 0x3a2f22, 0, 0, 0, bh, 0); M(new THREE.ConeGeometry(0.09, 0.3, 10), 0x111111, 0, 0.75, 0, bh, 0);
  const snow = []; for (let i = 0; i < 34; i++) snow.push([M(new THREE.SphereGeometry(0.06, 6, 5), K.flat(0xffffff), 0, 0, 0, scene, 0), -9 + (i * 7.3) % 18, (i * 0.39) % 1, -7 + (i * 3.1) % 9]);
  cam.position.set(1.9, 5.4, 9.6); cam.lookAt(0.8, 3.0, -2.4);
  const v = new THREE.Vector3(), hand = (sd) => { const a = P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.7)[sd]; a.children[1].children[1].getWorldPosition(v); return v; };
  return (t, ph) => {
    const up = K.win(ph, 0.14, 0.86, 0.14), w = K.win(ph, 0.3, 0.78, 0.08);
    S.position.y = 1.6 + 2.0 * up; hd.rotation.y = -0.2 + 0.12 * Math.sin(ph * 2); hd.rotation.z = 0.1 * Math.sin(ph * 2); pom.position.y = 2.1 + 0.06 * Math.sin(ph * 4); wa.rotation.z = 0.35 + 0.4 * w * Math.sin(ph * 6); S.rotation.y = -0.12;
    pm.map = K.win(ph, 0.45, 0.66, 0.02) > 0.5 ? tB : tA;
    const look = K.win(ph, 0.3, 0.6, 0.1);
    P.pose({ headYaw: 0.35 - 1.25 * look, headPitch: -0.05, torsoYaw: 0.15, lean: -0.05, armL: { fwd: 1.5 + 0.16 * Math.sin(ph * 4) * (1 - look), out: 0.25 + 0.1 * Math.sin(ph * 2), elbow: 0.35 }, armR: { fwd: 0.45, out: 0.5, elbow: 1.2 } });
    P.root.updateMatrixWorld(true); const R_ = hand(0); bh.position.copy(R_).add(new THREE.Vector3(-0.3, 0.25, -0.3)); bh.rotation.set(-0.8, 0, 0.8 + 0.1 * Math.sin(ph * 4));
    const L_ = hand(1); pal.position.copy(L_).add(new THREE.Vector3(0.4, 0.14, -0.05)); pal.rotation.set(0.45 + 0.06 * Math.sin(ph * 2), 0, 0.15 + 0.06 * Math.cos(ph * 2));
    snow.forEach(([m, x, o, z], i) => { const u = (o + ph / 6.2832) % 1; m.position.set(x + 0.3 * Math.sin(ph + i), 9 - u * 10, z - 2); });
  };
}
