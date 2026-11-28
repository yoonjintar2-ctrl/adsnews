// 11/29 금로동 사설 「가장 잘 팔릴 때 셔터를 내린 톤28의 배짱」
// 밤 골목, 할인 깃발이 펄럭이는 가게들 사이 셔터 내린 가게 하나. 로우앵글로 올려다본 셔터 앞에서 세 사람이 틈을 들여다보고 하나가 가리킨다.
export const secs = 3;
export const meta = { place: '밤 골목 셔터 내린 가게 앞', where: 'outdoor', time: 'night', camera: 'low', floor: 'asphalt', figures: 'crowd', motion: ['flag-wave', 'peek-lean', 'point', 'slot-glow', 'leaves'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', moon: true, stars: 30 });
  K.floor(scene, { style: 'asphalt' });
  // 셔터 가게
  K.box(9, 9, 1, 0x5a5a58, 0, 4.5, -6, scene);
  const sh = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9a9894'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < h; y += 14) g.fillRect(0, y, w, 4); });
  const shutter = new THREE.Mesh(new THREE.PlaneGeometry(7, 6.4), new THREE.MeshLambertMaterial({ map: sh })); shutter.position.set(0, 3.2, -5.45); scene.add(shutter);
  const slot = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.35), K.flat(0xf6f3e8)); slot.position.set(0, 2.9, -5.4); scene.add(slot);
  // 양옆 가게: 할인 깃발(기호 %만)
  const flagTex = K.canvasTex(128, 192, (g, w, h) => { g.fillStyle = '#efede6'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.font = 'bold 90px sans-serif'; g.textAlign = 'center'; g.fillText('%', w / 2, 130); });
  const flags = [];
  [-9.5, 9.5].forEach((x, i) => { K.box(9, 8, 1, 0x7a7874, x, 4, -6, scene); K.box(7, 4, 0.2, 0xe6e4dc, x, 3, -5.4, scene);
    [-2.5, 2.5].forEach((dx, j) => { K.cyl(0.06, 0.06, 4, 0x222222, x + dx, 5.5, -4.6, scene, 6); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.8, 6, 1), new THREE.MeshLambertMaterial({ map: flagTex, side: THREE.DoubleSide })); f.position.set(x + dx + 0.62, 6.4, -4.6); scene.add(f); flags.push([f, i * 2 + j]); }); });
  const lamp = K.streetLamp(scene, { x: 6.5, z: -2, h: 6.5 });
  // 사람들
  const P1 = K.person(scene, { x: -1.4, z: -3.6, coat: 0x777777, hair: 'bun' });
  const P2 = K.person(scene, { x: 0.3, z: -3.3, coat: 0x4a4a4a, hair: 'cap', scale: 0.95 });
  const P3 = K.person(scene, { x: 2.2, z: -2.6, coat: 0x8c8a86, hair: 'long', rot: 0.5 });
  const leaves = K.weather(scene, { kind: 'leaves', n: 30, box: [20, 10, 8], z0: -2 });
  cam.position.set(1.2, 0.7, 7.5); cam.lookAt(0.3, 3.8, -4);
  return (t, ph) => {
    flags.forEach(([f, k]) => { const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(ph * 2 + p.getX(i) * 3 + k) * 0.18 * (p.getX(i) + 0.6)); p.needsUpdate = true; });
    slot.material.color.setScalar(0.85 + 0.15 * Math.sin(ph * 2));
    const pk = K.win(ph, 0.1, 0.55, 0.12);
    P1.pose({ lean: 0.25 * pk, headPitch: -0.1, armL: { fwd: 0.3, elbow: 0.4 }, armR: { fwd: 0.9 * pk, elbow: 1.2 } });
    P2.pose({ lean: 0.18, bob: 0.06 * Math.sin(ph * 2), headYaw: 0.4 * Math.sin(ph), armL: { fwd: 0.2 }, armR: { fwd: 0.2 } });
    const pt = K.win(ph, 0.45, 0.95, 0.1);
    P3.pose({ headYaw: 0.9 * pt, torsoYaw: 0.3 * pt, armL: { fwd: 1.5 * pt, out: 0.2, point: pt > 0.5 }, armR: { fwd: 0.1 } });
    leaves.update(ph);
  };
}
