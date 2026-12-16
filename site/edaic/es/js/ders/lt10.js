(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortala = { a: 'middle', c: 'b' };
  const asamalar = [
    { ad: 'Cribado', toplam: 5244, ana: 574, diger: 4670, kollar: ['Texto completo', 'Excl. en cribado'], ust: 'Registros cribados' },
    { ad: 'Elegibilidad', toplam: 574, ana: 99, diger: 475, kollar: ['Incluidos', 'Excluidos'], ust: 'Textos completos evaluados' },
    { ad: 'Tipo de estudio', toplam: 99, ana: 61, diger: 38, kollar: ['Ensayos aleatorizados', 'Revisiones sistemáticas'], ust: 'Estudios incluidos' }
  ];
  VIZ.lt10_kanit = el => SEKIL.sahne(el, {
    baslik: 'Selección de estudios en la búsqueda principal', vb: [640, 206], vbDar: [360, 206],
    secenek: { id: 'asama', ad: 'Fase de selección', liste: asamalar.map((a, i) => ({ d: String(i), ad: a.ad })) },
    ciz(S, t, p) {
      const a = asamalar[p.asama], w = S.w, pad = 12, aralik = 22;
      const pay = (w - pad * 2 - aralik) * a.ana / a.toplam;
      const ayrim = pad + pay, son = w - pad;
      function serit(sol, sag, kayma, renk) {
        return '<path fill="' + S.renk(renk) + '" d="M' + sol + ' 51 H' + sag +
          ' V76 C' + sag + ' 106 ' + (sag + kayma) + ' 106 ' + (sag + kayma) + ' 133 V142 H' + (sol + kayma) +
          ' V133 C' + (sol + kayma) + ' 106 ' + sol + ' 106 ' + sol + ' 76 Z"/>';
      }
      return S.t(w/2, 30, a.ust + ' · ' + a.toplam, ortala)
        + serit(pad + aralik/2, ayrim + aralik/2, -aralik/2, 'basic')
        + serit(ayrim + aralik/2, son - aralik/2, aralik/2, 'clin')
        + S.t(pad, 169, String(a.ana), { c: 'b', renk: 'basic' }) + S.t(pad, 190, a.kollar[0])
        + S.t(son, 169, String(a.diger), { a: 'end', c: 'b', renk: 'clin' }) + S.t(son, 190, a.kollar[1], { a: 'end' });
    },
    metin: p => {
      const a = asamalar[p.asama];
      return a.ust + ': ' + a.toplam + '. La anchura de las bandas muestra la proporción de los dos grupos en esta fase. [[L12 s. 4]]';
    }
  });

  // İki yol da görünür. Etkin dalın çizgisi kalın ve sürekli, diğerininki kesiktir.
  function karar(el, cfg) {
    return SEKIL.adim(el, {
      baslik: cfg.soru.join(' '), vb: [640, 300], vbDar: [380, 300], oto: false,
      adimlar: cfg.dallar,
      ortak(S, etkin) {
        const w = S.w, orta = w/2, yari = S.dar ? 122 : 130;
        let svg = S.t(orta, 22, cfg.evre, { ...ortala, renk: 'clin' })
          + S.cizgi([ [orta, 37], [orta+yari, 88], [orta, 139], [orta-yari, 88], [orta, 37] ],
            { renk: 'basic', dolgu: 'basic-soft' })
          + S.t(orta, 84, cfg.soru, ortala);
        cfg.dallar.forEach((dal, i) => {
          const x = i ? 3*w/4 : w/4, yon = i ? 1 : -1;
          const kenar = orta + yon * yari * .5, renk = etkin === i ? 'accent' : 'muted';
          svg += S.ok([ [kenar, 114], [x, 152], [x, 192] ], { renk, w: etkin === i ? 3.4 : 1.6, kesik: etkin !== i })
            + S.t(x + yon * 13, 178, i ? 'No' : 'Sí', { a: i ? 'start' : 'end', c: 'b', renk })
            + S.kutu(i*w/2+5, 197, w/2-10, 82, { yazi: dal.eylem, renk, dolgu: etkin === i ? 'accent-soft' : 'paper', yc: 'b', lh: 19 });
        });
        return svg;
      }
    });
  }
  VIZ.lt10_zaman = el => karar(el, {
    evre: 'Tras el nacimiento del bebé', soru: ['¿Tomó antes', 'paracetamol oral?'],
    dallar: [
      { ad: 'Lo tomó', eylem: ['AINE', '+ dexametasona IV', '8–10 mg'], metin: 'Si no hay contraindicación, se administran un AINE y dexametasona IV. [[L12 s. 5]]' },
      { ad: 'No lo tomó', eylem: ['Paracetamol IV', '+ AINE', '+ dexametasona IV', '8–10 mg'], metin: 'Si no se tomó la dosis oral antes de la cirugía, tras el parto también se administra paracetamol IV. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_yol = el => karar(el, {
    evre: 'Cesárea electiva · anestesia neuroaxial', soru: ['¿Técnica primaria', 'epidural?'],
    dallar: [
      { ad: 'Epidural', eylem: ['Morfina epidural', '2–3 mg o', 'diamorfina epidural', '2–3 mg'], metin: 'El catéter epidural utilizado para la anestesia primaria ofrece una vía alternativa para el opioide de acción prolongada. [[L12 s. 2]]' },
      { ad: 'Raquídea', eylem: ['Morfina intratecal', '50–100 µg o', 'diamorfina intratecal', '300 µg'], metin: 'Aumentar la morfina intratecal por encima de 100 µg no mejora la puntuación de dolor y aumenta los efectos adversos. [[L12 s. 13]]' }
    ]
  });
  VIZ.lt10_derlenme = el => karar(el, {
    evre: 'Planta · paracetamol + AINE pautados', soru: ['¿Hace falta analgesia', 'de rescate?'],
    dallar: [
      { ad: 'Precisa más analgesia', eylem: ['Mantener pauta básica', '+ opioide oral'], metin: 'Si no hay contraindicación, se mantiene la analgesia básica pautada. Para el rescate, o cuando no se pueden aplicar los demás métodos recomendados, puede usarse un opioide oral. [[L12 s. 5]]' },
      { ad: 'Dolor controlado', eylem: ['Mantener pauta básica', 'Oral o IV'], metin: 'Si no hay contraindicación, el paracetamol y un AINE se administran de forma pautada por vía oral o intravenosa. [[L12 s. 5]]' }
    ]
  });
  VIZ.lt10_alternatif = el => SEKIL.cizim(el, {
    baslik: 'Dispositivos para administrar anestésico local en la herida',
    giris: 'Si no se administró un opioide neuroaxial de acción prolongada, el anestésico local puede aplicarse en la herida en dosis única o en infusión continua. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Analgesia en herida', resim: '../img/literatur/10-yara.webp', en: 1024, boy: 683, noktalar: [
      { x: 210, y: 368, ad: 'Jeringa de infiltración', metin: 'En la opción de dosis única, el anestésico local se infiltra en la zona de la herida. [[L12 s. 2]]' },
      { x: 582, y: 287, ad: 'Bomba de infusión', metin: 'La infusión continua en la herida es una alternativa a la infiltración en dosis única. [[L12 s. 5]]' },
      { x: 492, y: 598, ad: 'Catéter de herida', metin: 'En la administración continua, el anestésico local se administra en la herida. [[L12 s. 5]]' }
    ] }]
  });
  VIZ.lt10_destek = el => SEKIL.cizim(el, {
    baslik: 'Faja abdominal y dispositivo TENS',
    giris: 'La faja y la estimulación nerviosa eléctrica transcutánea (TENS) son opciones de apoyo tras la cesárea. [[L12 s. 2]]',
    gorunumler: [{ ad: 'Apoyo posoperatorio', resim: '../img/literatur/10-destek.webp', en: 1024, boy: 683, noktalar: [
      { x: 247, y: 361, ad: 'Faja abdominal', metin: 'En dos metanálisis, la faja redujo el malestar a las 24 y 48 h. La reducción de la puntuación de dolor se observó solo en uno. [[L12 s. 12]]' },
      { x: 580, y: 365, ad: 'Equipo TENS', metin: 'La TENS puede considerarse como complemento de la analgesia. [[L12 s. 2]]' },
      { x: 908, y: 477, ad: 'Electrodo cutáneo', metin: 'Con la TENS, la puntuación de dolor y la necesidad total de analgésicos fueron menores a las 24 h. [[L12 s. 12]]' }
    ] }]
  });
})();
