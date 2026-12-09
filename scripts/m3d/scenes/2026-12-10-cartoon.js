// 12/10 금로동 사설 'AI가 찍어낸 글, 검색이 체로 걸러 낸다' — 흐린 낮 제분소 앞마당, 세 발 받침대에 매단 큰 체.
// 한 사람이 체를 흔들고, 똑같은 종이 더미는 체 안에서 들썩이기만 하고, 손글씨 한 장만 빠져 내려와 맞은편 사람이 두 손으로 받는다. 옆에서 본 구도.
export const secs = 3;
export const meta = { place: '흐린 낮 제분소 앞마당 세 발 받침대에 매단 큰 체', where: 'outdoor', time: 'overcast', camera: 'side', floor: 'sand', figures: 'two-facing', motion: ['sieve-shake', 'paper-jiggle', 'page-fall', 'catch-reach', 'tree-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'overcast', clouds: 3 });
  K.floor(scene, { style: 'sand' });
  // 제분소 창고(멀리, 측면 카메라에서 뒤쪽 -x 쪽)
  const barn = K.box(10, 6, 4, 0x8c877e, -9, 3, -9); const roof = K.box(10.6, 0.4, 4.6, 0x4a4642, -9, 6.2, -9);
  const tr = [K.tree(scene, { x: -10, z: -9, h: 7, kind: 'bare' }), K.tree(scene, { x: -12, z: 7, h: 6, kind: 'round' })];
  // 세 발 받침대
  const top = new THREE.Vector3(0, 8.5, 0);
  [[-2.6, -2], [2.6, -2], [0, 2.8]].forEach(([x, z]) => { const p = K.cyl(0.12, 0.16, 9.2, 0x5e5244, 0, 0, 0, scene, 8); p.position.set(x / 2, 4.3, z / 2); p.lookAt(top); p.rotateX(Math.PI / 2); });
  // 체(매달림)
  const sieve = new THREE.Group(); sieve.position.set(0, 5.0, 0); scene.add(sieve);
  [[-1.6, -1.6], [1.6, -1.6], [0, 1.9]].forEach(([x, z]) => K.line([[x, 0.3, z], [-x * 0.0, 3.4, -z * 0.0]], sieve));
  const rim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.16, 8, 32), K.lam(0x6a5f52)), 30); rim.rotation.x = Math.PI / 2; sieve.add(rim);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.9, 0.7, 24, 1, true), new THREE.MeshLambertMaterial({ color: 0x9a968e, side: THREE.DoubleSide, wireframe: true })); mesh.position.y = -0.35; sieve.add(mesh);
  const bot = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), new THREE.MeshLambertMaterial({ color: 0x7a766e, side: THREE.DoubleSide, wireframe: true })); bot.rotation.x = Math.PI / 2; bot.position.y = -0.7; sieve.add(bot);
  // 똑같은 종이 더미(검은 네모 찍힌 흰 종이)
  const stampTex = K.canvasTex(64, 80, (g, w, h) => { g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.fillRect(12, 10, 40, 24); g.fillRect(12, 44, 40, 4); g.fillRect(12, 54, 30, 4); });
  const papers = []; let s = 9; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 14; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.25), new THREE.MeshLambertMaterial({ map: stampTex, side: THREE.DoubleSide })); const a = r() * 6.28, rr = r() * 1.4; p.position.set(Math.cos(a) * rr, -0.3 + r() * 0.5, Math.sin(a) * rr); p.rotation.set(-1.2 + r() * 0.6, r() * 3, r() * 0.6); sieve.add(p); papers.push([p, p.position.y, r() * 6]); }
  // 손글씨 한 장(사진 붙은)
  const handTex = K.canvasTex(64, 80, (g, w, h) => { g.fillStyle = '#fbfaf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(10, 8, 44, 28); g.beginPath(); g.arc(32, 22, 8, 0, 7); g.stroke(); g.lineWidth = 2; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(10, 48 + k * 9); for (let x = 10; x < 54; x += 6) g.quadraticCurveTo(x + 3, 44 + k * 9, x + 6, 48 + k * 9); g.stroke(); } });
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), new THREE.MeshLambertMaterial({ map: handTex, side: THREE.DoubleSide })); scene.add(page);
  // 흔드는 사람(-x 쪽, +x를 봄), 받는 사람(+z 앞쪽... 측면이라 x축으로 마주 봄)
  const A = K.person(scene, { x: -3.2, z: 0.3, rot: -Math.PI / 2, coat: 0x6a6660, hair: 'cap' });
  const B = K.person(scene, { x: 3.4, z: 0.2, rot: Math.PI / 2, coat: 0xb4b0a8, hair: 'long', scale: 0.95 });
  cam.position.set(1.5, 7.0, 15); cam.lookAt(0, 3.6, 0);
  return (t, ph) => {
    const sh = Math.sin(ph * 6);
    sieve.position.x = sh * 0.25; sieve.rotation.z = sh * 0.05;
    papers.forEach(([p, y0, o]) => { p.position.y = y0 + Math.abs(Math.sin(ph * 6 + o)) * 0.25; });
    // 한 장이 0.15~0.7 구간에 떨어져 B의 손에 닿고, 이후 손에 머문 채 끝에서 서서히 사라졌다 다시
    const u = ph / 6.2832; const f = Math.min(1, Math.max(0, (u - 0.1) / 0.55)); const e = f * f * (3 - 2 * f);
    page.position.set(0.2 + e * 1.9, 4.2 - e * 1.4, 0.6 - e * 0.2); page.rotation.set(-0.3 + Math.sin(ph * 3) * 0.3 * (1 - e), 0.4 + e * 0.9, Math.sin(ph * 4) * 0.4 * (1 - e));
    page.visible = u > 0.06 && u < 0.97;
    A.pose({ headYaw: 0.1, lean: 0.12, armL: { fwd: 1.4 + sh * 0.15, out: 0.1, elbow: 0.5 }, armR: { fwd: 1.5 - sh * 0.15, out: 0.0, elbow: 0.4 }, bob: Math.abs(sh) * 0.04 });
    const reach = K.win(ph, 0.1, 0.75, 0.12);
    B.pose({ headPitch: -0.25 + 0.25 * e, lean: 0.1 * reach, armL: { fwd: 1.2 + 0.4 * reach, out: 0.15, elbow: 0.6 }, armR: { fwd: 1.2 + 0.4 * reach, out: 0.15, elbow: 0.6 }, headTilt: 0.1 * Math.sin(ph) });
    tr.forEach((x, i) => x.update(ph, 0.04, i)); sk.update(ph);
  };
}
