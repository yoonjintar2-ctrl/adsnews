// 11/30 금로동 사설 「소재 회사가 성수동에 행성을 띄운 이유」 — CJ제일제당 PHA 생분해 용기 팝업 'PHA PLANET'
// 밤 창고 앞마당, 고리를 두른 거대한 둥근 통(행성)이 천천히 돌고, 아래에서 셋이 올려다본다. 한 사람은 위를 가리키고, 한 사람은 손바닥 위 작은 통에서 새싹이 돋는 걸 옆 사람에게 보여 준다. 로우앵글.
export const secs = 3;
export const meta = { place: '밤 창고 앞마당 행성 조형물 아래', where: 'outdoor', time: 'night', camera: 'low', floor: 'asphalt', figures: 'crowd', motion: ['planet-spin', 'ring-wobble', 'point-up', 'sprout-grow', 'beam-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', stars: 40 });
  K.floor(scene, { style: 'asphalt' });
  // 창고 벽(문 셔터 윤곽만)
  K.box(60, 7, 0.6, 0x3a3a3a, 0, 3.5, -18, scene);
  for (let i = 0; i < 5; i++) K.box(5, 6.5, 0.1, 0x4a4a4a, -12 + i * 6, 2.8, -17.6, scene);
  // 받침대
  K.cyl(2.6, 3.2, 3.6, 0x555555, 0, 1.8, -7, scene, 28);
  // 행성 = 둥근 통
  const planet = new THREE.Group(); planet.position.set(0, 7.6, -7); scene.add(planet);
  const bandTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d6d4ce'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.18)'; [40, 90, 170, 210].forEach((y, i) => g.fillRect(0, y, w, 10 + i * 4)); for (let i = 0; i < 12; i++) { g.beginPath(); g.arc((i * 47) % w, 120 + (i % 3) * 14, 6 + (i % 4) * 3, 0, 7); g.fill(); } });
  const sph = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.6, 36, 24), new THREE.MeshLambertMaterial({ map: bandTex })), 70); planet.add(sph);
  // 통 이음매(뚜껑 선) — 적도 띠
  const seam = K.cyl(3.66, 3.66, 0.35, 0x2a2a2a, 0, 0.6, 0, planet, 40);
  const ringG = new THREE.Group(); ringG.position.copy(planet.position); scene.add(ringG); ringG.rotation.x = 1.25; ringG.rotation.y = 0.25;
  const ring = K.inked(new THREE.Mesh(new THREE.TorusGeometry(5.4, 0.22, 8, 64), K.lam(0xeeeeea)), 30); ringG.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.08, 6, 64), K.lam(0xaaaaaa)); ringG.add(ring2);
  // 조명 빛기둥 두 개
  const beams = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.ConeGeometry(1.6, 9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })); const g = new THREE.Group(); g.position.set(sd * 7, 0, -5); g.add(m); m.position.y = 4.5; m.rotation.z = Math.PI; scene.add(g); return g; });
  // 사람들
  const A = K.person(scene, { x: -5.2, z: 4.0, coat: 0x8a8782, hair: 'cap', rot: 0.25 });
  const B = K.person(scene, { x: 3.4, z: 4.6, coat: 0x4a4a4a, hair: 'long', rot: -0.7 });
  const C = K.person(scene, { x: 5.6, z: 3.6, coat: 0xa9a6a0, hair: 'short', rot: -1.6, backpack: true });
  // B의 손바닥 위 작은 통 + 흙 + 새싹
  const jar = new THREE.Group(); scene.add(jar);
  K.cyl(0.34, 0.34, 0.26, 0xdedcd6, 0, 0, 0, jar, 20); const soil = K.cyl(0.3, 0.32, 0.08, 0x3a342c, 0, 0.15, 0, jar, 20);
  const sprout = new THREE.Group(); sprout.position.y = 0.18; jar.add(sprout);
  K.cyl(0.03, 0.04, 0.5, 0x3a4a34, 0, 0.25, 0, sprout, 6);
  [-1, 1].forEach(sd => { const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.lam(0x5a6a50)), 30); l.scale.set(1.6, 0.3, 0.8); l.position.set(sd * 0.16, 0.48, 0); l.rotation.z = sd * 0.4; sprout.add(l); });
  cam.position.set(0, 0.9, 16.5); cam.lookAt(0, 6.0, -4);
  return (t, ph) => {
    planet.rotation.y = ph * 0.5; sph.rotation.z = 0.08;
    ringG.rotation.x = 1.25 + Math.sin(ph) * 0.05; ringG.rotation.z = Math.cos(ph) * 0.05;
    beams.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (0.35 + Math.sin(ph + i * 1.5) * 0.12); });
    const pt = K.win(ph, 0.08, 0.6, 0.1);
    A.pose({ headPitch: -0.45, headYaw: -0.1 + 0.9 * K.win(ph, 0.6, 0.95, 0.08), armR: { fwd: 0.3 + 2.2 * pt, point: pt > 0.4, out: 0.1 }, armL: { fwd: 0.1 } });
    const show = K.win(ph, 0.25, 0.95, 0.1);
    B.pose({ headPitch: 0.25 * show - 0.3 * (1 - show), headYaw: -0.3 * show, armR: { fwd: 1.3, elbow: 0.9, out: -0.25 }, armL: { fwd: 0.2 } });
    C.pose({ headYaw: 1.0 * show, headPitch: 0.2 * show - 0.35 * (1 - show), torsoYaw: 0.35 * show, lean: 0.12 * show, armL: { fwd: 0.4 + 0.5 * show, elbow: 1.4 * show } });
    // B 오른손 위치로 통을 놓는다
    B.root.updateMatrixWorld(true); const hp = new THREE.Vector3(); B.torso.children.find(o => o.isGroup && o.position.x > 0.5)?.children.find(o => o.isGroup)?.children[1]?.getWorldPosition(hp);
    jar.position.set(hp.x, hp.y + 0.28, hp.z);
    const g = 0.25 + 0.75 * K.win(ph, 0.3, 0.92, 0.15); sprout.scale.set(g, g, g);
  };
}
