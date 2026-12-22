// 12/23 오늘의 광고인 필 두센베리(가상 묘사, 실존 인물 얼굴 없음) — '아침의 기분'을 팔았던 이야기꾼.
// 동틀 녘 교외 주택가 잔디밭: 현관 계단 앞에 선 한 사람(옆모습 실루엣)이 무릎 위 공책에 한 줄을 쓰고,
// 잔디 스프링클러가 돌며 물방울을 뿌리고, 우편함 깃발이 올라갔다 내려가고, 새 한 마리가 지붕 위를 돈다.
export const secs = 3;
export const meta = { place: '동틀 녘 교외 주택 현관 계단 앞 잔디밭 스프링클러', where: 'outdoor', time: 'dawn', camera: 'wide', floor: 'grass', figures: 'solo-side', motion: ['sprinkler-spin', 'water-arc', 'pen-write', 'mailbox-flag', 'bird-circle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sky = K.sky(scene, { time: 'dawn', sun: true, clouds: 2 });
  K.floor(scene, { style: 'grass', size: 160 });
  // 집(박공지붕, 창문 격자 없이 덩어리 + 문)
  const H = new THREE.Group(); H.position.set(-3, 0, -7); scene.add(H);
  K.box(10, 5, 6, 0xc9c5bc, 0, 2.5, 0, H);
  const roofGeo = new THREE.CylinderGeometry(0.01, 4.6, 3, 4, 1); const roof = K.inked(new THREE.Mesh(roofGeo, K.lam(0x5a5752)), 30); roof.rotation.y = Math.PI / 4; roof.scale.set(1.55, 1, 0.95); roof.position.y = 6.5; H.add(roof);
  K.box(1.6, 3, 0.15, 0x3a3836, 1.5, 1.9, 3.05, H);
  K.box(2.0, 1.4, 0.12, 0xe9e6dc, -2.6, 3.0, 3.05, H);
  // 현관 계단 3단
  [0, 1, 2].forEach(i => K.box(3.2, 0.4, 1.0 - 0, 0xa8a49c, -1.5, 0.2 + i * 0.4, -3.4 - i * 0.6 + 1.2, scene));
  // 흰 울타리
  for (let i = 0; i < 14; i++) K.box(0.25, 1.3, 0.12, 0xeeeae2, -14 + i * 1.1, 0.65, 3.5, scene);
  K.box(15.5, 0.15, 0.1, 0xeeeae2, -6.9, 1.0, 3.5, scene);
  // 우편함 + 깃발
  K.cyl(0.08, 0.08, 1.6, 0x3a3a3a, 6.5, 0.8, 2.5, scene, 6); K.box(0.7, 0.6, 1.1, 0x4a4a48, 6.5, 1.9, 2.5, scene);
  const flag = new THREE.Group(); flag.position.set(6.9, 1.8, 2.6); scene.add(flag); K.box(0.05, 0.9, 0.05, 0x222222, 0, 0.45, 0, flag); K.box(0.05, 0.3, 0.4, 0x222222, 0, 0.75, 0.2, flag);
  // 나무
  const tr = [K.tree(scene, { x: 8, z: -9, h: 8, kind: 'round' }), K.tree(scene, { x: -13, z: -6, h: 6, kind: 'bare' })];
  // 스프링클러 + 물방울 호
  const sp = new THREE.Group(); sp.position.set(3.2, 0, -0.5); scene.add(sp);
  K.cyl(0.25, 0.35, 0.4, 0x2a2a2a, 0, 0.2, 0, sp, 10); const head = new THREE.Group(); head.position.y = 0.5; sp.add(head); K.box(1.0, 0.1, 0.1, 0x2a2a2a, 0, 0, 0, head);
  const drops = []; for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 4), K.flat(0xf6f6f2)); scene.add(d); drops.push(d); }
  // 계단에 앉은 사람(옆모습) + 공책
  const P = K.person(scene, { x: 0.6, z: -1.6, rot: -Math.PI / 2 + 0.35, coat: 0x4c4a47, hair: 'short', hairC: 0x8a8884 });

  const nb = K.box(1.0, 0.05, 0.75, 0xf2f0e8, 0, 0.55, -0.95, P.torso);
  const b = K.bird(scene, { cx: -3, cy: 10, cz: -8, rx: 6, rz: 2, s: 1 });
  K.shot(cam, 'wide', [0, 2.5, -2], 18); cam.position.set(2.5, 3.6, 15); cam.lookAt(0.5, 2.8, -2.5);
  return (t, ph) => {
    head.rotation.y = ph * 2;
    drops.forEach((d, i) => { const a = ph * 2 + (i % 2) * Math.PI, f = ((i / 26) + ph / 6.283 * 2) % 1; const r = f * 3.2; d.position.set(3.2 + Math.cos(a - f * 0.6) * r, 0.5 + 2.2 * f * (1 - f) * 2.2, -0.5 + Math.sin(a - f * 0.6) * r); });
    const w = Math.sin(ph * 8);
    P.pose({ headPitch: -0.45, headYaw: 0.05 * Math.sin(ph), lean: -0.12, armR: { fwd: 0.9, elbow: 1.2 + 0.1 * w }, armL: { fwd: 0.8, elbow: 1.4 } });
    flag.rotation.z = -1.4 * K.win(ph, 2.0, 5.0, 0.4);
    if (b && b.update) b.update(ph); sky.update(ph);
    tr.forEach((x, i) => { if (x.group) x.group.rotation.z = 0.02 * Math.sin(ph + i); });
  };
}
