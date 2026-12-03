// 12/04 오늘의 광고인 올리비에로 토스카니 — 해 질 녘 바닷가 방파제 위 큰 광고판(맞잡은 두 손 그림) 아래, 삼각대 옆 곱슬머리 사진가가 셔터를 누르고 갈매기가 돈다. 로우앵글.
export const secs = 3;
export const meta = { place: '해 질 녘 바닷가 방파제 위 큰 광고판 아래', where: 'outdoor', time: 'sunset', camera: 'low', floor: 'sand', figures: 'solo-side', motion: ['shutter-flash', 'wave-roll', 'gull', 'hair-wind'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const B = (w, h, d, c, x = 0, y = 0, z = 0, p = scene) => K.box(w, h, d, c, x, y, z, p);
  const sk = K.sky(scene, { time: 'sunset', sun: true, clouds: 2 });
  K.floor(scene, { style: 'sand' });
  // 바다
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 60, 40, 10), K.lam(0x8e979c)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.05, -40); scene.add(sea);
  // 방파제
  B(40, 1.2, 4, 0x8a8680, 0, 0.6, -8);
  // 광고판
  const tex = K.canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#ecebe6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a2a'; g.beginPath(); g.ellipse(170, 130, 120, 40, 0, 0, 7); g.fill(); g.fillStyle = '#9a9894'; g.beginPath(); g.ellipse(340, 130, 120, 40, 0, 0, 7); g.fill(); g.fillStyle = '#5a5855'; g.beginPath(); g.arc(256, 128, 46, 0, 7); g.fill(); });
  const bd = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), new THREE.MeshLambertMaterial({ map: tex })); bd.position.set(-2, 7.6, -8.6); scene.add(bd);
  B(12.6, 6.6, 0.4, 0x1c1c1c, -2, 7.6, -8.85); [-6, 2].forEach(x => B(0.4, 5, 0.4, 0x2a2a2a, x, 3.2, -8.8));
  // 사진가 + 삼각대 + 카메라
  const P = K.person(scene, { x: 3.2, z: -1.5, rot: Math.PI / 2 - 0.6, coat: 0x3c3a38, hair: 'long', hairC: 0xe8e6e0 });
  const tri = new THREE.Group(); tri.position.set(1.8, 0, -2.6); scene.add(tri);
  [0, 2.1, 4.2].forEach(a => { const l = K.cyl(0.05, 0.05, 3.4, 0x222222, Math.cos(a) * 0.45, 1.6, Math.sin(a) * 0.45, tri, 6); l.rotation.z = Math.cos(a) * 0.25; l.rotation.x = -Math.sin(a) * 0.25; });
  const camB = B(0.9, 0.6, 0.6, 0x2a2a2a, 0, 3.5, 0, tri); const lens = K.cyl(0.25, 0.25, 0.6, 0x111111, -0.6, 3.5, 0, tri, 12); lens.rotation.z = Math.PI / 2; tri.rotation.y = 0.5;
  const flash = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); flash.position.set(0.1, 4.0, 0); tri.add(flash);
  const gull = K.bird(scene, { cx: -2, cy: 12, cz: -10, rx: 9, rz: 3, s: 1.3 });
  const gull2 = K.bird(scene, { cx: 3, cy: 13.5, cz: -14, rx: 7, rz: 2, s: 1.1 });
  cam.position.set(6, 0.9, 9); cam.lookAt(-0.5, 5.2, -6);
  return (t, p) => {
    const sh = K.win(p, 0.45, 0.55, 0.03);
    flash.material.opacity = sh * 0.9; flash.scale.setScalar(1 + sh * 1.5);
    P.pose({ lean: 0.05 + 0.05 * sh, headYaw: 0.3 + 0.2 * Math.sin(p), headPitch: -0.25, armL: { fwd: 1.5, elbow: 1.4 }, armR: { fwd: 1.4, elbow: 1.2 - 0.3 * sh, point: true }, torsoYaw: 0.1 * Math.sin(p) });
    const pa = sea.geometry.attributes.position; for (let k = 0; k < pa.count; k++) pa.setZ(k, Math.sin(p * 2 + pa.getX(k) * 0.2 + pa.getY(k) * 0.4) * 0.25); pa.needsUpdate = true;
    gull.update(p); gull2.update(p, 2); sk.update(p);
  };
}
