// 12/11 도안나 트렌드 '크리스마스 4컷 프레임' — 밤 번화가 길모퉁이 사진 부스. 부스 옆면의 큰 4컷 틀 중 한 칸은 비어 깜박이고,
// 커튼이 흔들리며 안쪽 플래시가 번쩍인다. 친구 둘이 마주 보고 서서 한 사람은 방금 뽑은 4컷 사진을 흔들고, 다른 사람은 빈 칸을 가리킨다.
export const secs = 3;
export const meta = { place: '밤 번화가 길모퉁이 사진 부스 앞', where: 'outdoor', time: 'night', camera: 'wide', floor: 'asphalt', figures: 'two-facing', motion: ['lamp-flicker', 'curtain-sway', 'flash-burst', 'strip-wave', 'empty-frame-blink'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'night', stars: 20 });
  K.floor(scene, { style: 'asphalt' });
  // 인도 경계석
  K.box(40, 0.3, 0.5, 0x8a8a86, 0, 0.15, 2.5, scene);
  // 사진 부스 본체
  const B = new THREE.Group(); B.position.set(1.2, 0, -3.5); scene.add(B);
  K.box(4.2, 5.4, 3, 0xd8d5ce, 0, 2.7, 0, B);
  K.box(4.4, 0.6, 3.2, 0x2a2a2a, 0, 5.6, 0, B);
  [-1.2, 0, 1.2].forEach(x => { const d = new THREE.Mesh(new THREE.CircleGeometry(0.16, 14), K.flat(0xf2efe6)); d.position.set(x, 5.6, 1.61); B.add(d); });
  // 입구(오른쪽 절반) 어두운 안쪽 + 커튼
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 4.2), K.flat(0x2b2b2b)); inside.position.set(1.0, 2.3, 1.51); B.add(inside);
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), K.flat(0xffffff)); flash.position.set(1.0, 3.4, 1.52); B.add(flash);
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 4.0, 8, 1), new THREE.MeshLambertMaterial({ color: 0x6f6a64, side: THREE.DoubleSide })); curtain.position.set(1.35, 2.3, 1.6); B.add(curtain);
  // 앞면 왼쪽: 큰 4컷 틀
  const frame = K.box(1.6, 4.6, 0.1, 0xf0ede6, -1.1, 2.6, 1.52, B);
  const cells = [];
  for (let i = 0; i < 4; i++) {
    const tex = K.canvasTex(128, 96, (g, w, h) => { g.fillStyle = i === 2 ? '#f0ede6' : '#8c8882'; g.fillRect(0, 0, w, h);
      if (i === 2) { g.setLineDash([8, 6]); g.strokeStyle = '#222'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12); g.setLineDash([]); g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, 26); g.lineTo(w / 2, 70); g.moveTo(w / 2 - 22, 48); g.lineTo(w / 2 + 22, 48); g.stroke(); }
      else { g.fillStyle = '#e6e2da'; g.beginPath(); g.arc(44, 42, 15, 0, 7); g.fill(); g.fillRect(26, 62, 36, 34); g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(86, 44, 14, 0, 7); g.fill(); g.fillRect(70, 62, 32, 34); } });
    const c = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshBasicMaterial({ map: tex })); c.position.set(-1.1, 4.3 - i * 1.12, 1.58); B.add(c); cells.push(c);
  }
  // 옆 가로등 + 세워 둔 자전거 대신 화분 나무
  const SL = K.streetLamp(scene, { x: -6.5, z: -1.5, h: 6.5 });
  K.car(scene, { x: 7.5, z: 4.6, rot: 0.15, c: 0x5a5a58 });
  K.bench(scene, { x: 4.6, z: -1.2, rot: -0.3 });
  // 두 친구 마주 보기
  const A = K.person(scene, { x: -4.6, z: 0.6, rot: -0.9, coat: 0x3a3a3a, hair: 'cap' });
  const Bf = K.person(scene, { x: -2.1, z: 1.0, rot: 1.0, coat: 0x9a958e, hair: 'long', hairC: 0x2a2a2a });
  // A가 든 4컷 사진(가는 띠)
  const strip = K.box(0.4, 1.3, 0.04, 0xf2efe8, 0, 0.95, -0.8, A.torso); for (let i = 0; i < 4; i++) K.box(0.3, 0.24, 0.02, i === 2 ? 0xf2efe8 : 0x777570, 0, 0.42 - i * 0.29, -0.03, strip);
  
  cam.position.set(-1.2, 3.8, 11.0); cam.lookAt(-1.2, 2.7, -1.2);
  return (t, ph) => {
    const wave = Math.sin(ph * 3);
    A.pose({ headYaw: 0.15 * wave, headPitch: -0.2, torsoYaw: 0.18 * wave, bob: 0.05 * Math.abs(wave), armR: { fwd: 0.95, out: -0.35, elbow: 1.5 }, armL: { fwd: 0.95, out: -0.35, elbow: 1.5 } });
    strip.rotation.set(-0.25, 0, 0.12 * wave);
    const pt = K.win(ph, 0.25, 0.8, 0.1);
    Bf.pose({ headYaw: -1.2 * pt, torsoYaw: -0.7 * pt, armR: { fwd: 0.3 + 1.6 * pt, out: 0.2, point: pt > 0.5 }, armL: { fwd: 0.2, elbow: 0.6 } });
    cells[2].material.color.setScalar(0.75 + 0.25 * Math.abs(Math.sin(ph * 2)));
    flash.visible = K.win(ph, 0.6, 0.66, 0.01) > 0.5 || K.win(ph, 0.1, 0.14, 0.01) > 0.5;
    const p = curtain.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(ph * 2 + p.getX(k) * 4) * 0.12 * (0.6 - p.getY(k) / 5)); p.needsUpdate = true;
    sk.update(ph);
    SL.scale.setScalar(Math.sin(ph * 7) > 0.9 ? 0.7 : 1);
  };
}
