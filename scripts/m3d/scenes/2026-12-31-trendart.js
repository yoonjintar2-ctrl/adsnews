// 12/31 금로동 트렌드 노트 '얼리 새해 — 11월에 이미 시작된 2027년' 그림
// 늦가을 맑은 낮, 낙엽 지는 공원 벤치를 가까이 잡는다. 한 사람이 무릎 위 새 다이어리를 펼쳐 첫 장을 적고,
// 바람에 다이어리 장이 넘어갔다 돌아오며, 옆에 놓인 작은 탁상 달력이 한 장씩 넘겨진다. 낙엽이 흩날린다.
export const secs = 3;
export const meta = { place: '늦가을 낮 공원 벤치 위 새 다이어리와 탁상 달력', where: 'outdoor', time: 'day', camera: 'close', floor: 'grass', figures: 'solo-seated', motion: ['leaves', 'page-flip', 'pen-write', 'calendar-flip', 'head-tilt'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day', clouds: 2 });
  K.floor(scene, { style: 'grass' });
  const leaves = K.weather(scene, { kind: 'leaves', n: 60, box: [12, 7, 6], z0: -1 });
  const T1 = K.tree(scene, { x: -4.5, z: -5, h: 7, kind: 'bare' });
  const T2 = K.tree(scene, { x: 5, z: -7, h: 6, kind: 'round' });
  K.bench(scene, { x: 0, z: 0, rot: Math.PI });
  // 사람: 벤치 왼쪽에 앉음(정면 약간 옆)
  const P = K.person(scene, { x: -0.5, z: 0.05, rot: Math.PI + 0.3, coat: 0x6f6b64, hair: 'long', hairC: 0x2a2a2a, scale: 0.9 });
  for (let i = 0; i < 4; i++) P.root.children[i].visible = false; // 선 다리 대신 앉은 다리
  const shins = [0, 1].map(() => K.box(0.3, 0.95, 0.3, 0x2c2c2c, 0, 0, 0, scene));
  // 앉은 다리: 허벅지 앞으로(간단히 박스)
  const thighs = [-0.2, 0.2].map(sx => K.box(0.32, 0.3, 0.9, 0x2c2c2c, 0, 0, 0, scene));
  // 다이어리: 무릎 위, 펼친 두 장 + 넘어가는 한 장
  const diary = new THREE.Group(); scene.add(diary);
  K.box(1.1, 0.06, 0.75, 0x2a2826, 0, 0, 0, diary);
  const pageMat = new THREE.MeshLambertMaterial({ color: 0xf4f3ee, side: THREE.DoubleSide });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.7), pageMat); pl.rotation.x = -Math.PI / 2; pl.position.set(-0.27, 0.04, 0); diary.add(pl);
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.7), pageMat); pr.rotation.x = -Math.PI / 2; pr.position.set(0.27, 0.04, 0); diary.add(pr);
  for (let i = 0; i < 5; i++) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.015), K.flat(0x9a9892)); ln.rotation.x = -Math.PI / 2; ln.position.set(0.27, 0.045, -0.25 + i * 0.12); diary.add(ln); }
  const flipG = new THREE.Group(); flipG.position.set(0, 0.05, 0); diary.add(flipG);
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.7), pageMat); fp.rotation.x = -Math.PI / 2; fp.position.set(0.26, 0, 0); flipG.add(fp); K.inked(fp, 10);
  const pen = K.cyl(0.025, 0.025, 0.42, 0x111111, 0, 0, 0, scene, 6);
  // 탁상 달력(벤치 오른쪽)
  const cal = new THREE.Group(); cal.position.set(0.8, 0.98, 0.0); cal.rotation.y = 0.5; scene.add(cal);
  const st = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.55, 3, 1, true), K.lam(0x4a4743)); st.position.y = 0.27; st.rotation.y = Math.PI / 6; cal.add(st);
  const sheets = [];
  for (let i = 0; i < 3; i++) { const sg = new THREE.Group(); sg.position.set(0, 0.55, 0.08); cal.add(sg);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.48), new THREE.MeshLambertMaterial({ color: [0xf4f3ee, 0xe6e4dc, 0xd8d6ce][i], side: THREE.DoubleSide })); sh.position.y = -0.24; sh.position.z = 0.01 * (3 - i); sg.add(sh); K.inked(sh, 10);
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.06), K.flat(0x1a1a1a)); grid.position.set(0, -0.1, 0.012 + 0.01 * (3 - i)); sg.add(grid);
    sheets.push(sg); }
  cam.fov = 40; K.shot(cam, 'close', [0, 1.4, 0], 10); cam.position.set(2.3, 2.9, 5.0); cam.lookAt(-0.1, 1.65, 0.2); cam.updateProjectionMatrix();
  return (t, ph) => {
    leaves.update(ph); T1.update(ph, 0.04); T2.update(ph, 0.04, 1);
    const write = 1 - K.win(ph, 0.55, 0.9, 0.08);
    P.pose({ bob: -0.85, lean: -0.25, headPitch: -0.45 * write + 0.05, headTilt: 0.15 * Math.sin(ph), headYaw: 0.6 * (1 - write),
      armL: { fwd: 0.35, out: -0.05, elbow: 1.1 }, armR: { fwd: 0.35 + 0.08 * Math.sin(ph * 12) * write, out: -0.05, elbow: 1.0 } });
    const th = Math.PI + 0.3, fx = Math.sin(0.3), fz = Math.cos(0.3), px = -0.5, pz = 0.05, sxx = Math.cos(0.3), szz = -Math.sin(0.3);
    thighs.forEach((m, i) => { const sd = i ? 0.2 : -0.2; m.position.set(px + sxx * sd + fx * 0.45, 1.0, pz + szz * sd + fz * 0.45); m.rotation.y = th; });
    shins.forEach((m, i) => { const sd = i ? 0.2 : -0.2; m.position.set(px + sxx * sd + fx * 0.88, 0.5, pz + szz * sd + fz * 0.88); m.rotation.y = th; });
    diary.position.set(px + fx * 0.75, 1.22, pz + fz * 0.75); diary.rotation.set(0, th + Math.PI, 0);
    // 바람에 한 장이 넘어갔다 돌아옴
    flipG.rotation.z = Math.PI * 0.92 * K.win(ph, 0.6, 0.85, 0.08);
    pen.position.set(diary.position.x - 0.1 + 0.05 * Math.sin(ph * 12) * write, 1.42, diary.position.z + 0.1); pen.rotation.set(0.6, 0, -0.5);
    sheets.forEach((s, i) => { s.rotation.x = -Math.PI * 0.95 * K.win(ph, 0.1 + i * 0.25, 0.93, 0.06); });
  };
}
