// 11/29 오늘의 광고인 잭 트라우트 — '소비자 머릿속 사다리'
// 해 질 녘 과수원, 키가 다른 사다리 셋이 나무에 기대 있고, 얼굴 없는 실루엣 한 사람이 가장 낮은 사다리 옆 빈자리에 새 사다리를 세운다. 열매가 흔들리고 새가 난다. 넓은 구도.
export const secs = 3;
export const meta = { place: '해 질 녘 과수원 사다리 세 개', where: 'outdoor', time: 'sunset', camera: 'wide', floor: 'grass', figures: 'solo-back', motion: ['ladder-raise', 'fruit-sway', 'bird', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass' });
  const trees = [-7, -2.5, 2, 6.5].map((x, i) => K.tree(scene, { x, z: -4 - (i % 2) * 1.5, h: 7 + (i % 2), kind: 'round', s: 1.1 }));
  const ladder = (h, parent) => { const g = new THREE.Group(); [-0.45, 0.45].forEach(x => K.box(0.14, h, 0.14, 0x3a332c, x, h / 2, 0, g)); for (let y = 0.6; y < h; y += 0.7) K.box(0.9, 0.08, 0.1, 0x3a332c, 0, y, 0, g); (parent || scene).add(g); return g; };
  [[-7, 6.2], [-2.5, 4.8], [2, 3.4]].forEach(([x, h], i) => { const l = ladder(h); l.position.set(x + 0.6, 0, -2.6 - (i % 2) * 1.5); l.rotation.x = -0.18; });
  const nl = ladder(4.2); nl.position.set(6.2, 0, -1.8);
  const fruits = []; trees.forEach((t, i) => { for (let k = 0; k < 4; k++) { const f = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.lam(0x444444)), 30); f.position.set(Math.cos(k * 1.7) * 1.4, 0.3 + (k % 2) * 0.7, Math.sin(k * 1.7) * 0.8 + 0.6); t.group.children[1].add(f); fruits.push(f); } });
  const P = K.person(scene, { x: 4.8, z: -0.6, coat: 0x2a2a2a, pants: 0x1a1a1a, skin: 0x2a2a2a, hairC: 0x111111, hair: 'short', rot: 0.6 });
  const b = K.bird(scene, { cx: 0, cy: 10, cz: -8, rx: 10, rz: 3 });
  cam.position.set(0, 4.2, 15); cam.lookAt(0, 3.2, -2);
  return (t, ph) => {
    trees.forEach((tr, i) => tr.update(ph, 0.04, i));
    const r = (1 - Math.cos(ph)) / 2; // 0→1→0
    nl.rotation.z = 0.9 * (1 - r) ; nl.rotation.x = -0.18 * r;
    P.pose({ lean: 0.15 * (1 - r), torsoYaw: 0.2, headPitch: -0.2 * r, armL: { fwd: 1.6 + 0.6 * r, out: 0.1, elbow: 0.4 }, armR: { fwd: 1.5 + 0.6 * r, elbow: 0.5 } });
    b.update(ph);
  };
}
