// 12/20 광고인 사토 가시와(덜어내고 정리해 아이콘 하나만 남기는 크리에이티브 디렉터) — 새벽, 미술관 앞 돌계단.
// 흩어진 작은 정육면체들이 미끄러져 한 줄로 모이고, 맨 위 흰 원판이 천천히 돈다. 옆모습의 사람이 손으로 마지막 조각을 밀어 넣는다(얼굴 세부 없이).
export const secs = 3;
export const meta = { place: '새벽 미술관 앞 넓은 돌계단 위 흰 정육면체들', where: 'outdoor', time: 'dawn', camera: 'low', floor: 'plain', figures: 'solo-side', motion: ['cubes-gather', 'disc-spin', 'hand-push', 'banner-flutter', 'pigeon-hop'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'dawn', clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#c7c5bf' });
  // 계단 + 미술관 기둥
  for (let i = 0; i < 5; i++) K.box(30, 0.35, 1.6, 0xbab7b0, 0, 0.17 + i * 0.35, -6 - i * 1.6, scene);
  for (let i = -3; i <= 3; i++) K.cyl(0.55, 0.6, 9, 0xd4d1ca, i * 3.6, 1.75 + 4.5, -14.5, scene, 16);
  K.box(30, 1.0, 2.5, 0xc4c1ba, 0, 11.2, -14.5, scene);
  // 현수막(도형만)
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.4, 1, 8), new THREE.MeshLambertMaterial({ color: 0x3a3a3a, side: THREE.DoubleSide })); ban.position.set(5.4, 7.0, -13.2); scene.add(ban);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), K.flat(0xf2f0ea)); dot.position.set(5.4, 7.6, -13.15); scene.add(dot);
  // 정육면체
  const N = 7, cubes = [];
  for (let i = 0; i < N; i++) { const c = K.box(0.7, 0.7, 0.7, i % 3 ? 0xeeece6 : 0x9a968f, 0, 0, 0, scene);
    cubes.push({ c, sx: -4 + Math.sin(i * 2.3) * 2.6, sz: 0.5 + Math.cos(i * 1.7) * 1.6, sr: i * 0.9, tx: -1.4, ty: 0.35 + i * 0.7 }); }
  const disc = K.cyl(0.6, 0.6, 0.1, 0x1a1a1a, -1.4, 0.35 + N * 0.7, 0, scene, 32);
  // 사람(옆모습 — 오른쪽을 향해 탑을 본다)
  const P = K.person(scene, { x: 0.6, z: 0, rot: Math.PI / 2, coat: 0x2e2d2b, pants: 0x2a2826, hair: 'short', scale: 1.0 });
  // 비둘기
  const pg = new THREE.Group(); scene.add(pg); pg.position.set(3.2, 0, 1.5);
  K.inked(Object.assign(new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), K.lam(0x6c6a66)), {}), 40); const pb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), K.lam(0x6c6a66)); pb.scale.set(1.3, 1, 1); pb.position.y = 0.3; pg.add(K.inked(pb, 40)); const ph2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), K.lam(0x6c6a66)); ph2.position.set(-0.35, 0.55, 0); pg.add(ph2);
  cam.position.set(1.0, 0.7, 9.5); cam.lookAt(-0.6, 2.8, -1.0);
  return (t, ph) => {
    sk.update(ph, 1);
    const u = ph / 6.2832;
    // 0~0.6: 모여 쌓이고, 0.6~0.85: 유지, 0.85~1: 다시 흩어짐(반복 이음)
    const g = Math.min(1, u / 0.6), back = K.win(ph, 0.85, 1.2, 0.08);
    const e = x => x * x * (3 - 2 * x);
    cubes.forEach((o, i) => { const k = e(Math.min(1, Math.max(0, g * 1.6 - i * 0.09))) * (1 - back);
      o.c.position.set(o.sx + (o.tx - o.sx) * k, 0.35 + (o.ty - 0.35) * k + Math.sin(Math.PI * k) * 0.8, o.sz + (0 - o.sz) * k); o.c.rotation.y = o.sr * (1 - k); });
    disc.rotation.y = ph; disc.position.y = 0.35 + N * 0.7 + 0.15 * Math.sin(ph * 2); disc.visible = g > 0.95 && back < 0.5;
    const push = K.win(ph, 0.35, 0.65, 0.1);
    P.pose({ headPitch: -0.25 + 0.5 * push * 0, lean: 0.12 * push, armR: { fwd: 0.6 + 0.9 * push, out: 0.1, elbow: 0.5 }, armL: { fwd: 0.15, elbow: 0.3 }, headYaw: 0.1 * Math.sin(ph) });
    const p = ban.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 2 + p.getY(k) * 1.5) * 0.12 * (2.2 - p.getY(k)) / 2.2); p.needsUpdate = true;
    pg.position.y = 0.25 * Math.max(0, Math.sin(ph * 4)); pg.position.x = 3.2 + 0.3 * Math.sin(ph);
  };
}
