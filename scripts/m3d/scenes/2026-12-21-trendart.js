// 12/21 금로동 트렌드 노트 「줄 서던 머랭롤, 편의점에 왔다」(#머랭롤)
// 맑은 낮 동네 편의점 진열대를 높은 곳에서 내려다본 구도: 둥글게 말린 롤 케이크가 줄지어 놓인 진열대 앞에서
// 손님이 고개를 갸웃하다 하나를 집어 들고, 자동문이 열렸다 닫히며 밖에서 다음 손님이 들어온다. 냉장고 문이 살짝 흔들린다.
export const secs = 3;
export const meta = { place: '맑은 낮 동네 편의점 디저트 진열대 앞', where: 'indoor', time: 'day', camera: 'high', floor: 'plain', figures: 'two-apart', motion: ['pick-up-roll', 'auto-door-slide', 'customer-enter', 'fridge-door-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xdedcd6);
  const R = K.room(scene, { w: 18, d: 14, h: 7, wall: 'stripe', wallColor: '#d4d1ca', floorStyle: 'plain', sides: true });
  // 앞 유리벽 대신 뒤벽에 자동문(두 장) + 밖 풍경 면
  const out = new THREE.Mesh(new THREE.PlaneGeometry(4, 4.5), K.flat(0xf0efe9)); out.position.set(-4.5, 2.25, -6.95); scene.add(out);
  const t1 = K.tree(scene, { x: -4.2, z: -11, h: 6, kind: 'round', s: 0.8 });
  const doors = [-1, 1].map(s => { const d = new THREE.Mesh(new THREE.PlaneGeometry(2, 4.5), new THREE.MeshLambertMaterial({ color: 0xbfc4c4, transparent: true, opacity: 0.45 })); d.position.set(-4.5 + s, 2.25, -6.85); scene.add(d); K.box(0.08, 4.5, 0.08, 0x333333, -4.5 + s * 2, 2.25, -6.85, scene); return d; });
  K.box(4.2, 0.2, 0.2, 0x333333, -4.5, 4.6, -6.85, scene);
  // 냉장 진열대(오른쪽 벽)
  const fr = new THREE.Group(); fr.position.set(6.5, 0, -3.5); scene.add(fr);
  K.box(2, 5, 6, 0x6a6a68, 0, 2.5, 0, fr); const fdoor = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.4), new THREE.MeshLambertMaterial({ color: 0xdfe3e3, transparent: true, opacity: 0.5, side: THREE.DoubleSide })); fdoor.rotation.y = -Math.PI / 2; fdoor.position.set(-1.05, 2.6, 0); fr.add(fdoor);
  // 가운데 디저트 진열대(3단) + 롤 케이크
  const sh = new THREE.Group(); sh.position.set(0.5, 0, -1.5); scene.add(sh);
  K.box(6, 0.2, 2.2, 0x8a8782, 0, 0.1, 0, sh); K.box(6, 3.6, 0.2, 0x8a8782, 0, 1.8, -1.0, sh);
  const rolls = [];
  [1.0, 2.0, 3.0].forEach((y, r) => { K.box(6, 0.12, 1.4 - r * 0.25, 0xcfccc4, 0, y, -0.25 + r * 0.12, sh);
    for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.set(-2.5 + i, y + 0.3, -0.1 + r * 0.1); sh.add(g);
      const c = K.cyl(0.24, 0.24, 0.75, 0xf2efe6, 0, 0, 0, g, 18); c.rotation.z = Math.PI / 2;
      const sp = new THREE.Mesh(new THREE.CircleGeometry(0.22, 18), new THREE.MeshLambertMaterial({ map: K.canvasTex(64, 64, (q) => { q.fillStyle = '#f2efe6'; q.fillRect(0, 0, 64, 64); q.strokeStyle = '#6a6458'; q.lineWidth = 3; q.beginPath(); for (let a = 0; a < 18; a += 0.2) q.lineTo(32 + Math.cos(a) * a * 1.5, 32 + Math.sin(a) * a * 1.5); q.stroke(); }) }));
      sp.rotation.y = Math.PI / 2; sp.position.x = 0.38; g.add(sp); rolls.push(g); } });
  const pick = rolls[8];
  // 손님 둘: 진열대 앞(갸웃→집기), 문으로 들어오는 사람
  const A = K.person(scene, { x: 0.4, z: 1.8, rot: 0, coat: 0x5e5a56, hair: 'long', scale: 0.95 });
  const B = K.person(scene, { x: -4.5, z: -6.0, rot: Math.PI, coat: 0x3a3836, hair: 'cap', scale: 0.92 });
  cam.position.set(3.2, 8.6, 6.8); cam.lookAt(-1.2, 1.8, -2.6);
  return (t, ph) => {
    R.update(ph); t1.update(ph, 0.04);
    const W = (a, b) => K.win(ph, a, b, 0.1);
    const d = W(0.45, 0.85); doors[0].position.x = -5.5 - 1.6 * d; doors[1].position.x = -3.5 + 1.6 * d;
    const enter = Math.min(1, Math.max(0, (ph / (Math.PI * 2) - 0.5) / 0.4));
    B.root.position.z = -8.5 + 3.2 * enter * d + 0.0; B.root.visible = d > 0.05; B.pose({ bob: 0.05 * Math.abs(Math.sin(ph * 6)) * d, armL: { fwd: 0.3 * Math.sin(ph * 6) }, armR: { fwd: -0.3 * Math.sin(ph * 6) } });
    const g = W(0.15, 0.75);
    A.pose({ headTilt: 0.25 * (1 - g) * Math.sin(ph * 2), headPitch: 0.35, lean: 0.12 * g, armR: { fwd: 1.4 * g, out: -0.05, elbow: 0.5 * g } });
    pick.position.z = -0.1 + 0.2 + 1.1 * g; pick.position.y = 2.3 + 0.35 * g;
    fdoor.rotation.y = -Math.PI / 2 + 0.08 * Math.sin(ph * 2);
  };
}
