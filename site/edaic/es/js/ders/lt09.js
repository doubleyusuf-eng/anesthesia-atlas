(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Puanlar ayrık olduğundan iki puan arasında risk kestirimi yapılmaz.
  function riskGrafigi(modeller, baslik) {
    const satirSayisi = Math.max(...modeller.map(m => m.risk.length));
    return {
      baslik, vb: [640, 300], vbDar: [360, 310],
      secenek: { id: 'model', ad: 'Modelo de riesgo', liste: modeller.map(m => ({ d: m.ad, ad: m.ad })) },
      x: { min: 0, max: 100, ad: 'Riesgo estimado (%)', adimlar: [0, 20, 40, 60, 80, 100] },
      y: { min: 0, max: satirSayisi, ad: 'Puntos' },
      ek(S, p, X, Y) {
        const model = modeller.find(m => m.ad === p.model);
        const aralik = satirSayisi / model.risk.length;
        const yukseklik = (Y(0) - Y(aralik)) * 0.54;
        return model.risk.map((risk, puan) => {
          const y = Y(satirSayisi - (puan + 0.5) * aralik);
          return S.t(X(0) - 10, y + 5, String(puan), { a: 'end', c: 'b' })
            + `<rect x="${X(0)}" y="${y - yukseklik / 2}" width="${X(risk) - X(0)}" height="${yukseklik}" rx="3" fill="${S.renk(model.renk)}"/>`
            + S.t(X(risk) + 6, y + 5, risk + '\x25', { c: 'b k' });
        }).join('');
      },
      okuma(p) {
        return modeller.find(m => m.ad === p.model).metin;
      }
    };
  }

  VIZ.lt09_risk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'Apfel · NVPO', risk: [10, 20, 40, 60, 80], renk: 'basic',
      metin: 'El riesgo de náuseas y vómitos posoperatorios es de aproximadamente 40% con dos puntos de Apfel y 80% con cuatro. [[L10 s. 2]]' },
    { ad: 'Apfel · NVPA', risk: [10, 20, 30, 50, 60, 80], renk: 'clin',
      metin: 'El riesgo tras el alta se calcula con una puntuación aparte que incluye también el uso de opioides y las náuseas en la unidad de recuperación. [[L10 s. 3]] En este modelo, dos puntos equivalen a aproximadamente 30%. [[L10 s. 2]]' }
  ], 'Puntuación de Apfel y riesgo estimado en el adulto'));

  VIZ.lt09_azalt = (el) => SEKIL.cizim(el, {
    baslik: 'Riesgos modificables en el mantenimiento anestésico',
    giris: 'Seleccione la jeringa o la bolsa de líquido en la bomba. [[L10 s. 3–4]]',
    gorunumler: [{ ad: 'Sistema de perfusión', resim: '../img/literatur/09-idame.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 333, y: 376, ad: 'Jeringa de propofol', metin: 'El riesgo de NVPO con anestesia intravenosa total con propofol es similar al obtenido al añadir un antagonista de 5-HT₃ o droperidol a la anestesia volátil (A1). [[L10 s. 3]]' },
        { x: 870, y: 184, ad: 'Bolsa de cristaloide', metin: 'La administración de cristaloide intravenoso adicional reduce el riesgo de NVPO (A1). [[L10 s. 4]]' }
      ] }]
  });

  // İki seçenekte de karar ve her iki sonuç görünür. Seçili olgu kendi yolunu vurgular.
  function kararAgaci(baslik, soru, dallar) {
    return {
      baslik, vb: [640, 240], vbDar: [360, 244], oto: false,
      adimlar: dallar.map((dal, secim) => ({
        ad: dal.ad, metin: dal.metin,
        ciz(S) {
          const orta = S.w / 2;
          const karar = [ [orta, 8], [orta + 93, 55], [orta, 102], [orta - 93, 55], [orta, 8] ];
          let svg = S.cizgi(karar, { renk: 'basic', dolgu: 'basic-soft' })
            + S.t(orta, 51, soru, { a: 'middle', c: 'b' });
          dallar.forEach((d, i) => {
            const x = S.w * (i ? 0.75 : 0.25);
            const renk = i === secim ? 'clin' : 'muted';
            const genislik = S.dar ? 166 : 244;
            svg += S.ok([ [orta, 103], [orta, 119], [x, 119], [x, 164] ], { renk, w: i === secim ? 3 : 1.5 })
              + S.t(x + (i ? -12 : 12), 148, d.yanit, { a: i ? 'end' : 'start', renk, c: 'b' })
              + S.kutu(x - genislik / 2, 168, genislik, 65, { yazi: d.eylem, renk,
                dolgu: i === secim ? 'clin-soft' : 'paper', yc: 'b k', w: i === secim ? 3 : 1 });
          });
          return svg;
        }
      }))
    };
  }

  VIZ.lt09_koru = (el) => SEKIL.adim(el, kararAgaci('Profilaxis en el adulto con riesgo', ['¿Tres o más', 'factores de riesgo?'], [
    { ad: '1–2 factores', yanit: 'No', eylem: ['Dar dos fármacos', 'Reducir el riesgo'],
      metin: 'Con uno o dos factores de riesgo se aplican conjuntamente dos antieméticos y medidas que reducen el riesgo basal. [[L10 s. 8]]' },
    { ad: '≥3 factores', yanit: 'Sí', eylem: ['Tres o cuatro fármacos', 'Minimizar el riesgo'],
      metin: 'El algoritmo de la guía muestra tres o cuatro fármacos. [[L10 s. 8]] La evidencia de los fármacos adicionales es limitada. [[L10 s. 6]] Reducir los riesgos modificables es especialmente importante. [[L10 s. 6–7]]' }
  ]));

  VIZ.lt09_tedavi = (el) => SEKIL.adim(el, kararAgaci('Elección del rescate cuando aparecen NVPO', ['¿Recibió', 'profilaxis?'], [
    { ad: 'Recibió profilaxis', yanit: 'Sí', eylem: ['Dar un antiemético', 'de otra clase'],
      metin: 'Si la profilaxis fracasa, se elige una clase distinta. [[L10 s. 7]] Si no hay alternativa y han pasado más de seis horas, puede considerarse una segunda dosis de un antagonista de 5-HT₃ o de una butirofenona. [[L10 s. 7]] El palonosetrón, el aprepitant y el fosaprepitant, de acción prolongada, no se repiten en la URPA. [[L10 s. 7]]' },
    { ad: 'No recibió profilaxis', yanit: 'No', eylem: ['Dar ondansetrón', 'o droperidol'],
      metin: 'En el paciente que no había recibido antieméticos, el ondansetrón 4–8 mg o el droperidol 1–1,25 mg son opciones de rescate eficaces (A3). [[L10 s. 7]]' }
  ]));

  VIZ.lt09_cocuk = (el) => SEKIL.grafik(el, riskGrafigi([
    { ad: 'VPOP', risk: [5, 6, 13, 21, 36, 48, 52], renk: 'basic',
      metin: 'En el modelo VPOP cambia el peso de la edad en la puntuación. [[L10 s. 9]] Con tres puntos, el riesgo estimado de vómito posoperatorio es 21%. [[L10 s. 9]]' },
    { ad: 'POVOC', risk: [9, 10, 30, 55, 70], renk: 'clin',
      metin: 'En el modelo POVOC, cada uno de los cuatro criterios suma un punto. [[L10 s. 9]] Con tres puntos, el riesgo estimado de vómito posoperatorio es 55%. [[L10 s. 9]]' }
  ], 'Riesgo de vómito posoperatorio en el niño según la puntuación'));

  VIZ.lt09_kurum = (el) => SEKIL.cizim(el, {
    baslik: 'Acceso al rescate en la recuperación',
    giris: 'Examine en la zona de recuperación el síntoma, el equipo asistencial y el acceso al fármaco de rescate. [[L10 s. 7–8, 11]]',
    gorunumler: [{ ad: 'Zona de recuperación', resim: '../img/literatur/09-derlenme.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 275, y: 301, ad: 'Reconocimiento del síntoma', metin: 'Se garantiza que el paciente que presenta náuseas o vómitos en la recuperación pese a la profilaxis acceda a un tratamiento de rescate oportuno. [[L10 s. 7, 11]]' },
        { x: 572, y: 193, ad: 'Equipo asistencial', metin: 'Al elegir el fármaco de rescate, el equipo tiene en cuenta la clase del fármaco profiláctico y el momento en que se administró. [[L10 s. 7]]' },
        { x: 891, y: 279, ad: 'Acceso al fármaco de rescate', metin: 'El centro incluye en la vía asistencial, además de la profilaxis multimodal, el tratamiento de rescate oportuno. [[L10 s. 11]]' }
      ] }]
  });
})();
