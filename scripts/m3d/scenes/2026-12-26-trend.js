// 12/26 도안나 트렌드 '붉은 양 에디션' — 정미년을 앞두고 붉은 양 한정판이 번진다(그림보다 색이 먼저)
// 새벽 눈 덮인 바위 능선을 옆에서 본다. 산양 두 마리(동물만, 사람 없음) 가운데 한 마리 목에 진한 리본과 방울이 달려 있어
// 고개를 끄덕일 때마다 방울이 흔들리고, 다른 산양이 고개를 돌려 쳐다본다. 눈이 날리고, 바위 끝 나뭇가지의 꼬리표가 펄럭인다.
export const secs = 3;
export const meta = { place: '새벽 눈 덮인 바위 능선 위 산양 두 마리', where: 'outdoor', time: 'dawn', camera: 'side', floor: 'plain', figures: 'none', motion: ['goat-nod', 'bell-swing', 'goat-headturn', 'tag-flutter', 'snow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#d9d7d1', size: 160 });
  // 먼 산 능선(삼각뿔)
  [[-22, -40, 14], [-6, -46, 18], [14, -42, 12], [30, -48, 16]].forEach(([x, z, h]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(h * 0.9, h, 5), K.lam(0x9e9c97)), 30); m.position.set(x, h / 2, z); scene.add(m); });
  // 앞 바위 능선(눈 얹힌 덩어리)
  const rocks = [[-6, 1.2, 0, 4, 2.4], [-1.5, 1.6, -0.5, 4.5, 3.2], [3.5, 1.1, 0.2, 4, 2.2], [8, 0.7, -0.3, 3.5, 1.4]];
  rocks.forEach(([x, y, z, w, h], i) => { K.box(w, y + 0.6, 3.2, 0x6d6a65, x, (y + 0.6) / 2, z, scene); K.box(w * 0.96, 0.3, 3.3, 0xf0efea, x, y + 0.75, z, scene); });
  // 산양 만들기
  function goat(x, y, s, dir) {
    const g = new THREE.Group(); g.position.set(x, y, 0); g.scale.setScalar(s); g.rotation.y = dir; scene.add(g);
    const body = K.cyl(0.55, 0.6, 2.0, 0x4a4743, 0, 1.4, 0, g, 14); body.rotation.z = Math.PI / 2;
    [[-0.7, 0.3], [-0.7, -0.3], [0.7, 0.3], [0.7, -0.3]].forEach(([a, b]) => K.cyl(0.12, 0.1, 1.1, 0x3a3835, a, 0.55, b, g, 8));
    K.box(0.25, 0.35, 0.2, 0x3a3835, -1.05, 1.6, 0, g); // 꼬리
    const neck = new THREE.Group(); neck.position.set(0.85, 1.7, 0); g.add(neck);
    const n = K.cyl(0.28, 0.35, 0.9, 0x4a4743, 0.2, 0.35, 0, neck, 10); n.rotation.z = -0.6;
    const hd = new THREE.Group(); hd.position.set(0.55, 0.8, 0); neck.add(hd);
    K.box(0.75, 0.45, 0.42, 0x55524d, 0.2, 0, 0, hd); K.box(0.12, 0.3, 0.12, 0x2a2826, 0.45, -0.35, 0, hd); // 턱수염
    [0.15, -0.15].forEach(z => { const hn = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.06, 6, 12, Math.PI * 0.9), K.lam(0x26241f)), 30); hn.position.set(-0.05, 0.25, z); hn.rotation.z = 0.4; hd.add(hn); });
    K.box(0.3, 0.1, 0.08, 0x3a3835, -0.05, 0.1, 0.26, hd); K.box(0.3, 0.1, 0.08, 0x3a3835, -0.05, 0.1, -0.26, hd);
    return { g, neck, hd };
  }
  const A = goat(-1.6, 2.5, 1.2, 0);       // 리본 단 산양(오른쪽 바라봄)
  const B = goat(3.8, 2.0, 1.05, Math.PI);  // 마주 보는 산양
  // 리본 + 방울 (진한 먹색 = 붉은색 자리)
  const rib = K.cyl(0.38, 0.38, 0.18, 0x161616, 0.25, 0.4, 0, A.neck, 14); rib.rotation.z = -0.6;
  const bow = new THREE.Group(); bow.position.set(0.5, 0.55, 0.38); A.neck.add(bow);
  K.box(0.3, 0.22, 0.05, 0x161616, -0.17, 0, 0, bow).rotation.z = 0.4; K.box(0.3, 0.22, 0.05, 0x161616, 0.17, 0, 0, bow).rotation.z = -0.4;
  const bellG = new THREE.Group(); bellG.position.set(0.45, 0.15, 0); A.neck.add(bellG);
  K.cyl(0.015, 0.015, 0.35, 0x222222, 0, -0.17, 0, bellG, 4); const bell = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.lam(0xcfcac0)), 40); bell.position.y = -0.45; bellG.add(bell);
  // 바위 끝 마른 나무 + 꼬리표
  { const tr = K.tree(scene, { x: 8.6, z: -0.6, h: 3.6, kind: 'bare', s: 0.8 }); tr.group.position.y = 1.55; window.__tr = tr; }
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5, 6, 2), new THREE.MeshLambertMaterial({ color: 0x1c1c1c, side: THREE.DoubleSide }));
  tag.position.set(8.0, 3.0, 0.4); scene.add(tag); const tb = tag.geometry.attributes.position.array.slice();
  K.weather(scene, { kind: 'snow', n: 70, box: [30, 14, 10], z0: 0 });
  // 옆 구도(측면 카메라)
  cam.position.set(1.2, 3.6, 12); cam.lookAt(1.2, 3.0, 0); cam.fov = 48; cam.updateProjectionMatrix();
  return (t, ph) => {
    const nod = Math.max(0, Math.sin(ph * 2)); window.__tr.update(ph, 0.06);
    A.neck.rotation.z = -0.35 * nod; A.hd.rotation.z = 0.1 * nod;
    bellG.rotation.z = 0.5 * Math.sin(ph * 4); bellG.rotation.x = 0.25 * Math.cos(ph * 4);
    const look = K.win(ph, 0.3, 0.8, 0.1);
    B.neck.rotation.y = 0.5 * look; B.neck.rotation.z = 0.15 - 0.2 * look; B.hd.rotation.x = 0.2 * look;
    const p = tag.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const x = tb[k * 3] + 0.4; p.setZ(k, x * 0.4 * Math.sin(ph * 2 + x * 4)); } p.needsUpdate = true;
  };
}
