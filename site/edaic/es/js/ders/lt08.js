(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };

  function karar(S, x, y, rx, ry, etiket) {
    return S.cizgi([ [x - rx, y], [x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y] ],
      { renk: 'basic', dolgu: 'basic-soft' }) + S.t(x, y + (Array.isArray(etiket) ? -3 : 5), etiket, orta);
  }

  VIZ.lt08_tarama = (el) => SEKIL.adim(el, {
    baslik: 'Dos periodos de búsqueda de publicaciones', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: '2015–2020', ciz: S => secimAkisi(S, 2291, 173, 875),
        metin: 'En la búsqueda de abril de 2015–noviembre de 2020, 1243 de 2291 publicaciones pasaron a revisión detallada. [[L06 s. 3]]' },
      { ad: '2020–2022', ciz: S => secimAkisi(S, 979, 62, 392),
        metin: 'En la búsqueda de diciembre de 2020–febrero de 2022, 525 de 979 publicaciones pasaron a revisión detallada. [[L06 s. 3]]' }
    ]
  });

  function secimAkisi(S, toplam, cocuk, ilgisiz) {
    const x = S.w * 0.34, yan = S.w * 0.78;
    let svg = S.t(x, 22, toplam + ' publicaciones', orta);
    const dal = (y, soru, dislanan) => {
      return karar(S, x, y, 80, 31, soru)
        + S.ok([ [x + 80, y], [yan, y], [yan, y + 26] ], { renk: 'muted' })
        + S.t(yan, y - 8, 'No', { a: 'middle', c: 'm' })
        + S.t(yan, y + 47, dislanan, { a: 'middle' })
        + S.ok([ [x, y + 32], [x, y + 69] ], { renk: 'basic' })
        + S.t(x + 10, y + 56, 'Sí', { renk: 'basic' });
    };
    svg += S.ok([ [x, 29], [x, 46] ], { renk: 'basic' })
      + dal(78, '¿Adultos?', cocuk + ' pediátricas')
      + S.t(x, 168, (toplam - cocuk) + ' publicaciones', orta)
      + S.ok([ [x, 175], [x, 193] ], { renk: 'basic' })
      + dal(225, '¿Relevantes?', ilgisiz + ' irrelevantes')
      + S.kutu(x - 97, 297, 194, 48, { yazi: [String(toplam - cocuk - ilgisiz) + ' publicaciones', 'Revisar en detalle'], renk: 'accent', dolgu: 'accent-soft' });
    return svg;
  }

  VIZ.lt08_risk = (el) => SEKIL.cizim(el, {
    baslik: 'Necesidades sensoriales y funcionales en la valoración geriátrica',
    giris: 'En la entrevista se exploran la pérdida sensorial y la limitación de las actividades diarias. Seleccione un punto para ver qué necesidad debe valorar. [[L06 s. 5, 10]]',
    gorunumler: [
      { ad: 'Pérdida sensorial', resim: '../img/literatur/08-duyu.webp', en: 1024, boy: 683, noktalar: [
        { x: 285, y: 258, ad: 'Visión', metin: 'Las gafas son una pista para preguntar en la entrevista por las dificultades visuales del paciente. [[L06 s. 5]]' },
        { x: 652, y: 266, ad: 'Audición', metin: 'En el paciente que usa audífono, la pérdida auditiva forma parte de la valoración geriátrica. [[L06 s. 5]]' }
      ] },
      { ad: 'Capacidad funcional', resim: '../img/literatur/08-islev.webp', en: 1024, boy: 683, noktalar: [
        { x: 293, y: 385, ad: 'Apoyo al levantarse', metin: 'Levantarse de la silla es un ejemplo de actividad diaria. En la entrevista se valora la capacidad funcional del paciente. [[L06 s. 10]]' },
        { x: 786, y: 195, ad: 'Entrevista clínica', metin: 'Las necesidades individuales del paciente se abordan en la consulta de anestesia. [[L06 s. 10]]' }
      ] }
    ]
  });

  const bakim = [
    ['Deeken 2022', .85, .70, 1.03], ['Guo 2016', .39, .20, .76],
    ['Hempenius 2013', .66, .33, 1.31], ['Marcantonio 2001', .65, .42, 1],
    ['Olotu 2022', .76, .51, 1.13], ['Partridge 2017', .44, .21, .90],
    ['Vidán 2005', .84, .63, 1.11], ['Wang 2020', .14, .05, .38]
  ];
  const eeg = [
    ['Zhou 2018', .54, .19, 1.58], ['Evered 2021', .58, .38, .88],
    ['Chan 2013', .58, .42, .81], ['Whitlock 2014', .60, .35, 1.02],
    ['Radtke 2013', .73, .54, .98], ['Tang 2020', .83, .41, 1.70],
    ['Wan 2021', .89, .34, 2.32], ['Wildes 2019', 1.18, .91, 1.53]
  ];

  // Her satırın güven aralığı logaritmik eksende gerçek uçlarına yerleşir.
  function orman(baslik, oran, gruplar) {
    const sayi = v => v.toFixed(2).replace('.', ',');
    const satirSayisi = Math.max(...gruplar.map(g => g.veri.length));
    const yukseklik = 94 + satirSayisi * 48;
    return {
      baslik, vb: [640, yukseklik], vbDar: [360, yukseklik],
      secenek: { id: 'grup', ad: 'Datos mostrados', liste: gruplar.map((g, i) => ({ d: String(i), ad: g.ad })) },
      x: { min: Math.log(.04), max: Math.log(4), ad: oran + ' (escala logarítmica)' },
      y: { min: 0, max: 1, ad: '' },
      ek(S, p, X, Y) {
        const g = gruplar[p.grup], sol = X(Math.log(.04)), sag = X(Math.log(4));
        const x = v => X(Math.log(v));
        let svg = '';
        for (const v of [.05, .25, 1, 4]) {
          svg += S.cizgi([ [x(v), Y(1)], [x(v), Y(0)] ], { renk: v === 1 ? 'muted' : 'line', kesik: v === 1, w: 1 })
            + S.t(x(v), Y(0) + 18, String(v).replace('.', ','), { a: 'middle', c: 'k' });
        }
        g.veri.forEach(([ad, etki, alt, ust], i) => {
          const y = Y(1 - (i + .65) / g.veri.length);
          const toplu = ad === 'Combinado';
          svg += S.t(sol + 2, y - 13, ad, { c: 'b k' })
            + S.t(sag, y - 13, sayi(etki) + ' (' + sayi(alt) + '–' + sayi(ust) + ')', { a: 'end', c: 'k' });
          if (toplu) {
            svg += S.cizgi([ [x(alt), y], [x(etki), y - 6], [x(ust), y], [x(etki), y + 6], [x(alt), y] ], { renk: 'accent', dolgu: 'accent' });
          } else {
            svg += S.cizgi([ [x(alt), y], [x(ust), y] ], { renk: 'basic' })
              + S.kutu(x(etki) - 4, y - 4, 8, 8, { r: 0, dolgu: 'basic', renk: 'basic' });
            for (const uc of [alt, ust]) svg += S.cizgi([ [x(uc), y - 4], [x(uc), y + 4] ], { renk: 'basic' });
          }
        });
        return svg;
      },
      okuma: p => gruplar[p.grup].metin
    };
  }

  VIZ.lt08_profilaksi = (el) => SEKIL.grafik(el, orman('Beneficios y riesgos de la dexmedetomidina', 'OR', [
    { ad: 'Delirio', veri: [
      ['No cardiaca', .55, .43, .70], ['Cardiaca', .79, .42, 1.49], ['Mixta', .28, .08, .92], ['Combinado', .59, .45, .76]
    ], metin: 'Se muestran las OR de DPO en la comparación de dexmedetomidina con placebo. Los paréntesis indican el intervalo de confianza (IC) del 95%. En cirugía cardiaca el intervalo incluye el 1. [[L06 s. 6]]' },
    { ad: 'Efectos adversos', veri: [
      ['Bradicardia', 1.60, 1.30, 1.96], ['Hipotensión', 1.23, 1.04, 1.45]
    ], metin: 'En el análisis combinado, el IC del 95% quedó por encima de 1 para ambos efectos adversos. Si se considera la dexmedetomidina, estos se sopesan junto con el posible beneficio. [[L06 s. 7–8]]' }
  ]));

  VIZ.lt08_bakim = (el) => SEKIL.grafik(el, orman('Cuidados multicomponente y DPO', 'RR', [
    { ad: 'Todos los estudios', veri: [...bakim, ['Combinado', .62, .41, .92]],
      metin: 'En ocho estudios, quienes recibieron el paquete tuvieron menor riesgo de DPO que con la atención habitual. Las líneas muestran el IC del 95% y el rombo, el resultado combinado. [[L06 s. 11–12]]' },
    { ad: 'Atención individualizada', veri: [...bakim.filter(([ad]) => !['Guo 2016', 'Olotu 2022'].includes(ad)), ['Combinado', .60, .34, 1.09]],
      metin: 'En los seis estudios en que la atención se individualizó mediante valoración geriátrica, el RR combinado fue 0,60. El IC del 95% incluía el 1. [[L06 s. 11–12]]' }
  ]));

  VIZ.lt08_eeg = (el) => SEKIL.grafik(el, orman('Guía por EEG y DPO', 'OR', [
    { ad: 'Ocho estudios', veri: [...eeg, ['Combinado', .78, .60, 1.01]],
      metin: 'La guía combinó ocho estudios que compararon la anestesia guiada por EEG con la atención habitual o bien compararon distintas profundidades anestésicas. Las líneas son IC del 95%. [[L06 s. 13–14]]' },
    { ad: 'IC que incluyen el 1', veri: [...eeg.filter(([, , alt, ust]) => alt <= 1 && ust >= 1), ['Combinado', .78, .60, 1.01]],
      metin: 'Aunque la OR combinada es 0,78, el límite superior del IC del 95% es 1,01. No se demostró una reducción estadísticamente significativa de la incidencia de DPO. [[L06 s. 13–14]]' }
  ]));

  VIZ.lt08_tedavi = (el) => SEKIL.adim(el, {
    baslik: 'Decisión sobre benzodiacepinas en el delirio', vb: [640, 235], vbDar: [360, 235], oto: false,
    ortak(S, i) {
      const x = S.w / 2;
      let svg = karar(S, x, 54, 119, 44, ['¿Delirio por', 'abstinencia alcohólica?']);
      const sonlar = [ ['Dar benzodiacepina', 'como primera opción'], ['Benzodiacepina de rutina', 'no recomendada'] ];
      sonlar.forEach((yazi, j) => {
        const merkez = S.w * (j ? .75 : .25), renk = j === i ? 'accent' : 'muted';
        svg += S.ok([ [x, 97], [x, 113], [merkez, 113], [merkez, 157] ], { renk })
          + S.t(merkez + 10, 142, j ? 'No' : 'Sí', { renk })
          + S.kutu(merkez - 86, 161, 172, 57, { yazi, renk, dolgu: j === i ? 'accent-soft' : 'paper', yc: 'k b' });
      });
      return svg;
    },
    adimlar: [
      { ad: 'Con abstinencia', metin: 'En el delirio por abstinencia alcohólica, las benzodiacepinas de acción prolongada son la primera opción. [[L06 s. 16, 20]]' },
      { ad: 'Sin abstinencia', metin: 'En el tratamiento habitual del DPO no se recomiendan las benzodiacepinas. Entre las opciones de tratamiento sintomático, la benzodiacepina de acción corta en bolos a dosis bajas se menciona únicamente para la ansiedad. [[L06 s. 16, 20]]' }
    ]
  });
})();
