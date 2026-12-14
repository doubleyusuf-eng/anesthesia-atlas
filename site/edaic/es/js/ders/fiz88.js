(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { REF } = window.VIZ_YARDIM;

  // Aynı durum düğmeleri çizimi ve kaynaklı açıklamayı birlikte değiştirir.
  function sahne(el, baslik, secim, durumlar, ciz) {
    return SEKIL.sahne(el, {
      baslik, vb: [640, 220], vbDar: [360, 220],
      secenek: { id: 'durum', ad: secim, liste: durumlar.map(({ ad }, i) => ({ d: String(i), ad })) },
      ciz: (S, t, p) => ciz(S, Number(p.durum), durumlar[p.durum]),
      metin: p => REF(durumlar[p.durum].metin),
    });
  }

  function dugum(S, y, etiket, renk) {
    const w = Math.min(S.w - 38, 380);
    return S.kutu((S.w - w) / 2, y, w, 44, { yazi: etiket, renk, dolgu: renk + '-soft' });
  }

  function zincir(S, etiketler) {
    const x = S.w / 2;
    return dugum(S, 8, etiketler[0], 'basic') + S.ok([[x, 54], [x, 80]], { renk: 'basic' })
      + dugum(S, 83, etiketler[1], 'accent') + S.ok([[x, 130], [x, 156]], { renk: 'accent' })
      + dugum(S, 160, etiketler[2], 'clin');
  }

  VIZ.f88_refleks = el => sahne(el, 'Efectos del estímulo facial frío sobre la respiración, el corazón y los vasos', 'Respuesta', [
    { ad: 'Respiración', yol: ['Agua helada → territorio trigeminal', 'A menudo una inspiración brusca', 'Apnea'],
      metin: 'La respiración suele detenerse con una inspiración brusca y esta apnea evita que los pulmones se llenen de agua. [[K1 s. 434]]' },
    { ad: 'Corazón', yol: ['Agua helada → territorio trigeminal', 'Vago → nodos sinusal y AV', 'Bradicardia'],
      metin: 'El vago reduce la frecuencia de descarga del nodo sinusal y enlentece la conducción por el nodo AV. [[K1 s. 434]]' },
    { ad: 'Vasos', yol: ['Agua helada → territorio trigeminal', 'Vasoconstricción periférica', 'Sangre hacia el corazón y el cerebro'],
      metin: 'La constricción de los vasos periféricos desvía la sangre de los tejidos periféricos hacia el corazón y el cerebro y favorece la perfusión de estos órganos. [[K1 s. 434]]' },
  ], (S, i, durum) => zincir(S, durum.yol));

  VIZ.f88_su = el => sahne(el, 'Distribución de la sangre en tierra y en el agua con la cabeza fuera', 'Medio', [
    { ad: 'En tierra', metin: 'En tierra, la gravedad hace que la sangre se acumule en las venas de las piernas. [[K1 s. 434]]' },
    { ad: 'En agua', metin: 'El agua ejerce presión externa sobre las piernas, la sangre estancada regresa al corazón y las paredes cardiacas se distienden. [[K1 s. 434]]' },
  ], (S, suda) => {
    const x = S.w / 2, yon = suda ? [[x, 153], [x, 70]] : [[x, 70], [x, 153]];
    return dugum(S, 16, 'Corazón', 'clin') + dugum(S, 162, 'Venas de las piernas', 'basic')
      + S.ok(yon, { renk: 'accent', w: 4 })
      + S.t(x + 14, 107, suda ? ['Retorno', 'venoso'] : ['Retorno', 'acumulación']);
  });

  VIZ.f88_nefes = el => sahne(el, 'Volumen relativo de aire que queda en los pulmones durante la inmersión', 'Fase', [
    { ad: 'Inicio', hacim: 1, metin: 'La línea discontinua indica el volumen de aire justo antes de la inmersión en apnea. [[K1 s. 434–435]]' },
    { ad: 'En profundidad', hacim: 0.54, metin: 'A medida que aumenta la presión ambiental, disminuye el volumen que ocupa el mismo aire inspirado. [[K1 s. 434–435]]' },
    { ad: 'Regreso a la superficie', hacim: 0.94, metin: 'El aire vuelve a expandirse, pero no alcanza del todo el volumen inicial por la pérdida neta de gas durante la inmersión. [[K1 s. 435]]' },
  ], (S, i, durum) => {
    const x = S.w / 2, taban = 184, baslangic = 112, yukseklik = baslangic * durum.hacim;
    return S.t(x, 30, 'Volumen de aire pulmonar', { a: 'middle', c: 'b' })
      + S.kutu(x - 70, taban - yukseklik, 140, yukseklik, { renk: 'basic', dolgu: 'basic-soft', r: 3 })
      + S.cizgi([[x - 116, taban - baslangic], [x + 116, taban - baslangic]], { kesik: true })
      + S.t(x, 209, durum.ad, { a: 'middle' });
  });

  VIZ.f88_scuba = el => sahne(el, 'Densidad del gas, narcosis por nitrógeno y toxicidad por oxígeno durante el buceo con SCUBA', 'Efecto del gas', [
    { ad: 'Densidad', yol: ['Gas más denso', 'Turbulencia en inspiración ↑', 'Trabajo respiratorio ↑'],
      metin: 'La densidad del helio es menor que la del nitrógeno, por lo que el heliox alivia la carga respiratoria debida al gas denso. [[K1 s. 435]]' },
    { ad: 'Narcosis por N₂', yol: ['Presión de N₂ muy alta', 'Efecto sobre el sistema nervioso central', 'De la euforia al coma'],
      metin: 'En la narcosis pueden alterarse la coordinación de los movimientos y la capacidad de mantener la atención. [[K1 s. 435]]' },
    { ad: 'Toxicidad por O₂', yol: ['Presión parcial de O₂ alta', 'Pulmón y sistema nervioso', 'Lesión aguda, convulsiones, pérdida de conciencia'],
      metin: 'La profundidad de la inmersión determina el tiempo máximo bajo el agua, calculado para limitar la exposición al O₂. [[K1 s. 435]]' },
  ], (S, i, durum) => zincir(S, durum.yol));

  VIZ.f88_azot = el => sahne(el, 'Paso del nitrógeno a los tejidos, su eliminación y la formación de burbujas durante el buceo', 'Fase del buceo', [
    { ad: 'En profundidad', metin: 'El N₂ inspirado a presión parcial alta pasa del alvéolo a la sangre y se acumula en los tejidos. [[K1 s. 435]]' },
    { ad: 'Ascenso gradual', metin: 'El descenso lento de la presión da tiempo para alcanzar el equilibrio y el N₂ se elimina de los tejidos. [[K1 s. 435]]' },
    { ad: 'Ascenso rápido', metin: 'Con un descenso brusco de la presión, el nitrógeno disuelto puede formar burbujas de gas en las articulaciones y en la circulación. [[K1 s. 435]]' },
  ], (S, i) => {
    if (i < 2) return zincir(S, i === 0 ? ['Alvéolo', 'Sangre', 'N₂ disuelto en el tejido'] : ['N₂ disuelto en el tejido', 'Sangre', 'Alvéolo']);
    const x = S.w / 2;
    return dugum(S, 8, 'N₂ disuelto', 'basic')
      + S.ok([[x, 55], [x, 81]], { renk: 'basic' })
      + S.daire(x - 17, 112, 13, { renk: 'clin', dolgu: 'clin-soft' })
      + S.daire(x + 8, 98, 8, { renk: 'clin' }) + S.daire(x + 18, 119, 9, { renk: 'clin' })
      + S.t(x, 154, 'Burbujas de gas', { a: 'middle', c: 'b' })
      + S.t(x, 188, ['Articulaciones · Circulación pulmonar', 'Circulación arterial'], { a: 'middle' });
  });
})();
