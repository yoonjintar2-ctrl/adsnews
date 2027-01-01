// 01/02 도안나 트렌드 노트 '사우나 휴식' — 술자리 대신 땀, 2030의 연말이 사우나로 옮겨 갔다.
// 겨울 오후 찜질방. 나무 계단 마루에 양머리 수건을 쓴 두 친구가 나란히 앉아 있다. 한 사람은 수건으로 이마를 훔치고,
// 다른 사람은 음료 캔을 든 채 웃으며 고개를 끄덕인다. 뒤편 둥근 한증막 입구에서 김이 피어오르고, 벽의 모래시계가 천천히 뒤집힌다.
export const secs = 3;
export const meta = { place: '겨울 오후 찜질방 둥근 한증막 입구 앞 나무 계단 마루', where: 'indoor', time: 'day', camera: 'side', floor: 'wood', figures: 'two-seated-side', motion: ['steam-rise', 'hourglass-turn', 'towel-wipe', 'laugh-nod', 'can-sip'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x9c978f);
  K.room(scene, { w: 22, d: 14, h: 8, wall: 'stripe', wallColor: '#d2cabd', floorStyle: 'wood', sides: true });
  // 둥근 한증막(반구) + 어두운 입구
  const dome = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.6, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a8276)), 35); dome.position.set(-4.5, 0, -4.2); scene.add(dome);
  const door = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24, 0, Math.PI), K.flat(0x1c1a18)); door.position.set(-3.2, 0.02, -0.92); door.rotation.y = 0.35; scene.add(door);
  const doorR = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.9), K.flat(0x1c1a18)); doorR.position.set(-3.2, 0.45, -0.93); doorR.rotation.y = 0.35; scene.add(doorR);
  // 나무 계단 마루 두 단
  K.box(9, 0.8, 3.2, 0x8a6f52, 1.5, 0.4, 0.6, scene); K.box(9, 1.6, 1.8, 0x7e654a, 1.5, 0.8, -1.4, scene);
  for (let i = 0; i < 8; i++) K.box(0.04, 0.01, 3.1, 0x4a3a2a, -2.5 + i * 1.1, 0.81, 0.6, scene);
  // 벽 모래시계(나무 틀)
  const hg = new THREE.Group(); hg.position.set(-1.5, 5.0, -6.6); scene.add(hg);
  K.box(1.2, 0.12, 0.5, 0x5a4a38, 0, 0.9, 0, hg); K.box(1.2, 0.12, 0.5, 0x5a4a38, 0, -0.9, 0, hg);
  [-0.5, 0.5].forEach(x => K.box(0.08, 1.8, 0.08, 0x5a4a38, x, 0, 0.18, hg));
  const glassM = new THREE.MeshLambertMaterial({ color: 0xe8e4dc, transparent: true, opacity: 0.75 });
  const g1 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 16), glassM); g1.position.y = 0.42; g1.rotation.x = Math.PI; hg.add(g1);
  const g2 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 16), glassM); g2.position.y = -0.42; hg.add(g2);
  const sand = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.4, 14), K.lam(0x3a3228)); sand.position.y = -0.62; hg.add(sand);
  // 두 친구(위 단에 앉음 — 다리는 마루 속에 가린다), 양머리 수건
  const mk = (x, coat, rr) => { const P = K.person(scene, { x, z: -1.2, rot: Math.PI + rr, coat, pants: coat, skin: 0xbfb3a3, hair: 'short', hairC: 0x2a2622 }); P.root.position.y = -0.25;
    [-1, 1].forEach(sd => { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), K.lam(0xf0eee8)), 40); b.position.set(sd * 0.36, 0.55, 0.05); P.headG.add(b); });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 8, 24), K.lam(0xf0eee8)); band.rotation.x = Math.PI / 2; band.position.y = 0.45; P.headG.add(band); return P; };
  const A = mk(1.5, 0xe2ddd3, 0.5), B = mk(-0.9, 0x403b35, 1.0);
  const towel = new THREE.Group(); scene.add(towel); K.box(0.55, 0.06, 0.35, 0xf4f2ec, 0, 0, 0, towel);
  const can = K.cyl(0.13, 0.13, 0.42, 0x6a6660, 0, 0, 0, scene, 14);
  const hand = (P, right) => { const sp = P.torso.children.filter(c => c.isGroup && (right ? c.position.x > 0.5 : c.position.x < -0.5))[0]; return sp.children.find(c => c.isGroup).children[1]; };
  const aH = hand(A, true), bH = hand(B, false);
  const steam = K.motes(scene, { n: 40, box: [5, 5, 3], z0: -2.5, size: 0.14 });
  const puff = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), new THREE.MeshLambertMaterial({ color: 0xf2f0ea, transparent: true, opacity: 0.5 })); scene.add(m); return m; });
  cam.fov = 40; cam.fov = 36; cam.position.set(6.6, 3.5, 7.6); cam.lookAt(-0.3, 3.0, -1.4); cam.updateProjectionMatrix();
  const v = new THREE.Vector3();
  return (t, ph) => {
    const wipe = K.win(ph, 0.05, 0.55, 0.1);
    A.pose({ headYaw: 0.5 * (1 - wipe), headPitch: 0.1 * wipe, armR: { fwd: 0.6 + 1.5 * wipe, out: 0.1, elbow: 1.6 * wipe + 0.4 }, armL: { fwd: 0.4, elbow: 0.8 } });
    const laugh = K.win(ph, 0.45, 0.98, 0.1);
    B.pose({ headYaw: -0.5, headPitch: 0.15 * Math.sin(ph * 8) * laugh - 0.1 * (1 - laugh), torsoYaw: 0.15, lean: -0.08 * laugh, armL: { fwd: 0.8 + 1.0 * (1 - laugh) * K.win(ph, 0.05, 0.4, 0.1), elbow: 1.7 }, armR: { fwd: 0.3, elbow: 0.6 } });
    scene.updateMatrixWorld(true);
    aH.getWorldPosition(v); towel.position.set(v.x, v.y + 0.05, v.z); towel.rotation.set(0.4, 0, 0.8 * wipe);
    bH.getWorldPosition(v); can.position.set(v.x, v.y + 0.15, v.z);
    hg.rotation.z = Math.PI * K.win(ph, 0.6, 0.95, 0.15); sand.position.y = -0.62; 
    steam.update(ph);
    puff.forEach((m, i) => { const u = ((ph / 6.2832) + i / 4) % 1; m.position.set(-3.0 + 0.5 * Math.sin(u * 6 + i), 0.6 + u * 4.5, -0.8 + 0.2 * i); m.scale.setScalar(0.4 + u * 1.0); m.material.opacity = 0.4 * (1 - u); });
  };
}
