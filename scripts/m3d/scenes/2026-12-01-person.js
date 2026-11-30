// 12/01 오늘의 광고인 루치안 베른하르트 — 상품 하나와 이름 하나로 포스터의 문법을 바꾼 디자이너
// 새벽, 옛 거리 모퉁이의 둥근 광고 기둥. 모자 쓴 사람(얼굴 없이 옆·뒷모습)이 긴 솔로 성냥 두 개비만 그린 포스터를 붙인다. 포스터 모서리가 바람에 들썩, 새가 지나간다. 와이드.
export const secs = 3;
export const meta = { place: '새벽 옛 거리 모퉁이 둥근 광고 기둥', where: 'outdoor', time: 'dawn', camera: 'wide', floor: 'plain', figures: 'solo-side', motion: ['brush-paste', 'poster-flap', 'bird', 'bucket-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#b2ada4' });
  for (let i = -8; i <= 8; i++) K.box(0.05, 0.02, 40, 0x95918a, i * 1.6, 0.01, -5);
  // 광고 기둥
  K.cyl(1.9, 1.9, 7, 0x8d8a84, 0, 3.6, -1.5, scene, 28); K.cyl(2.2, 2.0, 0.6, 0x3a3a3a, 0, 7.4, -1.5, scene, 28); K.cyl(1.2, 2.1, 1.0, 0x3a3a3a, 0, 8.2, -1.5, scene, 28); K.cyl(2.1, 2.1, 0.4, 0x3a3a3a, 0, 0.2, -1.5, scene, 28);
  const posterT = K.canvasTex(300, 420, (g, w, h) => { g.fillStyle = '#ece8dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#7d7870'; g.fillRect(16, 16, w - 32, h - 120);
    [[-14, 120], [12, 175]].forEach(([r, x]) => { g.save(); g.translate(x, 210); g.rotate(r * Math.PI / 180); g.fillStyle = '#f4f1e8'; g.fillRect(-12, -120, 24, 240); g.fillStyle = '#111'; g.beginPath(); g.ellipse(0, -128, 20, 30, 0, 0, 7); g.fill(); g.restore(); });
    g.fillStyle = '#111'; g.fillRect(40, h - 80, w - 80, 46); });
  // 기둥에 붙은 옛 포스터 두 장 + 새 포스터(모서리 들썩)
  const old = K.canvasTex(64, 96, (g, w, h) => { g.fillStyle = '#9a968e'; g.fillRect(0, 0, w, h); g.fillStyle = '#555'; g.fillRect(8, 10, 48, 30); g.fillRect(8, 60, 30, 8); });
  [[-1.2, 0.0], [1.3, 0.0]].forEach(([a]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.2), new THREE.MeshLambertMaterial({ map: old })); m.position.set(Math.sin(a) * 1.93, 3.8, -1.5 + Math.cos(a) * 1.93); m.rotation.y = a; scene.add(m); });
  const poster = new THREE.Group(); poster.position.set(Math.sin(0.15) * 1.95, 4.0, -1.5 + Math.cos(0.15) * 1.95); poster.rotation.y = 0.15; scene.add(poster);
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.7, 6, 6), new THREE.MeshLambertMaterial({ map: posterT, side: THREE.DoubleSide })); poster.add(pm);
  // 사람: 모자, 긴 솔
  const P = K.person(scene, { x: 2.6, z: 1.6, coat: 0x4c4a47, hair: 'cap', rot: 0.69 });
  const brush = new THREE.Group(); scene.add(brush); K.cyl(0.05, 0.05, 2.4, 0x5a5048, 0, 1.2, 0, brush, 6); K.box(0.7, 0.25, 0.2, 0x222222, 0, 2.45, 0, brush);
  const bucket = new THREE.Group(); bucket.position.set(1.8, 0, 2.4); scene.add(bucket); K.cyl(0.45, 0.35, 0.8, 0x6f6c66, 0, 0.4, 0, bucket, 14); K.line([[-0.45, 0.8, 0], [0, 1.4, 0], [0.45, 0.8, 0]], bucket);
  // 가스등(가로등), 새
  const lampB = K.streetLamp(scene, { x: -6, z: -3, h: 6 }); const bird = K.bird(scene, { cx: 0, cy: 11, cz: -8, rx: 10, rz: 3 });
  K.shot(cam, 'wide', [0.8, 3.6, 0], 11); cam.position.x = 3.2;
  const hand = new THREE.Vector3();
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    P.pose({ headPitch: -0.25, headYaw: 0.15, lean: -0.05, armR: { fwd: 2.0 + 0.35 * s, elbow: 0.4 }, armL: { fwd: 1.7 + 0.35 * s, elbow: 0.5, out: 0.2 } });
    P.root.updateMatrixWorld(true); P.torso.children.filter(o => o.isGroup && o.position.x > 0.5)[0].children.find(o => o.isGroup).children[1].getWorldPosition(hand);
    brush.position.set(hand.x, hand.y - 0.6, hand.z); brush.rotation.set(0, -0.9, 0.45 + 0.08 * s);
    const p = pm.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k); const w = Math.max(0, (x + 0.2)) * Math.max(0, -(y - 0.4)) * 0.25; p.setZ(k, w * (0.6 + 0.4 * Math.sin(ph * 3))); } p.needsUpdate = true;
    bucket.rotation.z = Math.sin(ph * 2) * 0.03; bird.update ? bird.update(ph) : 0;
    lampB.material.color.setScalar(0.85 + 0.1 * Math.sin(ph * 6));
  };
}
