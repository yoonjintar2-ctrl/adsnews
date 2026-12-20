// 12/21 오늘의 광고인 레이먼드 루비컴 — 평범함을 거부하고, 조사로 영감을 받친 카피라이터
// 해 질 녘 1920년대 원고실을 어깨 너머로 본 구도: 타자기 앞 카피라이터(뒷모습, 얼굴 세부 없음)가 자판을 두드리면 활자대가 튀어 오르고
// 캐리지가 조금씩 밀려난다. 벽에는 막대그래프 조사표가 바람에 들썩이고, 창가 커튼이 흔들리며 구석에는 그랜드피아노 윤곽.
export const secs = 3;
export const meta = { place: '해 질 녘 1920년대 광고 원고실 타자기 책상', where: 'indoor', time: 'sunset', camera: 'ots', floor: 'carpet', figures: 'solo-back-seated', motion: ['typebar-strike', 'carriage-shift', 'chart-flutter', 'curtain-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x55524f);
  const R = K.room(scene, { w: 16, d: 12, h: 8, wall: 'panel', wallColor: '#b9b2a6', floorStyle: 'carpet', windowAt: [4.5, 4.6, 3.6, 3.6], curtain: true });
  const sunset = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: K.canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#55524f'); gr.addColorStop(1, '#ece4d2'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) }));
  sunset.position.set(4.5, 4.6, -5.8); scene.add(sunset);
  // 그랜드피아노(구석, 윤곽만)
  const pi = new THREE.Group(); pi.position.set(-5.2, 0, -3.8); pi.rotation.y = 0.5; scene.add(pi);
  K.box(3.0, 0.5, 1.8, 0x2a2a2a, 0, 2.2, 0, pi); K.box(1.6, 0.5, 1.4, 0x2a2a2a, 0.9, 2.2, 1.4, pi); const lidp = K.box(2.6, 0.06, 1.6, 0x2a2a2a, -0.1, 3.0, 0, pi); lidp.rotation.z = 0.5;
  [[-1.2, -0.6], [1.2, -0.6], [0.9, 1.8]].forEach(([x, z]) => K.cyl(0.1, 0.1, 2.0, 0x2a2a2a, x, 1.0, z, pi, 8));
  // 벽 조사표 두 장(막대·원 그래프, 글자 없음)
  const chart = (kind) => K.canvasTex(256, 320, (g, w, h) => { g.fillStyle = '#f2efe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.strokeStyle = '#222'; g.lineWidth = 5;
    if (kind) { [90, 150, 120, 220].forEach((v, i) => g.fillRect(36 + i * 52, 280 - v, 32, v)); g.beginPath(); g.moveTo(24, 282); g.lineTo(236, 282); g.stroke(); }
    else { g.beginPath(); g.arc(128, 160, 90, 0, 7); g.stroke(); g.beginPath(); g.moveTo(128, 160); g.arc(128, 160, 90, -1.57, 0.6); g.closePath(); g.fill(); } });
  const charts = [[-1.2, 5.0, 1], [0.6, 5.2, 0]].map(([x, y, k]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.6), new THREE.MeshLambertMaterial({ map: chart(k), side: THREE.DoubleSide })); m.position.set(x, y, -5.85); scene.add(m); return m; });
  // 책상 + 타자기
  K.box(4.4, 0.16, 2.2, 0x5a4a3c, 0, 2.3, -2.2, scene); [-2, 2].forEach(x => K.box(0.16, 2.3, 2.0, 0x4a3c30, x, 1.15, -2.2, scene));
  const tw = new THREE.Group(); tw.position.set(0, 2.38, -2.3); scene.add(tw);
  K.box(1.9, 0.45, 1.2, 0x222222, 0, 0.25, 0.1, tw); const slope = K.box(1.9, 0.12, 0.8, 0x2c2c2c, 0, 0.42, 0.55, tw); slope.rotation.x = 0.35;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), K.lam(0xe8e4da)); k.position.set(-0.8 + i * 0.2 + r * 0.05, 0.5 + r * 0.06, 0.75 - r * 0.15); tw.add(k); }
  const car = new THREE.Group(); car.position.set(0, 0.72, -0.25); tw.add(car);
  const plat = K.cyl(0.18, 0.18, 2.4, 0x1a1a1a, 0, 0, 0, car, 14); plat.rotation.z = Math.PI / 2;
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.5), new THREE.MeshLambertMaterial({ map: K.canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#555'; for (let y = 20; y < 110; y += 12) g.fillRect(14, y, 60 + ((y * 7) % 40), 3); }), side: THREE.DoubleSide }));
  paper.position.set(0, 0.7, -0.05); paper.rotation.x = -0.2; car.add(paper);
  const bars = []; for (let i = 0; i < 3; i++) { const b = new THREE.Group(); b.position.set(-0.2 + i * 0.2, 0.45, 0.05); tw.add(b); K.box(0.04, 0.04, 0.6, 0xbdbab2, 0, 0, -0.3, b); bars.push(b); }
  // 카피라이터(뒷모습, 의자에 앉음)
  const P = K.person(scene, { x: 0, z: 0.1, rot: 0, coat: 0x4a4744, hair: 'short', scale: 1 });
  K.box(1.4, 0.15, 1.3, 0x3a3028, 0, 1.25, 0.3, scene); K.box(1.4, 1.6, 0.15, 0x3a3028, 0, 2.0, 1.0, scene);
  cam.position.set(1.7, 5.0, 3.6); cam.lookAt(-0.1, 3.0, -2.6);
  return (t, ph) => {
    R.update(ph, 0.18);
    const u = ph / (Math.PI * 2);
    bars.forEach((b, i) => { b.rotation.x = -1.1 * Math.max(0, Math.sin(ph * 6 + i * 2.1)); });
    car.position.x = 0.5 - Math.min(u * 1.25, 1) * 1.0 + (u > 0.8 ? (u - 0.8) * 5 * 1.0 : 0);
    charts.forEach((c, i) => { c.rotation.x = 0.08 * Math.sin(ph * 2 + i); });
    const tap = Math.sin(ph * 6);
    P.pose({ bob: -0.55, lean: 0.2, headPitch: 0.25, headYaw: 0.08 * Math.sin(ph), armL: { fwd: 1.1 + 0.08 * tap, elbow: 0.6 }, armR: { fwd: 1.1 - 0.08 * tap, elbow: 0.6 } });
  };
}
