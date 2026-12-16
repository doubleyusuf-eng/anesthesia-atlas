(function () {
  'use strict';
  const VIZ = window.VIZ;
  const seyir = [
    { ad: 'Muerte súbita', renk: 'clin', f: x => .89 * Math.min(1, (1 - x) * 38),
      bilgi: 'La función se mantiene alta durante mucho tiempo. El cambio final es brusco y grave.' },
    { ad: 'Enfermedad terminal', renk: 'accent', f: x => .84 * (1 - x ** 6),
      bilgi: 'A la función conservada le sigue, en la fase final de la enfermedad, una pérdida que se acelera y progresa de forma continua.' },
    { ad: 'Fallo orgánico', renk: 'warn', f: x => (.85 - .47 * x - .23 * Math.sin(3 * Math.PI * x) ** 8) * Math.min(1, (1 - x) * 14),
      bilgi: 'En la EPOC o la insuficiencia cardiaca, cada descenso marcado representa una descompensación. Entre las crisis, la función puede recuperarse en parte.' },
    { ad: 'Fragilidad', renk: 'basic', f: x => .29 - .23 * x,
      bilgi: 'La función ya es limitada desde el principio. El deterioro es lento y el cambio previo a la muerte es menos marcado.' }
  ];

  function paneller(S) {
    const w = S.dar ? 180 : 320, h = S.dar ? 124 : 128;
    const grafikler = seyir.map((s, i) => {
      const sol = (i % 2) * w + 14, ust = Math.floor(i / 2) * h;
      const x = u => sol + 8 + u * (w - 42);
      const y = v => ust + h - 24 - v * (h - 52);
      const iz = Array.from({ length: 121 }, (_, k) => [x(k / 120), y(s.f(k / 120))]);
      return S.t(sol + 6, ust + 19, s.ad, { c: 'b', renk: s.renk })
        + S.cizgi([ [x(0), y(1)], [x(0), y(0)], [x(1), y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi(iz, { renk: s.renk, w: 3 })
        + S.daire(x(1), y(s.f(1)), 3, { dolgu: s.renk, renk: s.renk })
        + S.t(x(1), y(0) + 17, 'Muerte', { a: 'end', c: 'k m' });
    });
    return '<g class="ag02b-paneller">' + grafikler.join('') + '</g>';
  }

  VIZ.ag02b_yorunge = (el) => SEKIL.grafik(el, {
    baslik: 'Evolución funcional en el tiempo', vb: [640, 265], vbDar: [360, 255],
    x: { min: 0, max: 1, ad: 'Tiempo' }, y: { min: 0, max: 1, ad: 'Nivel funcional' },
    secenek: { id: 'tip', ad: 'Trayectoria', liste: [{ d: 'tumu', ad: 'Todas' }, ...seyir.map((s, i) => ({ d: String(i), ad: s.ad }))] },
    egriler: seyir.map((s, i) => ({ f: s.f, renk: s.renk, w: 4, goster: p => Number(p.tip) === i })),
    ek: (S, p, X, Y) => p.tip === 'tumu' ? paneller(S) : S.t(X(0) + 6, Y(.98) + 5, 'Alto', { c: 'k m' })
      + S.t(X(0) + 6, Y(.02) - 4, 'Bajo', { c: 'k m' })
      + S.daire(X(1), Y(seyir[p.tip].f(1)), 4, { dolgu: seyir[p.tip].renk })
      + S.t(X(1), Y(0) + 20, 'Muerte', { a: 'end', c: 'k' }),
    okuma: p => (p.tip === 'tumu' ? 'En el eje vertical, la función aumenta de abajo arriba. El tiempo avanza de izquierda a derecha. Seleccione una trayectoria para ampliar los ejes y la curva.' : seyir[p.tip].bilgi) + ' [[K8 C2 s. 75–76]]'
  });

  VIZ.ag02b_agri = (el) => SEKIL.cizim(el, {
    baslik: 'Corte de una línea de infusión subcutánea',
    giris: 'Siga la línea desde la conexión externa hasta su extremo bajo la piel. [[K8 C2 s. 77]]',
    gorunumler: [{ ad: 'Corte de tejido', resim: '../img/agri/02b-infuzyon.webp', en: 1024, boy: 683, noktalar: [
      { x: 239, y: 110, ad: 'Línea de infusión', metin: 'Puede reducir los intentos repetidos de canalización en un paciente que no puede tomar fármacos por vía oral y tiene un acceso venoso difícil. [[K8 C2 s. 77]]' },
      { x: 802, y: 415, ad: 'Extremo subcutáneo', metin: 'El opioide se administra al tejido subcutáneo a través de este extremo. Al cambiar la vía de administración, el factor de conversión de dosis más adecuado es objeto de debate. [[K8 C2 s. 77]]' },
      { x: 553, y: 470, ad: 'Tejido adiposo subcutáneo', metin: 'La vía subcutánea también puede usarse para algunos antieméticos, neurolépticos y líquidos. [[K8 C2 s. 77]]' }
    ] }]
  });

  VIZ.ag02b_semptom = (el) => SEKIL.cizim(el, {
    baslik: 'Corteza, tronco encefálico y tubo digestivo en el vómito',
    giris: 'El movimiento, la ansiedad y la estasis gástrica pueden desencadenar el mismo síntoma por vías distintas. [[K8 C2 s. 81]]',
    gorunumler: [{ ad: 'Cerebro y estómago', resim: '../img/agri/02b-emezis.webp', en: 1024, boy: 525, noktalar: [
      { x: 221, y: 62, ad: 'Corteza cerebral', metin: 'La ansiedad puede desencadenar náuseas por la vía cortical. La Figura 52.12 relaciona esta vía con el GABA. [[K8 C2 s. 81]]' },
      { x: 361, y: 431, ad: 'Tronco encefálico', metin: 'La zona gatillo quimiorreceptora (dopamina, serotonina) responde a fármacos y a cambios bioquímicos, y el núcleo vestibular (histamina, acetilcolina) responde al movimiento. La presión intracraneal elevada también es una aferencia en la figura. En el centro del vómito intervienen la histamina, la acetilcolina y la serotonina. [[K8 C2 s. 81]]' },
      { x: 904, y: 350, ad: 'Tubo digestivo', metin: 'La estasis gástrica, el estreñimiento y la obstrucción intestinal pueden estimular la aferencia gastrointestinal. En esta vía intervienen la dopamina y la serotonina. [[K8 C2 s. 81]]' }
    ] }]
  });

  VIZ.ag02b_olum = (el) => SEKIL.grafik(el, {
    baslik: 'Tiempo observado desde la extubación hasta la muerte',
    vb: [640, 185], vbDar: [360, 190],
    x: { min: 0, max: 934, ad: 'Tiempo tras la extubación (minutos)', adimlar: [0, 300, 600, 900] },
    y: { min: 0, max: 1, ad: '' },
    secenek: { id: 'gorunum', ad: 'Tiempo', liste: [
      { d: 'ortalama', ad: 'Rango y media' }, { d: 'aralik', ad: 'Solo rango' }
    ] },
    ek: (S, p, X, Y) => {
      const sol = X(4), sag = X(934), orta = X(153), y = 75;
      const uc = x => S.cizgi([ [x, y - 9], [x, y + 9] ], { renk: 'basic', w: 3 });
      let iz = S.cizgi([ [X(0), Y(0)], [sag, Y(0)] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [sol, y], [sag, y] ], { renk: 'basic', w: 5 })
        + uc(sol) + uc(sag)
        + S.t(sol, y + 32, 'Mínimo: 4', { c: 'b', renk: 'basic' })
        + S.t(sag, y + 32, 'Máximo: 934', { a: 'end', c: 'b', renk: 'basic' });
      if (p.gorunum === 'ortalama') {
        iz += S.cizgi([ [orta, y - 27], [orta, y] ], { renk: 'clin' })
          + S.daire(orta, y, 6, { dolgu: 'clin', renk: 'paper', w: 2 })
          + S.t(orta, y - 35, 'Media: 153', { a: 'middle', c: 'b', renk: 'clin' });
      }
      return iz;
    },
    okuma: p => (p.gorunum === 'ortalama'
      ? 'En 74 pacientes, el tiempo medio fue de 153 minutos. La media queda más cerca del límite inferior del intervalo observado.'
      : 'En la serie, la muerte más temprana se produjo 4 minutos después de la extubación y la más tardía, 934 minutos después. Los dos extremos de la línea muestran estas observaciones.') + ' [[K8 C2 s. 84]]'
  });

  VIZ.ag02b_pediatri = (el) => SEKIL.cizim(el, {
    baslik: 'Conversación sobre cuidados paliativos pediátricos',
    giris: 'En la conversación, la pregunta del niño, la observación de los padres y la valoración del clínico aportan información distinta. [[K8 C2 s. 85]]',
    gorunumler: [{ ad: 'Niño y familia', resim: '../img/agri/02b-pediatri.webp', en: 1024, boy: 683, noktalar: [
      { x: 477, y: 248, ad: 'Pregunta del niño', metin: 'Un niño de diez años puede querer conocer los detalles del proceso de la muerte. El nivel de desarrollo del niño determina el contenido de la explicación. [[K8 C2 s. 85]]' },
      { x: 211, y: 249, ad: 'Observación parental', metin: 'En entrevistas retrospectivas, los padres refirieron que el dolor, el cansancio y la disnea causaban un sufrimiento intenso a sus hijos. [[K8 C2 s. 85]]' },
      { x: 836, y: 246, ad: 'Valoración del clínico', metin: 'En los pacientes pediátricos se han descrito con más frecuencia los hallazgos neurológicos. El pronóstico y la decisión de suspender el tratamiento también son difíciles para el clínico. [[K8 C2 s. 85]]' }
    ] }]
  });
})();
