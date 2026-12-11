// 12/12 오늘의 광고인 자크 세겔라 — 흐린 아침 파리 광장의 원통 광고탑. 흰머리 광고인(옆·뒷모습)이 탑에 큰 포스터를 펴 바르고,
// 포스터 아래 귀퉁이가 바람에 들썩이며, 발치의 비둘기들이 모이를 쪼고, 가지만 남은 가로수가 흔들린다. 카메라는 낮게 올려다본다.
export const secs = 3;
export const meta = { place: '흐린 아침 파리 광장 원통 광고탑 앞', where: 'outdoor', time: 'overcast', camera: 'low', floor: 'plain', figures: 'solo-side', motion: ['poster-smooth', 'corner-flap', 'pigeon-peck', 'bare-tree-sway', 'cloud-drift'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'overcast', clouds: 4 });
  K.floor(scene, { style: 'plain', color: '#a8a7a2' });
  // 광장 돌바닥 띠(옅게)
  for (let i = -3; i <= 3; i++) K.box(30, 0.02, 0.06, 0x8f8e8a, 0, 0.01, i * 2.2, scene);
  // 원통 광고탑: 기둥 + 띠 + 돔 지붕 + 꼭지
  const col = new THREE.Group(); col.position.set(-1.2, 0, -2.5); scene.add(col);
  K.cyl(1.9, 2.0, 0.5, 0x3d3b38, 0, 0.25, 0, col, 28);
  K.cyl(1.7, 1.7, 7.2, 0x8a8781, 0, 4.1, 0, col, 28);
  K.cyl(1.95, 1.95, 0.35, 0x3d3b38, 0, 7.85, 0, col, 28);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.9, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x4a4844)); dome.position.y = 8.0; dome.scale.y = 0.7; col.add(K.inked(dome, 40));
  K.cyl(0.08, 0.25, 0.9, 0x3d3b38, 0, 9.7, 0, col, 10);
  // 이미 붙은 낡은 포스터 두 장(도형만)
  const oldTex = (s) => K.canvasTex(200, 300, (g, w, h) => { g.fillStyle = '#c9c5bb'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a5751'; g.fillRect(20, 30 + s * 10, w - 40, 40); g.beginPath(); g.moveTo(30, h - 40); g.lineTo(w / 2, 110); g.lineTo(w - 30, h - 40); g.fill(); });
  [[-1.6, 0], [1.6, 1]].forEach(([a, s]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.72, 3.6, 24, 1, true, a - 0.45, 0.9), new THREE.MeshLambertMaterial({ map: oldTex(s), side: THREE.DoubleSide })); m.position.y = 4.4; col.add(m); });
  // 새 포스터: 해가 수평선 위로 떠오르는 도형(글자 없음) — 위는 붙었고 아래 귀퉁이가 들썩
  const newTex = K.canvasTex(256, 360, (g, w, h) => { g.fillStyle = '#ece9e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#2b2a28'; g.fillRect(0, h * 0.62, w, h * 0.38);
    g.fillStyle = '#2b2a28'; g.beginPath(); g.arc(w / 2, h * 0.62, 70, Math.PI, 0); g.fill(); g.strokeStyle = '#2b2a28'; g.lineWidth = 6; for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 7; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 85, h * 0.62 + Math.sin(a) * 85); g.lineTo(w / 2 + Math.cos(a) * 115, h * 0.62 + Math.sin(a) * 115); g.stroke(); } });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.73, 1.73, 2.4, 20, 1, true, Math.PI * 0.18, 1.1), new THREE.MeshLambertMaterial({ map: newTex, side: THREE.DoubleSide })); top.position.y = 5.2; col.add(top);
  // 아래 귀퉁이 낱장(따로 들썩)
  const flapG = new THREE.Group(); col.add(flapG);
  const fa = Math.PI * 0.18 + 1.1 * 0.75; flapG.position.set(Math.sin(fa) * 1.74, 4.0, Math.cos(fa) * 1.74); flapG.rotation.y = fa;
  const flapTex = K.canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#2b2a28'; g.fillRect(0, 0, w, h); });
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshLambertMaterial({ map: flapTex, side: THREE.DoubleSide })); flap.position.set(0, -0.35, 0); flapG.add(flap);
  // 풀 양동이
  K.cyl(0.35, 0.3, 0.6, 0x5a5751, 1.6, 0.3, -0.2, scene, 14);
  const brushS = K.box(0.06, 1.0, 0.06, 0x3a3631, 1.7, 0.8, -0.2, scene); brushS.rotation.z = -0.3;
  // 흰머리 광고인: 탑 오른쪽에 서서 왼손을 들어 포스터를 펴 바른다(뒤에서 비스듬히)
  const P = K.person(scene, { x: 1.4, z: -0.3, rot: 0.55, coat: 0x3c3a37, pants: 0x2a2a2a, hairC: 0xd2cfc8, hair: 'short' });
  // 목도리 끝
  const scarf = K.box(0.22, 0.8, 0.06, 0x8c8780, 0, 1.0, 0.55, P.torso);
  // 비둘기 셋
  const pig = []; [[3.6, 1.6], [4.6, 0.9], [-3.8, 1.8]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = i * 1.7; scene.add(g);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), K.lam(0x6a6864)); b.scale.set(1, 0.75, 1.4); b.position.y = 0.32; g.add(K.inked(b, 40));
    const h = new THREE.Group(); h.position.set(0, 0.55, -0.32); g.add(h); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), K.lam(0x4a4844)); h.add(hd);
    const bk = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 6), K.lam(0x222222)); bk.rotation.x = -Math.PI / 2; bk.position.z = -0.17; h.add(bk); pig.push(h); });
  const trees = [K.tree(scene, { x: -9, z: -9, h: 9, kind: 'bare', s: 1.2 }), K.tree(scene, { x: 8.5, z: -11, h: 9, kind: 'bare', s: 1.3 })];
  cam.position.set(4.2, 0.9, 9.5); cam.lookAt(-0.4, 4.4, -2.2);
  return (t, ph) => {
    const sm = Math.sin(ph);
    P.pose({ headYaw: 0.5, headPitch: -0.25 + 0.05 * Math.sin(ph * 2), torsoYaw: 0.35, lean: -0.05,
      armL: { fwd: 2.0 + 0.25 * sm, out: 0.25, elbow: 0.35 }, armR: { fwd: 1.3 - 0.2 * sm, out: -0.05, elbow: 0.6 + 0.2 * Math.cos(ph) } });
    flap.rotation.x = 0.5 + 0.45 * Math.sin(ph * 2) * (0.6 + 0.4 * Math.cos(ph));
    flapG.rotation.z = 0.05 * Math.sin(ph * 3);
    scarf.rotation.x = 0.25 + 0.2 * Math.sin(ph * 2 + 1);
    pig.forEach((h, i) => { h.rotation.x = 0.9 * K.win(ph, 0.1 + i * 0.25, 0.22 + i * 0.25, 0.04); });
    trees.forEach((tr, i) => tr.update(ph, 0.06, i));
    sk.update(ph, 2);
  };
}
