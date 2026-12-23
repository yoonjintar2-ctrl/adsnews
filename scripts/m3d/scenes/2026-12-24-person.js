// 12/24 오늘의 광고인 존 E. 파워스(1837–1919, 꾸밈말 없이 사실을 적은 카피라이터)
// 흐린 아침, 19세기풍 백화점 앞 신문 가판대를 옆에서 본다. 높은 모자의 신사(가상 묘사)가 신문 광고면을 넘기고,
// 맞은편 손님은 가판대에 붙은 짧은 광고 한 장을 읽고 고개를 끄덕인다. 차양이 바람에 펄럭이고 비둘기가 바닥을 쫀다.
export const secs = 3;
export const meta = { place: '흐린 아침 19세기풍 백화점 앞 신문 가판대', where: 'outdoor', time: 'overcast', camera: 'side', floor: 'plain', figures: 'two-profile', motion: ['newspaper-page-turn', 'awning-flutter', 'pigeon-peck', 'shopper-nod', 'gaslamp-flicker'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'overcast', clouds: 3 });
  K.floor(scene, { style: 'plain', color: '#a8a59e', size: 120 });
  for (let i = -5; i <= 4; i++) K.line([[-30, 0.01, i * 2.2], [30, 0.01, i * 2.2]], scene);
  // 뒤편 백화점 정면: 아치 쇼윈도 + 처마 (글자·로고 없음)
  const fac = new THREE.Group(); fac.position.set(0, 0, -11); scene.add(fac);
  K.box(44, 15, 1, 0x9c978e, 0, 7.5, 0, fac); K.box(45, 0.8, 1.6, 0x6e6a62, 0, 15.2, 0.3, fac); K.box(45, 0.5, 1.4, 0x6e6a62, 0, 10, 0.3, fac);
  [-13, -4.5, 4.5, 13].forEach(x => { K.box(6, 6.5, 0.3, 0xdedbd2, x, 4.2, 0.55, fac); const ar = K.cyl(3, 3, 0.3, 0xdedbd2, x, 7.4, 0.55, fac, 24); ar.rotation.x = Math.PI / 2; K.box(0.25, 9.6, 0.4, 0x5a564f, x, 4.6, 0.75, fac); K.box(6, 0.25, 0.4, 0x5a564f, x, 4.4, 0.75, fac); });
  [-17.5, -8.75, 0, 8.75, 17.5].forEach(x => K.box(1.2, 15, 1.4, 0x8a857c, x, 7.5, 0.2, fac));
  const lamp = K.streetLamp(scene, { x: -8.5, z: -3, h: 6.5 });
  // 신문 가판대(가운데)
  const st = new THREE.Group(); st.position.set(0.6, 0, -4); scene.add(st);
  K.box(4.4, 2.6, 2.2, 0x6a5f52, 0, 1.3, 0, st); K.box(4.6, 0.2, 2.4, 0x4a4036, 0, 2.7, 0, st);
  for (let i = 0; i < 4; i++) K.box(0.9, 0.06, 1.3, 0xeeebe2, -1.6 + i * 1.05, 2.84, 0.1 + (i % 2) * 0.12, st);
  [-2.1, 2.1].forEach(x => K.cyl(0.07, 0.07, 2.4, 0x333333, x, 4.0, -1.0, st, 6));
  const aw = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.0, 10, 4), new THREE.MeshLambertMaterial({ color: 0x6f6b64, side: THREE.DoubleSide })); aw.position.set(0, 4.75, 0.0); aw.rotation.x = -1.15; st.add(aw);
  const awBase = aw.geometry.attributes.position.array.slice();
  const ad = K.canvasTex(128, 160, (g, w, h) => { g.fillStyle = '#f2efe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.fillRect(14, 16, 100, 12); for (let i = 0; i < 5; i++) g.fillRect(14, 48 + i * 18, 60 + (i * 17) % 40, 5); });
  const adm = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshLambertMaterial({ map: ad })); adm.position.set(1.2, 1.35, 1.12); st.add(adm);
  // 신사(가상 묘사): 왼쪽에서 오른쪽(+x)을 향해 서서 신문을 편다 → 옆모습
  const G = K.person(scene, { x: -2.6, z: -1.6, rot: -Math.PI / 2, coat: 0x2e2e2e, hair: 'short', hairC: 0x3a3a3a });
  K.cyl(0.36, 0.38, 0.75, 0x1a1a1a, 0, 0.95, 0, G.headG, 16); K.cyl(0.6, 0.6, 0.05, 0x1a1a1a, 0, 0.6, 0, G.headG, 18);
  const paper = new THREE.Group(); paper.position.set(0.2, 1.05, -0.95); paper.rotation.y = -0.95; G.torso.add(paper);
  const pT = K.canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#efece3'; g.fillRect(0, 0, w, h); g.fillStyle = '#333'; for (let c = 0; c < 4; c++) for (let r = 0; r < 9; r++) g.fillRect(10 + c * 62, 12 + r * 16, 48 - (r * 13 + c * 7) % 20, 4); });
  const pm = new THREE.MeshLambertMaterial({ map: pT, side: THREE.DoubleSide });
  const leftP = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), pm); leftP.position.x = -0.5; paper.add(leftP);
  const pivot = new THREE.Group(); paper.add(pivot); const rightP = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), pm); rightP.position.x = 0.5; pivot.add(rightP);
  // 손님: 오른쪽에서 왼쪽(-x)을 향해, 가판대 앞면 광고를 비스듬히 본다
  const S = K.person(scene, { x: 4.2, z: -1.4, rot: Math.PI / 2, coat: 0x8f8a83, hair: 'bun', hairC: 0x2a2a2a });
  const pig = [0, 1].map(i => { const g = new THREE.Group(); g.position.set(-0.2 + i * 1.5, 0, 1.6 + i * 0.6); scene.add(g);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), K.lam(0x77746e)); b.scale.set(1, 0.8, 1.5); b.position.y = 0.3; g.add(K.inked(b, 40));
    const h = new THREE.Group(); h.position.set(0, 0.5, -0.35); g.add(h); h.add(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.lam(0x5c5a55))); g.rotation.y = i ? 2.2 : -0.9; return h; });
  cam.position.set(0.8, 2.9, 15); cam.lookAt(0.6, 3.0, -2.5); cam.fov = 40; cam.updateProjectionMatrix();
  return (t, ph) => {
    const flip = K.win(ph, 0.19, 0.54, 0.06); pivot.rotation.y = -Math.PI * 0.9 * flip;
    G.pose({ headPitch: 0.25, headYaw: 0.08 * Math.sin(ph), armL: { fwd: 1.3, out: -0.1, elbow: 1.2 }, armR: { fwd: 1.3 + 0.2 * flip, out: -0.1, elbow: 1.2 - 0.4 * flip } });
    const nod = K.win(ph, 0.57, 0.92, 0.05);
    S.pose({ headYaw: 0.6, headPitch: 0.3 + 0.25 * Math.sin(ph * 6) * nod, torsoYaw: 0.3, armL: { fwd: 0.5, elbow: 2.1 }, armR: { fwd: 1.2 + 0.2 * K.win(ph, 0.05, 0.41, 0.05), point: true } });
    const p = aw.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, awBase[i * 3 + 2] + Math.sin(ph * 2 + awBase[i * 3] * 1.3) * 0.12 * (1 - awBase[i * 3 + 1] / 2.0)); p.needsUpdate = true;
    pig.forEach((h, i) => { h.rotation.x = 0.9 * Math.max(0, Math.sin(ph * 4 + i * 2)); });
    lamp.material.color.setScalar(0.85 + 0.12 * Math.sin(ph * 5));
  };
}
