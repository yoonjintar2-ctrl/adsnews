// 12/22 오늘의 광고인 문애란(카피라이터 → 광고회사 대표 → 나눔 재단). 해 질 녘 바닷가 방파제 끝 나무 책상,
// 한 사람(뒷모습, 얼굴 세부 없음)이 어깨너머 구도로 종이에 한 줄을 쓴다. 쓴 종이가 바람에 들썩이고,
// 수평선 위로 갈매기가 돌며, 방파제 끝 작은 등대의 불이 깜박인다.
export const secs = 3;
export const meta = { place: '해 질 녘 바닷가 방파제 끝 나무 책상', where: 'outdoor', time: 'sunset', camera: 'ots', floor: 'water', figures: 'solo-back-seated', motion: ['pen-write', 'paper-lift', 'gull-circle', 'beacon-blink', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'water', size: 200 });
  // 방파제(콘크리트 길)
  K.box(6, 1.2, 40, 0x9c9a94, 0, 0.6, -10, scene);
  for (let i = 0; i < 6; i++) { const t = K.box(1.6, 1.2, 1.6, 0x77756f, (i % 2 ? 3.6 : -3.6), 0.5, -2 - i * 5, scene); t.rotation.y = i; }
  // 작은 등대
  K.cyl(0.7, 0.9, 5, 0xe8e6e0, 1.4, 3.7, -26, scene, 16); K.cyl(0.9, 0.9, 0.3, 0x333333, 1.4, 6.3, -26, scene, 16);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), K.flat(0xf6f4ec)); beacon.position.set(1.4, 6.8, -26); scene.add(beacon);
  // 책상과 의자
  const Y = 1.2;
  K.box(3.4, 0.14, 1.6, 0x6d6152, 0, Y + 2.1, -4, scene); [[-1.5, -0.65], [1.5, -0.65], [-1.5, 0.65], [1.5, 0.65]].forEach(([x, z]) => K.box(0.12, 2.1, 0.12, 0x3a342c, x, Y + 1.05, -4 + z, scene));
  K.box(1.2, 0.12, 1.1, 0x5a5044, 0, Y + 1.2, -2.6, scene);
  // 종이들: 한 장은 쓰는 중, 한 장은 바람에 들썩
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.4), K.lam(0xf4f2ea)); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0.1, Y + 2.18, -4.1); scene.add(sheet);
  const lineT = K.canvasTex(128, 128, (g, w, h) => { g.strokeStyle = '#222'; g.lineWidth = 5; g.beginPath(); g.moveTo(14, 60); for (let x = 14; x < 114; x += 10) g.quadraticCurveTo(x + 5, 52, x + 10, 60); g.stroke(); });
  const ink = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: lineT, transparent: true })); ink.rotation.x = -Math.PI / 2; ink.position.set(0.1, Y + 2.19, -4.1); scene.add(ink);
  const flapG = new THREE.Group(); flapG.position.set(-1.3, Y + 2.18, -3.6); scene.add(flapG);
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshLambertMaterial({ color: 0xece9e0, side: THREE.DoubleSide })); flap.rotation.x = -Math.PI / 2; flap.position.set(0, 0, -0.6); flapG.add(flap);
  K.box(0.3, 0.3, 0.3, 0x444444, -1.3, Y + 2.3, -4.3, scene); // 문진
  // 사람(뒷모습)
  const P = K.person(scene, { x: 0, z: -2.6, coat: 0x4c4945, hair: 'short', hairC: 0x2a2826, scale: 0.92 });
  const scarf = new THREE.Group(); scarf.position.set(0.2, Y + 3.25, -2.25); scene.add(scarf);
  
  const pen = K.cyl(0.03, 0.03, 0.5, 0x111111, 0, 0, 0, scene, 6);
  // 갈매기
  const gull = K.bird(scene, { cx: -4, cy: 9, cz: -18, rx: 7, rz: 3, s: 0.9 });
  K.shot(cam, 'ots', [0, Y + 2.2, -4], 10); cam.position.set(2.8, Y + 5.0, 3.6); cam.lookAt(-0.3, Y + 2.2, -7);
  return (t, ph) => {
    const w = Math.sin(ph * 3) * 0.5 + 0.5;
    P.root.position.y = Y - 0.55;
    P.pose({ bob: Y - 0.55 + 0 * w, lean: 0.35, headPitch: 0.35, headYaw: -0.05 + 0.05 * Math.sin(ph), headTilt: 0.15 * Math.sin(ph), armR: { fwd: 0.75 + 0.1 * Math.sin(ph * 6), out: -0.1, elbow: 1.5 }, armL: { fwd: 0.7, out: 0.15, elbow: 1.6 } });
    pen.position.set(0.15 + 0.35 * Math.sin(ph * 2), Y + 2.45, -4.0); pen.rotation.z = 0.5;
    flapG.rotation.x = -0.05 - 0.45 * Math.max(0, Math.sin(ph * 2)); flapG.rotation.z = 0.1 * Math.sin(ph * 4);
    
    beacon.material.color.setHex(Math.sin(ph * 2) > 0.3 ? 0xffffff : 0x555555);
    if (gull.update) gull.update(ph);
  };
}
