// 12/31 오늘의 광고인 톰 버렐 — '흑인은 피부색만 다른 백인이 아니다'. 소비자의 일상·말투에서 출발한 광고.
// 1970년대풍 동네 이발소 안, 메모장을 든 카피라이터(뒷모습)의 어깨 너머로 이발사와 의자에 앉은 손님이
// 웃으며 이야기를 나눈다. 이발사 가위가 움직이고, 손님은 손짓하며 고개를 끄덕이고, 창밖 이발소 기둥이 돈다.
export const secs = 3;
export const meta = { place: '1970년대풍 동네 이발소 의자와 큰 거울 앞', where: 'indoor', time: 'day', camera: 'ots', floor: 'wood', figures: 'barber-customer-plus-back', motion: ['scissors-snip', 'customer-gesture-nod', 'barber-pole-spin', 'pen-write', 'fan-spin'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day' });
  const R = K.room(scene, { w: 16, d: 12, h: 7, wall: 'stripe', wallColor: '#b9b4aa', floorStyle: 'wood', windowAt: [-5, 3.6, 3.2, 2.6], curtain: false });
  // 큰 거울(뒤 벽)과 선반
  const mirror = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 2.4), K.flat(0xdcdcd6)); mirror.position.set(1.2, 3.6, -5.9); scene.add(mirror);
  K.box(5.9, 2.8, 0.1, 0x3a3631, 1.2, 3.6, -5.97, scene);
  K.box(5.8, 0.12, 0.6, 0x5a5249, 1.2, 2.2, -5.6, scene);
  [[-0.8, 0x8a857c], [-0.3, 0xc9c5bc], [2.4, 0x6f6a62], [3.0, 0xdedbd2]].forEach(([x, c]) => K.cyl(0.13, 0.13, 0.5, c, 1.2 + x, 2.52, -5.55, scene, 10));
  // 이발소 기둥(창 밖 기둥 대신 창 옆 벽)
  const poleTex = K.canvasTex(64, 256, (g, w, h) => { g.fillStyle = '#f2f1ec'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a28'; for (let i = -4; i < 12; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32 - 40); g.lineTo(w, i * 32 - 24); g.lineTo(0, i * 32 + 16); g.fill(); } });
  poleTex.wrapT = THREE.RepeatWrapping;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.8, 18), new THREE.MeshLambertMaterial({ map: poleTex })); pole.position.set(-2.6, 3.6, -5.6); scene.add(pole);
  K.cyl(0.34, 0.34, 0.2, 0x333333, -2.6, 4.6, -5.6, scene, 14); K.cyl(0.34, 0.34, 0.2, 0x333333, -2.6, 2.6, -5.6, scene, 14);
  // 이발 의자
  const chair = new THREE.Group(); chair.position.set(1.2, 0, -3.2); scene.add(chair);
  K.cyl(0.6, 0.8, 0.3, 0x2a2a2a, 0, 0.15, 0, chair, 16); K.cyl(0.15, 0.15, 0.9, 0x555555, 0, 0.7, 0, chair, 8);
  K.box(1.6, 0.35, 1.4, 0x4a4743, 0, 1.25, 0, chair); K.box(1.6, 1.6, 0.25, 0x4a4743, 0, 2.1, 0.62, chair);
  [-0.85, 0.85].forEach(x => K.box(0.2, 0.15, 1.3, 0x777470, x, 1.75, 0, chair));
  // 손님: 의자에 앉아 정면(거울 쪽)을 보고 앉음, 이발 가운
  const C = K.person(scene, { x: 1.2, z: -3.1, rot: 0, coat: 0xe4e2dc, pants: 0x2c2c2c, skin: 0x6f5e52, hairC: 0x1a1a1a, scale: 0.95 });
  C.root.position.y = -0.55;
  const cape = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.9, 18, 1, true), new THREE.MeshLambertMaterial({ color: 0xeeeeea, side: THREE.DoubleSide })); cape.position.set(1.2, 2.2, -3.0); scene.add(cape); K.inked(cape, 30);
  // 이발사: 손님 옆에 서서 가위
  const B = K.person(scene, { x: -0.6, z: -2.7, rot: -Math.PI / 2 + 0.6, coat: 0xf0efe9, pants: 0x3a3a3a, skin: 0x5e4f45, hair: 'short', scale: 1.02 });
  const sc = new THREE.Group(); scene.add(sc);
  const bl1 = K.box(0.05, 0.02, 0.45, 0x222222, 0, 0, -0.2, sc), bl2 = K.box(0.05, 0.02, 0.45, 0x222222, 0, 0, -0.2, sc);
  // 천장 선풍기(돌기만)
  const fan = new THREE.Group(); fan.position.set(-1.5, 6.7, -2); scene.add(fan);
  K.cyl(0.05, 0.05, 0.5, 0x333333, 0, 0.25, 0, fan, 6); for (let i = 0; i < 4; i++) { const b = K.box(1.5, 0.04, 0.3, 0x5a5249, 0.75, 0, 0, null); const p = new THREE.Group(); p.rotation.y = i * Math.PI / 2; p.add(b); fan.add(p); }
  // 카피라이터: 앞쪽 뒷모습(어깨 너머 구도), 메모장
  const W = K.person(scene, { x: 4.3, z: 2.4, rot: 0.55, coat: 0x55524d, pants: 0x2a2a2a, skin: 0x7a6658, hair: 'short', scale: 1.05 });
  const pad = K.box(0.55, 0.06, 0.75, 0xf2f1ec, 0, 0, 0, scene);
  const pen = K.cyl(0.03, 0.03, 0.4, 0x111111, 0, 0, 0, scene, 6);
  cam.fov = 46; cam.position.set(5.2, 4.9, 8.6); cam.lookAt(0.9, 2.7, -3.0); cam.updateProjectionMatrix();
  return (t, ph) => {
    const s = Math.sin(ph), s2 = Math.sin(ph * 2);
    poleTex.offset.y = (ph / (Math.PI * 2)) * 0.5;
    fan.rotation.y = ph * 2;
    // 손님: 손짓하며 이야기, 웃으며 고개 끄덕
    const talk = K.win(ph, 0.1, 0.55, 0.1);
    C.pose({ headYaw: 0.7 * talk, headPitch: -0.1 + 0.12 * Math.max(0, Math.sin(ph * 6)) * talk, armR: { fwd: 0.6 + 0.9 * talk, out: 0.2, elbow: 1.2 + 0.4 * s2 }, armL: { fwd: 0.4, elbow: 1.2 } });
    // 이발사: 가위질하다가 웃으며 고개를 돌려 맞장구
    const laugh = K.win(ph, 0.55, 0.95, 0.1);
    B.pose({ headYaw: 0.3 - 0.6 * laugh, headPitch: 0.15 - 0.2 * laugh, lean: 0.12 * (1 - laugh), torsoYaw: -0.2 * laugh,
      armR: { fwd: 1.6 - 0.4 * laugh, out: 0.15, elbow: 1.0 + 0.2 * Math.sin(ph * 10) }, armL: { fwd: 1.2, out: 0.1, elbow: 1.5 } });
    sc.position.set(0.25, 3.15 - 0.3 * laugh, -2.75); sc.rotation.set(0.2, -0.5, 0);
    const o = 0.25 * (0.5 + 0.5 * Math.sin(ph * 10)) * (1 - laugh); bl1.rotation.y = o; bl2.rotation.y = -o;
    // 카피라이터: 메모장에 받아 적다가 고개를 들어 본다
    const look = K.win(ph, 0.3, 0.7, 0.12);
    W.pose({ headYaw: 0.15, headPitch: 0.35 - 0.4 * look, armL: { fwd: 1.2, out: 0.0, elbow: 1.3 }, armR: { fwd: 1.0, out: 0.05, elbow: 1.5 } });
    pad.position.set(3.85, 2.95, 1.6); pad.rotation.set(-0.5, 0.55, 0);
    pen.position.set(4.2 + 0.06 * Math.sin(ph * 12) * (1 - look), 3.05, 1.6); pen.rotation.set(0.9, 0, 0.4);
  };
}
