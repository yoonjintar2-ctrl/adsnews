// 12/01 금로동 트렌드 노트 #길빵 — 빵지순례의 마지막 코스
// 눈 오는 저녁 빵집 앞 인도. 종이봉투를 안고 걷는(제자리 걸음) 청년이 긴 빵을 들어 한 입, 빵에서 김이 오르고, 가게 차양이 펄럭이며 진열창 불빛이 깜박. 더치앵글.
export const secs = 3;
export const meta = { place: '눈 오는 저녁 빵집 앞 인도', where: 'outdoor', time: 'night', camera: 'dutch', floor: 'asphalt', figures: 'solo-walk', motion: ['snow', 'bread-bite', 'bag-bounce', 'steam', 'window-glow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', stars: 10 });
  K.floor(scene, { style: 'asphalt' });
  const walk = new THREE.Mesh(new THREE.PlaneGeometry(60, 6), new THREE.MeshLambertMaterial({ color: 0xa8a6a0 })); walk.rotation.x = -Math.PI / 2; walk.position.set(0, 0.03, -1); scene.add(walk);
  // 빵집 정면
  const shop = new THREE.Group(); shop.position.set(-1, 0, -5); scene.add(shop);
  K.box(14, 8, 0.6, 0x6a6662, 0, 4, 0, shop);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.6), K.flat(0xf2ecd8)); glow.position.set(-2.6, 3.0, 0.32); shop.add(glow);
  // 진열창 속 빵들
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), K.lam(0x8a7e6c)); b.scale.set(1.4, 0.7, 0.8); b.position.set(-5.2 + c * 1.3, 2.0 + r * 1.4, 0.5); shop.add(b); }
  K.box(6.6, 0.12, 0.5, 0x333333, -2.6, 1.6, 0.5, shop); K.box(6.6, 0.12, 0.5, 0x333333, -2.6, 3.0, 0.5, shop);
  K.box(2.2, 4.6, 0.2, 0x262626, 3.6, 2.3, 0.35, shop);
  // 차양(펄럭)
  const awn = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.8, 18, 3), new THREE.MeshLambertMaterial({ color: 0x4a4744, side: THREE.DoubleSide })); awn.position.set(-1.2, 5.6, 0.95); awn.rotation.x = -0.9; shop.add(awn);
  // 청년
  const P = K.person(scene, { x: 2.2, z: 1, coat: 0x8a857c, hair: 'short', rot: Math.PI / 2 + 0.5 });
  const bag = new THREE.Group(); scene.add(bag); K.box(0.9, 1.2, 0.6, 0xd9d3c4, 0, 0, 0, bag); const bag2 = K.cyl(0.14, 0.14, 1.1, 0x7a6c58, 0.15, 0.7, 0, bag, 10);
  const bread = new THREE.Group(); scene.add(bread); const loaf = K.cyl(0.13, 0.13, 1.0, 0x8c7a60, 0, 0, 0, bread, 10); loaf.rotation.z = 1.2;
  const steam = []; for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); scene.add(m); steam.push(m); }
  K.streetLamp(scene, { x: 7, z: 0.5, h: 6 });
  const snow = K.weather(scene, { kind: 'snow', n: 140, box: [26, 12, 10], z0: 1 });
  K.shot(cam, 'dutch', [0.5, 3, 0], 13);
  const hR = new THREE.Vector3(), hL = new THREE.Vector3();
  const handOf = sd => P.torso.children.filter(o => o.isGroup && Math.abs(o.position.x) > 0.5).find(o => Math.sign(o.position.x) === sd).children.find(o => o.isGroup).children[1];
  return (t, ph) => {
    const bite = K.win(ph, 0.25, 0.6, 0.12);
    P.pose({ bob: Math.abs(Math.sin(ph * 2)) * 0.08, headPitch: -0.1 * bite, headYaw: -0.25, torsoYaw: 0.1 * Math.sin(ph * 2),
      armR: { fwd: 1.0 + 1.3 * bite, elbow: 1.2 + 0.9 * bite }, armL: { fwd: 0.15, elbow: 0.3, out: 0.15 } });
    P.root.updateMatrixWorld(true); handOf(1).getWorldPosition(hR); handOf(-1).getWorldPosition(hL);
    bread.position.copy(hR); bread.position.y += 0.2; bread.rotation.set(0, 0.5, 0.3 * bite);
    bag.position.set(hL.x, hL.y - 0.3 + 0.06 * Math.abs(Math.sin(ph * 2)), hL.z); bag.rotation.y = 0.5;
    steam.forEach((m, i) => { const k = ((ph / 6.283) * 1 + i / 3) % 1; m.position.set(hR.x + Math.sin(k * 6 + i) * 0.1, hR.y + 0.5 + k * 1.2, hR.z); m.material.opacity = 0.6 * (1 - k); m.scale.setScalar(0.8 + k); });
    const p = awn.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 2 + p.getX(k) * 0.9) * 0.08 * (1 - p.getY(k))); p.needsUpdate = true;
    glow.material.color.setScalar(0.9 + 0.08 * Math.sin(ph * 3));
    snow.update(ph);
  };
}
