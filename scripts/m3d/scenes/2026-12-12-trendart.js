// 12/12 금로동 트렌드 '새벽 오픈런' — 새벽 셔터 내린 매장 앞. 우산 들고 선 사람들 줄을 옆에서 길게 본다.
// 가는 비가 내리고, 맨 앞 사람은 발을 동동, 둘째는 손을 비비고, 셋째는 휴대폰을 들어 시간을 보고, 입김이 피어오르며, 가로등이 깜박인다.
export const secs = 3;
export const meta = { place: '새벽 셔터 내린 매장 앞 인도 우산 줄', where: 'outdoor', time: 'dawn', camera: 'side', floor: 'asphalt', figures: 'crowd', motion: ['rain', 'foot-stamp', 'hand-rub', 'breath-puff', 'lamp-flicker', 'phone-check'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn' });
  K.floor(scene, { style: 'asphalt' });
  // 인도 턱
  K.box(40, 0.25, 4, 0x8e8d89, 0, 0.12, -1.5, scene);
  // 매장 앞면: 벽 + 셔터(가로 골) + 작은 차양
  const wall = K.box(26, 7, 0.4, 0x6a6763, 0, 3.5, -3.8, scene);
  const shTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d2cfc8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 2; for (let y = 6; y < h; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 4.6), new THREE.MeshLambertMaterial({ map: shTex })); sh.position.set(6.2, 2.55, -3.55); scene.add(sh);
  K.box(6.9, 0.5, 0.6, 0x3a3936, 6.2, 5.1, -3.4, scene);
  const aw = K.box(7.5, 0.12, 1.6, 0x4a4844, 6.2, 5.7, -2.8, scene); aw.rotation.x = 0.25;
  // 사람 다섯: 셔터 앞에서 왼쪽으로 줄. 일부는 접이식 의자에 앉음(의자 + 사람 낮춤)
  const chair = (x) => { const g = new THREE.Group(); g.position.set(x, 0.25, -1.6); scene.add(g); K.box(0.9, 0.08, 0.8, 0x333333, 0, 0.95, 0, g); K.line([[-0.4, 0, -0.35], [0.4, 0.95, 0.35]], g); K.line([[0.4, 0, -0.35], [-0.4, 0.95, 0.35]], g); K.box(0.9, 0.7, 0.06, 0x333333, 0, 1.4, 0.4, g); };
  const ppl = [];
  const X = [2.4, 0.2, -2.0, -4.3, -6.6];
  X.forEach((x, i) => { const sit = false;
    const P = K.person(scene, { x, z: -1.6, rot: -Math.PI / 2, coat: [0x4a4844, 0x6f6c66, 0x3a3936, 0x85827b, 0x55524d][i], pants: 0x2a2a2a, hair: ['cap', 'long', 'short', 'bun', 'short'][i], hairC: 0x222222, backpack: i === 2 || i === 4, scale: 0.95 });
    P.root.position.y = 0.25 - (sit ? 0.75 : 0);
    ppl.push({ P, sit }); });
  // 우산 하나(맨 뒤 사람)
  const um = new THREE.Group(); scene.add(um);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.6, 10, 1, true), new THREE.MeshLambertMaterial({ color: 0x2c2b29, side: THREE.DoubleSide })); canopy.position.y = 1.4; um.add(K.inked(canopy, 30));
  K.box(0.05, 1.5, 0.05, 0x1a1a1a, 0, 0.7, 0, um);
  // 휴대폰 화면 빛(셋째)
  const phone = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.38), K.flat(0xf4f2ea)); scene.add(phone);
  // 입김 퍼프(첫째·둘째)
  const puffs = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf2f0ea, transparent: true, opacity: 0.6 })); scene.add(m); return m; });
  // 가로등(오른쪽 앞)
  const bulb = K.streetLamp(scene, { x: 8.5, z: 0.6, h: 7 });
  const rain = K.weather(scene, { kind: 'rain', n: 60, box: [28, 12, 8], z0: 0 });
  cam.position.set(-0.6, 3.4, 15.5); cam.lookAt(0.6, 2.8, -2.2); cam.fov = 44; cam.updateProjectionMatrix();
  return (t, ph) => {
    const [a, b, c, d, e] = ppl.map(o => o.P);
    // 첫째: 발 동동(몸 위아래) + 셔터 쪽 고개
    a.pose({ bob: 0.25 + 0.08 * Math.abs(Math.sin(ph * 4)), headYaw: 0.3, armL: { fwd: 0.3, elbow: 1.6 }, armR: { fwd: 0.3, elbow: 1.6 } });
    // 둘째(앉음): 손 비비기
    const rub = Math.sin(ph * 6);
    b.pose({ bob: 0.25, lean: 0.15, headPitch: 0.1, armL: { fwd: 1.1, out: -0.3 + 0.08 * rub, elbow: 2.0 }, armR: { fwd: 1.1, out: -0.3 - 0.08 * rub, elbow: 2.0 } });
    // 셋째: 휴대폰 들어 시간 확인, 고개 숙였다 들기
    const look = K.win(ph, 0.2, 0.7, 0.1);
    c.pose({ bob: 0.25, headPitch: 0.45 * look - 0.1, armR: { fwd: 1.0 * look + 0.2, elbow: 1.5 * look }, armL: { fwd: 0.2 } });
    phone.position.set(-2.0 - 0.6, 3.2 + 0.0, -1.6 + 0.25); phone.rotation.y = -Math.PI / 2; phone.visible = look > 0.4;
    // 넷째(앉음): 옆 사람 쪽 고개 돌림
    d.pose({ bob: 0.25, headYaw: 0.6 * Math.sin(ph), headPitch: 0.1, armL: { fwd: 0.9, elbow: 1.2 }, armR: { fwd: 0.9, elbow: 1.2 } });
    // 다섯째: 우산 들고 까치발
    e.pose({ bob: 0.25 + 0.12 * K.win(ph, 0.5, 0.85, 0.08), headPitch: -0.15, armR: { fwd: 0.9, out: -0.25, elbow: 1.3 } });
    um.position.set(-6.6 + 0.1, 3.6 + 0.12 * K.win(ph, 0.5, 0.85, 0.08), -1.6); um.rotation.z = 0.1 * Math.sin(ph * 2);
    // 입김
    puffs.forEach((p, i) => { const u = ((ph / 6.2832 + i * 0.5) % 1); const ox = X[i] - 0.45 - u * 0.6; const by = i === 0 ? 4.55 : 3.8; p.position.set(ox, by + u * 0.4, -1.6); p.scale.setScalar(0.4 + u * 0.8); p.material.opacity = 0.6 * (1 - u); });
    bulb.material.color.setScalar(0.75 + 0.25 * (Math.sin(ph * 9) > -0.6 ? 1 : 0.3));
    rain.update(ph);
  };
}
