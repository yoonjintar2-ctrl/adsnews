// 12/01 안광주 미니 사설 「'친환경' 세 글자 대신 숫자 한 줄을 브리프에」 — 돋보기 아래 함량 태그
// 흐린 오후 옷가게 행거 사이. 앞쪽에 크게 걸린 옷 태그(잎사귀 대신 막대그래프)가 빙글 흔들리고, 그 뒤 AE가 돋보기를 들고 태그를 따라 고개를 움직인다. 클로즈업.
export const secs = 3;
export const meta = { place: '흐린 오후 옷가게 행거 진열대 사이', where: 'indoor', time: 'overcast', camera: 'close', floor: 'wood', figures: 'solo-front', motion: ['tag-spin', 'hanger-sway', 'magnifier', 'head-follow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.room(scene, { w: 22, d: 14, h: 9, wall: 'panel', wallColor: '#a8a59f', floorStyle: 'wood', windowAt: [-6, 5, 4, 3], curtain: false });
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.8;
  // 행거 봉 두 줄 + 옷걸이 옷
  const coats = [];
  [[-1.5, 6.2], [-4.5, 6.6]].forEach(([z, y], r) => { K.cyl(0.07, 0.07, 14, 0x2a2a2a, 0, y, z, scene, 8).rotation.z = Math.PI / 2;
    for (let i = 0; i < 8; i++) { const g = new THREE.Group(); g.position.set(-6.3 + i * 1.8 + r * 0.6, y, z); scene.add(g);
      K.box(1.3, 0.08, 0.08, 0x2a2a2a, 0, -0.3, 0, g); K.box(1.5, 2.8, 0.25, [0x6e6a64, 0xbcb8b0, 0x3d3b39, 0x8f8a82][(i + r) % 4], 0, -1.8, 0, g); coats.push({ g, k: i * 1.3 + r }); } });
  // 앞쪽 큰 태그(줄에 매달림)
  const tagT = K.canvasTex(256, 360, (g, w, h) => { g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
    g.beginPath(); g.arc(40, 40, 12, 0, 7); g.stroke(); [0.8, 0.45, 0.25].forEach((v, i) => { g.fillStyle = ['#222', '#666', '#999'][i]; g.fillRect(40, 110 + i * 70, (w - 80) * v, 40); }); g.fillStyle = '#444'; g.fillRect(40, 320, 120, 10); });
  const tag = new THREE.Group(); tag.position.set(1.4, 5.4, 2.6); scene.add(tag);
  K.cyl(0.012, 0.012, 0.9, 0x222222, 0, -0.45, 0, tag, 4); // 태그 끈
  const card = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.1), new THREE.MeshLambertMaterial({ map: tagT, side: THREE.DoubleSide })); card.position.y = -1.95; tag.add(card);
  K.box(1.56, 2.16, 0.02, 0x222222, 0, -1.95, -0.02, tag);
  // AE + 돋보기
  const P = K.person(scene, { x: -0.6, z: -0.2, coat: 0x2b2b2c, hair: 'short', rot: Math.PI + 0.5 });
  const mag = new THREE.Group(); scene.add(mag);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 24), K.lam(0x1a1a1a)); mag.add(ring);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 })); mag.add(lens);
  K.cyl(0.06, 0.06, 0.8, 0x1a1a1a, 0, -0.8, 0, mag, 8);
  K.shot(cam, 'close', [0.4, 4.2, 0.6], 14); cam.position.x = 1.0;
  const hand = new THREE.Vector3();
  return (t, ph) => {
    tag.rotation.y = Math.sin(ph) * 0.9; tag.rotation.z = Math.sin(ph * 2) * 0.05;
    coats.forEach(o => { o.g.rotation.z = Math.sin(ph + o.k) * 0.04; });
    const s = Math.sin(ph);
    P.pose({ headYaw: -0.35 * s - 0.2, headPitch: 0.05, lean: 0.06, armR: { fwd: 1.5 + 0.2 * Math.cos(ph), elbow: 0.9, out: -0.25 }, armL: { fwd: 0.5, elbow: 1.8 } });
    P.root.updateMatrixWorld(true); P.torso.children.filter(o => o.isGroup && o.position.x > 0.5)[0].children.find(o => o.isGroup).children[2].getWorldPosition(hand);
    mag.position.set(hand.x, hand.y + 0.75, hand.z); mag.rotation.set(0, -0.3 * s, 0);
  };
}
