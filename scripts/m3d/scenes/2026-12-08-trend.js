// 12/08 도안나 트렌드 「2027년의 색은 물빛 청록, 아쿠아 스플래시」 — 맑은 낮, 옥상 물놀이 풀 가장자리. 높은 곳에서 내려다본다.
// 물 위에 떠 있는 커다란 색 견본 칩 한 장이 둥실, 가운데서 물방울이 왕관처럼 튀어 오르고 물결 고리가 퍼진다. 가장자리의 사람이 가리키며 몸을 기울이고, 야자수 잎이 살랑.
export const secs = 3;
export const meta = { place: '맑은 낮 옥상 물놀이 풀 가장자리 떠 있는 색 견본 칩', where: 'outdoor', time: 'day', camera: 'high', floor: 'water', figures: 'solo-side', motion: ['splash-crown', 'ripple-rings', 'chip-bob', 'point-lean', 'palm-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const _b = K.box, _c = K.cyl; K = Object.assign({}, K, { box: (w, h, d, c, x = 0, y = 0, z = 0, p) => _b(w, h, d, c, x, y, z, p || scene), cyl: (a, b, h, c, x = 0, y = 0, z = 0, p, sg) => _c(a, b, h, c, x, y, z, p || scene, sg) });
  const sk = K.sky(scene, { time: 'day', sun: true, clouds: 3 });
  K.floor(scene, { style: 'water' });
  // 풀 가장자리 데크(사각 테두리)
  K.box(30, 0.5, 4, 0xc9c4b8, 0, 0.25, 8); K.box(30, 0.5, 4, 0xc9c4b8, 0, 0.25, -12);
  K.box(4, 0.5, 24, 0xc9c4b8, -13, 0.25, -2); K.box(4, 0.5, 24, 0xc9c4b8, 13, 0.25, -2);
  // 풀 밖 옥상 바닥(넓은 판)
  K.box(80, 0.4, 30, 0x9e9b94, 0, 0.2, 25); K.box(80, 0.4, 30, 0x9e9b94, 0, 0.2, -29); K.box(25, 0.4, 24, 0x9e9b94, -27.5, 0.2, -2); K.box(25, 0.4, 24, 0x9e9b94, 27.5, 0.2, -2);
  // 옥상 난간 너머
  K.box(30, 1.2, 0.2, 0x6a6a66, 0, 1.1, -14);
  // 선베드 두 개
  [[-9, 8.5], [-5.5, 8.5]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0.5, z); scene.add(g); K.box(1.4, 0.15, 3, 0xe6e4dc, 0, 0.5, 0, g); const back = K.box(1.4, 0.15, 1.2, 0xe6e4dc, 0, 0.9, -1.6, g); back.rotation.x = 0.8; [-0.6, 0.6].forEach(a => [-1.2, 1.2].forEach(b => K.box(0.1, 0.5, 0.1, 0x333333, a, 0.25, b, g))); });
  // 파라솔 대신 야자수
  const palm = K.tree(scene, { x: 11, z: -10, h: 7, kind: 'palm' });
  // 떠 있는 색 견본 칩(크게)
  const chip = new THREE.Group(); scene.add(chip);
  K.box(4.2, 0.18, 6.4, 0xf2f0ea, 0, 0, 0, chip);
  K.box(3.6, 0.05, 3.6, 0x8fa8a6, 0, 0.12, -1.0, chip);
  [1.6, 2.1, 2.5].forEach((z, i) => K.box(3.0 - i * 0.8, 0.04, 0.12, 0x444444, -0.3 - i * 0.4, 0.12, z, chip));
  // 물방울 왕관 + 튀는 방울
  const crown = new THREE.Group(); crown.position.set(0, 0.2, -1.0); chip.add(crown);
  const spikes = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.16, 1, 8), K.lam(0xd9e2e0)), 30); m.position.set(Math.cos(a) * 0.9, 0.5, Math.sin(a) * 0.9); m.rotation.z = -Math.cos(a) * 0.35; m.rotation.x = Math.sin(a) * 0.35; crown.add(m); spikes.push(m); }
  const drops = []; for (let i = 0; i < 8; i++) { const d = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), K.lam(0xe8eeee)), 30); crown.add(d); drops.push([d, i * Math.PI / 4]); }
  const rings = [0, 1].map(i => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 40), K.flat(0xf4f6f6)); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.06, -2); scene.add(r); return r; });
  // 가장자리 사람(옆모습) — 칩을 가리키며 몸을 기울임
  const P = K.person(scene, { x: 4.5, z: 7.2, rot: 0.9, coat: 0x9a968e, hair: 'bun', hairC: 0x222222 });
  P.root.position.y = 0.5;
  cam.position.set(4, 13, 13.5); cam.lookAt(1, 0, 0.5);
  return (t, ph) => {
    chip.position.set(Math.sin(ph) * 0.3, 0.05 + Math.sin(ph * 2) * 0.08, -1 + Math.cos(ph) * 0.2); chip.rotation.y = 0.35 + Math.sin(ph) * 0.06; chip.rotation.z = Math.sin(ph * 2) * 0.03;
    const sp = K.win(ph, 0.05, 0.6, 0.12);
    crown.scale.set(1.1 + 0.9 * sp, 0.1 + 2.0 * sp, 1.1 + 0.9 * sp);
    const u = ((ph / 6.2832) % 1);
    drops.forEach(([d, a]) => { const k = Math.min(1, u / 0.7); d.visible = u < 0.7; d.position.set(Math.cos(a) * (0.9 + 1.3 * k), 0.8 + 3.2 * k - 3.6 * k * k, Math.sin(a) * (0.9 + 1.3 * k)); });
    rings.forEach((r, i) => { const v = (u + i * 0.5) % 1; r.scale.setScalar(1 + v * 5); r.material.color.setScalar(0.95 - 0.35 * v); r.position.copy(chip.position).setY(0.06); });
    const pt = K.win(ph, 0.1, 0.8, 0.12);
    P.pose({ headPitch: 0.3 + 0.15 * pt, headYaw: 0.2, lean: 0.18 * pt, armR: { fwd: 1.5 * pt + 0.1, out: 0.1, elbow: 0.1, point: pt > 0.5 }, armL: { fwd: 0.6, out: 0.2, elbow: 1.8 } });
    palm.update(ph, 0.08); sk.update(ph);
  };
}
