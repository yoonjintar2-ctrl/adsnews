// 12/25 금로동 트렌드 노트 「'영점'이 맞아야 지갑이 열린다」(영점소비)에 붙는 도안나 그림
// 맑은 낮 동네 마트 진열대를 아주 가까이서 본다. 커다란 조준 고리가 진열대 위를 이리저리 헤매다 단지 하나에 딱 멈추고,
// 손 하나가 들어와 그 단지만 집어 든다. 나머지 병들은 그대로.
export const secs = 3;
export const meta = { place: '맑은 낮 동네 마트 소스 진열대 한 칸', where: 'indoor', time: 'day', camera: 'close', floor: 'plain', figures: 'hands-only', motion: ['reticle-search-lock', 'hand-reach-pick', 'jar-lift', 'price-tag-swing'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0xd8d6d0);
  K.floor(scene, { style: 'plain', color: '#c9c6bf', size: 60 });
  // 진열대 뒤판·선반 2단
  K.box(9, 6, 0.2, 0xb4b0a8, 0, 3, -1.2, scene);
  [1.0, 3.2].forEach(y => K.box(9, 0.15, 1.6, 0x8a857c, 0, y, -0.4, scene));
  // 병·단지들(무늬만, 글자 없음)
  const items = [];
  let s = 5; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  [1.08, 3.28].forEach((y, row) => { for (let i = 0; i < 9; i++) { const x = -4 + i * 1.0; if (row === 1 && i === 4) continue; const h = 0.7 + r() * 0.6, c = [0x8f8a82, 0x6f6a64, 0xa7a29a, 0x5c5853][i % 4];
    const m = r() > 0.5 ? K.cyl(0.32, 0.32, h, c, x, y + h / 2, -0.3, scene, 16) : K.box(0.6, h, 0.6, c, x, y + h / 2, -0.3, scene); items.push(m); } });
  // 주인공 단지(흰색, 검은 뚜껑) — 윗단 가운데
  const jar = new THREE.Group(); jar.position.set(0, 3.28, -0.3); scene.add(jar);
  K.cyl(0.38, 0.38, 0.8, 0xf0eee8, 0, 0.4, 0, jar, 20); K.cyl(0.36, 0.36, 0.18, 0x1a1a1a, 0, 0.89, 0, jar, 20);
  // 가격표(흔들림)
  const tag = new THREE.Group(); tag.position.set(0, 3.12, 0.42); scene.add(tag); K.box(0.6, 0.35, 0.03, 0xf4f2ec, 0, -0.2, 0, tag);
  // 조준 고리: 토러스 + 십자선
  const ret = new THREE.Group(); scene.add(ret);
  const tor = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.05, 8, 48), K.flat(0x111111)); ret.add(tor);
  const tor2 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.015, 6, 48), K.flat(0x111111)); ret.add(tor2);
  [[0, 0.45, 0.02, 0.35], [0, -0.45, 0.02, 0.35], [0.45, 0, 0.35, 0.02], [-0.45, 0, 0.35, 0.02]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), K.flat(0x111111)); m.position.set(x, y, 0); ret.add(m); });
  // 손(소매 + 손바닥 + 손가락)
  const hand = new THREE.Group(); scene.add(hand);
  K.cyl(0.32, 0.36, 2.6, 0x5a5a5a, 0, -1.3, 0, hand, 14).rotation.x = 0;
  const palm = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.33, 14, 10), K.lam(0xb8b4ae)), 60); palm.scale.set(1, 0.8, 0.6); palm.position.y = 0.2; hand.add(palm);
  [-0.18, -0.06, 0.06, 0.18].forEach(x => { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 3, 6), K.lam(0xb8b4ae)); f.position.set(x, 0.52, 0); hand.add(f); });
  const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.22, 3, 6), K.lam(0xb8b4ae)); th.position.set(-0.34, 0.25, 0.05); th.rotation.z = 0.8; hand.add(th);
  cam.position.set(0.5, 3.6, 5.4); cam.lookAt(0, 3.2, -0.4); cam.fov = 48; cam.updateProjectionMatrix();
  return (t, ph) => {
    const lock = K.win(ph, 0.38, 0.97, 0.08);
    const sx = Math.sin(ph * 2.0) * 2.2, sy = 3.0 + Math.cos(ph * 3.0) * 0.9;
    ret.position.set(sx * (1 - lock), (sy * (1 - lock)) + 3.68 * lock, 0.9);
    ret.rotation.z = ph * 0.6 * (1 - lock); ret.scale.setScalar(1 - 0.15 * lock + 0.04 * Math.sin(ph * 16) * lock);
    const reach = K.win(ph, 0.55, 0.97, 0.07), lift = K.win(ph, 0.72, 0.97, 0.05);
    hand.position.set(0.75 + 3.2 * (1 - reach), 3.75 + 0.25 * lift, 0.0 + 0.6 * lift); hand.rotation.set(0, 0.3, Math.PI / 2);
    jar.position.set(0, 3.28 + 0.25 * lift, -0.3 + 0.6 * lift);
    tag.rotation.x = 0.25 * Math.sin(ph * 2) * (0.3 + lift);
  };
}
