(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Tórax visto de frente y desde el lado izquierdo con dos parches en posición anterolateral',
    giris: 'Para la primera descarga, localice el parche de la cara anterior del tórax y el parche lateral a la altura de la axila izquierda. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: '../img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Parche infraclavicular derecho', metin: 'Se sitúa a la derecha del paciente, bajo la clavícula y lateral al esternón. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Parche medioaxilar izq.', metin: 'El parche apical se coloca en la pared lateral izquierda del tórax, justo debajo de la axila, sobre la línea axilar media. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Montaje de bolsa-mascarilla con la mascarilla, la válvula del paciente y la bolsa de compresión',
    giris: 'Seleccione, empezando por la mascarilla, las partes del montaje que administra la ventilación. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Bolsa-mascarilla', resim: '../img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Mascarilla facial', metin: 'El contacto hermético con la cara y una vía aérea abierta son necesarios para una ventilación eficaz. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Válvula del paciente', metin: 'En la técnica con dos reanimadores, un reanimador ajusta la mascarilla con ambas manos y mantiene abierta la vía aérea. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Bolsa de compresión', metin: 'El otro reanimador comprime la bolsa. Administra la ventilación en aproximadamente un segundo, con el volumen justo para elevar visiblemente el tórax. [[L01 s. 8, 25]]' }
      ]
    }]
  });

  // İki dal da görünür kalır. Seçilen olguda izlenecek yol kalın çizilir.
  function karar(S, baslangic, soru, yollar, secili) {
    const orta = S.w / 2;
    const kanat = S.dar ? 92 : 148;
    const etiket = (x, y, s) => S.t(x, y, s, { a: 'middle', c: 'b' });
    let svg = etiket(orta, 22, baslangic)
      + S.ok([ [orta, 32], [orta, 51] ], { renk: 'muted' })
      + S.cizgi([ [orta, 54], [orta + kanat, 103], [orta, 152], [orta - kanat, 103], [orta, 54] ],
        { dolgu: 'basic-soft', renk: 'basic' })
      + etiket(orta, 99, soru);
    yollar.forEach((dal, i) => {
      const yon = i === 0 ? -1 : 1;
      const x = orta + yon * S.w * 0.25;
      const renk = i === secili ? 'clin' : 'muted';
      const gen = S.w * 0.47;
      svg += S.ok([ [orta + yon * kanat, 103], [x, 103], [x, 184] ], { renk, w: i === secili ? 3.5 : 1.5 })
        + S.t(x + yon * 9, 166, dal[0], { a: i === 0 ? 'end' : 'start', renk, c: 'b k' })
        + S.kutu(x - gen / 2, 188, gen, 62, { yazi: dal[1], dolgu: i === secili ? 'clin-soft' : 'paper', renk, yc: 'b k' });
    });
    return svg;
  }

  function kararAkisi(el, baslik, olgular) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 264], vbDar: [380, 264], oto: false,
      adimlar: olgular.map((o) => ({
        ad: o.ad, metin: o.metin, ciz: (S) => karar(S, o.giris, o.soru, o.yollar, o.dal)
      }))
    });
  }

  const yasam = {
    giris: 'Pida ayuda y evalúe al paciente',
    soru: ['¿Hay signos', 'de vida?'],
    yollar: [ ['No¹', ['Inicie RCP', 'Llame al equipo de parada']], ['Sí', ['Evalúe con ABCDE', 'y trate']] ]
  };
  VIZ.lt01_onleme = (el) => kararAkisi(el, 'Evaluación inicial intrahospitalaria', [
    { ...yasam, ad: 'Con signos de vida', dal: 1, metin: 'Ante un deterioro agudo, reconozca y trate los problemas con ABCDE, monitorice al paciente y, si es necesario, llame al equipo de respuesta urgente. [[L01 s. 14]]' },
    { ...yasam, ad: 'Sospecha de parada', dal: 0, metin: '¹ Si no hay signos de vida o hay dudas, siga la vía de parada cardiaca. La RCP, la llamada al equipo y la obtención del desfibrilador se realizan simultáneamente. [[L01 s. 14]]' }
  ]);

  const ritim = {
    giris: 'Conecte el desfibrilador mientras continúa la RCP',
    soru: ['¿Es el ritmo', 'desfibrilable?'],
    yollar: [ ['Sí', ['Dé una descarga', 'RCP inmediata 2 min']], ['No', ['RCP inmediata 2 min', 'Adrenalina precoz']] ]
  };
  VIZ.lt01_als = (el) => kararAkisi(el, 'Durante la parada, la decisión de descarga depende del ritmo', [
    { ...ritim, ad: 'FV / TV sin pulso', dal: 0, metin: 'Tras la descarga, vuelva a las compresiones sin esperar a comprobar de nuevo el ritmo. Reevalúe el ritmo al final del ciclo de RCP de dos minutos. [[L01 s. 5, 7]]' },
    { ...ritim, ad: 'AESP / asistolia', dal: 1, metin: 'Reanude de inmediato las compresiones y administre 1 mg de adrenalina lo antes posible. Mientras dure la parada, busque y trate las causas reversibles en ambas ramas. [[L01 s. 5, 8]]' }
  ]);

  const sonuclar = [
    { ad: 'RCE sostenido', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'Con una estrategia que prioriza la vía IO, la probabilidad de RCE sostenido puede ser menor.' },
    { ad: 'Supervivencia a 30 días', or: 0.99, alt: 0.84, ust: 1.17, yorum: 'No se ha demostrado la superioridad de priorizar la vía IO en la supervivencia a 30 días.' },
    { ad: 'Buen resultado neurológico', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'En la supervivencia con buen resultado neurológico a los treinta días o al alta, el intervalo de confianza incluye el 1.' }
  ];
  const sayi = (n) => n.toFixed(2).replace('.', ',');
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'OR e intervalos de confianza del 95% para el acceso IO prioritario frente al IV prioritario',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Ver resultado', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'OR (IO primero / IV primero)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
    y: { min: 0, max: 3.4, ad: '' },
    dikey: () => [{ x: 1, renk: 'muted' }],
    ek(S, p, X, Y) {
      return sonuclar.map((s, i) => {
        const y = Y(2.65 - i);
        const renk = i === +p.sonuc ? 'clin' : 'muted';
        return S.t(X(0.78), y - 18, s.ad + ' · ' + sayi(s.or), { c: 'b k', renk })
          + S.cizgi([ [X(s.alt), y], [X(s.ust), y] ], { renk, w: 3 })
          + [s.alt, s.ust].map((n) => S.cizgi([ [X(n), y - 5], [X(n), y + 5] ], { renk })).join('')
          + S.kutu(X(s.or) - 5, y - 5, 10, 10, { r: 0, renk, dolgu: renk });
      }).join('');
    },
    okuma(p) {
      const s = sonuclar[p.sonuc];
      return s.ad + ': OR ' + sayi(s.or) + ' (IC del 95% ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  const tasi = {
    giris: 'Taquiarritmia periparada con pulso',
    soru: ['¿Hay', 'inestabilidad¹?'],
    yollar: [ ['Sí', ['Cardioversión', 'sincronizada']], ['No', ['Valore la duración del QRS', 'y la regularidad del ritmo']] ]
  };
  const bradi = {
    giris: 'Bradicardia · sin inestabilidad o inestabilidad resuelta',
    soru: ['¿Hay riesgo', 'de asistolia?'],
    yollar: [ ['Sí', ['Soporte temporal', 'Avise al experto en estimulación']], ['No', ['Vigile al paciente']] ]
  };
  VIZ.lt01_aritmi = (el) => kararAkisi(el, 'Elección de la vía de tratamiento en las arritmias periparada', [
    { ...tasi, ad: 'Taquiarritmia inestable', dal: 0, metin: '¹ El shock, el síncope con hipotensión grave o mantenida, la isquemia miocárdica, la insuficiencia cardiaca grave o el momento inmediatamente posterior al RCE orientan hacia la cardioversión sincronizada. En el paciente consciente, proporcione sedación o anestesia. [[L01 s. 37]]' },
    { ...tasi, ad: 'Taquiarritmia estable', dal: 1, metin: 'Si el QRS dura menos de 0,12 segundos, siga la rama de QRS estrecho; si dura ese valor o más, la de QRS ancho. En ambas ramas, el tratamiento difiere entre ritmos regulares e irregulares. [[L01 s. 37]]' },
    { ...bradi, ad: 'Bradicardia de alto riesgo', dal: 0, metin: 'La asistolia reciente, el bloqueo de Mobitz II, el bloqueo completo con QRS ancho o una pausa ventricular de más de 3 segundos conllevan riesgo de asistolia. Mientras proporciona soporte temporal, solicite ayuda experta para el marcapasos transvenoso. [[L01 s. 38]]' },
    { ...bradi, ad: 'Bradicardia de bajo riesgo', dal: 1, metin: 'Si no hay signos que amenacen la vida o se ha obtenido una respuesta adecuada al tratamiento inicial, evalúe el riesgo de asistolia. Si no hay signos de riesgo, observe al paciente. [[L01 s. 38]]' }
  ]);
})();
