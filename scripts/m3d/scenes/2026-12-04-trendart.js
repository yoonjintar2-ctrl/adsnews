// 12/04 금로동 트렌드 「갓 튀긴 라면」 그림 — 새벽 공장 앞마당 천막, 김이 오르는 라면 덩이를 향해 줄이 굽이굽이 이어지고 맨 끝 사람이 까치발로 앞을 넘겨다본다. 어깨너머 구도.
export const secs = 3;
export const meta = { place: '새벽 라면 공장 앞마당 천막 줄', where: 'outdoor', time: 'dawn', camera: 'ots', floor: 'grass', figures: 'crowd', motion: ['steam', 'tiptoe-peek', 'chimney-smoke', 'flag-flap', 'queue-sway'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p);
  const sk = K.sky(scene, { time: 'dawn', clouds: 3 });
  K.floor(scene, { style: 'grass' });
  // 공장 + 굴뚝
  B(16, 7, 6, 0x7a7772, 4, 3.5, -22); for (let i = 0; i < 3; i++) { const r = B(5.4, 0.3, 6.2, 0x55524e, -0.6 + i * 5.3, 7.8, -22); r.rotation.z = 0.35; }
  K.cyl(0.8, 1, 14, 0x4a4845, 13, 7, -20, scene, 14);
  const smoke = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), K.lam(0xe6e4de)); scene.add(s); smoke.push(s); }
  // 천막과 라면 덩이
  const tent = new THREE.Mesh(new THREE.ConeGeometry(4, 2, 4), K.lam(0x8a8680)); K.inked(tent); tent.rotation.y = Math.PI / 4; tent.position.set(-2, 5, -12); scene.add(tent);
  [[-4.8, -9.2], [0.8, -9.2], [-4.8, -14.8], [0.8, -14.8]].forEach(([x, z]) => K.cyl(0.1, 0.1, 4, 0x333333, x, 2, z, scene, 6));
  B(5, 1.2, 2, 0x5e5b57, -2, 1.2, -10.5);
  const nb = B(1.8, 0.7, 1.4, 0xd9d2bf, -2, 2.2, -10.5);
  const steam = []; for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.08, 6, 14), K.flat(0xf6f6f2)); scene.add(s); steam.push(s); }
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1, 8, 1), new THREE.MeshLambertMaterial({ color: 0x3a3836, side: THREE.DoubleSide })); flag.geometry.translate(0.8, 0, 0); flag.position.set(-2, 6.8, -12); scene.add(flag);
  K.cyl(0.05, 0.05, 2, 0x222222, -2, 6, -12, scene, 6);
  // 굽은 줄
  const Q = []; const path = [[-1, -8], [0.5, -6], [2.5, -4.5], [4, -2.6], [3.6, -0.4], [2, 1.4], [0.6, 3]];
  path.forEach(([x, z], i) => Q.push(K.person(scene, { x, z, rot: Math.atan2(x - (path[i - 1] || [-2, -10])[0], z - (path[i - 1] || [-2, -10])[1]) , hair: ['bun', 'cap', 'short', 'long'][i % 4], coat: [0x4a4845, 0x6a6662, 0x3a3836][i % 3], scale: 0.95 })));
  const me = Q[Q.length - 1];
  K.tree(scene, { x: -9, z: -6, kind: 'pine', h: 7 }); const tr2 = K.tree(scene, { x: 9, z: -9, kind: 'round', h: 6 });
  cam.position.set(5, 7.2, 12.5); cam.lookAt(0, 2.4, -7);
  return (t, p) => {
    smoke.forEach((s, i) => { const u = ((i / 6) + p / 6.2832) % 1; s.position.set(13 + u * 4, 14 + u * 8, -20); s.scale.setScalar(0.8 + u * 2.2); });
    steam.forEach((s, i) => { const u = ((i / 3) + p / 6.2832) % 1; s.position.set(-2 + Math.sin(u * 6 + i) * 0.3, 2.7 + u * 2.4, -10.5); s.scale.setScalar(0.6 + u); s.rotation.x = Math.PI / 2; });
    const fp = flag.geometry.attributes.position; for (let k = 0; k < fp.count; k++) fp.setZ(k, Math.sin(p * 3 - fp.getX(k) * 2) * 0.2 * fp.getX(k) / 1.6); fp.needsUpdate = true;
    Q.forEach((P, i) => { if (P === me) return; P.pose({ torsoYaw: 0.06 * Math.sin(p + i), headYaw: 0.2 * Math.sin(p * 1 + i * 0.8), armL: { fwd: 0.2 }, armR: i === 2 ? { fwd: 1.2, elbow: 2.1 } : { fwd: 0.15 } }); });
    const tip = K.win(p, 0.3, 0.7); me.root.position.y = 0.25 * tip; me.pose({ headPitch: -0.2 * tip, lean: -0.08 * tip, headYaw: 0.3 * Math.sin(p), torsoYaw: 0.15 * tip, armR: { fwd: 0.6 + 1.4 * tip, point: true }, armL: { fwd: 0.3, out: 0.3 } });
    tr2.update(p); sk.update(p);
  };
}
