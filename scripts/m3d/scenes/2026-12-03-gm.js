// 12/03 안광주 미니 사설 「'평균의 2배'라는 성적표」 — 맑은 낮 상가 옥상의 대형 전광판, 사다리에 오른 AE가 큰 막대 높이를 줄자로 잰다. 측면 구도.
export const secs = 3;
export const meta = { place: '맑은 낮 상가 옥상 대형 전광판 앞 사다리', where: 'outdoor', time: 'day', camera: 'side', floor: 'plain', figures: 'solo-side', motion: ['tape-measure', 'bar-pulse', 'bird-fly', 'cloud-drift'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  const sk = K.sky(scene, { time: 'day', clouds: 4, sun: true });
  K.floor(scene, { style: 'plain', color: '#b2b0aa' });
  B(30, 1, 0.4, 0x8a8782, 0, 0.5, 6); B(0.4, 1, 14, 0x8a8782, -12, 0.5, -1);
  // 전광판(측면에서 보이게 z축 방향 화면) 
  const bd = new THREE.Group(); bd.position.set(-4, 0, -2); bd.rotation.y = Math.PI / 2 - 0.35; scene.add(bd);
  B(12, 8, 0.6, 0x1c1c1c, 0, 6, 0, bd); B(11, 7, 0.1, 0xe2e0da, 0, 6, 0.32, bd);
  [-3, 3].forEach(a => B(0.4, 2, 0.4, 0x2a2a2a, a, 1, 0, bd));
  const small = B(2.2, 2, 0.12, 0x8a8782, -2.4, 3.6, 0.4, bd);
  const big = B(2.2, 4, 0.12, 0x4a4844, 2.4, 4.6, 0.4, bd);
  // 사다리
  const ld = new THREE.Group(); ld.position.set(2.6, 0, 2.2); ld.rotation.y = -0.35; scene.add(ld);
  [-0.7, 0.7].forEach(a => { const r = CY(0.07, 0.07, 6.5, 0x555555, a, 3.1, 0, ld); r.rotation.x = 0.18; });
  for (let i = 1; i < 6; i++) B(1.4, 0.08, 0.1, 0x555555, 0, i * 1.05, 0.18 - i * 0.19, ld);
  const P = K.person(scene, { x: 2.4, z: 2.4, coat: 0x2f2f2f, hair: 'short', rot: Math.PI / 2 + 0.5, scale: 0.95 });
  P.root.position.y = 0; 
  // 줄자 (상자 + 늘어나는 띠)
  const tb = B(0.7, 0.7, 0.4, 0xd8d4c8, 1.6, 0.35, 0.6);
  const tape = B(0.12, 1, 0.04, 0xece6c8, 1.6, 1, 0.6);
  const bird = K.bird(scene, { cx: 2, cy: 14, cz: -8, rx: 10, rz: 3 });
  K.shot(cam, 'side', [-1, 4.2, 0.5], 15); cam.position.z += 4; cam.lookAt(-1, 4.2, 0.5);
  return (t, p) => {
    const w = 0.5 + 0.5 * Math.sin(p);
    P.root.position.y = 2.6; 
    P.pose({ headPitch: -0.35 - 0.15 * w, armR: { fwd: 2.2 + 0.4 * w, point: true }, armL: { fwd: 1.0, elbow: 1.4 }, lean: -0.05 });
    const L = 3 + 4 * w; tape.scale.y = L; tape.position.y = 0.7 + L / 2; tape.position.x = 1.6 + 0.2 * w;
    big.scale.y = 1 + 0.06 * Math.sin(p * 2); big.position.y = 2.6 + 2 * big.scale.y;
    if (bird.update) bird.update(p); sk.update(p);
  };
}
