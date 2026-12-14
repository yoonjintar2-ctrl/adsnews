// 12/15 도안나 트렌드 '선물하기 확장' — 밤, 아파트 복도 현관문 앞을 위에서 비스듬히 내려다본다.
// 문이 반쯤 열리고 받는 사람이 휴대폰 속 선물 카드(리본 그림)를 보다가 발치의 상자를 내려다보며 놀라 손을 가슴에 올린다.
// 상자 뚜껑이 살짝 들리고, 리본 고리가 까딱이며, 휴대폰 화면 속 카드가 천천히 펼쳐진다.
export const secs = 3;
export const meta = { place: '밤 아파트 복도 현관문 앞 선물 상자', where: 'indoor', time: 'night', camera: 'high', floor: 'carpet', figures: 'solo-front', motion: ['door-swing', 'lid-lift', 'bow-bob', 'phone-card-open', 'hand-to-chest'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x3c3c3a);
  const rm = K.room(scene, { w: 16, d: 10, h: 7, wall: 'panel', wallColor: '#9e9b95', floorStyle: 'carpet', sides: true });
  // 문틀과 여닫히는 문(뒤 벽)
  K.box(0.3, 4.6, 0.4, 0x2b2a28, -1.6, 2.3, -4.8, scene); K.box(0.3, 4.6, 0.4, 0x2b2a28, 1.6, 2.3, -4.8, scene); K.box(3.5, 0.3, 0.4, 0x2b2a28, 0, 4.7, -4.8, scene);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(3, 4.5), K.flat(0xe9e6dd)); inside.position.set(0, 2.25, -4.95); scene.add(inside);
  const hinge = new THREE.Group(); hinge.position.set(-1.45, 0, -4.75); scene.add(hinge);
  const door = K.box(2.9, 4.4, 0.15, 0x5a5753, 1.45, 2.2, 0, hinge); K.cyl(0.08, 0.08, 0.3, 0xcfcfcf, 2.6, 2.1, 0.15, hinge, 8).rotation.x = Math.PI / 2;
  // 옆 집 문 두 개(닫힘)와 벽 등
  [-6, 6].forEach(x => { K.box(2.8, 4.4, 0.15, 0x6a6762, x, 2.2, -4.9, scene); });
  [-3.4, 3.4].forEach(x => { const l = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), K.flat(0xf4f1e6)); l.scale.y = 0.6; l.position.set(x, 5.2, -4.8); scene.add(l); });
  // 받는 사람: 문 앞에서 화면 쪽(+z)을 바라봄
  const P = K.person(scene, { x: 0.4, z: -2.8, rot: Math.PI, coat: 0x8a8580, pants: 0x3a3936, hair: 'long', hairC: 0x222222 });
  const spR = P.torso.children.find(c => c.isGroup && c.position.x > 0); const elR = spR.children.find(c => c.isGroup);
  const scr = K.canvasTex(128, 224, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#eeebe2'; g.fillRect(8, 8, w - 16, h - 16); });
  const phone = new THREE.Group(); phone.position.set(0, -0.95, -0.2); elR.add(phone);
  K.box(0.42, 0.75, 0.05, 0x151515, 0, 0, 0, phone);
  const card = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8e4da'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a5753'; g.fillRect(60, 110, 136, 100); g.fillStyle = '#1a1a1a'; g.fillRect(118, 110, 20, 100); g.fillRect(50, 96, 156, 22); g.beginPath(); g.ellipse(100, 80, 32, 18, -0.4, 0, 7); g.ellipse(156, 80, 32, 18, 0.4, 0, 7); g.lineWidth = 10; g.strokeStyle = '#1a1a1a'; g.stroke(); });
  const cardM = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: card, side: THREE.DoubleSide })); cardM.position.set(0, 0, -0.03); cardM.rotation.y = Math.PI; phone.add(cardM);
  // 발치의 선물 상자(뚜껑 + 리본 + 고리)
  const boxG = new THREE.Group(); boxG.position.set(1.4, 0, -0.9); boxG.rotation.y = 0.4; scene.add(boxG);
  K.box(1.6, 1.1, 1.6, 0x6e6b66, 0, 0.55, 0, boxG); K.box(1.64, 1.12, 0.22, 0x1f1f1f, 0, 0.55, 0, boxG); K.box(0.22, 1.12, 1.64, 0x1f1f1f, 0, 0.55, 0, boxG);
  const lid = new THREE.Group(); lid.position.set(0, 1.1, -0.85); boxG.add(lid);
  K.box(1.75, 0.3, 1.75, 0x7d7a74, 0, 0.15, 0.85, lid); K.box(1.78, 0.32, 0.24, 0x1f1f1f, 0, 0.15, 0.85, lid); K.box(0.24, 0.32, 1.78, 0x1f1f1f, 0, 0.15, 0.85, lid);
  const bow = new THREE.Group(); bow.position.set(0, 0.32, 0.85); lid.add(bow);
  [-1, 1].forEach(sd => { const loop = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 16), K.lam(0x1f1f1f)); loop.position.set(sd * 0.3, 0.2, 0); loop.rotation.y = sd * 0.4; bow.add(K.inked(loop, 60)); });
  // 신발 한 켤레(복도 바닥)
  [[-2.2, -2.0], [-1.7, -2.1]].forEach(([x, z]) => K.box(0.4, 0.25, 0.9, 0x2a2a2a, x, 0.13, z, scene));
  cam.position.set(1.6, 8.0, 5.0); cam.lookAt(0.4, 2.0, -2.4);
  return (t, ph) => {
    const look = K.win(ph, 0.35, 0.9, 0.1), sur = K.win(ph, 0.5, 0.85, 0.08);
    hinge.rotation.y = 1.2 + 0.08 * Math.sin(ph);
    P.pose({ headPitch: -0.15 - 0.45 * look, headYaw: -0.25 * look, lean: 0.05 + 0.08 * look,
      armR: { fwd: 1.2 - 0.5 * look, out: -0.15, elbow: 1.2 }, armL: { fwd: 0.4 + 0.6 * sur, out: -0.1, elbow: 2.2 * sur } });
    cardM.scale.x = 0.4 + 0.6 * K.win(ph, 0.05, 0.95, 0.25);
    lid.rotation.x = -0.35 * K.win(ph, 0.4, 0.95, 0.12);
    bow.rotation.z = 0.12 * Math.sin(ph * 3); bow.position.y = 0.32 + 0.03 * Math.abs(Math.sin(ph * 3));
  };
}
