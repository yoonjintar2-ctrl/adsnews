// 11/29 금로동 트렌드 노트 「촌스럽던 퍼 재킷, 2030의 겨울 교복」
// 눈 내리는 새벽 야외 스케이트장, 풍성한 퍼 재킷 차림의 사람이 링크 가장자리에서 휴대폰을 들어 셀카를 찍고, 털 뭉치가 숨 쉬듯 부풀고, 지나가던 스케이터가 엄지를 든다. 더치 앵글.
export const secs = 3;
export const meta = { place: '눈 내리는 새벽 야외 스케이트장', where: 'outdoor', time: 'dawn', camera: 'dutch', floor: 'water', figures: 'two-facing', motion: ['snow', 'fur-puff', 'selfie-arm', 'skater-glide', 'thumbs-up'] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.sky(scene, { time: 'dawn' });
  K.floor(scene, { style: 'water', color: '#c9cdd0' });
  for (let x = -14; x <= 14; x += 1.4) K.box(0.12, 1.2, 0.12, 0x444444, x, 0.6, -7, scene);
  K.box(28, 0.12, 0.12, 0x444444, 0, 1.2, -7, scene);
  [-11, 11].forEach(x => K.tree(scene, { x, z: -10, h: 7, kind: 'bare' }));
  K.tree(scene, { x: -4, z: -12, h: 8, kind: 'pine' });
  const snow = K.weather(scene, { kind: 'snow', n: 140, box: [26, 14, 14], z0: -2 });
  const P = K.person(scene, { x: -1.2, z: 0, coat: 0xd8d6d0, hair: 'bun', rot: Math.PI + 0.5 });
  const fur = []; for (let i = 0; i < 26; i++) { const a = i * 2.4, yy = 2.0 + (i % 5) * 0.3; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), K.lam(0xe6e4de)); b.position.set(Math.cos(a) * 0.68, yy, Math.sin(a) * 0.55); P.torso.parent.add(b); fur.push([b, i]); }
  const phone = K.box(0.35, 0.6, 0.06, 0x111111, 0, 0, 0, null);
  const Sk = K.person(scene, { x: 3.5, z: -2.5, coat: 0x444444, hair: 'cap', rot: -Math.PI / 2 + 0.3 });
  cam.position.set(4.5, 3.4, 10); cam.lookAt(0.6, 3.0, -1); cam.rotation.z += 0.14;
  return (t, ph) => {
    snow.update(ph);
    fur.forEach(([b, i]) => b.scale.setScalar(1 + 0.12 * Math.sin(ph * 2 + i)));
    const s = K.win(ph, 0.05, 0.9, 0.12);
    P.pose({ headYaw: 0.25, headTilt: -0.15 * s, armR: { fwd: 2.3 * s + 0.2, out: 0.25, elbow: 0.6 * s }, armL: { fwd: 0.4, elbow: 1.6 } });
    Sk.root.position.x = 3.5 - 2.0 * Math.sin(ph); Sk.root.position.z = -2.5 + 0.6 * Math.cos(ph);
    const th = K.win(ph, 0.3, 0.7, 0.1);
    Sk.pose({ lean: 0.25, headYaw: 0.9 * th, armL: { fwd: 1.5 * th, elbow: 1.8 * th, out: 0.2 }, armR: { fwd: -0.4, out: 0.3 }, bob: 0.05 * Math.sin(ph * 4) });
  };
}
