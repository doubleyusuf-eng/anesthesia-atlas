(function () {
  'use strict';
  const VIZ = window.VIZ;

  // İki olguyu aynı ağaçta tutarak yalnız seçilen yolu vurgula.
  function dallar(S, soru, sonuclar, secili) {
    const orta = S.w / 2;
    const yariEn = S.dar ? 130 : 156;
    const karar = [ [orta, 8], [orta + yariEn, 68], [orta, 128], [orta - yariEn, 68], [orta, 8] ];
    let svg = S.cizgi(karar, { dolgu: 'basic-soft', renk: 'basic' })
      + S.t(orta, 64, soru, { a: 'middle', c: 'b' });
    sonuclar.forEach((satirlar, i) => {
      const x = S.w * (i ? 0.745 : 0.255);
      const y = 128 - Math.abs(x - orta) * 60 / yariEn;
      const sec = i === secili;
      const renk = sec ? 'accent' : 'muted';
      svg += S.ok([ [x, y], [x, 168] ], { renk, w: sec ? 3.5 : 1.6 })
        + S.t(x + 8, 149, i ? 'No' : 'Sí', { c: 'b k', renk })
        + S.kutu(x - S.w * 0.233, 174, S.w * 0.466, 62, { renk, dolgu: sec ? 'accent-soft' : 'paper' })
        + S.t(x, 201, satirlar, { a: 'middle', c: sec ? 'b k' : 'k' });
    });
    return svg;
  }

  function olgular(soru, sonuclar, olgu) {
    return {
      baslik: soru.join(' '), vb: [600, 249], vbDar: [360, 249], oto: false,
      adimlar: olgu.map(([ad, metin], i) => ({
        ad, metin, ciz: (S) => dallar(S, soru, sonuclar, i)
      }))
    };
  }

  VIZ.lt06_anemi = (el) => SEKIL.grafik(el, {
    baslik: 'Tiempo reservado para tratar la anemia',
    vb: [620, 245], vbDar: [360, 260],
    x: { min: 0, max: 8, ad: 'Semanas desde el inicio del tratamiento', adimlar: [0, 1, 2, 3, 8] },
    y: { min: 0, max: 3, ad: '' },
    secenek: { id: 'yol', ad: 'Vía de tratamiento', liste: [
      { d: 'iv', ad: 'Estímulo parenteral' }, { d: 'oral', ad: 'Hierro oral' }
    ] },
    ek(S, p, X, Y) {
      const araliklar = [
        { ad: 'Estímulo parenteral', id: 'iv', alt: 1, ust: 2, y: 2 },
        { ad: 'Corrección oral', id: 'oral', alt: 3, ust: 8, y: 0.65 }
      ];
      return araliklar.map((a) => {
        const etkin = p.yol === a.id;
        const renk = etkin ? 'accent' : 'muted';
        const y = Y(a.y);
        return S.t(X(0) + 6, y - 21, a.ad + ' · ' + a.alt + '–' + a.ust + ' semanas', { c: etkin ? 'b' : 'k', renk })
          + S.cizgi([ [X(a.alt), y], [X(a.ust), y] ], { renk, w: etkin ? 8 : 3 })
          + [a.alt, a.ust].map((v) => S.daire(X(v), y, 5, { renk, dolgu: 'paper' })).join('');
      }).join('');
    },
    okuma: (p) => p.yol === 'iv'
      ? 'En la anemia no complicada se recomienda reservar 1–2 semanas tras la estimulación parenteral de la eritropoyesis (2C). [[L04 s. 5]]'
      : 'En el tratamiento oral de la anemia ferropénica y en las causas complejas de anemia pueden necesitarse 3–8 semanas (2C). [[L04 s. 5]]'
  });

  VIZ.lt06_antitrombotik = (el) => SEKIL.adim(el, olgular(
    ['¿Acl. de creatinina', '>50 mL/min?'],
    [ ['Tras la última dosis', 'Esperar 3 días'], ['Tras la última dosis', 'Esperar 5 días'] ],
    [ ['ClCr >50', 'En procedimientos con riesgo hemorrágico moderado o alto, se esperan 3 días tras la última dosis de dabigatrán. No se recomienda terapia puente (1C). [[L04 s. 6]]'],
      ['ClCr 30–50', 'Si el aclaramiento de creatinina es de 30–50 mL/min, se dejan 5 días entre la última dosis y un procedimiento con riesgo hemorrágico moderado o alto. No se recomienda terapia puente (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_komorbid = (el) => SEKIL.adim(el, olgular(
    ['¿Hay inhibidor', 'del factor?'],
    [ ['rFVIIa o', 'CCP activado'], ['Concentrado del', 'factor deficitario'] ],
    [ ['Con inhibidor', 'En la hemofilia con inhibidor se considera el factor VII activado recombinante o el concentrado de complejo protrombínico activado (2C). [[L04 s. 6]]'],
      ['Sin inhibidor', 'En la hemofilia A o B con hemorragia mayor o cirugía mayor se recomienda la reposición con concentrado de factor derivado del plasma o recombinante (1C). [[L04 s. 6]]'] ]
  ));

  VIZ.lt06_kalp_ort = (el) => SEKIL.cizim(el, {
    baslik: 'Fijación intramedular de una fractura trocantérea de fémur',
    giris: 'Siga sobre los puntos el trazo de fractura y el recorrido del implante dentro del hueso. [[L04 s. 7]]',
    gorunumler: [{ ad: 'Corte frontal', resim: '../img/literatur/06-kalca.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 452, y: 593, ad: 'Trazo de fractura trocantérea', metin: 'La guía recomienda tratar la fractura de cadera en las primeras 48 horas para reducir las complicaciones perioperatorias (1B). [[L04 s. 7]]' },
        { x: 590, y: 835, ad: 'Clavo intramedular', metin: 'En la fractura trocantérea de fémur, el enclavado intramedular proximal puede reducir la pérdida de sangre (1B). [[L04 s. 7]]' },
        { x: 325, y: 283, ad: 'Tornillo a la cabeza femoral', metin: 'En el dibujo, la fijación proximal atraviesa el cuello femoral y termina dentro de la cabeza. [[L04 s. 7]]' }
      ] }]
  });

  VIZ.lt06_visseral_gis = (el) => SEKIL.cizim(el, {
    baslik: 'Ligadura endoscópica de varices esofágicas con bandas',
    giris: 'Compare la vena dilatada con la variz atrapada por la banda. [[L04 s. 8]]',
    gorunumler: [{ ad: 'Vista endoscópica', resim: '../img/literatur/06-varis.webp', en: 1024, boy: 683,
      kirp: [156, 0, 708, 683], noktalar: [
        { x: 245, y: 281, ad: 'Variz esofágica', metin: 'En la hemorragia aguda por varices se recomienda un fármaco vasoconstrictor esplácnico junto con endoscopia intervencionista temprana (1B). [[L04 s. 8]]' },
        { x: 730, y: 422, ad: 'Banda de ligadura', metin: 'En la profilaxis secundaria de la hemorragia por varices en la cirrosis se recomienda la ligadura endoscópica con bandas junto con un betabloqueante (1C). [[L04 s. 8]]' },
        { x: 690, y: 380, ad: 'Variz ligada', metin: 'Una vez logrado el control inicial de la hemorragia con medicación y ligadura con bandas, en pacientes cirróticos seleccionados de alto riesgo puede considerarse el TIPS en las 72 horas siguientes a la endoscopia (2C). [[L04 s. 8]]' }
      ] }]
  });

  VIZ.lt06_obst_masif = (el) => SEKIL.adim(el, olgular(
    ['¿Hipofibrinogenemia', 'demostrada?'],
    [ ['Reponer', 'fibrinógeno'], ['No dar fibrinógeno', 'empírico'] ],
    [ ['Déficit documentado', 'Si se detecta hipofibrinogenemia en una hemorragia posparto en curso, se recomienda la reposición de fibrinógeno (1B). [[L04 s. 9]]'],
      ['Déficit no demostrado', 'No se recomienda el fibrinógeno preventivo. Con hemorragia activa y fibrinógeno >2 g/L o FIBTEM A5 >12 mm no hay indicación de reposición (1B). [[L04 s. 9]]'] ]
  ));
})();
