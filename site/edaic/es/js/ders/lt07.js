(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };

  VIZ.lt07_yer = (el) => karar(el, 'Clasificación del bloqueo e intervalo sin fármaco', ['¿Es el bloqueo', 'superficial?'], [
    ['Superficial', ['Con terapia activa', 'cabe valorar el bloqueo'], 'El bloqueo femoral y el ciático poplíteo pertenecen al grupo superficial. Se valora si es posible comprimir el punto de punción en caso de sangrado. [[L05 s. 4, 10]]'],
    ['Profundo / neuroaxial', ['Aplicar el intervalo', 'y la meta según el fármaco'], 'Para el bloqueo del plexo lumbar y del ciático proximal rigen las normas de los procedimientos neuroaxiales. La distancia entre la piel y el nervio, por sí sola, no determina la clase de riesgo. [[L05 s. 4, 10]]']
  ]);

  // Her satırın başlangıcı aynı olayı, uç işareti asgari süreyi gösterir.
  function sureler(baslik, secenek, adlar, eksen, satirlar, metin) {
    return {
      baslik, vb: [640, 310], vbDar: [360, 310],
      secenek: { id: 'mod', ad: secenek, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) },
      x: { min: 0, max: 48, ad: eksen, adimlar: [0, 12, 24, 36, 48] },
      y: { min: 0, max: 1, ad: '', adimlar: [] },
      ek(S, p, X, Y) {
        const rows = satirlar[Number(p.mod)];
        const start = X(0);
        let svg = '';
        rows.forEach(([ad, h], i) => {
          const y = Y(0.84 - i * (rows.length === 2 ? 0.64 : 0.32));
          const col = ['basic', 'clin', 'accent'][i];
          svg += S.t(start, y - 16, ad, { c: 'b' })
            + S.cizgi([ [start, y], [X(h), y] ], { renk: col, w: 7 })
            + S.daire(X(h), y, 5, { dolgu: 'paper', renk: col, w: 3 })
            + S.t(X(h), y + 22, h ? '≥ ' + h + ' sa' : 'Sin demora',
              { a: h === 48 ? 'end' : h === 0 ? 'start' : 'middle', renk: col, c: 'b k' });
        });
        return svg;
      },
      okuma: (p) => metin[Number(p.mod)]
    };
  }
  VIZ.lt07_oral = (el) => SEKIL.grafik(el, sureler('Intervalos mínimos para ACOD a dosis bajas', 'Aclaramiento de creatinina',
    ['ClCr ≥30 mL/min', 'ClCr &lt;30 mL/min'], 'Desde la última dosis (horas)',
    [24, 30].map(h => [ ['Rivaroxabán / edoxabán', h], ['Apixabán', 36], ['Dabigatrán', 48] ]),
    ['A dosis bajas, el intervalo mínimo entre la última dosis y el procedimiento es de 24, 36 o 48 horas según el fármaco. [[L05 s. 7]]',
      'Con un ClCr inferior a 30 mL/min, el límite inferior para rivaroxabán y edoxabán sube a 30 horas. [[L05 s. 7]]']));
  VIZ.lt07_heparin = (el) => SEKIL.grafik(el, sureler('Intervalos mínimos para HBPM', 'Aclaramiento de creatinina',
    ['ClCr ≥30 mL/min', 'ClCr &lt;30 mL/min'], 'Desde la última dosis (horas)',
    [1, 2].map(k => [ ['HBPM a dosis bajas', 12 * k], ['HBPM a dosis altas', 24 * k] ]),
    ['El límite de dosis alta es más de 50 UI anti-Xa/kg al día. El intervalo mínimo previo al procedimiento es de 12 horas a dosis bajas y de 24 horas a dosis altas. [[L05 s. 8]]',
      'Con un ClCr inferior a 30 mL/min, las opciones son reducir la dosis a la mitad o duplicar el tiempo de espera. El gráfico muestra el intervalo necesario cuando la dosis no se reduce a la mitad. [[L05 s. 8]]']));
  VIZ.lt07_trombosit = (el) => SEKIL.grafik(el, sureler('Reinicio de inhibidores de P2Y12', 'Dosis de clopidogrel',
    ['75 mg · mant.', '300 mg · carga'], 'Tras retirar el catéter (horas)',
    [0, 48].map((h, i) => [ [i ? 'Clopidogrel · 300 mg' : 'Clopidogrel · 75 mg', h], ['Prasugrel / ticagrelor', 24] ]),
    ['Tras retirar el catéter, pueden darse 75 mg de clopidogrel sin demora. Para prasugrel y ticagrelor deben pasar al menos 24 horas. [[L05 s. 9]]',
      'Para 300 mg de clopidogrel se necesitan al menos 2 días. En la escala este intervalo aparece como 48 horas. [[L05 s. 9]]']));

  VIZ.lt07_olcum = (el) => karar(el, 'Efecto residual de un inhibidor directo del factor Xa a dosis alta', ['¿Se mide el nivel', 'del fármaco?'], [
    ['Nivel del fármaco', ['Prueba calibrada para el fármaco', '&lt;30 ng/mL'], 'En el paciente que recibe un inhibidor directo del factor Xa a dosis alta, el objetivo de nivel calibrado del fármaco para un procedimiento neuroaxial o profundo es inferior a 30 ng/mL. [[L05 s. 9]]'],
    ['Actividad anti-Xa', ['Actividad anti-Xa', '≤0,1 UI/mL'], 'El objetivo alternativo es una actividad anti-Xa de 0,1 UI/mL o menos. La medición puede modificar el intervalo entre la última dosis y el procedimiento. [[L05 s. 9]]']
  ]);

  // İki olası sonuç birlikte görünür. Seçim, izlenen karar dalını vurgular.
  function karar(el, baslik, soru, dallar) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 250], vbDar: [360, 250], oto: false,
      adimlar: dallar.map(([ad, , metin], i) => ({
        ad, metin,
        ciz(S) {
          const m = S.w / 2;
          const dx = S.dar ? 87 : 115;
          const koseler = [ [m, 9], [m + dx, 62], [m, 115], [m - dx, 62] ];
          let svg = '<path d="' + S.d(koseler) + 'Z" fill="' + S.renk('basic-soft')
            + '" stroke="' + S.renk('basic') + '" stroke-width="2"/>' + S.t(m, 56, soru, middle);
          dallar.forEach((dal, j) => {
            const x = S.w * (j ? 0.75 : 0.25);
            const renk = i === j ? 'accent' : 'muted';
            svg += S.ok([ [m, 115], [m, 130], [x, 130], [x, 178] ], { renk: renk, w: i === j ? 3 : 1.5 })
              + S.t(x + 9, 155, j ? 'No' : 'Sí', { renk: renk })
              + S.kutu(x - (S.dar ? 82 : 124), 181, S.dar ? 164 : 248, 55,
                { yazi: dal[1], renk: renk, dolgu: i === j ? 'accent-soft' : 'paper' });
          });
          return svg;
        }
      }))
    });
  }
  VIZ.lt07_acil = (el) => SEKIL.sahne(el, {
    baslik: 'Unión del idarucizumab al dabigatrán', vb: [640, 256], vbDar: [360, 250],
    hareket: true, sure: 5, dongu: false,
    secenek: { id: 'durum', ad: 'Reversión', liste: [
      { d: 'fab', ad: 'Idarucizumab' }, { d: 'pcc', ad: 'CCP / CCPa' }
    ] },
    ciz(S, t, p) {
      const ozgul = p.durum === 'fab';
      const cx = S.w / 2, cy = 143;
      const u = S.clamp(t / 3, 0, 1);
      const x = ozgul ? S.lerp(51, cx + 2, u) : 51 + 15 * Math.sin(t);
      const y = ozgul ? S.lerp(67, cy - 39, u) : 67;
      const pat = (d, fill, stroke) => '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) + '" stroke-width="2.5"/>';
      let svg = '<g transform="translate(' + cx + ' ' + cy + ')">';
      if (ozgul) {
        // İki zincirin değişken uçları arasındaki cep, küçük molekülü karşılar.
        svg += pat('M-4 70 C-25 77 -47 62 -42 43 Q-55 29 -43 12 C-63 -4 -58 -32 -43 -45 Q-49 -58 -35 -63 Q-18 -64 -18 -51 L-18 -40 Q-15 -25 -2 -25 L5 -10 Q12 15 0 28 Q12 51 -4 70Z','basic-soft','basic')
          + pat('M2 69 Q-9 49 4 28 Q16 13 7 -11 L1 -25 Q18 -27 20 -37 L18 -47 Q17 -60 29 -60 Q43 -59 43 -46 C61 -36 60 -8 48 4 Q58 23 44 37 Q48 61 28 70 Q13 77 2 69Z','clin-soft','clin');
        svg += '<g fill="none" stroke-linecap="round" opacity=".55">'
          + pat('M-43 -32 Q-54 -7 -32 -4 Q-13 -1 -23 13 M-35 19 Q-11 19 -18 38 Q-32 52 -16 60', 'none', 'basic')
          + pat('M33 -41 Q51 -26 37 -11 Q23 -2 33 9 M36 17 Q12 8 18 33 Q34 45 19 60', 'none', 'clin')
          + '</g>';
      } else {
        for (const [dx,dy,angle] of [ [-28,1,-20],[19,21,12],[46,-23,44] ]) {
          svg += '<g transform="translate('+dx+' '+dy+') rotate('+angle+')">'
            + pat('M-13 -20 Q-4 -31 9 -21 Q24 -19 17 -4 Q26 8 14 18 Q2 26 -7 15 Q-22 17 -21 4 Q-29 -9 -13 -20Z','basic-soft','basic') + '</g>';
        }
      }
      svg += '</g><g transform="translate('+x+' '+y+')">'
        + pat('M-15 -3 L-9 -12 L0 -11 L6 -5 L14 -8 L18 -1 L12 6 L3 5 L-3 12 L-11 8Z','warn-soft','warn') + '</g>';
      return svg + S.t(18, 25, 'Dabigatrán', {c:'b', renk:'warn'})
        + S.t(cx, 239, ozgul ? 'Idarucizumab · fragmento de anticuerpo' : 'Agentes hemostáticos inespecíficos', middle);
    },
    metin: p => p.durum === 'fab'
      ? 'El idarucizumab es un fragmento de anticuerpo específico que se une al dabigatrán. Si el efecto anticoagulante se revierte por completo, puede considerarse un procedimiento neuroaxial o profundo urgente. [[L05 s. 9, 22]]'
      : 'La administración de CCP o CCPa no modifica el intervalo sin fármaco previsto para el dabigatrán. [[L05 s. 9]]'
  });
  VIZ.lt07_izlem = (el) => SEKIL.cizim(el, {
    baslik: 'Hematoma epidural en el canal vertebral torácico', giris: 'En el corte axial, la parte anterior queda arriba. Un signo neurológico nuevo o progresivo tras un procedimiento neuroaxial hace sospechar un hematoma. [[L05 s. 10]]',
    gorunumler: [{ ad: 'Corte axial', resim: '../img/literatur/07-hematom.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 571, y: 358, ad: 'Hematoma epidural', metin: 'La colección morada está por detrás de la duramadre. Ante un déficit neurológico que sugiera hematoma se requiere una prueba de imagen urgente. El método preferido es la RM. [[L05 s. 10, 28]]' },
        { x: 497, y: 288, ad: 'Médula espinal', metin: 'La compresión de la médula espinal puede manifestarse con debilidad o adormecimiento de las piernas y alteración de la función esfinteriana. Si hay indicación, la descompresión quirúrgica debe realizarse en las primeras 6 horas. [[L05 s. 10, 28]]' }
      ] }]
  });
})();
