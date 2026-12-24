// 12/25 안광주 미니 사설 「비딩 시즌의 PT, 광고주가 실제로 사는 건 '다음 열두 달'」
// 밤 고층 회의실을 위에서 내려다본다. 발표자가 얇은 제안서를 펼치자 종이 열두 장이 차례로 넘어가 테이블 위로 길게 이어지고,
// 광고주 셋은 고개를 들었다 끄덕인다. 창밖 도시 불빛 몇 개가 깜박인다.
export const secs = 3;
export const meta = { place: '밤 고층 회의실 긴 테이블 위 열두 장 제안서', where: 'indoor', time: 'night', camera: 'high', floor: 'carpet', figures: 'presenter-and-three-seated', motion: ['sheet-cascade', 'presenter-open-arms', 'client-nod', 'city-light-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2a2b2c);
  const R = K.room(scene, { w: 22, d: 16, h: 8, wall: 'panel', wallColor: '#8e8b86', floorStyle: 'carpet', windowAt: null, sides: true });
  // 뒤 벽 큰 유리창 + 밤 도시(사각 불빛)
  K.box(18, 5, 0.2, 0x111213, 0, 4.2, -7.85, scene);
  const lights = [];
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.25), K.flat(0xe9e6dc)); m.position.set(-8 + (i * 7.3) % 16, 2.3 + ((i * 3.7) % 3.6), -7.7); scene.add(m); lights.push(m); }
  // 긴 테이블
  K.box(4.6, 0.25, 12, 0x5a534b, 0, 2.2, 0.5, scene);
  [[-2, -5], [2, -5], [-2, 6], [2, 6]].forEach(([x, z]) => K.box(0.25, 2.1, 0.25, 0x333333, x, 1.05, z, scene));
  // 발표자: 테이블 머리(안쪽)에서 화면 쪽(+z)을 보며 선다
  const P = K.person(scene, { x: 0, z: -6.6, rot: Math.PI, coat: 0x3a3a3a, hair: 'short' });
  // 제안서(얇은 바인더) 앞 테이블 끝
  K.box(1.2, 0.08, 0.9, 0x1a1a1a, 0, 2.37, -5.2, scene);
  // 종이 12장: 경첩을 테이블 위 줄지어 두고 차례로 넘어가 눕는다
  const sheets = [];
  const pt = K.canvasTex(128, 96, (g, w, h) => { g.fillStyle = '#efece4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#555'; g.lineWidth = 2; for (let c = 1; c < 7; c++) { g.beginPath(); g.moveTo(c * w / 7, 18); g.lineTo(c * w / 7, h - 6); g.stroke(); } for (let r = 1; r < 5; r++) { g.beginPath(); g.moveTo(4, 18 + r * (h - 24) / 5); g.lineTo(w - 4, 18 + r * (h - 24) / 5); g.stroke(); } g.fillStyle = '#333'; g.fillRect(0, 0, w, 14); });
  for (let i = 0; i < 12; i++) {
    const hinge = new THREE.Group(); hinge.position.set(0, 2.36, -4.7 + i * 0.85); scene.add(hinge);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.82), new THREE.MeshLambertMaterial({ map: pt, side: THREE.DoubleSide }));
    s.position.z = 0.41; s.rotation.x = -Math.PI / 2; hinge.add(s); K.inked(s, 10); sheets.push(hinge);
  }
  // 광고주 셋: 테이블 양옆·앞에 앉음(의자)
  const C = [[-3.3, 1.5, -Math.PI / 2 + 0.25], [3.3, 3.5, Math.PI / 2 - 0.25], [-3.3, 5.0, -Math.PI / 2 + 0.2]].map(([x, z, r], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
    K.box(1.4, 0.2, 1.4, 0x222222, 0, 1.2, 0, g); K.box(1.4, 1.6, 0.2, 0x222222, 0, 2.0, 0.7, g);
    const p = K.person(scene, { x: 0, z: 0, coat: [0x7a7672, 0x55524e, 0x9a958e][i], hair: ['long', 'short', 'bun'][i], scale: 0.95 }); g.add(p.root); p.root.position.set(0, -0.55, 0);
    return p; });
  // 위에서 내려다보는 하이앵글
  cam.position.set(6.5, 13.5, 11); cam.lookAt(0, 2, -0.5); cam.fov = 46; cam.updateProjectionMatrix();
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    sheets.forEach((h, i) => { const a = K.win(ph, 0.04 + i * 0.045, 0.86, 0.06); h.rotation.x = -Math.PI * 0.55 * (1 - a) ; });
    const op = K.win(ph, 0.02, 0.9, 0.08);
    P.pose({ headPitch: 0.25 + 0.1 * Math.sin(ph * 2), headYaw: 0.3 * Math.sin(ph), armL: { fwd: 0.6 + 0.6 * op, out: 0.5 * op, elbow: 0.6 }, armR: { fwd: 0.6 + 0.6 * op, out: 0.5 * op, elbow: 0.6 } });
    C.forEach((p, i) => { const nod = K.win(ph, 0.35 + i * 0.12, 0.6 + i * 0.12, 0.05); p.pose({ headPitch: 0.35 - 0.5 * nod + 0.2 * Math.sin(ph * 6) * nod, headYaw: (i === 1 ? -0.4 : 0.4) * (1 - nod), armL: { fwd: 0.8, elbow: 1.0 }, armR: { fwd: 0.8 + 0.3 * nod, elbow: 1.2 } }); });
    lights.forEach((l, i) => { l.visible = !(i % 5 === 0 && Math.sin(ph * 2 + i) > 0.3); });
  };
}
