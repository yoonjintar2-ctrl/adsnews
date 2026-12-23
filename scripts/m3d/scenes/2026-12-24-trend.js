// 12/24 도안나 트렌드 「광고 캐릭터를 '찾으러' 나가는 연말」(캐릭터 찾기)
// 맑은 낮 기차역 앞 광장, 시계탑 기둥 뒤에서 커다란 동그란 캐릭터(가상의 눈사람형, 실제 캐릭터 아님)가 빼꼼 나왔다 숨는다.
// 광장의 사람들 가운데 둘은 손가락으로 가리키고, 하나는 휴대폰을 들어 올린다. 깃발이 펄럭이고 비둘기가 한 바퀴 돈다.
export const secs = 3;
export const meta = { place: '맑은 낮 기차역 앞 광장 시계탑 기둥', where: 'outdoor', time: 'day', camera: 'wide', floor: 'plain', figures: 'crowd-pointing', motion: ['mascot-peek', 'kids-point', 'phone-raise', 'flag-wave', 'bird-circle'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'day', sun: true, clouds: 2 });
  K.floor(scene, { style: 'plain', color: '#c4c1b8', size: 160 });
  for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(3 + i * 2.2, 3.08 + i * 2.2, 64), K.flat(0x9d9a92)); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, -6); scene.add(r); }
  // 역사(지붕 박공 + 큰 반원 창, 글자 없음)
  const stn = new THREE.Group(); stn.position.set(0, 0, -26); scene.add(stn);
  K.box(40, 9, 4, 0x6a665f, 0, 4.5, 0, stn);
  K.box(42, 0.8, 5, 0x6e6a63, 0, 9.3, 0, stn); K.box(14, 3, 3, 0x8a857c, 0, 11, 0, stn);
  const arc = K.cyl(5, 5, 0.3, 0xe2dfd6, 0, 6, 2.1, stn, 32); arc.rotation.x = Math.PI / 2;
  [-12, -6, 6, 12].forEach(x => K.box(3, 4.5, 0.3, 0xe2dfd6, x, 3.5, 2.1, stn));
  // 시계탑 기둥(광장 가운데 오른쪽)
  const tw = new THREE.Group(); tw.position.set(3.5, 0, -6); scene.add(tw);
  K.box(2.4, 9, 2.4, 0x8d887f, 0, 4.5, 0, tw); K.box(3.0, 0.5, 3.0, 0x6a665f, 0, 9.2, 0, tw);
  const cf = K.cyl(1.0, 1.0, 0.12, 0xf2f0e8, 0, 7.6, 1.26, tw, 24); cf.rotation.x = Math.PI / 2;
  const hand = new THREE.Group(); hand.position.set(0, 7.6, 1.36); tw.add(hand); K.box(0.07, 0.8, 0.04, 0x111111, 0, 0.36, 0, hand);
  // 캐릭터: 몸통 큰 공 + 머리 공 + 작은 귀 + 배에 별 — 기둥 오른쪽 뒤에서 옆으로 빼꼼
  const mas = new THREE.Group(); scene.add(mas);
  const bodyM = K.lam(0xdedad2);
  const mb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.7, 24, 18), bodyM), 40); mb.position.y = 1.7; mas.add(mb);
  const mh = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 18), bodyM), 40); mh.position.y = 4.1; mas.add(mh);
  [-1, 1].forEach(s => { const e = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), bodyM), 40); e.position.set(s * 0.8, 5.0, 0); mas.add(e);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), K.flat(0x111111)); eye.position.set(s * 0.38, 4.25, 1.05); mas.add(eye); });
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.25 : 0.6, a = i / 10 * Math.PI * 2 - Math.PI / 2; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const sm = new THREE.Mesh(new THREE.ShapeGeometry(star), K.flat(0x333333)); sm.position.set(0, 1.9, 1.72); mas.add(sm);
  const wave = new THREE.Group(); wave.position.set(-1.4, 2.4, 0.2); mas.add(wave); K.cyl(0.3, 0.3, 1.4, 0xdedad2, 0, 0.6, 0, wave, 12);
  // 깃대와 깃발
  const pole = K.cyl(0.08, 0.08, 9, 0x444444, -10, 4.5, -10, scene, 8);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.8, 10, 3), K.lam(0x777370, { side: THREE.DoubleSide })); flag.position.set(-8.5, 8, -10); scene.add(flag);
  const fb = flag.geometry.attributes.position.array.slice();
  // 광장 사람들
  const P1 = K.person(scene, { x: -3.2, z: 1.2, rot: -0.35, coat: 0x5a5a5a, hair: 'cap', scale: 0.75 });
  const P2 = K.person(scene, { x: -1.0, z: 2.4, rot: -0.5, coat: 0xa09b93, hair: 'long', scale: 0.9 });
  const P3 = K.person(scene, { x: 1.4, z: 3.6, rot: -0.2, coat: 0x3c3c3c, hair: 'short', backpack: true });
  const P4 = K.person(scene, { x: -6.5, z: -2, rot: 0.6, coat: 0x8a857e, hair: 'bun' });
  const phone = K.box(0.45, 0.8, 0.06, 0x1a1a1a, 0, -1.05, -0.1, null);
  const bird = K.bird(scene, { cx: 0, cy: 13, cz: -14, rx: 12, rz: 3, s: 0.8 });
  cam.position.set(-1.0, 3.6, 17); cam.lookAt(1.2, 3.6, -5); cam.fov = 48; cam.updateProjectionMatrix();
  return (t, ph) => {
    const peek = K.win(ph, 0.08, 0.76, 0.11);
    mas.position.set(4.0 + 3.0 * peek, 0, -6.6); mas.rotation.z = -0.18 * peek; mas.rotation.y = -0.2;
    wave.rotation.z = -0.4 - 1.6 * peek * (0.6 + 0.4 * Math.sin(ph * 6));
    hand.rotation.z = -ph;
    const pt = K.win(ph, 0.22, 0.83, 0.05);
    P1.pose({ headYaw: -0.4, headPitch: -0.2, bob: 0.15 * Math.abs(Math.sin(ph * 6)) * pt, armR: { fwd: 1.9 * pt + 0.2, out: -0.1, point: true }, armL: { fwd: 0.2 } });
    P2.pose({ headYaw: -0.1 - 0.9 * K.win(ph, 0.40, 0.67, 0.03), torsoYaw: -0.1, armL: { fwd: 1.6 * pt, out: 0.1, point: true }, armR: { fwd: 0.4, elbow: 1.5 } });
    const ph3 = K.win(ph, 0.29, 0.89, 0.06);
    P3.pose({ headPitch: -0.1, headYaw: -0.3, armR: { fwd: 0.5 + 1.4 * ph3, elbow: 1.2 - 0.9 * ph3 }, armL: { fwd: 0.4 + 1.2 * ph3, elbow: 1.4 - 0.9 * ph3 } });
    P4.pose({ headYaw: -1.2 * K.win(ph, 0.48, 0.80, 0.05), armL: { fwd: 0.15 }, armR: { fwd: 0.6, elbow: 1.5 } });
    const p = flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = fb[i * 3] + 1.5; p.setZ(i, Math.sin(ph * 2 + x * 1.6) * 0.25 * x / 3); } p.needsUpdate = true;
    bird.update ? bird.update(ph) : null;
  };
}
