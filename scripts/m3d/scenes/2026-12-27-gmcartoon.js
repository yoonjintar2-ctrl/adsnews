// 12/27 안광주 미니 사설 — 방송광고 총량 17%→20%, 떠난 광고주가 TV로 돌아올까
// 해 질 녘 강변 둔치 야외 상영장을 높은 데서 내려다본다. 큰 화면 옆 자리판(20칸) 중 17칸은 차 있고 남은 3칸이 차례로 켜진다.
// 한 사람이 접이식 의자를 펴서 앞줄에 놓고, 다른 사람이 자리판을 가리키며 그쪽을 돌아본다. 강 위로 새가 돈다.
export const secs = 3;
export const meta = { place: '해 질 녘 강변 둔치 야외 상영장 빈 접이식 의자 줄', where: 'outdoor', time: 'sunset', camera: 'high', floor: 'grass', figures: 'two-apart', motion: ['chair-unfold', 'slot-light-sequence', 'point-at-board', 'bird-circle', 'reed-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', sun: true, clouds: 3 });
  K.floor(scene, { style: 'grass', size: 160 });
  // 강(뒤쪽 물 띠)
  const riv = new THREE.Mesh(new THREE.PlaneGeometry(160, 22), K.lam(0x8e979c)); riv.rotation.x = -Math.PI / 2; riv.position.set(0, 0.03, -30); scene.add(riv);
  // 맞은편 낮은 언덕
  const trees = []; for (let i = 0; i < 9; i++) trees.push(K.tree(scene, { x: -26 + i * 6.5, z: -44 - (i % 2) * 3, h: 7 + (i % 3), kind: i % 2 ? 'pine' : 'round' }));
  // 상영 화면(비어 있는 밝은 면) + 다리
  K.box(12, 6.5, 0.3, 0x2a2a2a, -2, 5.2, -12, scene);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 6), K.flat(0xe9e5da)); scr.position.set(-2, 5.2, -11.8); scene.add(scr);
  [-7, 3].forEach(x => K.box(0.3, 2.2, 0.3, 0x2a2a2a, x, 1.1, -12, scene));
  // 자리판: 5x4 = 20칸
  const board = new THREE.Group(); board.position.set(7.5, 0, -9); scene.add(board);
  K.box(0.2, 5, 0.2, 0x333333, 0, 2.5, 0, board);
  K.box(4.4, 3.6, 0.2, 0xe2dfd6, 0, 5.2, 0, board);
  const slots = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c; const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.1), K.lam(i < 17 ? 0x222222 : 0xf4f2ea)); K.inked(m, 20); m.position.set(-1.6 + c * 0.8, 6.4 - r * 0.8, 0.15); board.add(m); slots.push(m); }
  // 빈 접이식 의자 줄
  function chair(x, z, open = true) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    K.box(0.9, 0.08, 0.8, 0xa39e94, 0, 0.95, 0, g); K.box(0.9, 0.8, 0.08, 0xa39e94, 0, 1.45, 0.4, g);
    [-0.4, 0.4].forEach(a => { const l = K.box(0.06, 1.3, 0.06, 0x2a2a2a, a, 0.6, 0, g); l.rotation.x = 0.35; const l2 = K.box(0.06, 1.3, 0.06, 0x2a2a2a, a, 0.6, 0, g); l2.rotation.x = -0.35; });
    return g; }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) if (!(r < 2 && c === 2)) chair(-6 + c * 1.6, -3 + r * 1.7);
  // 펴지는 의자(앞줄 빈자리)
  const fc = new THREE.Group(); fc.position.set(-2.8, 0, -3); scene.add(fc);
  const seat = new THREE.Group(); seat.position.y = 0.95; fc.add(seat); K.box(0.9, 0.08, 0.8, 0x6e6a63, 0, 0, 0, seat);
  const backr = new THREE.Group(); backr.position.set(0, 0.95, 0.4); fc.add(backr); K.box(0.9, 0.8, 0.08, 0x6e6a63, 0, 0.5, 0, backr);
  const legA = new THREE.Group(); legA.position.y = 1.0; fc.add(legA); [-0.4, 0.4].forEach(a => K.box(0.06, 1.3, 0.06, 0x2a2a2a, a, -0.6, 0, legA));
  const legB = new THREE.Group(); legB.position.y = 1.0; fc.add(legB); [-0.4, 0.4].forEach(a => K.box(0.06, 1.3, 0.06, 0x2a2a2a, a, -0.6, 0, legB));
  // 사람 A: 의자 뒤에서 몸을 숙여 의자를 편다
  const A = K.person(scene, { x: -2.8, z: -1.3, rot: 0, coat: 0x55524d, hair: 'cap' });
  // 사람 B: 오른쪽 통로에서 자리판을 가리키다 A를 돌아본다
  const B = K.person(scene, { x: 4.2, z: -1.0, rot: -0.35, coat: 0x8a857d, hair: 'bun' });
  // 갈대(강가)
  const reeds = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); g.position.set(-18 + i * 1.45, 0, -18.5 - (i % 3)); scene.add(g); K.line([[0, 0, 0], [0, 1.8 + (i % 4) * 0.3, 0]], g); reeds.push(g); }
  const birds = [K.bird(scene, { cx: -4, cy: 13, cz: -26, rx: 10, rz: 3, s: 1 }), K.bird(scene, { cx: 2, cy: 15, cz: -30, rx: 12, rz: 4, s: 0.8 })];
  cam.fov = 48; cam.position.set(1.5, 15, 15); cam.lookAt(0.5, 2.5, -5); cam.updateProjectionMatrix();
  return (t, ph) => {
    const open = K.win(ph, 0.1, 0.55, 0.12);
    seat.rotation.x = -1.35 * (1 - open); backr.rotation.x = 0.25 * (1 - open);
    legA.rotation.x = 0.35 * open; legB.rotation.x = -0.35 * open;
    A.pose({ lean: -0.5 + 0.3 * open, headPitch: 0.4 - 0.25 * open, armL: { fwd: 0.9 + 0.2 * open, out: 0.12, elbow: 0.3 }, armR: { fwd: 0.9 + 0.2 * open, out: 0.12, elbow: 0.3 } });
    const p1 = K.win(ph, 0.2, 0.95, 0.1);
    B.pose({ headYaw: -0.5 + 1.4 * K.win(ph, 0.62, 0.95, 0.08), torsoYaw: 0.2 * p1, armR: { fwd: 2.2 * p1, out: 0.2, point: p1 > 0.3, elbow: 0.2 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 } });
    [17, 18, 19].forEach((i, k) => { const on = K.win(ph, 0.15 + k * 0.22, 0.95, 0.04); slots[i].material.color.setHex(on > 0.5 ? 0x222222 : 0xf4f2ea); });
    trees.forEach((tr, i) => tr.update(ph, 0.04, i)); reeds.forEach((g, i) => { g.rotation.z = Math.sin(ph + i * 0.5) * 0.12; });
    birds.forEach(b => b.update && b.update(ph));
  };
}
