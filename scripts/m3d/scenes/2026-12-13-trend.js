// 12/13 트렌드 '최애 도시락' — 밤 편의점 창가 바 테이블을 바로 위에서 내려다본다. 사람은 손만 나온다.
// 한 손이 사진이 큰 도시락 뚜껑을 들어 기울이고, 다른 손의 휴대폰이 그 뚜껑을 찍으며 플래시가 번쩍, 밥에서 김이 오르고, 젓가락이 살짝 구른다.
export const secs = 3;
export const meta = { place: '밤 편의점 창가 바 테이블 위 도시락', where: 'indoor', time: 'night', camera: 'top', floor: 'wood', figures: 'hands-only', motion: ['lid-tilt', 'phone-flash', 'steam-rise', 'chopstick-roll'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x2a2a2a);
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.7;
  // 테이블 상판(나뭇결)
  const tt = K.canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#9c9282'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,30,20,.28)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.beginPath(); g.moveTo(0, i * 20 + 6); g.bezierCurveTo(w * .3, i * 20 + 14, w * .6, i * 20 - 4, w, i * 20 + 8); g.stroke(); } });
  const top = new THREE.Mesh(new THREE.PlaneGeometry(26, 18), K.lam(0xffffff, { map: tt })); top.rotation.x = -Math.PI / 2; scene.add(top);
  // 창틀 그림자 띠(위쪽 가장자리)
  K.box(26, 0.3, 1.2, 0x1e1e1e, 0, 0.15, -8.4, scene);
  // 도시락 본체(칸 나눔)
  const base = new THREE.Group(); base.position.set(-3.2, 0, 1.8); scene.add(base);
  K.box(5.4, 0.7, 3.8, 0xe9e7e0, 0, 0.35, 0, base);
  const rice = K.box(2.6, 0.2, 3.2, 0xf6f5f0, -1.2, 0.72, 0, base);
  [[1.3, -0.8, 0x6b625a], [1.3, 0.8, 0x8a8178]].forEach(([x, z, c]) => K.box(2.0, 0.25, 1.4, c, x, 0.72, z, base));
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), K.lam(0xffffff)); r.position.set(-1.8 + (i % 3) * 0.6, 0.85, -0.8 + Math.floor(i / 3) * 1.2); base.add(r); }
  // 김(작은 구슬이 위로)
  const steam = []; for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf0f0ea, transparent: true, opacity: 0.45 })); scene.add(s); steam.push([s, i / 10, (i % 3 - 1) * 0.6]); }
  // 젓가락
  const chop = new THREE.Group(); chop.position.set(-3.2, 0.12, 5.0); scene.add(chop);
  [-0.12, 0.12].forEach(z => { const c = K.cyl(0.06, 0.06, 5, 0x5a5048, 0, 0, z, chop, 6); c.rotation.z = Math.PI / 2; });
  // 뚜껑: 사진 칸(실루엣, 얼굴 없음) + 하트 + 줄
  const lidTex = K.canvasTex(512, 360, (g, w, h) => { g.fillStyle = '#f1efe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9d6cd'; g.fillRect(22, 22, 280, 316);
    g.strokeStyle = '#8c8880'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7; g.beginPath(); g.moveTo(162, 180); g.lineTo(162 + Math.cos(a) * 260, 180 + Math.sin(a) * 260); g.stroke(); }
    g.fillStyle = '#1c1c1c'; g.beginPath(); g.arc(162, 140, 58, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(50, 338); g.quadraticCurveTo(70, 220, 162, 214); g.quadraticCurveTo(254, 220, 274, 338); g.fill();
    g.fillStyle = '#f1efe8'; g.fillRect(0, 0, 22, h); g.fillRect(302, 0, 210, h);
    g.strokeStyle = '#1c1c1c'; g.lineWidth = 6; g.strokeRect(22, 22, 280, 316);
    g.fillStyle = '#3a3a3a'; g.beginPath(); g.moveTo(400, 120); g.bezierCurveTo(330, 60, 330, 150, 400, 175); g.bezierCurveTo(470, 150, 470, 60, 400, 120); g.fill();
    g.fillStyle = '#444'; [220, 250, 280].forEach((y, i) => g.fillRect(330, y, 140 - i * 20, 12)); g.fillRect(330, 305, 150, 24); });
  const lidG = new THREE.Group(); lidG.position.set(2.6, 1.2, 0.6); scene.add(lidG);
  const lid = K.box(5.6, 0.18, 3.9, new THREE.MeshLambertMaterial({ color: 0xffffff }), 0, 0, 0, lidG);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.8), new THREE.MeshLambertMaterial({ map: lidTex })); face.rotation.x = -Math.PI / 2; face.position.y = 0.1; lidG.add(face);
  // 손(팔뚝+손등+손가락) 만들기
  const hand = (sleeve) => { const g = new THREE.Group(); scene.add(g);
    const arm = K.cyl(0.55, 0.6, 7, sleeve, 0, 0, 3.5, g, 12); arm.rotation.x = Math.PI / 2;
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 10), K.lam(0xc9c4bc)); palm.scale.set(1, 0.45, 1.2); g.add(K.inked(palm, 40));
    for (let i = 0; i < 4; i++) { const f = K.cyl(0.13, 0.12, 0.8, 0xc9c4bc, -0.4 + i * 0.27, 0, -0.95, g, 8); f.rotation.x = Math.PI / 2; }
    const th = K.cyl(0.14, 0.13, 0.7, 0xc9c4bc, 0.7, 0, -0.3, g, 8); th.rotation.set(Math.PI / 2, 0, -0.8);
    return g; };
  const hL = hand(0x4a4a48); hL.position.set(1.2, 1.0, 3.4); hL.rotation.y = 0.5;
  const hR = hand(0x6e6c68); hR.position.set(5.6, 3.2, 3.6); hR.rotation.y = -0.6;
  // 휴대폰(손 위, 화면이 아래로 → 위에서는 뒷면과 카메라가 보인다)
  const ph1 = new THREE.Group(); hR.add(ph1); ph1.position.set(0, 0.45, -0.6);
  K.box(1.9, 0.18, 3.6, 0x1b1b1b, 0, 0, 0, ph1);
  K.cyl(0.32, 0.32, 0.1, 0x444444, -0.5, 0.12, -1.3, ph1, 16);
  const flash = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), K.flat(0x777777)); flash.rotation.x = -Math.PI / 2; flash.position.set(0.15, 0.13, -1.35); ph1.add(flash);
  const burst = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); burst.rotation.x = -Math.PI / 2; burst.position.set(0.15, 0.16, -1.35); ph1.add(burst);
  cam.position.set(1.2, 12.5, 1.61); cam.up.set(0, 0, -1); cam.lookAt(1.2, 0, 1.6);
  return (t, ph) => {
    const tilt = 0.22 + 0.12 * Math.sin(ph);
    lidG.rotation.x = -tilt; lidG.rotation.z = 0.06 * Math.sin(ph * 2);
    lidG.position.y = 1.4 + 0.15 * Math.sin(ph);
    hL.position.y = 1.0 + 0.15 * Math.sin(ph); hL.rotation.x = -tilt * 0.6;
    const f = K.win(ph, 0.55, 0.62, 0.02);
    flash.material.color.setScalar(0.45 + 0.55 * f); burst.material.opacity = 0.75 * f; burst.scale.setScalar(0.6 + 0.8 * f);
    hR.position.y = 3.2 + 0.08 * Math.sin(ph * 2);
    const u = ph / (Math.PI * 2);
    steam.forEach(([s, o, dx]) => { const k = (u + o) % 1; s.position.set(-4.4 + dx + Math.sin((k + o) * 6.28) * 0.3, 1 + k * 6, 1.8 - k * 0.5); s.material.opacity = 0.45 * (1 - k); s.scale.setScalar(0.6 + k); });
    chop.position.x = -3.2 + 0.12 * Math.sin(ph); chop.rotation.y = 0.04 * Math.sin(ph);
  };
}
