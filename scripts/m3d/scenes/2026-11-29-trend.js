// 11/29 도안나 트렌드 「광고 카메라가 눈높이 안경으로 올라갔다」(안경 시점 영상)
// 밤 거실, 1인칭 시점: 화면 아래에서 두 손이 리본 상자를 내밀고, 맞은편 사람이 놀라 두 손을 모으다 받으려 손을 뻗는다. 뒤 트리 장식이 흔들리고 화면이 아주 살짝 흔들리는 안경 테두리.
export const secs = 3;
export const meta = { place: '밤 거실 트리 옆 소파 앞', where: 'indoor', time: 'night', camera: 'close', floor: 'wood', figures: 'hands-only', motion: ['gift-offer', 'surprise-hands', 'ornament-sway', 'frame-bob'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'night' });
  K.room(scene, { w: 20, d: 14, h: 9, wall: 'stripe', wallColor: '#7c7a76', floorStyle: 'wood', windowAt: [5, 5.5, 4, 3.4] });
  K.box(7, 1.6, 2.4, 0x55524e, -1, 0.8, -4.8, scene); K.box(7, 2.2, 0.6, 0x55524e, -1, 2.2, -5.8, scene);
  const tree = K.tree(scene, { x: -6, z: -4.5, h: 6, kind: 'pine' });
  const orns = []; for (let i = 0; i < 7; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), K.flat(i % 2 ? 0xeeeeea : 0x222222)); o.position.set(Math.cos(i * 2.1) * (1.4 - i * 0.12), 1 + i * 0.45, Math.sin(i * 2.1) * 0.9 + 0.6); tree.group.children[1].add(o); orns.push(o); }
  const F = K.person(scene, { x: 2.9, z: -1.6, coat: 0x9a9792, hair: 'bun', rot: Math.PI });
  // 1인칭 손 + 선물
  const me = new THREE.Group(); me.position.set(2.5, 0.1, -0.2); me.scale.setScalar(0.75); scene.add(me);
  [-1, 1].forEach(sd => { const a = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 2.2, 4, 10), K.lam(0x4a4a4a)), 30); a.rotation.x = -1.25; a.position.set(sd * 0.9, 3.2, 2.2); me.add(a); const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), K.lam(0xb8b4ae)); h.position.set(sd * 0.75, 3.55, 1.1); me.add(h); });
  const gift = new THREE.Group(); gift.position.set(0, 3.75, 1.0); me.add(gift);
  K.box(1.5, 1.0, 1.0, 0x5c5c5c, 0, 0, 0, gift); K.box(0.2, 1.02, 1.02, 0xe8e6e0, 0, 0, 0, gift); K.box(1.52, 1.02, 0.2, 0xe8e6e0, 0, 0, 0, gift);
  [-1, 1].forEach(sd => { const bw = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 12), K.lam(0xe8e6e0)), 30); bw.position.set(sd * 0.22, 0.62, 0); bw.rotation.y = Math.PI / 2; gift.add(bw); });
  // 안경 테두리(카메라에 붙음)
  const rim = new THREE.Group(); cam.add(rim); scene.add(cam);
  { const s = new THREE.Shape(); s.moveTo(-6, -4); s.lineTo(6, -4); s.lineTo(6, 4); s.lineTo(-6, 4); s.closePath();
    [-1.02, 1.02].forEach(x => { const hl = new THREE.Path(); hl.absellipse(x, 0.05, 0.97, 0.78, 0, Math.PI * 2, true); s.holes.push(hl); });
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 40), K.flat(0x111111)); m.position.set(0, 0, -2); rim.add(m); }
  const base = new THREE.Vector3(0.3, 5.0, 4.6); cam.position.copy(base); cam.lookAt(1.4, 3.9, -3);
  return (t, ph) => {
    cam.position.set(base.x + 0.03 * Math.sin(ph * 2), base.y + 0.03 * Math.sin(ph * 4), base.z);
    const o = K.win(ph, 0.1, 0.85, 0.15);
    me.position.z = -0.2 - 0.4 * o; me.position.y = 0.1 + 0.1 * o;
    const sur = K.win(ph, 0.15, 0.45, 0.08), rec = K.win(ph, 0.45, 0.85, 0.1);
    F.pose({ headTilt: 0.15 * sur, headPitch: 0.1, bob: 0.05 * sur, armL: { fwd: 1.4 * sur + 1.2 * rec, elbow: 2.2 * sur + 0.4 * rec, out: -0.05 }, armR: { fwd: 1.4 * sur + 1.2 * rec, elbow: 2.2 * sur + 0.4 * rec, out: -0.05 } });
    tree.update(ph, 0.02); orns.forEach((m, i) => { m.position.y += Math.sin(ph * 2 + i) * 0.004; });
  };
}
