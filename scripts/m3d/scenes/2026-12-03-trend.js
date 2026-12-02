// 12/03 도안나 트렌드 「타탄 체크」 — 흐린 날 눈 내리는 상점가 횡단보도, 체크 머플러 자락이 바람에 날리는 행인 하나와 체크 포장 상자가 쌓인 쇼윈도. 넓은 구도.
export const secs = 3;
export const meta = { place: '흐린 날 눈 내리는 상점가 횡단보도', where: 'outdoor', time: 'overcast', camera: 'wide', floor: 'asphalt', figures: 'solo-front', motion: ['snow', 'scarf-flutter', 'walk-sway', 'car-pass'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  K.sky(scene, { time: 'overcast' });
  K.floor(scene, { style: 'asphalt' });
  // 횡단보도 줄
  for (let i = -4; i <= 4; i++) B(1.1, 0.03, 5, 0xe8e6e0, i * 2, 0.02, 2);
  // 상점 셋(쇼윈도)
  const chk = K.canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 4; i++) { g.fillRect(i * 32 + 8, 0, 12, h); g.fillRect(0, i * 32 + 8, w, 12); } });
  [[-11, 0x6a6662], [0, 0x77736e], [11, 0x5e5b57]].forEach(([x, c], j) => {
    B(10, 9, 1, c, x, 4.5, -9); const gl = new THREE.Mesh(new THREE.PlaneGeometry(7, 4), K.flat(0xdcd9d1)); gl.position.set(x, 3, -8.45); scene.add(gl);
    B(10.4, 0.6, 1.8, 0x3a3a3a, x, 5.6, -8);
    for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.8), new THREE.MeshLambertMaterial({ map: chk })); K.inked(b, 30); b.position.set(x - 2 + k * 1.9, 1.6 + (k % 2) * 0.9, -8.2); scene.add(b); }
  });
  // 체크 머플러 두른 행인
  const P = K.person(scene, { x: 0, z: 3, coat: 0x4c4a47, hair: 'bun', rot: Math.PI });
  const sc = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.22, 10, 20), new THREE.MeshLambertMaterial({ map: chk })); sc.rotation.x = Math.PI / 2; sc.position.y = 1.45; P.torso.add(sc);
  const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.6, 1, 6), new THREE.MeshLambertMaterial({ map: chk, side: THREE.DoubleSide })); tail.position.set(0.35, 0.7, 0.45); P.torso.add(tail);
  const car = K.car(scene, { x: 0, z: -4.5, rot: 0, c: 0x7a7a78 });
  const sn = K.weather(scene, { kind: 'snow', n: 160, box: [34, 14, 16], z0: 0 });
  K.shot(cam, 'wide', [0, 3, 0], 17);
  return (t, p) => {
    sn.update(p);
    const pa = tail.geometry.attributes.position; for (let k = 0; k < pa.count; k++) { const y = pa.getY(k); pa.setZ(k, Math.sin(p * 2 + y * 3) * 0.25 * (0.8 - y)); } pa.needsUpdate = true;
    P.pose({ bob: Math.abs(Math.sin(p * 2)) * 0.08, torsoYaw: Math.sin(p * 2) * 0.08, headYaw: Math.sin(p) * 0.25, armL: { fwd: Math.sin(p * 2) * 0.35 }, armR: { fwd: 0.9, elbow: 1.6 } });
    car.position.x = -22 + 44 * ((p / 6.2832) % 1);
  };
}
