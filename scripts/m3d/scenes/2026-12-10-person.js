// 12/10 오늘의 광고인 찰스 사치 — 1970년대 밤, 벽돌 뒷골목 끝 큰 광고판. 광고판 위에서 대담한 물음표 도안 종이가 두루마리처럼 풀려 내려오고,
// 아래 정장 차림 광고인(뒷모습)이 스케치 판을 들어 올려 비교하며, 지나가던 사람이 광고판을 가리킨다. 바닥 가까이 로우앵글.
export const secs = 3;
export const meta = { place: '1970년대 밤 벽돌 뒷골목 끝 큰 광고판 아래', where: 'outdoor', time: 'night', camera: 'low', floor: 'asphalt', figures: 'crowd-small', motion: ['poster-unroll', 'sketch-raise', 'lamp-flicker', 'point', 'roll-spin'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'night', moon: true, stars: 30 });
  K.floor(scene, { style: 'asphalt' });
  // 양옆 벽돌 벽(골목)
  const brick = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#5a5654'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 16 % 2) * 16; x < w; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } } });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(3, 2);
  [-9, 9].forEach(x => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 11, 26), new THREE.MeshLambertMaterial({ map: brick })); m.position.set(x, 5.5, -6); scene.add(m); });
  // 광고판
  K.box(12, 7, 0.4, 0x222222, 0, 8, -14);
  const panelTex = K.canvasTex(512, 300, (g, w, h) => { g.fillStyle = '#efede6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.arc(170, 110, 60, Math.PI * 1.05, Math.PI * 0.35); g.lineTo(175, 205); g.stroke(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(175, 255, 18, 0, 7); g.fill(); g.lineWidth = 6; g.strokeRect(300, 60, 160, 180); g.beginPath(); g.arc(380, 150, 50, 0, 7); g.stroke(); });
  const panelBase = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 6.4), K.flat(0xd8d6d0)); panelBase.position.set(0, 8, -13.78); scene.add(panelBase);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 6.4), new THREE.MeshLambertMaterial({ map: panelTex })); sheet.position.set(0, 8, -13.75); scene.add(sheet);
  [-4, 4].forEach(x => K.box(0.4, 5, 0.4, 0x222222, x, 2.5, -14));
  // 광고판 조명 셋
  const lamps = [-4, 0, 4].map(x => { K.box(0.1, 0.1, 1.2, 0x333333, x, 11.7, -13.4); const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), K.flat(0xf4f2ea)); b.position.set(x, 11.6, -12.8); scene.add(b); return b; });
  // 광고판 위 말린 종이 두루마리(내려오며 펼쳐짐)
  const roll = K.cyl(0.35, 0.35, 11.6, 0xe8e6df, 0, 0, 0, scene, 12); roll.rotation.z = Math.PI / 2;
  // 광고인(뒷모습) + 스케치 판
  const M = K.person(scene, { x: -1.0, z: -4, coat: 0x2a2a2a, hair: 'short' });
  const board = K.box(1.8, 1.3, 0.06, 0xeceae4, 0, 0, 0, scene);
  const bTex = K.canvasTex(128, 96, (g, w, h) => { g.fillStyle = '#eceae4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 7; g.beginPath(); g.arc(50, 40, 18, Math.PI, Math.PI * 0.3); g.stroke(); });
  const bFace = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.2), new THREE.MeshBasicMaterial({ map: bTex })); board.add(bFace); bFace.position.z = -0.04; bFace.rotation.y = Math.PI;
  // 지나가는 사람(오른쪽 앞, 광고판 가리킴)
  const W = K.person(scene, { x: 4.6, z: -3, rot: 0.6, coat: 0x9a968e, hair: 'long' });
  const L = K.streetLamp(scene, { x: 6.8, z: -6, h: 6 });
  cam.position.set(0.5, 0.7, 7); cam.lookAt(0, 6.2, -10);
  return (t, ph) => {
    // 종이가 위에서 아래로 펼쳐짐(0~0.6), 머문 뒤 끝에서 다시 말려 올라감
    const u = ph / 6.2832; const un = Math.min(1, u / 0.55) * (u < 0.9 ? 1 : 1 - (u - 0.9) / 0.1);
    const k = Math.max(0.02, un); sheet.scale.y = k; sheet.position.y = 11.2 - 3.2 * k;
    roll.position.set(0, 11.2 - 6.4 * k, -13.5); roll.rotation.x = -ph * 3;
    const raise = 0.5 - 0.5 * Math.cos(ph);
    M.pose({ headPitch: -0.35, armL: { fwd: 2.3 + 0.4 * raise, out: 0.15, elbow: 0.3 }, armR: { fwd: 2.3 + 0.4 * raise, out: 0.15, elbow: 0.3 } });
    board.position.set(-1.0, 4.7 + 0.45 * raise, -4.9); board.rotation.x = -0.15;
    const pt = K.win(ph, 0.3, 0.85, 0.1);
    W.pose({ headYaw: -0.3 - 0.4 * pt, headPitch: -0.3 * pt, torsoYaw: -0.3 * pt, armR: { fwd: 0.3 + 2.0 * pt, out: -0.2, point: pt > 0.5 }, armL: { fwd: 0.2, elbow: 1.2 * pt } });
    lamps.forEach((b, i) => { b.scale.setScalar(1 + 0.15 * Math.sin(ph * 6 + i * 2)); });
    L.scale.setScalar(Math.sin(ph * 9) > 0.92 ? 0.6 : 1);
    sk.update(ph);
  };
}
