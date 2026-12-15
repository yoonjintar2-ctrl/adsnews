// 12/16 금로동 트렌드 '야차'(야외에서 차 마시기) — 새벽 강둑 억새밭. 돗자리 높이까지 카메라를 낮춰 두 사람이 마주 앉아 차를 나누는 모습을 본다.
// 왼쪽 사람이 보온병을 기울이면 찻물이 떨어지고, 오른쪽 사람은 잔을 들어 김을 호 분다. 억새가 쓸리고 오리가 물 위를 지나간다.
export const secs = 3;
export const meta = { place: '새벽 강둑 억새밭 사이 돗자리 찻자리', where: 'outdoor', time: 'dawn', camera: 'low', floor: 'grass', figures: 'two-seated', motion: ['tea-pour', 'cup-lift', 'steam', 'reed-sway', 'duck-drift'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  // 강물 + 강둑
  const wt = K.floor(scene, { style: 'water' }); wt.position.y = -0.7;
  K.box(60, 4, 16, 0x8f957f, 0, -2, 3, scene);
  // 건너편 둔덕(낮고 긴 산)
  [[-26, 5, 22], [0, 7, 26], [30, 6, 24]].forEach(([x, h, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12), K.lam(0x9b9c96)); m.scale.y = h / r; m.position.set(x, -0.8, -62); scene.add(m); });
  // 돗자리
  const mt = K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#e3decf'; g.fillRect(0, 0, w, h); g.fillStyle = '#6e695e'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18); g.fillRect(0, 0, 18, h); g.fillRect(w - 18, 0, 18, h); });
  const mat = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.08, 4.4), new THREE.MeshLambertMaterial({ map: mt })); mat.position.set(0, 0.05, 0); scene.add(K.inked(mat));
  // 앉은 사람 둘: 하반신은 땅에 묻히고, 접은 무릎을 덩어리로 얹는다
  const sit = (x, rot, coat, hair, c2) => { const P = K.person(scene, { x, z: -0.2, rot, coat, pants: 0x3a3935, hair, scale: 1.1 });
    P.root.children.slice(0, 4).forEach(m => { m.visible = false; });
    const dir = x < 0 ? 1 : -1; [-0.45, 0.45].forEach(z => { const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 1.25, 6, 12), K.lam(0x45433e)); k.rotation.z = Math.PI / 2 - dir * 0.12; k.position.set(x + dir * 0.65, 0.42, z - 0.1); scene.add(K.inked(k, 60)); });
    const sc = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.17, 10, 20), K.lam(c2)); sc.rotation.x = Math.PI / 2; sc.position.y = 1.56; P.torso.add(sc); const tail = K.box(0.28, 0.95, 0.12, c2, 0.28, 1.05, -0.6, P.torso); return { P, tail }; };
  const A = sit(-2.9, -Math.PI / 2, 0x6a675f, 'short', 0xe4dfd2), B = sit(2.9, Math.PI / 2, 0xd6d0c2, 'long', 0x3a3833);
  // 털모자(왼쪽)
  K.cyl(0.36, 0.45, 0.35, 0xbab4a6, 0, 0.62, 0, A.P.headG, 16); const pom = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), K.lam(0xf1ede2)); pom.position.y = 0.9; A.P.headG.add(pom);
  // 찻상(나무 쟁반) + 찻잔 + 다관
  K.box(2.5, 0.22, 1.5, 0x6d5f4c, 0.2, 0.3, 0.35, scene);
  const cup = (x, y, z, p) => { const g = new THREE.Group(); g.position.set(x, y, z); (p || scene).add(g); K.cyl(0.3, 0.19, 0.4, 0xf0ece1, 0, 0.2, 0, g, 18); const d = new THREE.Mesh(new THREE.CircleGeometry(0.26, 18), K.flat(0x4a443a)); d.rotation.x = -Math.PI / 2; d.position.y = 0.405; g.add(d); return g; };
  cup(-0.5, 0.41, 0.4); cup(0.55, 0.41, 0.65);
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), K.lam(0x3d3a35)); pot.scale.y = 0.8; pot.position.set(0.85, 0.7, 0.0); scene.add(pot); K.cyl(0.13, 0.16, 0.12, 0x3d3a35, 0.85, 1.02, 0, scene);
  // 보온병(왼쪽 사람 손 근처, 잔 위로 기울임)
  const th = new THREE.Group(); scene.add(th); K.cyl(0.3, 0.3, 1.25, 0x2d2b28, 0, 0.35, 0, th, 18); K.cyl(0.31, 0.31, 0.16, 0xcfcac0, 0, -0.15, 0, th, 18); K.cyl(0.2, 0.27, 0.24, 0xcfcac0, 0, 1.08, 0, th, 18);
  const stream = K.cyl(0.045, 0.06, 1, 0x57503f, 0, 0, 0, scene, 8);
  // 오른쪽 사람 손의 잔
  const cB = cup(0, 0, 0);
  // 김
  const st = []; const puff = (x, y, z, o) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfbfaf5, transparent: true, opacity: 0.7, depthWrite: false })); scene.add(m); st.push({ m, x, y, z, o }); };
  for (let i = 0; i < 5; i++) puff(-0.5, 0.95, 0.4, i / 5); for (let i = 0; i < 4; i++) puff(0.55, 0.95, 0.65, i / 4 + 0.1);
  // 억새
  const reeds = []; const reed = (x, z, h) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.025, 0.04, h, 0x5c5646, 0, h / 2, 0, g, 5); for (let j = 0; j < 7; j++) { const hd = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.5, 3, 7), K.lam(j % 2 ? 0xe9e4d6 : 0xd3ccba)); hd.position.set(0.05 * j * (1 + j * 0.16), h - 0.35 + j * 0.2 - j * j * 0.012, (j % 3 - 1) * 0.07); hd.rotation.z = -0.35 - j * 0.16; g.add(hd); } reeds.push(g); };
  let s = 11; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 15; i++) reed(-5.4 - rnd() * 4.5, -3.5 + rnd() * 4, 2.6 + rnd() * 2); for (let i = 0; i < 15; i++) reed(5.6 + rnd() * 4.5, -3.5 + rnd() * 4, 2.4 + rnd() * 2);
  // 오리 두 마리
  const ducks = [0, 1].map(i => { const g = new THREE.Group(); scene.add(g); const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), K.lam(0x4a4741)); b.scale.set(1.5, 0.75, 0.9); g.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 10), K.lam(0x24221f)); hd.position.set(0.65, 0.55, 0); g.add(hd); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 8), K.lam(0xd8d2c2)); bk.rotation.z = -Math.PI / 2; bk.position.set(0.98, 0.52, 0); g.add(bk); return g; });
  cam.position.set(0.1, 1.05, 7.5); cam.lookAt(0, 1.95, -1);
  return (t, ph) => {
    const p = K.win(ph, 0.12, 0.62, 0.1), d = K.win(ph, 0.5, 0.95, 0.12);
    A.P.pose({ bob: -1.75, headPitch: -0.28, headYaw: 0, lean: -0.14 - 0.05 * p, armR: { fwd: 1.5 + 0.08 * p, out: -0.2, elbow: 0.3 }, armL: { fwd: 1.5 + 0.08 * p, out: -0.25, elbow: 0.3 } });
    B.P.pose({ bob: -1.75, headPitch: -0.12 - 0.12 * d, headYaw: 0.1 * Math.sin(ph), lean: -0.05, armR: { fwd: 0.75 + 0.25 * d, out: -0.25, elbow: 1.2 + 0.35 * d }, armL: { fwd: 0.75 + 0.25 * d, out: -0.25, elbow: 1.2 + 0.35 * d } });
    th.position.set(-1.35, 1.62 + 0.12 * p, 0.35); th.rotation.z = -1.0 - 0.62 * p;
    const sy = 1.62 + 0.12 * p + 1.15 * Math.cos(-1.62) ; stream.visible = p > 0.6; const y1 = sy - 0.08, y0 = 0.82; stream.scale.y = Math.max(0.1, y1 - y0); stream.position.set(-0.28, (y1 + y0) / 2, 0.38); 
    cB.position.set(1.62 + 0.02 * d, 1.28 + 0.42 * d, -0.2); cB.rotation.z = 0.12 * d;
    st.forEach(({ m, x, y, z, o }) => { const u = (ph / 6.2832 + o) % 1; m.position.set(x + 0.14 * Math.sin(u * 6.28 + o * 9), y + u * 1.3, z); const k = Math.sin(Math.PI * u); m.scale.setScalar(0.4 + 0.9 * u); m.material.opacity = 0.75 * k; });
    reeds.forEach((g, i) => { g.rotation.z = -0.08 + 0.1 * Math.sin(ph + g.position.x * 0.5); g.rotation.x = 0.03 * Math.cos(ph + i); });
    ducks.forEach((g, i) => { g.position.set(-1.6 + i * 2.6 + 0.6 * Math.sin(ph), -0.45 + 0.05 * Math.sin(ph * 2 + i), -11 - i * 2); g.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
    A.tail.rotation.x = 0.1 * Math.sin(ph * 2); B.tail.rotation.x = 0.1 * Math.sin(ph * 2 + 1); sk.update(ph, 1);
  };
}
