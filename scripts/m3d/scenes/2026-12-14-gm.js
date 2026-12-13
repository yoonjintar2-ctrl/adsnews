// 12/14 안광주 미니 사설 'KT 냅냅 vs 요고' — 눈 내리는 밤, 상가 1층 나란히 붙은 두 통신 대리점 앞 인도를 비스듬히 높은 데서 내려다본다.
// 두 가게 문 앞 직원이 번갈아 자기 간판을 가리키며 손짓하고, 가운데 손님은 휴대폰을 든 채 양쪽으로 고개를 돌린다. 두 간판(글자 없는 도형)이 번갈아 깜박이고 눈이 내린다.
export const secs = 3;
export const meta = { place: '눈 내리는 밤 상가 1층 나란히 붙은 두 대리점 앞 인도', where: 'outdoor', time: 'night', camera: 'high', floor: 'asphalt', figures: 'three-split', motion: ['sign-blink-alternate', 'clerk-point-alternate', 'customer-head-turn', 'snow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night', stars: 0 });
  K.floor(scene, { style: 'plain', color: '#7c7c78' });
  // 인도 경계석
  K.box(40, 0.25, 0.5, 0x5a5a56, 0, 0.12, 5.5, scene);
  // 가게 건물 정면 (한 덩어리 벽 + 두 칸)
  K.box(24, 9, 1, 0x5e5d5a, 0, 4.5, -4, scene);
  K.box(0.5, 9, 1.4, 0x3c3b39, 0, 4.5, -3.8, scene);
  const shop = (x, pat) => {
    // 유리 진열창(밝게)
    const g = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.2), K.flat(0xdcdad2)); g.position.set(x, 2.6, -3.45); scene.add(g);
    // 진열대 위 휴대폰 모형
    for (let i = 0; i < 5; i++) K.box(0.8, 1.5, 0.15, 0x2a2a2a, x - 3.2 + i * 1.6, 2.4, -3.3, scene);
    K.box(9.4, 0.3, 0.6, 0x3a3a3a, x, 0.6, -3.2, scene);
    // 간판 판
    K.box(9.4, 1.8, 0.4, 0x2a2a2a, x, 6.4, -3.2, scene);
    const tex = K.canvasTex(512, 96, (g2, w, h) => { g2.fillStyle = '#f2f0ea'; g2.fillRect(0, 0, w, h); g2.fillStyle = '#1c1c1c';
      if (pat === 0) { g2.beginPath(); g2.arc(60, 48, 30, 0, 7); g2.fill(); g2.lineWidth = 8; g2.strokeStyle = '#1c1c1c'; g2.beginPath(); for (let k = 0; k < 6; k++) { g2.moveTo(110 + k * 60, 48); g2.quadraticCurveTo(140 + k * 60, 20 + (k % 2) * 56, 170 + k * 60, 48); } g2.stroke(); }
      else { [90, 170].forEach(cx => { g2.beginPath(); g2.arc(cx, 70, 36, Math.PI, 0); g2.fill(); }); g2.fillRect(230, 44, 200, 10); g2.beginPath(); g2.arc(440, 49, 14, 0, 7); g2.fill(); } });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff })); face.position.set(x, 6.4, -2.98); scene.add(face);
    return face;
  };
  const sA = shop(-6, 0), sB = shop(6, 1);
  // 직원 둘(가게 앞, 서로 반대편)
  const A = K.person(scene, { x: -6.5, z: -1.2, rot: Math.PI - 0.5, coat: 0x8a8884, hair: 'short' });
  const B = K.person(scene, { x: 6.5, z: -1.2, rot: Math.PI + 0.5, coat: 0x4a4946, hair: 'bun' });
  // 손님(가운데, 뒷모습 쪽, 휴대폰)
  const C = K.person(scene, { x: 0, z: 2.6, rot: 0, coat: 0x6c6a66, hair: 'long', hairC: 0x2a2a2a, backpack: true });
  const spR = C.torso.children.filter(c => c.isGroup && c.position.x > 0)[0]; const elR = spR.children.find(c => c.isGroup);
  K.box(0.35, 0.6, 0.06, 0x111111, 0, -0.95, -0.1, elR);
  K.streetLamp(scene, { x: -13, z: 5, h: 6 });
  const snow = K.weather(scene, { kind: 'snow', n: 140, box: [34, 14, 14], z0: 1 });
  K.shot(cam, 'high', [0, 2.2, -0.5], 17);
  return (t, ph) => {
    const a = K.win(ph, 0.05, 0.45, 0.08), b = K.win(ph, 0.55, 0.95, 0.08);
    sA.material.color.setScalar(0.55 + 0.45 * a); sB.material.color.setScalar(0.55 + 0.45 * b);
    // 직원 A: 몸 돌려 자기 간판 위로 가리키기 / B: 반대 박자
    A.pose({ headYaw: -0.3 + 0.6 * a, headPitch: -0.25 * a, torsoYaw: 0.2 * a, armR: { fwd: 0.4 + 2.0 * a, out: 0.2, elbow: 0.3, point: a > 0.3 }, armL: { fwd: 0.6 * (1 - a), out: 0.3, elbow: 1.0 } });
    B.pose({ headYaw: 0.3 - 0.6 * b, headPitch: -0.25 * b, torsoYaw: -0.2 * b, armL: { fwd: 0.4 + 2.0 * b, out: 0.2, elbow: 0.3, point: b > 0.3 }, armR: { fwd: 0.6 * (1 - b), out: 0.3, elbow: 1.0 } });
    // 손님: 왼쪽(A 쪽) → 오른쪽(B 쪽) 고개
    C.pose({ headYaw: 1.0 * a - 1.0 * b, headTilt: 0.12 * Math.sin(ph * 2), torsoYaw: 0.25 * a - 0.25 * b, armR: { fwd: 0.9, out: -0.1, elbow: 1.6 }, armL: { fwd: 0.1, out: 0.05 } });
    snow.update(ph);
  };
}
