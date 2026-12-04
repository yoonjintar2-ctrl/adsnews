// 12/05 도안나 트렌드 「명품도 메신저 이모티콘으로 연말 인사」(브랜드 이모티콘) — 흐린 아침 공원 벤치, 클로즈업.
// 화면 가득 휴대폰을 든 두 손. 화면 속 말풍선 옆에서 지어낸 동그란 캐릭터 스티커(리본 달린 방울)가 통통 튀고, 엄지가 톡 누르면 하트가 퐁. 뒤로 낙엽이 떨어지고 비둘기가 고개를 까딱.
export const secs = 3;
export const meta = { place: '흐린 아침 공원 벤치 휴대폰 든 두 손', where: 'outdoor', time: 'overcast', camera: 'close', floor: 'grass', figures: 'hands-only', motion: ['sticker-bounce', 'thumb-tap', 'leaves', 'pigeon-nod'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sk = K.sky(scene, { time: 'overcast', clouds: 2 });
  K.floor(scene, { style: 'grass' });
  K.bench(scene, { x: 0, z: -1.2 });
  const t1 = K.tree(scene, { x: -9, z: -12, h: 9, kind: 'bare', s: 1.3 }); const t2 = K.tree(scene, { x: 7, z: -16, h: 8, kind: 'round' });
  K.streetLamp(scene, { x: 4.5, z: -6, h: 5 });
  const lv = K.weather(scene, { kind: 'leaves', n: 50, box: [16, 9, 6], z0: -5 });
  // 비둘기
  const pg = new THREE.Group(); pg.position.set(-2.6, 0, -2.6); pg.rotation.y = 0.7; scene.add(pg);
  const pb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), K.lam(0x77767a)), 40); pb.scale.set(1.3, 0.85, 0.85); pb.position.y = 0.45; pg.add(pb);
  const ph_ = new THREE.Group(); ph_.position.set(0.38, 0.72, 0); pg.add(ph_); const pH = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), K.lam(0x55545a)), 40); ph_.add(pH);
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 5), K.lam(0x333333)); bk.rotation.z = -Math.PI / 2; bk.position.set(0.2, -0.02, 0); ph_.add(bk);
  // 휴대폰 + 손
  const ph = new THREE.Group(); ph.position.set(0, 1.9, 1.4); ph.rotation.x = -0.35; scene.add(ph);
  K.box(1.5, 3.0, 0.14, 0x1a1a1a, 0, 0, 0, ph);
  const SW = 256, SH = 512; const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.8), new THREE.MeshBasicMaterial({ map: tex })); scr.position.z = 0.075; ph.add(scr);
  const draw = (b, tap, heart) => {
    g.fillStyle = '#e9e8e3'; g.fillRect(0, 0, SW, SH);
    g.fillStyle = '#cfcdc7'; g.fillRect(0, 0, SW, 40);
    // 말풍선(글자 대신 줄)
    const bub = (x, y, w, h, dark) => { g.fillStyle = dark ? '#555' : '#fff'; g.beginPath(); g.roundRect(x, y, w, h, 14); g.fill(); g.fillStyle = dark ? '#ddd' : '#999'; for (let i = 0; i < Math.floor(h / 18); i++) g.fillRect(x + 12, y + 12 + i * 16, w - 30 - i * 14, 6); };
    bub(16, 60, 150, 52, false); bub(90, 128, 150, 36, true); bub(16, 180, 120, 36, false);
    // 스티커 캐릭터(지어낸 방울 캐릭터 + 리본)
    const cx = 170, cy = 330 - b * 46, sq = 1 + 0.12 * (1 - b);
    g.save(); g.translate(cx, cy); g.scale(1 / sq, sq);
    g.fillStyle = '#f6f5f0'; g.strokeStyle = '#222'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 52, 46, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#222'; g.beginPath(); g.arc(-17, -6, 6, 0, 7); g.arc(17, -6, 6, 0, 7); g.fill();
    g.beginPath(); g.arc(0, 10, 12, 0.2, Math.PI - 0.2); g.stroke();
    g.fillStyle = '#444'; g.beginPath(); g.moveTo(0, -46); g.lineTo(-24, -64); g.lineTo(-24, -36); g.closePath(); g.moveTo(0, -46); g.lineTo(24, -64); g.lineTo(24, -36); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(cx, 384, 40 * (0.7 + 0.3 * (1 - b)), 7, 0, 0, 7); g.fill();
    if (heart > 0) { g.save(); g.translate(70, 300 - heart * 40); g.scale(0.6 + heart * 0.6, 0.6 + heart * 0.6); g.globalAlpha = 1 - heart * 0.6; g.fillStyle = '#222'; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -8, -12, -28, 0, -12); g.bezierCurveTo(12, -28, 26, -8, 0, 10); g.fill(); g.restore(); }
    g.fillStyle = '#d6d4ce'; g.fillRect(0, SH - 70, SW, 70); g.fillStyle = tap ? '#888' : '#fff'; g.beginPath(); g.roundRect(14, SH - 56, SW - 80, 40, 18); g.fill();
    tex.needsUpdate = true; };
  // 두 손(소매 + 손 + 엄지)
  const hands = [-1, 1].map(sd => { const hg = new THREE.Group(); hg.position.set(sd * 0.85, -0.9, 0.05); ph.add(hg);
    const sl = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 1.1, 4, 10), K.lam(0x5a5856)), 30); sl.rotation.z = sd * 0.25; sl.rotation.x = 0.5; sl.position.set(sd * 0.25, -1.0, 0.35); hg.add(sl);
    const palm = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), K.lam(0xc4c0b8)), 50); palm.scale.set(0.7, 1.1, 0.6); palm.position.set(sd * 0.05, 0.1, -0.12); hg.add(palm);
    const thp = new THREE.Group(); thp.position.set(-sd * 0.05, 0.2, 0.15); hg.add(thp);
    const th = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.42, 3, 8), K.lam(0xc4c0b8)), 50); th.position.y = 0.25; thp.add(th); thp.rotation.z = -sd * 0.6;
    return { hg, thp, sd }; });
  cam.position.set(0.8, 3.4, 6.6); cam.lookAt(-0.2, 1.7, 0);
  return (t, p) => {
    const b = Math.abs(Math.sin(p * 2));
    const tp = K.win(p, 0.55, 0.65, 0.03), hr = K.win(p, 0.6, 0.95, 0.05);
    const u = ((p / 6.2832) % 1); const heart = u > 0.6 && u < 0.95 ? (u - 0.6) / 0.35 : 0;
    draw(b, tp > 0.5, heart);
    hands[1].thp.rotation.z = -0.6 + 0.5 * K.win(p, 0.45, 0.7, 0.06); hands[1].thp.rotation.x = -0.4 * tp;
    ph.rotation.z = 0.02 * Math.sin(p);
    ph_.rotation.z = -0.4 * Math.max(0, Math.sin(p * 3)); ph_.position.x = 0.38 + 0.06 * Math.sin(p * 3);
    lv.update(p); t1.update(p, 0.03); t2.update(p, 0.04, 1); sk.update(p);
  };
}
