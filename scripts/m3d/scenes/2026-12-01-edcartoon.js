// 12/01 도안나 미니 사설 「금연도 썸네일 골라 '구독'하는 화면」 — 볼거리 고르듯 끊는 방법을 고른다
// 밤 원룸, 소파 옆에 선 사람의 어깨 너머로 큰 화면: 네 개 타일 위를 선택 테두리가 차례로 옮겨 가다 '추천' 별이 붙은 타일에서 멈춘다. 리모컨 든 팔이 까딱. 창밖 달과 커튼 흔들림.
export const secs = 3;
export const meta = { place: '밤 원룸 소파 옆 큰 화면 앞', where: 'indoor', time: 'night', camera: 'ots', floor: 'carpet', figures: 'solo-ots', motion: ['tile-select', 'remote-click', 'curtain', 'star-pulse'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const R = K.room(scene, { w: 20, d: 12, h: 9, wall: 'stripe', wallColor: '#6b6966', floorStyle: 'carpet', windowAt: [6.6, 5.6, 3, 3.2] });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.55;
  const moon = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), K.flat(0xf4f2ea)); moon.position.set(7.2, 6.3, -5.78); scene.add(moon);
  // 큰 화면: 타일 4개
  const tiles = K.canvasTex(800, 450, (g, w, h) => { g.fillStyle = '#e9e7e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#bdbab3'; g.fillRect(0, 0, w, 60);
    const ic = [(x, y) => { g.fillStyle = '#777'; g.fillRect(x - 40, y - 22, 80, 44); g.fillStyle = '#222'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); },
      (x, y) => { g.fillStyle = '#222'; g.fillRect(x - 24, y - 40, 48, 80); g.fillStyle = '#eee'; g.fillRect(x - 18, y - 32, 36, 60); },
      (x, y) => { g.fillStyle = '#333'; g.fillRect(x - 12, y - 38, 24, 76); g.fillRect(x - 38, y - 12, 76, 24); },
      (x, y) => { g.fillStyle = '#444'; g.beginPath(); g.moveTo(x - 36, y + 34); g.lineTo(x - 36, y - 8); g.lineTo(x, y - 40); g.lineTo(x + 36, y - 8); g.lineTo(x + 36, y + 34); g.fill(); }];
    for (let i = 0; i < 4; i++) { const x = 110 + i * 193; g.fillStyle = '#f7f6f2'; g.fillRect(x - 80, 110, 160, 230); g.strokeStyle = '#555'; g.lineWidth = 4; g.strokeRect(x - 80, 110, 160, 230); ic[i](x, 200); g.fillStyle = '#333'; g.fillRect(x - 55, 290, 110, 12); g.fillStyle = '#999'; g.fillRect(x - 55, 312, 70, 9); } });
  const S = K.screen(scene, { tex: tiles, x: -1.5, y: 4.6, z: -5.6, w: 9.6, h: 5.4, crop: [0, 0, 1, 1] });
  const sel = new THREE.Group(); scene.add(sel); [[0, 1.42, 2.05, 0.12], [0, -1.42, 2.05, 0.12], [-1.02, 0, 0.12, 2.95], [1.02, 0, 0.12, 2.95]].forEach(([x, y, w, h]) => K.box(w, h, 0.06, 0x111111, x, y, 0, sel));
  const star = new THREE.Mesh(new THREE.CircleGeometry(0.42, 5), K.flat(0x111111)); scene.add(star);
  const tileX = i => -1.5 - 4.8 + (110 + i * 193) / 800 * 9.6, tileY = 4.6 + 2.7 - 225 / 450 * 5.4;
  // 소파
  const so = new THREE.Group(); so.position.set(-1, 0, 1.2); scene.add(so);
  K.box(7, 1.1, 2.4, 0x5d5a56, 0, 0.75, 0, so); K.box(7, 1.6, 0.6, 0x5d5a56, 0, 1.9, 0.95, so); [-3.7, 3.7].forEach(x => K.box(0.6, 1.8, 2.4, 0x4f4c49, x, 0.95, 0, so));
  K.box(1.4, 0.8, 0.5, 0xbab6ae, -2, 1.6, 0.4, so);
  // 사람: 소파 오른쪽 옆에 서서 화면을 향해 리모컨
  const P = K.person(scene, { x: 3.7, z: 3.2, coat: 0x8b877f, hair: 'short', rot: 0.5 });
  const remote = K.box(0.16, 0.5, 0.1, 0x111111, 0, 0, 0, scene);
  // 바닥 스탠드 조명(세워 둔 것)
  K.cyl(0.06, 0.06, 4.6, 0x333333, 8, 2.3, -3.5, scene, 8); const shade = K.cyl(0.5, 0.8, 0.9, 0xe8e4d8, 8, 4.8, -3.5, scene, 14);
  cam.position.set(6.4, 5.2, 7.6); cam.lookAt(-1.5, 3.8, -5);
  const hand = new THREE.Vector3();
  return (t, ph) => {
    const u = ph / (Math.PI * 2); const step = Math.min(3, Math.floor(u * 5)); const i = [0, 1, 2, 3, 1][Math.min(4, Math.floor(u * 5))];
    sel.position.set(tileX(i), tileY, -5.52);
    star.position.set(tileX(1) + 0.8, tileY + 1.4, -5.5); const sp = 1 + 0.15 * Math.sin(ph * 4) * K.win(ph, 0.8, 1, 0.05); star.scale.setScalar(sp);
    const click = Math.max(0, Math.sin(ph * 5)) ** 4;
    P.pose({ headPitch: -0.05, headYaw: 0.15, armR: { fwd: 1.3 + 0.15 * click, elbow: 0.3, out: -0.15 }, armL: { fwd: 0.1 } });
    P.root.updateMatrixWorld(true); P.torso.children.filter(o => o.isGroup && o.position.x > 0.5)[0].children.find(o => o.isGroup).children[2].getWorldPosition(hand);
    remote.position.copy(hand); remote.rotation.set(-1.2 - 0.15 * click, 0.35, 0);
    R.update(ph, 0.1);
  };
}
