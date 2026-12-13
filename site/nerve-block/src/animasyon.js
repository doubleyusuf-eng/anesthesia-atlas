// Süreler yalnızca gösterim içindir. Büyüme kareleri ve iğne aynı zaman çizelgesini kullanır.
const yumusat = t => t * t * (3 - 2 * t);

export function canlandir(blok, adim, saniye, sabit = false) {
  const o = blok.objects, { E, T } = blok.noktalar;
  const igne = o.igne;
  if (!adim.goster.includes('la')) {
    if (igne.visible) {
      igne.quaternion.identity();
      const k = sabit ? 1 : yumusat(Math.min(1, (saniye % 5.5) / 3));
      igne.position.subVectors(E, T).multiplyScalar(1 - k);
    }
    return;
  }

  const cepler = blok.cepler;
  const sure = cepler.length === 1 ? 3.5 : 2.6;
  const ara = blok.yonlendir ? 2.2 : 1.2;
  const son = cepler.length * sure + (cepler.length - 1) * ara;
  const t = sabit ? son : saniye % (son + 1.5);
  const i = Math.min(cepler.length - 1, Math.floor(t / (sure + ara)));
  const faz = t - i * (sure + ara);
  const k = yumusat(Math.min(1, faz / sure));
  for (const [j, m] of cepler.entries()) {
    m.visible = j <= i;
    if (!m.visible) continue;
    const kr = m.userData.kareler;
    m.geometry = kr[j < i ? kr.length - 1 : Math.min(kr.length - 1, Math.floor(k * kr.length))];
  }

  if (cepler.length === 1 && !blok.geriCek) {
    igne.position.set(0, 0, 0);
    return;
  }
  // PECS: aynı doğru üzerinde geri çek. Aksiller: hedeflerin arasını
  // doğrudan birleştirme. Önce girişe dön, yönü orada değiştir, sonra ilerle.
  const uc = cepler[i].position.clone();
  const yon = uc.clone().sub(E).normalize();
  if (blok.geriCek) uc.lerp(blok.geriCek, k);
  if (faz > sure && i+1 < cepler.length) {
    const f = (faz - sure) / ara, sonraki = cepler[i+1].position;
    if (!blok.yonlendir) uc.lerp(sonraki, yumusat(f));
    else if (f < 0.4) uc.lerp(E, yumusat(f / 0.4));
    else {
      uc.copy(E);
      yon.lerp(sonraki.clone().sub(E).normalize(), yumusat(Math.min(1, (f - 0.4) / 0.2))).normalize();
      if (f > 0.6) uc.lerp(sonraki, yumusat((f - 0.6) / 0.4));
    }
  }
  igne.quaternion.setFromUnitVectors(igne.userData.yon, yon);
  igne.position.copy(uc).sub(T.clone().applyQuaternion(igne.quaternion));
  // Gösterge yalnız sabit hedefte kalır, geri çekilirken ucu örtmez.
  o.hedef.visible = i === 0 && !blok.geriCek && faz <= sure && !blok.yonlendir;
  if (o.hedef2) o.hedef2.visible = i === 1 && !blok.yonlendir;
}
