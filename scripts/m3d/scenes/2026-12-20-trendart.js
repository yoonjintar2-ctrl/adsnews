// 12/20 트렌드 노트(금로동) '#AI 비서 — 전화는 AI가 대신 겁니다' — 해 질 녘 캠핑장, 나무 사이 해먹.
// 해먹에 누운 사람이 흔들리고, 캠핑 탁자 위 휴대폰이 진동하며 화면 속 작은 로봇이 손을 흔든다. 모닥불이 일렁인다.
export const secs = 3;
export const meta = { place: '해 질 녘 소나무 캠핑장 해먹과 캠핑 탁자', where: 'outdoor', time: 'sunset', camera: 'side', floor: 'grass', figures: 'solo-lying', motion: ['hammock-swing', 'phone-buzz', 'robot-wave-screen', 'campfire-flicker', 'pine-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass' });
  const t1 = K.tree(scene, { x: -1, z: -4.5, h: 9, kind: 'pine', s: 1.1 }), t2 = K.tree(scene, { x: -1, z: 4.5, h: 9, kind: 'pine', s: 1.1 });
  const t3 = K.tree(scene, { x: -9, z: -1, h: 11, kind: 'pine', s: 1.3 });
  // 해먹(앞뒤 = z축), 피벗은 두 나무를 잇는 줄
  const hm = new THREE.Group(); hm.position.set(-1, 3.4, 0); scene.add(hm);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -4.2), new THREE.Vector3(0, -1.4, -1.8), new THREE.Vector3(0, -1.7, 0), new THREE.Vector3(0, -1.4, 1.8), new THREE.Vector3(0, 0, 4.2)]);
  const cloth = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.55, 8, false), K.lam(0x8a857e)); cloth.scale.x = 1.6; hm.add(K.inked(cloth, 35));
  // 누운 사람: 머리 +z 쪽
  const P = K.person(new THREE.Group(), { coat: 0x5a5652, pants: 0x34312e, hair: 'short', scale: 0.8 });
  const body = new THREE.Group(); body.add(P.root); P.root.rotation.x = Math.PI / 2; P.root.position.set(0, 0, -1.6); body.position.set(0, -1.25, 0); hm.add(body);
  // 탁자 + 휴대폰
  K.box(2.2, 0.1, 1.6, 0x6b625a, 1.8, 1.4, 2.5, scene); [[1.0, 1.9], [2.6, 1.9], [1.0, 3.1], [2.6, 3.1]].forEach(([x, z]) => K.cyl(0.05, 0.05, 1.4, 0x333333, x, 0.7, z, scene, 6));
  const ph = new THREE.Group(); ph.position.set(1.8, 1.5, 2.5); scene.add(ph);
  K.box(0.5, 0.06, 0.95, 0x151515, 0, 0, 0, ph);
  let wave = 0; const tex = K.canvasTex(128, 240, (g, w, h) => { g.fillStyle = '#e4e2dc'; g.fillRect(0, 0, w, h); });
  const draw = () => { const c = tex.image, g = c.getContext('2d'); g.fillStyle = '#e4e2dc'; g.fillRect(0, 0, 128, 240); g.fillStyle = '#1a1a1a'; g.fillRect(34, 70, 60, 48); g.fillStyle = '#e4e2dc'; g.beginPath(); g.arc(50, 92, 7, 0, 7); g.arc(78, 92, 7, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(62, 52, 4, 18); g.beginPath(); g.arc(64, 50, 6, 0, 7); g.fill(); g.fillRect(44, 122, 40, 40);
    g.save(); g.translate(86, 128); g.rotate(-0.9 + wave); g.fillRect(0, -4, 30, 8); g.restore(); g.fillRect(26, 128, 18, 8); g.fillRect(30, 190, 70, 6); g.fillRect(30, 204, 46, 6); tex.needsUpdate = true; };
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.85), new THREE.MeshBasicMaterial({ map: tex })); scr.rotation.x = -Math.PI / 2; scr.rotation.z = Math.PI / 2; scr.position.y = 0.04; ph.add(scr);
  // 컵
  K.cyl(0.14, 0.12, 0.3, 0xe8e4dc, 2.4, 1.6, 2.1, scene, 12);
  // 모닥불
  [0, 1.2, 2.4, 3.6, 4.8].forEach(a => K.box(0.18, 0.18, 0.9, 0x3c362f, 3.6 + Math.sin(a) * 0.3, 0.12, -2 + Math.cos(a) * 0.3, scene).rotation.y = a);
  const fl = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.35 - i * 0.08, 1.2 - i * 0.2, 8), K.flat(i === 1 ? 0x2a2a2a : 0xf0ede4)); m.position.set(3.6 + (i - 1) * 0.2, 0.6, -2 + (i - 1) * 0.15); scene.add(m); return m; });
  cam.position.set(9.5, 3.4, 0.8); cam.lookAt(0.4, 2.0, 0.4);
  return (t, p) => {
    sk.update(p, 1); t1.update(p, 0.03); t2.update(p, 0.03, 1); t3.update(p, 0.04, 2);
    hm.rotation.z = 0.18 * Math.sin(p);
    P.pose({ headYaw: 0.25 * Math.sin(p), armL: { fwd: 2.6, out: 0.3, elbow: 2.2 }, armR: { fwd: 2.6, out: 0.3, elbow: 2.2 } });
    const buzz = K.win(p, 0.1, 0.8, 0.05);
    ph.position.x = 1.8 + buzz * 0.03 * Math.sin(p * 60); ph.rotation.y = buzz * 0.04 * Math.sin(p * 47);
    wave = 0.6 * Math.sin(p * 4); draw();
    fl.forEach((m, i) => { m.scale.y = 1 + 0.25 * Math.sin(p * 6 + i * 2); m.rotation.y = p + i; });
  };
}
