// 12/09 금로동 트렌드 '필코노미'(기분이 지갑을 여는 소비) — 밤 오락실, 인형뽑기 기계 앞. 바닥 가까이에서 올려다보는 로우앵글.
// 집게가 내려가 별 인형을 집어 올리고, 기계 위 전구 띠가 차례로 깜박인다. 레버를 쥔 사람은 몸을 기울이고, 옆 친구는 마주 보며 두 손을 번쩍 든다.
export const secs = 3;
export const meta = { place: '밤 오락실 인형뽑기 기계 앞', where: 'indoor', time: 'night', camera: 'low', floor: 'carpet', figures: 'two-back', motion: ['claw-drop', 'bulb-chase', 'lever-wiggle', 'cheer', 'face-each-other'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  scene.background = new THREE.Color(0x1c1c1d);
  const rm = K.room(scene, { w: 26, d: 14, h: 10, wall: 'panel', wallColor: '#3c3b3a', floorStyle: 'carpet', sides: false });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.5;
  // 옆 오락기 실루엣 둘
  [-8.5, 8.5].forEach(x => { K.box(3, 6.5, 2.6, 0x2a2a2a, x, 3.25, -4.5); const s = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), K.flat(0x9a9a96)); s.position.set(x, 4.6, -3.18); scene.add(s); });
  // 인형뽑기 기계
  K.box(4.8, 2.6, 3.4, 0x3a3a3a, 0, 1.3, -4.5);          // 아래 몸통
  K.box(4.8, 0.8, 3.4, 0x222222, 0, 7.6, -4.5);          // 지붕
  [[-2.3, -2.9], [2.3, -2.9], [-2.3, -6.1], [2.3, -6.1]].forEach(([x, z]) => K.box(0.2, 4.6, 0.2, 0x2a2a2a, x, 4.9, z));
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 })); glass.position.set(0, 4.9, -2.82); scene.add(glass);
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.6), K.flat(0x6a6a68)); inner.position.set(0, 4.9, -6.1); scene.add(inner);
  // 인형 더미(공·별)
  let s = 5; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 16; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.38 + r() * 0.15, 12, 8), K.lam([0xe8e6df, 0x8a8884, 0xb8b4ac][i % 3])), 30); m.position.set(-1.8 + r() * 3.4, 2.9 + r() * 0.5, -3.4 - r() * 2.4); scene.add(m); }
  const starShape = () => { const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 0.28 : 0.6, a = k * Math.PI / 5 + Math.PI / 2; k ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } return sh; };
  const star = K.inked(new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(), { depth: 0.3, bevelEnabled: false }), K.lam(0xf4f2ec)), 30); scene.add(star);
  // 집게
  const claw = new THREE.Group(); scene.add(claw);
  const cord = K.cyl(0.03, 0.03, 1, 0x111111, 0, 0, 0, claw, 6);
  K.cyl(0.3, 0.3, 0.3, 0x2a2a2a, 0, 0, 0, claw, 12);
  const fingers = [0, 1, 2].map(i => { const g = new THREE.Group(); g.rotation.y = i * Math.PI * 2 / 3; claw.add(g); const f = new THREE.Group(); f.position.set(0.25, -0.1, 0); g.add(f); K.box(0.08, 0.7, 0.12, 0x2a2a2a, 0.05, -0.35, 0, f); return f; });
  // 전구 띠(지붕 앞)
  const bulbs = []; for (let i = 0; i < 11; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.flat(0xffffff)); b.position.set(-2.1 + i * 0.42, 7.6, -2.75); scene.add(b); bulbs.push(b); }
  // 조작판 + 레버
  K.box(4.8, 0.4, 1.0, 0x2c2c2c, 0, 2.8, -2.6);
  const lever = new THREE.Group(); lever.position.set(-1.2, 3.0, -2.5); scene.add(lever); K.cyl(0.05, 0.05, 0.6, 0x111111, 0, 0.3, 0, lever, 6); const knob = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.flat(0x111111)); knob.position.y = 0.62; lever.add(knob);
  // 두 사람: 왼쪽은 레버 쥐고 기울임, 오른쪽은 마주 보며 환호
  const A = K.person(scene, { x: -1.6, z: -0.6, rot: 0.25, coat: 0x6a6866, hair: 'cap', hairC: 0x222222 });
  const B = K.person(scene, { x: 2.4, z: 0.4, rot: 0.45, coat: 0xbdbab4, hair: 'bun', hairC: 0x1a1a1a });
  cam.position.set(1.6, 0.8, 9.5); cam.lookAt(0.2, 4.6, -3.0);
  return (t, ph) => {
    // 집게: 0~0.35 내려감, 0.35~0.45 집기, 0.45~0.8 올라감, 이후 위에서 대기 → 반복
    const u = ((ph / (Math.PI * 2)) % 1 + 1) % 1;
    const down = u < 0.35 ? u / 0.35 : u < 0.45 ? 1 : u < 0.8 ? 1 - (u - 0.45) / 0.35 : 0;
    const grip = u < 0.35 ? 0 : u < 0.45 ? (u - 0.35) / 0.1 : u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15;
    const cy = 6.8 - 2.9 * down; claw.position.set(0.2, cy, -4.3); cord.scale.y = 7.3 - cy + 0.5; cord.position.y = (7.3 - cy) / 2;
    fingers.forEach(f => { f.rotation.z = 0.5 - 0.55 * grip; });
    const hold = u >= 0.4 && u < 0.85;
    if (hold) star.position.set(0.2 - 0.3, cy - 1.05, -4.45); else star.position.set(-0.1, 3.0 + (u >= 0.85 ? 0 : 0), -4.45);
    star.rotation.z = hold ? Math.sin(ph * 6) * 0.15 : 0.2;
    bulbs.forEach((b, i) => b.material.color.setScalar((Math.floor(u * 22) + i) % 3 === 0 ? 1 : 0.35));
    const wig = Math.sin(ph * 6) * 0.25 * (1 - down * 0.5);
    lever.rotation.z = wig; lever.rotation.x = Math.cos(ph * 5) * 0.15;
    A.pose({ headYaw: -0.15, headPitch: -0.35 + 0.2 * down, lean: 0.12, torsoYaw: 0.1, armL: { fwd: 1.1, out: 0.05, elbow: 0.7 }, armR: { fwd: 0.9, out: -0.1, elbow: 1.0 } });
    const ch = K.win(ph, 0.5, 0.95, 0.08);
    B.pose({ headYaw: 1.25 - 0.5 * ch, headPitch: -0.3 * ch, torsoYaw: 0.2, bob: 0.15 * ch * Math.abs(Math.sin(ph * 8)), armL: { fwd: 0.6 + 2.2 * ch, out: 0.3 * ch, elbow: 0.3 }, armR: { fwd: 0.6 + 2.2 * ch, out: 0.3 * ch, elbow: 0.3 } });
    rm.update(ph);
  };
}
