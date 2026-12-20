// 12/21 금로동 사설 「캠페인 10분 완성 시대, 남는 시간이 진짜 일」
// 흐린 오후 옥상 정원 원탁: 노트북 옆 사람 키만 한 모래시계의 위 칸은 이미 거의 비었고 모래가 가늘게 떨어진다.
// 한 사람은 모래시계를 가리키며 놀라고, 다른 사람은 머리를 긁으며 텅 빈 이젤 보드를 본다. 화분 나무가 바람에 흔들린다.
export const secs = 3;
export const meta = { place: '흐린 오후 회사 옥상 정원 원탁과 거대한 모래시계', where: 'outdoor', time: 'overcast', camera: 'wide', floor: 'wood', figures: 'two-facing', motion: ['sand-trickle', 'point-surprise', 'head-scratch', 'potted-tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast' });
  K.floor(scene, { style: 'wood' });
  // 옥상 난간과 먼 도시 윤곽(창 없는 덩어리)
  K.box(40, 1.2, 0.4, 0x8a8782, 0, 0.6, -9, scene);
  [[-14, 6, 5], [-7, 4, 3.5], [8, 7, 4.5], [15, 5, 3]].forEach(([x, h, w]) => K.box(w, h, 2, 0xa8a8a4, x, h / 2, -22, scene));
  const pots = [[-8.5, -5.5, 'round'], [8.8, -5, 'pine'], [-11, 1, 'round']].map(([x, z, k]) => { K.cyl(0.9, 0.7, 1.2, 0x5a5650, x, 0.6, z, scene, 12); const t = K.tree(scene, { x, z, h: 4.5, kind: k, s: 0.75 }); t.group.position.y = 1.1; return t; });
  // 원탁 + 노트북
  K.cyl(3.0, 3.0, 0.18, 0xd8d4cc, 0, 2.2, -1, scene, 32); K.cyl(0.25, 0.4, 2.2, 0x3a3a3a, 0, 1.1, -1, scene, 10);
  K.box(1.6, 0.08, 1.1, 0x2e2e2e, -1.2, 2.33, -0.3, scene); const lid = K.box(1.6, 1.0, 0.06, 0x2e2e2e, -1.2, 2.8, -0.85, scene); lid.rotation.x = -0.25;
  // 모래시계(유리 두 원뿔 + 받침)
  const hg = new THREE.Group(); hg.position.set(1.3, 2.3, -1.6); scene.add(hg);
  const glass = new THREE.MeshLambertMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.35, side: THREE.DoubleSide });
  const up = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.0, 24, 1, true), glass); up.rotation.x = Math.PI; up.position.y = 3.1; hg.add(up);
  const dn = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.0, 24, 1, true), glass); dn.position.y = 1.1; hg.add(dn);
  K.cyl(1.35, 1.35, 0.2, 0x3a3a3a, 0, 0.1, 0, hg, 20); K.cyl(1.35, 1.35, 0.2, 0x3a3a3a, 0, 4.2, 0, hg, 20);
  [0, 2.1, 4.2].forEach(a => K.cyl(0.07, 0.07, 4.1, 0x3a3a3a, Math.cos(a) * 1.25, 2.15, Math.sin(a) * 1.25, hg, 6));
  const pile = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.1, 24), K.lam(0x9a9284)), 30); pile.position.y = 0.75; hg.add(pile);
  const rest = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.25, 12), K.lam(0x9a9284)); rest.rotation.x = Math.PI; rest.position.y = 2.3; hg.add(rest);
  const grains = []; for (let i = 0; i < 10; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), K.flat(0x6a6458)); hg.add(g); grains.push(g); }
  // 빈 이젤 보드
  K.box(3.2, 2.2, 0.12, 0xf0eee8, -5.2, 4.4, -4.2, scene).rotation.y = 0.35;
  [-1, 1].forEach(s => { const l = K.cyl(0.06, 0.06, 4.4, 0x3a3a3a, -5.2 + s * 1.2, 2.2, -4.0, scene, 6); l.rotation.z = s * 0.08; });
  // 두 사람: 왼쪽(놀라 가리킴), 오른쪽(머리 긁음, 보드 쪽을 봄)
  const A = K.person(scene, { x: 4.3, z: 0.6, rot: Math.PI / 2 - 0.35, coat: 0x6c6862, hair: 'long', scale: 1 });
  const B = K.person(scene, { x: -3.6, z: 1.4, rot: -Math.PI / 2 + 0.55, coat: 0x45423e, hair: 'short', scale: 1.02 });
  K.shot(cam, 'wide', [0, 3, -1], 15); cam.position.set(1.0, 4.6, 10.2); cam.lookAt(0, 3.6, -1.4);
  return (t, ph) => {
    pots.forEach((p, i) => p.update(ph, 0.07, i));
    const u = ph / (Math.PI * 2);
    grains.forEach((g, i) => { const k = (i / grains.length + u * 2) % 1; g.position.set(0, 2.15 - k * 1.25, 0); });
    const W = (a, b) => K.win(ph, a, b, 0.1);
    const p = W(0.15, 0.7);
    A.pose({ headYaw: 0.25, headPitch: -0.15 * p, lean: -0.1 * p, armR: { fwd: 1.7 * p + 0.1, out: 0.15, point: p > 0.4 }, armL: { fwd: 0.8 * p, out: 0.25 * p, elbow: 1.6 * p } });
    const sc = Math.sin(ph * 6) * 0.12;
    B.pose({ headYaw: -0.3, headTilt: 0.15 + sc * 0.5, armR: { fwd: 2.7, out: 0.35, elbow: 2.2 + sc }, armL: { fwd: 0.15 } });
  };
}
