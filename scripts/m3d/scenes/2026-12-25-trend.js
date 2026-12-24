// 12/25 도안나 트렌드 「카메라 앞에 선 사장님, 다듬지 않은 세로 화면」(사장님 릴스)
// 해 질 녘 시장 골목 고깃집 앞 숯불 화로. 삼각대 휴대폰 어깨 너머로 사장님(가상 인물)을 본다.
// 사장님이 집게로 고기를 뒤집고 카메라를 향해 손을 흔들며 말한다. 연기가 피어오르고, 지나가던 손님 둘이 멈춰 가리킨다.
export const secs = 3;
export const meta = { place: '해 질 녘 시장 골목 고깃집 앞 숯불 화로와 삼각대 휴대폰', where: 'outdoor', time: 'sunset', camera: 'ots', floor: 'asphalt', figures: 'solo-front-plus-passersby', motion: ['tongs-flip', 'hand-wave', 'smoke-rise', 'passerby-point', 'rec-dot-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', clouds: 2 });
  K.floor(scene, { style: 'asphalt', size: 120 });
  // 골목 양옆 낮은 가게 지붕(차양)과 뒤 가게 정면(글자 없음)
  const shop = new THREE.Group(); shop.position.set(0, 0, -7); scene.add(shop);
  K.box(12, 5, 0.4, 0x8a847b, 0, 2.5, 0, shop); K.box(3.4, 3.4, 0.2, 0x2c2c2c, -2.5, 1.7, 0.25, shop); K.box(3.6, 2.2, 0.2, 0xd8d4ca, 2.6, 2.6, 0.25, shop);
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(12, 2.2, 12, 2), new THREE.MeshLambertMaterial({ color: 0x5e5a54, side: THREE.DoubleSide })); aw.position.set(0, 5.2, 0.9); aw.rotation.x = -1.0; shop.add(aw);
  const awb = aw.geometry.attributes.position.array.slice();
  [-1, 1].forEach(sd => { K.box(0.4, 6, 14, 0x76716a, sd * 8, 3, -1, scene); });
  // 숯불 화로(드럼통형) + 석쇠 + 고기
  const gr = K.cyl(1.1, 0.9, 1.6, 0x3a3a3a, 0.4, 0.8, -3.2, scene, 20);
  K.box(2.4, 0.06, 2.4, 0x1a1a1a, 0.4, 1.65, -3.2, scene);
  const meats = [-0.5, 0.4, 1.2].map((x, i) => { const g = new THREE.Group(); g.position.set(x, 1.72, -3.2 + (i - 1) * 0.3); scene.add(g); K.box(0.7, 0.08, 0.4, [0x7a6a5a, 0x5a4a3c, 0x6e5e50][i], 0, 0, 0, g); return g; });
  // 연기
  const sm = new THREE.MeshLambertMaterial({ color: 0xdedbd4, transparent: true, opacity: 0.45 });
  const puffs = []; for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), sm); scene.add(p); puffs.push(p); }
  // 사장님(가상 인물): 화로 뒤에서 카메라(+z) 쪽을 본다, 두건
  const B = K.person(scene, { x: 0.4, z: -4.6, rot: Math.PI, coat: 0x8b8680, hair: 'short', hairC: 0x555555 });
  const scarf = new THREE.Mesh(new THREE.SphereGeometry(0.45, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), K.lam(0x6a6560)); scarf.position.y = 0.33; B.headG.add(scarf);
  K.box(1.15, 1.5, 0.08, 0xe8e5dc, 0, 0.6, -0.62, B.torso); // 앞치마
  const tongs = new THREE.Group(); scene.add(tongs); K.box(0.06, 0.06, 1.1, 0x222222, 0.05, 0, 0, tongs); K.box(0.06, 0.06, 1.1, 0x222222, -0.05, 0, 0, tongs);
  // 지나가는 손님 둘(오른쪽)
  const Q1 = K.person(scene, { x: 4.6, z: -2.0, rot: Math.PI / 2 + 0.4, coat: 0x4a4a4a, hair: 'long' });
  const Q2 = K.person(scene, { x: 5.6, z: -1.0, rot: Math.PI / 2 + 0.2, coat: 0x9c978f, hair: 'cap', scale: 0.92 });
  // 앞쪽 삼각대 + 세로 휴대폰 (어깨 너머 구도: 휴대폰 뒷면과 화면 가장자리가 걸친다)
  const tri = new THREE.Group(); tri.position.set(-3.0, 0, 1.4); scene.add(tri);
  [[-0.5, 0.3], [0.5, 0.3], [0, -0.6]].forEach(([x, z]) => K.line([[0, 2.85, 0], [x, 0, z]], tri));
  const ph1 = new THREE.Group(); ph1.position.set(0, 3.2, 0); ph1.scale.setScalar(0.55); tri.add(ph1);
  K.box(0.7, 1.3, 0.08, 0x151515, 0, 0, 0, ph1);
  const scr = K.canvasTex(70, 130, (g, w, h) => { g.fillStyle = '#cfcac0'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a655f'; g.beginPath(); g.arc(35, 50, 14, 0, 7); g.fill(); g.fillRect(16, 66, 38, 50); g.fillStyle = '#111'; g.fillRect(8, 92, 54, 12); });
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.2), new THREE.MeshBasicMaterial({ map: scr })); sc.position.z = -0.05; sc.rotation.y = Math.PI; ph1.add(sc);
  const rec = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), K.flat(0x111111)); rec.position.set(0.22, 0.52, 0.05); ph1.add(rec);
  cam.position.set(-3.6, 4.3, 4.6); cam.lookAt(0.9, 2.8, -4); cam.fov = 50; cam.updateProjectionMatrix();
  return (t, ph) => {
    const flip = K.win(ph, 0.1, 0.4, 0.06), wave = K.win(ph, 0.5, 0.92, 0.05);
    B.pose({ headPitch: 0.1 - 0.15 * flip, headTilt: 0.12 * Math.sin(ph * 4) * wave, armR: { fwd: 1.1 + 0.2 * flip, out: 0.1, elbow: 0.5 }, armL: { fwd: 0.4 + 2.0 * wave, out: 0.3 * wave, elbow: 0.4 + 0.3 * Math.sin(ph * 10) * wave } });
    // 집게: 사장님 오른손(화면 왼쪽) 앞에서 석쇠로
    tongs.position.set(-0.3, 2.3 - 0.3 * flip, -3.7); tongs.rotation.set(0.6 + 0.4 * flip, 0.3, 0);
    meats[1].rotation.x = Math.PI * K.win(ph, 0.18, 0.95, 0.12); meats[1].position.y = 1.72 + 0.35 * Math.sin(Math.PI * Math.min(1, K.win(ph, 0.18, 0.5, 0.12)));
    puffs.forEach((p, i) => { const u = ((ph / 6.2832) + i / 10) % 1; p.position.set(1.3 + Math.sin(ph * 2 + i) * 0.3 + u * 1.6, 1.9 + u * 4.5, -3.2 - u * 0.5); p.scale.setScalar(0.4 + u * 1.0); p.material.opacity = 0.45; });
    const pt = K.win(ph, 0.3, 0.85, 0.06);
    Q1.pose({ headYaw: 0.3, armR: { fwd: 1.6 * pt, point: true }, armL: { fwd: 0.2 } });
    Q2.pose({ headYaw: 0.5 * pt, headPitch: -0.1, armL: { fwd: 0.6, elbow: 1.8 * pt }, armR: { fwd: 0.3 } });
    rec.visible = Math.sin(ph * 4) > -0.3;
    const p = aw.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, awb[k * 3 + 2] + Math.sin(ph + awb[k * 3] * 0.6) * 0.08 * (1 - awb[k * 3 + 1])); p.needsUpdate = true;
  };
}
