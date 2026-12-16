// 12/17 도안나 트렌드 '소품 하나' — 겨울밤 다락방. 빈 탁자에 촛대 하나만 놓였고 고양이가 불꽃을 올려다본다.
// 불꽃이 일렁이면 벽에 번진 둥근 빛도 같이 숨쉬고, 둥근 창밖으로 눈이 내린다.
export const secs = 3;
export const meta = { place: '겨울밤 다락방 빈 탁자 위 촛대와 고양이', where: 'indoor', time: 'night', camera: 'close', floor: 'wood', figures: 'cat-only', motion: ['flame-flicker', 'halo-breathe', 'cat-look-up', 'tail-swish', 'window-snow'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  scene.background = new THREE.Color(0x57534c);
  const amb = scene.children.find(o => o.isAmbientLight); if (amb) amb.intensity = 0.75;
  const M = (geo, c, x, y, z, p, th = 60) => { const m = new THREE.Mesh(geo, typeof c === 'number' ? K.lam(c) : c); m.position.set(x, y, z); (p || scene).add(th ? K.inked(m, th) : m); return m; };
  // 다락 벽과 비스듬한 지붕
  M(new THREE.PlaneGeometry(40, 24), K.flat(0x6f6a60), 0, 6, -7, scene, 0);
  [[-9.6, 0.62], [9.8, -0.62]].forEach(([x, r]) => { const b = K.box(1, 22, 1, 0x3a342c, x, 6, -6.2, scene); b.rotation.z = -r; });
  K.box(30, 0.7, 0.8, 0x3a342c, 0, 11.6, -6.2, scene);
  // 빛 번짐(벽)
  const halo = [5.6, 4.1, 2.7].map((r, i) => M(new THREE.CircleGeometry(r, 48), K.flat([0x8f897c, 0xb8b09f, 0xe0d8c4][i]), -2.35, 5.75, -6.95 + i * 0.03, scene, 0));
  // 둥근 창 + 눈
  M(new THREE.CircleGeometry(1.75, 40), K.flat(0x22252a), 6.1, 6.9, -6.7, scene, 0); M(new THREE.TorusGeometry(1.8, 0.2, 10, 40), 0x2b2620, 6.1, 6.9, -6.6, scene);
  K.box(0.14, 3.5, 0.14, 0x2b2620, 6.1, 6.9, -6.5, scene); K.box(3.5, 0.14, 0.14, 0x2b2620, 6.1, 6.9, -6.5, scene);
  const fl = []; for (let i = 0; i < 16; i++) { const a = -1.3 + ((i * 7) % 16) / 15 * 2.6; fl.push({ m: M(new THREE.CircleGeometry(0.08, 8), K.flat(0xfafafa), 6.1 + a, 6, -6.64, scene, 0), a, o: (i * 0.37) % 1, h: Math.sqrt(1.6 * 1.6 - a * a) }); }
  // 탁자
  M(new THREE.CylinderGeometry(6.6, 6.6, 0.5, 60), 0x8a7a62, 0, 0, 0, scene, 40); M(new THREE.CylinderGeometry(1, 1.4, 6, 20), 0x4b4235, 0, -3.2, 0, scene, 40);
  [5.2, 3.6].forEach(r => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 4, 60), K.flat(0x5b5040)); t.rotation.x = Math.PI / 2; t.position.y = 0.26; scene.add(t); });
  // 촛대(선반에서 깎은 모양)
  const prof = [[0, 0], [1.3, 0], [1.35, 0.16], [0.7, 0.34], [0.3, 0.5], [0.24, 0.8], [0.5, 1.05], [0.24, 1.3], [0.2, 1.75], [0.42, 1.95], [0.22, 2.15], [0.3, 2.35], [0.85, 2.5], [0.85, 2.65], [0, 2.65]].map(p => new THREE.Vector2(...p));
  const lathe = () => new THREE.LatheGeometry(prof, 36);
  const st = new THREE.Group(); st.position.set(-1.2, 0.25, 0.4); scene.add(st);
  M(lathe(), 0x2f2b26, 0, 0, 0, st, 50); M(new THREE.CylinderGeometry(0.36, 0.38, 2.1, 24), 0xf3ecda, 0, 3.7, 0, st, 40);
  [[0.34, 4.35, 0.5], [-0.3, 4.2, 0.9]].forEach(([x, y, h]) => { M(new THREE.CapsuleGeometry(0.09, h, 4, 8), 0xf3ecda, x, y, 0.2, st, 0); });
  M(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6), 0x111111, 0, 4.88, 0, st, 0);
  const drop = (w, h) => new THREE.LatheGeometry([[0, 0], [0.55, 0.16], [0.95, 0.5], [0.9, 0.95], [0.5, 1.6], [0.16, 2.2], [0, 2.6]].map(([a, b]) => new THREE.Vector2(a * w, b * h)), 20);
  const f1 = M(drop(0.36, 0.55), K.flat(0xffffff), 0, 4.88, 0, st, 0), f2 = M(drop(0.17, 0.3), K.flat(0xb9b09b), 0, 4.95, 0.28, st, 0);
  // 고양이
  const C = 0x4a453e, cat = new THREE.Group(); cat.position.set(3.1, 0.25, 0.7); cat.rotation.y = -0.75; scene.add(cat);
  const bd = M(new THREE.SphereGeometry(1, 24, 18), C, 0, 1.15, 0, cat); bd.scale.set(0.85, 1.2, 0.95); const ch = M(new THREE.SphereGeometry(0.6, 20, 14), 0xe9e2d2, 0, 1.4, 0.55, cat, 0); ch.scale.set(0.8, 1.15, 0.7);
  [-0.35, 0.35].forEach(x => { M(new THREE.CapsuleGeometry(0.19, 1, 6, 12), C, x, 0.68, 0.75, cat); M(new THREE.SphereGeometry(0.24, 14, 10), 0xe9e2d2, x, 0.16, 0.95, cat); });
  const hd = new THREE.Group(); hd.position.set(0, 2.45, 0.35); cat.add(hd);
  const sk = M(new THREE.SphereGeometry(0.74, 26, 20), C, 0, 0.25, 0, hd); sk.scale.set(1.12, 0.95, 0.95);
  [-1, 1].forEach(s => { const e = M(new THREE.ConeGeometry(0.3, 0.62, 4), C, s * 0.46, 0.98, -0.05, hd, 20); e.rotation.z = -s * 0.22; M(new THREE.SphereGeometry(0.17, 16, 12), K.flat(0xfbf7ea), s * 0.29, 0.34, 0.6, hd, 0); M(new THREE.SphereGeometry(0.09, 12, 10), K.flat(0x111111), s * 0.29, 0.38, 0.73, hd, 0); [0, 1].forEach(k => K.line([[s * 0.3, 0.06 - k * 0.1, 0.66], [s * 1.15, 0.12 - k * 0.22, 0.62]], hd)); });
  const mz = M(new THREE.SphereGeometry(0.25, 16, 12), 0xe9e2d2, 0, 0.06, 0.62, hd, 0); mz.scale.set(1.15, 0.75, 0.8); M(new THREE.SphereGeometry(0.08, 10, 8), K.flat(0x111111), 0, 0.17, 0.82, hd, 0);
  const tl = []; let par = new THREE.Group(); par.position.set(0.5, 0.35, -0.75); cat.add(par); for (let i = 0; i < 6; i++) { M(new THREE.CapsuleGeometry(0.17 - i * 0.012, 0.42, 5, 10), C, 0, 0.26, 0, par, 0); tl.push(par); const n = new THREE.Group(); n.position.y = 0.5; par.add(n); par = n; }
  cam.position.set(0.9, 4.6, 12.4); cam.lookAt(0.9, 3.2, 0);
  return (t, ph) => {
    const w = 0.6 * Math.sin(ph) + 0.3 * Math.sin(ph * 3 + 1);
    f1.rotation.z = 0.16 * w; f1.scale.set(1 + 0.06 * Math.sin(ph * 5), 1 + 0.16 * Math.sin(ph * 4), 1); f2.rotation.z = 0.2 * w; f2.scale.y = 1 + 0.2 * Math.sin(ph * 4 + 0.6);
    halo.forEach((h, i) => h.scale.setScalar(1 + 0.022 * Math.sin(ph * 3 + i * 0.4)));
    const up = K.win(ph, 0.15, 0.7, 0.14); hd.rotation.x = -0.05 - 0.34 * up; hd.rotation.z = 0.16 * up; hd.rotation.y = -0.18 + 0.1 * Math.sin(ph); bd.scale.y = 1.2 + 0.02 * Math.sin(ph * 2);
    tl.forEach((g, i) => { g.rotation.z = (i ? -0.16 : -1.15) + (0.1 + i * 0.05) * Math.sin(ph - i * 0.5); });
    fl.forEach(({ m, a, o, h }) => { const u = (o + ph / 6.2832) % 1; m.position.y = 6.9 + h - u * 2 * h; m.position.x = 6.1 + a * 0.95 + 0.08 * Math.sin(ph * 2 + o * 9); });
  };
}
