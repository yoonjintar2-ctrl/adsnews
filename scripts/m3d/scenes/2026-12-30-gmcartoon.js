// 12/30 안광주 미니 사설 '읽는 쪽이 사람이 아니면, 브리프 첫 줄부터 바뀐다' — AI 에이전트가 대신 장을 본다
// 심야 무인 편의점 진열대 통로를 높은 데서 내려다본다. 작은 바퀴 달린 쇼핑 로봇이 통로를 오가며
// 진열대 가격표를 빛줄기로 훑고, 통로 끝의 AE가 클립보드를 든 채 비어 있는 가격표 하나를 가리킨다.
export const secs = 3;
export const meta = { place: '심야 무인 편의점 진열대 통로와 바퀴 달린 쇼핑 로봇', where: 'indoor', time: 'night', camera: 'high', floor: 'plain', figures: 'solo-side', motion: ['robot-roll', 'scan-beam', 'antenna-bob', 'blank-tag-flap', 'point-at-tag', 'head-follow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night' });
  const R = K.room(scene, { w: 20, d: 16, h: 6, wall: 'panel', wallColor: '#9d9a94', floorStyle: 'plain', sides: true });
  // 진열대 두 줄(통로를 사이에 두고)
  const tags = [];
  const shelfRow = (z, face) => {
    for (let s = 0; s < 3; s++) {
      const x0 = -6 + s * 4.2;
      K.box(4, 3.2, 1.4, 0x6d6a65, x0, 1.6, z, scene);
      for (let lv = 0; lv < 3; lv++) {
        const y = 0.6 + lv * 1.0;
        K.box(4.1, 0.08, 1.5, 0x4a4743, x0, y - 0.05, z + face * 0.05, scene);
        for (let k = 0; k < 5; k++) {
          const px = x0 - 1.6 + k * 0.8, pz = z + face * 0.55;
          if ((s + lv + k) % 3 === 0) K.cyl(0.18, 0.18, 0.6, 0xc9c5bc, px, y + 0.3, pz, scene, 10);
          else K.box(0.5, 0.55 + ((k + lv) % 2) * 0.15, 0.4, (k + s) % 2 ? 0xdedbd2 : 0xa8a49b, px, y + 0.3, pz, scene);
          // 가격표(그림 없이 흰 띠)
          const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.18), K.flat(0xf2f1ec));
          tg.position.set(px, y - 0.02, z + face * 0.77); tg.rotation.y = face > 0 ? 0 : Math.PI; scene.add(tg); tags.push(tg);
        }
      }
    }
  };
  shelfRow(-3.6, 1); shelfRow(3.0, -1);
  // 빈 가격표(점선 테두리) — AE가 가리킨다
  const blank = new THREE.Group(); blank.position.set(2.0, 1.55, -2.78); scene.add(blank);
  const bt = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.32, 4, 1), new THREE.MeshLambertMaterial({ color: 0xfafaf6, side: THREE.DoubleSide }));
  bt.geometry.translate(0, -0.16, 0); blank.add(bt);
  K.line([[-0.35, 0, 0.01], [0.35, 0, 0.01], [0.35, -0.32, 0.01], [-0.35, -0.32, 0.01], [-0.35, 0, 0.01]], blank);
  // 쇼핑 로봇: 둥근 몸통 + 바구니 + 안테나 + 빛줄기
  const bot = new THREE.Group(); bot.scale.setScalar(1.45); scene.add(bot);
  K.box(1.1, 0.7, 0.9, 0x55524e, 0, 0.6, 0, bot);
  const basket = K.box(1.0, 0.45, 0.8, 0xbab6ad, 0, 1.2, 0, bot);
  K.box(0.3, 0.3, 0.3, 0x7a766f, -0.2, 1.5, 0.1, bot); K.cyl(0.1, 0.1, 0.35, 0xe0ddd5, 0.25, 1.55, -0.1, bot, 8);
  const wheels = [-0.4, 0.4].map(a => [-0.35, 0.35].map(b => { const w = K.cyl(0.18, 0.18, 0.12, 0x1a1a1a, a, 0.2, b, bot, 12); w.rotation.x = Math.PI / 2; return w; })).flat();
  const headB = new THREE.Group(); headB.position.y = 1.0; bot.add(headB);
  const eye = K.cyl(0.22, 0.22, 0.35, 0x2b2a28, 0, 0.0, -0.45, headB, 14); eye.rotation.x = Math.PI / 2;
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.14, 14), K.flat(0xf4f2ea)); lens.position.set(0, 0, -0.63); lens.rotation.y = Math.PI; headB.add(lens);
  const ant = new THREE.Group(); ant.position.set(0.35, 1.45, 0.3); bot.add(ant);
  K.cyl(0.03, 0.03, 0.8, 0x222222, 0, 0.4, 0, ant, 6); const tip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), K.flat(0xf6f4ee)); tip.position.y = 0.85; ant.add(tip);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.6, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
  beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0, -1.9); headB.add(beam);
  // AE: 통로 오른쪽 끝, 옆모습. 클립보드
  const A = K.person(scene, { x: 4.6, z: -0.6, rot: Math.PI / 2 + 0.2, coat: 0x3f3d3a, hair: 'short' });
  const clip = K.box(0.7, 0.9, 0.06, 0xd9d5cb, 0, 0, 0, scene);
  cam.fov = 44; K.shot(cam, 'high', [0, 0.8, -0.4], 12); cam.position.set(2.5, 11.5, 7.8); cam.lookAt(0.2, 0.6, -0.6); cam.updateProjectionMatrix();
  return (t, ph) => {
    const s = Math.sin(ph);
    const bx = -1.2 + 3.2 * s; bot.position.set(bx, 0, -0.4);
    bot.rotation.y = 0.04 * Math.cos(ph);
    wheels.forEach(w => { w.rotation.y = ph * 4; });
    // 머리를 진열대 쪽(위·아래)으로 번갈아 돌리며 훑는다
    headB.rotation.y = (Math.sin(ph * 2) > 0 ? 1 : -1) * 0 + Math.PI / 2 * Math.sin(ph * 2) * 0.95;
    beam.material.opacity = 0.18 + 0.14 * (0.5 + 0.5 * Math.sin(ph * 6));
    ant.rotation.z = 0.25 * Math.sin(ph * 4); ant.rotation.x = 0.15 * Math.cos(ph * 4);
    basket.position.y = 1.2 + 0.03 * Math.sin(ph * 8);
    // 빈 가격표가 살랑
    blank.rotation.x = 0.35 * Math.sin(ph * 3);
    const pt = K.win(ph, 0.15, 0.7, 0.12);
    A.pose({ headYaw: -0.6 * s * (1 - pt) + 0.5 * pt, headPitch: 0.25, torsoYaw: 0.3 * pt,
      armL: { fwd: 1.1, out: 0.05, elbow: 1.3 },
      armR: { fwd: 0.4 + 1.1 * pt, out: 0.15 + 0.35 * pt, elbow: 0.9 - 0.7 * pt, point: pt > 0.3 } });
    clip.position.set(4.1, 2.75, -0.95); clip.rotation.set(-0.8, Math.PI / 2 + 0.2, 0);
    R.update(ph);
  };
}
