// 12/25 오늘의 광고인 토머스 J. 배럿(1841–1914, 명화를 비누 광고로 쓴 피어스 비누 회장)
// 흐린 겨울 아침, 옛 거리 광고 판벽 앞을 땅바닥 가까이에서 올려다본다. 실크햇 신사(가상 묘사, 얼굴 세부 없음)가
// 판벽의 큰 비눗방울 포스터를 지팡이로 가리키고, 옆 아이가 파이프로 비눗방울을 분다. 방울이 떠오르고 신사가 모자를 살짝 든다.
export const secs = 3;
export const meta = { place: '흐린 겨울 아침 옛 거리 광고 판벽과 비눗방울 포스터', where: 'outdoor', time: 'overcast', camera: 'low', floor: 'asphalt', figures: 'adult-and-child', motion: ['bubbles-rise', 'cane-point', 'hat-lift', 'child-blow', 'poster-corner-flap'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#9d9a93', size: 120 });
  for (let i = -6; i <= 6; i++) K.line([[i * 2.4, 0.01, -6], [i * 2.4 * 1.6, 0.01, 14]], scene);
  // 판자벽(세로 판자) + 포스터 셋 (글자 없음)
  const wall = new THREE.Group(); wall.position.set(0, 0, -6); scene.add(wall);
  for (let i = 0; i < 26; i++) K.box(0.9, 7.5, 0.3, [0x7d776e, 0x857f75][i % 2], -11.7 + i * 0.94, 3.75, 0, wall);
  const bt = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8e5dc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 5; g.strokeRect(8, 8, w - 16, h - 16); g.lineWidth = 4; [[90, 100, 44], [170, 70, 30], [180, 150, 24], [70, 180, 16]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .4, 3.6, 4.6); g.stroke(); }); g.fillStyle = '#555'; g.beginPath(); g.ellipse(128, 230, 70, 12, 0, 0, 7); g.fill(); });
  const big = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshLambertMaterial({ map: bt })); big.position.set(0.5, 4.0, 0.2); wall.add(big);
  const st = K.canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#d9d5cb'; g.fillRect(0, 0, w, h); g.fillStyle = '#444'; g.beginPath(); g.roundRect(24, 60, 80, 44, 18); g.fill(); g.fillStyle = '#d9d5cb'; g.beginPath(); g.roundRect(36, 70, 56, 24, 10); g.fill(); });
  const p2 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3), new THREE.MeshLambertMaterial({ map: st })); p2.position.set(-6, 3.6, 0.2); wall.add(p2);
  const p3 = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3, 4, 4), new THREE.MeshLambertMaterial({ map: st, side: THREE.DoubleSide })); p3.position.set(6.6, 3.9, 0.22); wall.add(p3);
  const p3b = p3.geometry.attributes.position.array.slice();
  K.streetLamp(scene, { x: 9.5, z: -3.5, h: 7 });
  // 신사: 판벽 쪽(-z)을 보고 비스듬히 선다(얼굴 세부 안 보임)
  const G = K.person(scene, { x: -1.6, z: -1.2, rot: 0.35, coat: 0x2b2b2b, hair: 'short', hairC: 0x3a3a3a });
  const hat = new THREE.Group(); G.headG.add(hat); hat.position.y = 0.62; K.cyl(0.36, 0.38, 0.75, 0x161616, 0, 0.3, 0, hat, 16); K.cyl(0.62, 0.62, 0.05, 0x161616, 0, -0.05, 0, hat, 18);
  const cane = new THREE.Group(); scene.add(cane); K.cyl(0.04, 0.04, 2.6, 0x1a1a1a, 0, 1.3, 0, cane, 6);
  // 아이(가상): 신사 오른쪽, 옆을 보며 파이프를 문다
  const C = K.person(scene, { x: 2.1, z: -0.8, rot: -0.9, coat: 0x8f8a82, hair: 'cap', scale: 0.55 });
  const pipe = K.cyl(0.05, 0.05, 0.7, 0x333333, 0, 0.18, -0.6, C.headG, 6); pipe.rotation.x = Math.PI / 2;
  // 비눗방울
  const bm = new THREE.MeshLambertMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.55 });
  const bubbles = []; for (let i = 0; i < 14; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16 + (i % 4) * 0.07, 14, 10), bm), 80); scene.add(b); bubbles.push(b); }
  // 낮은 앵글: 땅 가까이에서 올려다봄
  cam.position.set(1.2, 0.7, 7.5); cam.lookAt(0.3, 3.4, -4); cam.fov = 56; cam.updateProjectionMatrix();
  return (t, ph) => {
    const pt = K.win(ph, 0.1, 0.7, 0.1);
    G.pose({ headPitch: -0.25, headYaw: 0.1 + 0.6 * K.win(ph, 0.6, 0.85, 0.05), torsoYaw: 0.1, armR: { fwd: 1.2 + 0.9 * pt, out: -0.1 }, armL: { fwd: 0.2 + 2.4 * K.win(ph, 0.7, 0.92, 0.04), out: 0.1, elbow: 0.8 * K.win(ph, 0.7, 0.92, 0.04) } });
    hat.position.y = 0.62 + 0.25 * K.win(ph, 0.72, 0.9, 0.04);
    // 지팡이는 오른손을 따라간다
    const hand = new THREE.Vector3(); G.torso.updateMatrixWorld(true); G.torso.children.find(c => c.isGroup && c.position.x > 0.5).children[1].localToWorld(hand.set(0, -0.8, 0));
    cane.position.copy(hand); cane.rotation.set(-(1.2 + 0.9 * pt) + 0.0, 0.35, 0); cane.position.y -= 0.0;
    const blow = 0.5 + 0.5 * Math.sin(ph * 3);
    C.pose({ headPitch: -0.2 - 0.1 * blow, armL: { fwd: 1.3, elbow: 1.6 }, armR: { fwd: 0.4, elbow: 0.6 }, bob: 0.03 * blow });
    bubbles.forEach((b, i) => { const u = ((ph / 6.2832) + i / 14) % 1; b.position.set(1.4 - u * 2.2 + Math.sin(ph * 2 + i) * 0.4, 2.1 + u * 4.5, -1.3 - u * 3 + Math.cos(i) * 0.4); b.scale.setScalar(Math.min(1, u * 6) * (1 - Math.max(0, u - 0.9) * 10)); });
    const p = p3.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = p3b[k * 3] + 1.2, y = 1.5 - p3b[k * 3 + 1]; p.setZ(k, Math.max(0, x - 1.4) * Math.max(0, y - 1.6) * (0.4 + 0.4 * Math.sin(ph * 2))); } p.needsUpdate = true;
  };
}
