// 12/03 금로동 사설 「아이돌의 낮잠 한 편이 베개를 30배 팔았다」 — 해 질 녘 거실 소파 낮잠, 옆 탁자 위 막대그래프가 자라난다. 하이앵글.
export const secs = 3;
export const meta = { place: '해 질 녘 거실 소파 낮잠', where: 'indoor', time: 'sunset', camera: 'high', floor: 'carpet', figures: 'solo-lying', motion: ['blanket-breath', 'bars-grow', 'curtain-sway', 'phone-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p), CY = (a, b, h, c, x = 0, y = 0, z = 0, p = scene, sg) => K.cyl(a, b, h, c, x, y, z, p, sg);
  const rm = K.room(scene, { w: 22, d: 14, h: 9, wall: 'panel', wallColor: '#b9b4ab', floorStyle: 'carpet', windowAt: [-5, 5, 6, 4] });
  const amb = scene.children.find(o => o.isAmbientLight), key = scene.children.find(o => o.isDirectionalLight);
  if (key) { key.position.set(-12, 6, -4); key.intensity = 1.4; }
  // 소파
  B(9, 1.2, 3, 0x6d6a66, -1.5, 0.9, -3); B(9, 2.2, 0.8, 0x5d5a56, -1.5, 2.2, -4.3); B(0.9, 2, 3, 0x5d5a56, -6.4, 1.3, -3); B(0.9, 2, 3, 0x5d5a56, 3.4, 1.3, -3);
  // 베개 + 머리(얼굴을 베개에 묻음)
  const pil = B(2.4, 0.7, 1.8, 0xe8e6e0, -4.6, 1.85, -3); pil.scale.set(1, 1, 1);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), K.lam(0x1e1e1e)); head.position.set(-4.2, 2.45, -3); scene.add(head);
  // 몸 위 담요(체크) — 숨 쉬듯 오르내림
  const chk = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9b968e'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.28)'; for (let i = 0; i < 8; i += 2) { g.fillRect(i * 32, 0, 18, h); g.fillRect(0, i * 32, w, 18); } });
  const bl = new THREE.Mesh(new THREE.CapsuleGeometry(0.9, 5, 6, 14), new THREE.MeshLambertMaterial({ map: chk })); bl.rotation.z = Math.PI / 2; bl.position.set(-0.6, 2.1, -3); bl.scale.set(1, 1, 0.9); K.inked(bl, 40); scene.add(bl);
  const feet = B(0.5, 0.4, 0.9, 0x1a1a1a, 2.6, 2.1, -3);
  // 삼각대 휴대폰
  [[-0.5, 0.4], [0.5, 0.4], [0, -0.5]].forEach(([a, b]) => { const l = CY(0.04, 0.04, 3, 0x222222, 1.6 + a * 0.5, 1.4, 1 + b * 0.5); l.rotation.z = a * 0.3; l.rotation.x = b * 0.3; });
  const ph = B(0.9, 1.6, 0.12, 0x111111, 1.6, 3.4, 1); ph.rotation.y = 0.6;
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.flat(0xf4f2ea)); dot.position.set(1.85, 3.9, 0.8); scene.add(dot);
  // 오른쪽 탁자 + 노트북 + 막대그래프(자라남)
  B(4, 0.2, 2.6, 0x7a6f62, 7, 2.4, -1); [[-1.8, -1.1], [1.8, -1.1], [-1.8, 1.1], [1.8, 1.1]].forEach(([a, b]) => B(0.15, 2.4, 0.15, 0x333333, 7 + a, 1.2, -1 + b));
  B(2.4, 0.12, 1.6, 0x333333, 6.4, 2.56, -0.6); const scr = B(2.4, 1.6, 0.1, 0x222222, 6.4, 3.36, -1.4); scr.rotation.x = -0.2;
  const bars = [0, 1, 2, 3].map(i => B(0.4, 1, 0.4, i === 3 ? 0xf0eee8 : 0xbdbab3, 7.6 + i * 0.55, 3, -0.8));
  K.shot(cam, 'high', [1, 1.5, -1.5], 15);
  return (t, p) => {
    const br = 0.5 + 0.5 * Math.sin(p * 2);
    bl.scale.set(1 + 0.04 * br, 1, 0.9 + 0.08 * br); head.position.y = 2.45 + 0.04 * br;
    bars.forEach((b, i) => { const g = i === 3 ? 1 + 6 * K.win(p, 0.15, 0.85, 0.15) : 1 + i * 0.4; b.scale.y = g; b.position.y = 2.5 + g / 2; });
    dot.visible = Math.sin(p * 6) > 0; rm.update(p, 0.18);
  };
}
