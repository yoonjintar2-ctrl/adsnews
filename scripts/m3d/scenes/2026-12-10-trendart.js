// 12/10 금로동 트렌드 '계절보다 기온' — 맑은 낮 강변 공원 잔디, 사람 키 두 배인 큰 온도계 기둥 옆.
// 온도계 눈금이 쑥 오르고, 반바지 차림 사람은 얼음 컵을 들고 손부채질, 롱패딩 사람은 온도계를 올려다보며 지퍼를 내린다. 위에서 내려다본 구도.
export const secs = 3;
export const meta = { place: '맑은 낮 강변 공원 잔디 큰 온도계 기둥 옆', where: 'outdoor', time: 'day', camera: 'high', floor: 'grass', figures: 'two-facing', motion: ['mercury-rise', 'hand-fan', 'look-up', 'river-shimmer', 'bird'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'day', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass' });
  // 강(뒤쪽 물 띠) + 산책로
  const wt = K.canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#8e979c'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo((i * 37) % w, 10 + (i * 13) % 44); g.lineTo((i * 37) % w + 18, 10 + (i * 13) % 44); g.stroke(); } });
  wt.wrapS = THREE.RepeatWrapping; wt.repeat.set(4, 1);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(80, 12), new THREE.MeshLambertMaterial({ map: wt })); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.02, -14); scene.add(river);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(80, 2.4), K.lam(0xcfcac0)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.03, -6.5); scene.add(path);
  const tr = [K.tree(scene, { x: -9, z: -5, h: 6, kind: 'bare' }), K.tree(scene, { x: 8, z: -4, h: 7, kind: 'round' })];
  K.bench(scene, { x: 6, z: -5, rot: 0 });
  // 큰 온도계
  const T = new THREE.Group(); T.position.set(0, 0, -1.5); scene.add(T);
  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 7, 6, 16), new THREE.MeshLambertMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.35 })); tube.position.y = 5.2; T.add(tube);
  K.inked(tube, 30);
  const bulb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), K.lam(0x2a2a2a)), 30); bulb.position.y = 1.2; T.add(bulb);
  const merc = K.cyl(0.3, 0.3, 1, 0x2a2a2a, 0, 0, 0, T, 12);
  for (let i = 0; i < 9; i++) K.box(0.5, 0.06, 0.06, 0x1a1a1a, 0.75, 2.6 + i * 0.8, 0, T);
  // 두 사람: 반바지(왼), 롱패딩(오) — 서로 마주 봄
  const A = K.person(scene, { x: -2.4, z: 0.5, rot: -1.1, coat: 0xe2e0da, pants: 0x9a968e, hair: 'cap' });
  const legs = [-0.22, 0.22].map(sx => K.cyl(0.13, 0.12, 0.8, 0xb8b4ae, 0, 0, 0, scene, 8));
  const cup = K.cyl(0.22, 0.17, 0.55, 0xf2f2ee, 0, 0, 0, scene, 10); K.cyl(0.03, 0.03, 0.5, 0x222222, 0.05, 0.4, 0, cup, 5);
  const B = K.person(scene, { x: 2.4, z: 0.5, rot: 1.1, coat: 0x3a3a38, hair: 'long' });
  const puff = []; for (let i = 0; i < 5; i++) { const r = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.08, 6, 20), K.lam(0x2e2e2c)), 30); r.rotation.x = Math.PI / 2; r.position.y = 1.0 + i * 0.5; B.root.add(r); puff.push(r); }
  const bd = K.bird(scene, { cx: 0, cy: 12, cz: -12, rx: 10, rz: 3, s: 1 });
  cam.position.set(0.5, 12.5, 10.5); cam.lookAt(0, 4.0, -1.5);
  return (t, ph) => {
    const rise = 0.5 - 0.5 * Math.cos(ph); const h = 2.0 + 5.0 * rise;
    merc.scale.y = h; merc.position.set(0, 1.2 + h / 2, 0.45);
    wt.offset.x = (ph / 6.2832) * 0.25;
    const f = Math.sin(ph * 8);
    A.pose({ headYaw: 0.3, headPitch: -0.3 * rise, armR: { fwd: 1.5, out: 0.2, elbow: 1.9 + 0.3 * f }, armL: { fwd: 1.2, out: -0.1, elbow: 0.8 } });
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.position.set(-2.4 + Math.cos(-1.1) * 0 + s * 0.2 * Math.sin(1.1), 0.5, 0.5 + s * 0.2 * Math.cos(1.1)); });
    const ang = -1.1; const cx = -2.4 + Math.cos(ang) * 0.9 - Math.sin(ang) * 0.6, cz = 0.5 - Math.sin(ang) * 0.9 - Math.cos(ang) * 0.6;
    cup.position.set(-2.0, 3.3, 0.0);
    B.pose({ headYaw: -0.2, headPitch: -0.55 * rise, torsoYaw: 0.15 * rise, armL: { fwd: 1.6 * rise + 0.3, out: 0.1, point: rise > 0.6 }, armR: { fwd: 1.0, elbow: 2.0 * rise } });
    puff.forEach((r, i) => r.scale.setScalar(1 + 0.03 * Math.sin(ph * 2 + i)));
    if (bd.update) bd.update(ph); tr.forEach((x, i) => x.update(ph, 0.04, i)); sk.update(ph);
  };
}
