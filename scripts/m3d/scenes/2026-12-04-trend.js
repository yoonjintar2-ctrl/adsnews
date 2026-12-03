// 12/04 도안나 트렌드 「백화점 파사드」 — 눈 내리는 밤 교차로, 백화점 외벽 전체가 화면이 되어 스노우볼이 흔들리고 군중이 올려다보며 가리킨다. 하이앵글.
export const secs = 3;
export const meta = { place: '눈 내리는 밤 백화점 외벽 화면 앞 교차로', where: 'outdoor', time: 'night', camera: 'high', floor: 'asphalt', figures: 'crowd', motion: ['snow', 'globe-sway', 'point-up', 'tree-twinkle', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p);
  K.sky(scene, { time: 'night', stars: 20 });
  K.floor(scene, { style: 'asphalt' });
  for (let i = -5; i <= 5; i++) B(1.1, 0.03, 4, 0xd8d6d0, i * 2, 0.02, 3);
  // 건물 + 화면(외벽 전체)
  B(26, 22, 2, 0x2a2a2a, 0, 11, -14);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(22, 17), K.flat(0xcfccc4)); glow.position.set(0, 11.5, -12.9); scene.add(glow);
  // 화면 속 스노우볼(평면 앞에 얕게)
  const gb = new THREE.Group(); gb.position.set(0, 6.5, -12.7); scene.add(gb);
  const globe = new THREE.Mesh(new THREE.CircleGeometry(5.2, 48), K.flat(0xe9e7e1)); globe.position.y = 6; gb.add(globe);
  const rim = new THREE.Mesh(new THREE.RingGeometry(5.1, 5.5, 48), K.flat(0x1a1a1a)); rim.position.set(0, 6, 0.02); gb.add(rim);
  const tr = new THREE.Mesh(new THREE.ConeGeometry(2.4, 5, 3), K.flat(0x3a3a3a)); tr.position.set(0, 5.8, 0.05); gb.add(tr);
  const star = new THREE.Mesh(new THREE.CircleGeometry(0.5, 5), K.flat(0xffffff)); star.position.set(0, 8.6, 0.08); gb.add(star);
  const base = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.6), K.flat(0x555350)); base.position.set(0, 0.6, 0.03); gb.add(base);
  const flakes = []; for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.16, 6), K.flat(0x7a7874)); f.position.set(Math.sin(i * 3.1) * 3.6, 6 + Math.cos(i * 1.7) * 3.4, 0.07); gb.add(f); flakes.push(f); }
  // 군중
  const crowd = [];
  [[-6, 4, 'cap'], [-3.6, 5.5, 'long'], [-1, 4.4, 'short'], [1.6, 5.8, 'bun'], [4, 4.6, 'short'], [6.4, 5.4, 'long'], [-4.8, 7.4, 'short'], [3, 7.6, 'cap']].forEach(([x, z, h], i) => crowd.push(K.person(scene, { x, z, hair: h, coat: [0x4a4845, 0x6a6662, 0x3a3836, 0x56534f][i % 4], scale: 0.95 })));
  K.streetLamp(scene, { x: -11, z: 2, h: 6 }); K.streetLamp(scene, { x: 11, z: 2, h: 6 });
  const sn = K.weather(scene, { kind: 'snow', n: 180, box: [36, 20, 22], z0: 0 });
  K.shot(cam, 'high', [0, 3, 0], 16); cam.position.set(0, 12, 24); cam.lookAt(0, 8.5, -6);
  return (t, p) => {
    sn.update(p);
    gb.rotation.z = Math.sin(p) * 0.06;
    flakes.forEach((f, i) => { f.position.y = 2.2 + ((i * 0.37 + p / 6.2832) % 1) * 7.4; });
    star.scale.setScalar(1 + 0.4 * Math.abs(Math.sin(p * 2)));
    crowd.forEach((P, i) => { const pt = i === 1 || i === 4 || i === 6; P.pose({ headPitch: -0.5 - 0.1 * Math.sin(p + i), headYaw: 0.25 * Math.sin(p + i * 1.3), armR: pt ? { fwd: 2.3 + 0.2 * Math.sin(p * 2), point: true } : { fwd: 0.2 }, armL: i === 2 ? { fwd: 1.1, elbow: 2.2 } : { fwd: 0.15 } }); });
  };
}
