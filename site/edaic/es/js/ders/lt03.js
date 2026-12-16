(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt03_tarama = (el) => SEKIL.grafik(el, {
    baslik: 'Relación entre el peso y el volumen mínimo recomendado de cristaloide en las primeras tres horas',
    vb: [640, 285], vbDar: [360, 260],
    x: {min: 40, max: 120, ad: 'Peso usado en el cálculo (kg)', adimlar: [40, 60, 80, 100, 120]},
    y: {min: 0, max: 4, ad: 'Cristaloide (L)', adimlar: [0, 1, 2, 3, 4]},
    param: [{id: 'kg', ad: 'Peso', min: 40, max: 120, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [{f: kg => kg * 0.030, renk: 'basic', ad: '30 mL/kg', adYer: 0.72}],
    noktalar: p => [{x: p.kg, y: p.kg * 0.030, renk: 'clin'}],
    ek: (S, p, X, Y) => S.cizgi([ [X(40), Y(p.kg * 0.030)], [X(p.kg), Y(p.kg * 0.030)], [X(p.kg), Y(0)] ], {renk: 'clin', kesik: true, w: 1.5}),
    okuma: p => 'En la hipoperfusión por sepsis o el shock séptico, para ' + p.kg + ' kg el volumen inicial recomendado en las primeras 3 horas es de al menos <b>' + (p.kg * 0.030).toLocaleString('es-ES') + ' L</b> de cristaloide (recomendación condicional). [[L08 s. 18]] Se usa el peso real. Si el IMC es >30 kg/m², también puede elegirse el peso ideal o ajustado. La necesidad de volumen se reevalúa a intervalos frecuentes. [[L08 s. 18]]'
  });

  // Her olguda kararın iki olası sonucu görünür. Seçili olgunun yolu vurgulanır.
  function karar(S, olgu) {
    const orta = S.w / 2, yarim = S.dar ? 144 : 165;
    const kol = S.w / 4, gen = S.dar ? 170 : 246;
    const merkez = 74, alt = 136, sonuc = 203;
    let svg = S.cizgi([ [orta, 12], [orta + yarim, merkez], [orta, alt], [orta - yarim, merkez], [orta, 12] ],
      {renk: 'basic', dolgu: 'basic-soft'});
    svg += S.t(orta, merkez - (olgu.soru.length - 1) * 9 + 5, olgu.soru, {a: 'middle', c: 'b', lh: 18});
    [olgu.evet, olgu.hayir].forEach((etiket, i) => {
      const x = i ? orta + kol : orta - kol;
      const secili = i === olgu.yol, renk = secili ? 'clin' : 'muted';
      svg += S.ok([ [orta, alt], [orta, 151], [x, 151], [x, sonuc - 3] ], {renk, kesik: !secili, w: secili ? 3 : 1.5});
      svg += S.t(x + (i ? -9 : 9), 181, i ? 'No' : 'Sí', {a: i ? 'end' : 'start', c: 'k', renk});
      svg += S.kutu(x - gen / 2, sonuc, gen, 58, {renk, dolgu: secili ? 'clin-soft' : 'paper', yazi: etiket, yc: 'b k'});
    });
    return svg;
  }

  function kararSekli(el, baslik, olgular) {
    return SEKIL.adim(el, {baslik, vb: [640, 275], vbDar: [360, 275], oto: false,
      adimlar: olgular.map(o => ({ad: o.ad, metin: o.metin, ciz: S => karar(S, o)}))});
  }

  const acil = {
    soru: ['¿Shock séptico o', 'sepsis muy probable /', 'confirmada?'],
    evet: ['Iniciar ya', 'Ideal: ≤1 h'], hayir: ['Valorar pronto', 'la probabilidad']
  };
  const kusku = {
    soru: ['Sin shock,', 'tras la evaluación rápida,', '¿sigue la sospecha?'],
    evet: ['Desde la primera', 'sospecha, ≤3 h'], hayir: ['Si es poco probable,', 'diferir y vigilar de cerca']
  };
  VIZ.lt03_enfeksiyon = (el) => kararSekli(el, 'Momento del tratamiento antimicrobiano según la probabilidad de infección y la presencia de shock', [
    {...acil, ad: 'Shock séptico', yol: 0, metin: 'En el shock séptico posible, muy probable o confirmado, el tratamiento antimicrobiano se inicia de inmediato, idealmente en la primera hora desde el reconocimiento. El mismo plazo rige en la sepsis muy probable o confirmada sin shock. [[L08 s. 22–23]]'},
    {...acil, ad: 'Sepsis posible sin shock', yol: 1, metin: 'Si la sepsis solo es posible y no hay shock, se investigan con rapidez las causas infecciosas y no infecciosas. [[L08 s. 22–23]]'},
    {...kusku, ad: 'La sospecha persiste', yol: 0, metin: 'En la sepsis posible sin shock, si la sospecha persiste tras la investigación rápida, se recomienda administrar el antimicrobiano en las tres horas siguientes a la primera sospecha de sepsis. [[L08 s. 22–23]]'},
    {...kusku, ad: 'Probabilidad baja', yol: 1, metin: 'Si no hay shock y la probabilidad de infección es baja, el tratamiento antimicrobiano puede diferirse con una vigilancia estrecha. [[L08 s. 22–23]]'}
  ]);

  VIZ.lt03_dolasim = (el) => kararSekli(el, 'Fármacos que se añaden en el shock séptico según la necesidad de vasopresor', [
    {ad: 'Con noradrenalina', soru: ['¿Aumenta la', 'necesidad de', 'noradrenalina?'], evet: ['Añadir vasopresina'], hayir: ['Seguir controlando', 'PAM y perfusión'], yol: 0,
      metin: 'El primer vasopresor es la noradrenalina. Si la dosis necesaria aumenta progresivamente, se recomienda de forma condicional añadir vasopresina. [[L08 s. 41]]'},
    {ad: 'Con dos vasopresores', soru: ['Pese a ambos fármacos,', '¿PAM inferior', 'al objetivo?'], evet: ['Añadir adrenalina'], hayir: ['Seguir controlando', 'PAM y perfusión'], yol: 0,
      metin: 'Si la PAM es insuficiente a pesar de la noradrenalina y la vasopresina, se recomienda de forma condicional añadir adrenalina. Si no se dispone de vasopresina, la adrenalina puede añadirse directamente a la noradrenalina. [[L08 s. 41]]'}
  ]);

  VIZ.lt03_solunum = (el) => SEKIL.cizim(el, {
    baslik: 'Colocación de la cánula nasal de alto flujo en el paciente',
    giris: 'En la insuficiencia respiratoria hipoxémica aguda por sepsis, si PaO₂/FiO₂ es <200 o SpO₂/FiO₂ es <235, se recomienda la cánula nasal de alto flujo en lugar del oxígeno convencional. [[L08 s. 47]]',
    gorunumler: [{ad: 'Interfaz nasal', resim: '../img/literatur/03-kanul.webp', en: 1024, boy: 683, noktalar: [
      {x: 586, y: 279, ad: 'Puntas nasales', metin: 'El gas de alto flujo se administra al paciente mediante una cánula nasal. [[L08 s. 47–48]]'},
      {x: 372, y: 493, ad: 'Tubo de gas', metin: 'El sistema de alto flujo puede proporcionar un flujo y una fracción de oxígeno mayores que la oxigenoterapia convencional. [[L08 s. 48]]'}
    ]}]
  });

  const bobrek = {soru: ['En la lesión renal aguda,', '¿hay una indicación', 'definida de TRR?'],
    evet: ['Elegir método continuo', 'o intermitente'], hayir: ['No iniciar TRR', 'de rutina']};
  VIZ.lt03_destek = (el) => kararSekli(el, 'Lesión renal aguda en la sepsis: decisión sobre el tratamiento renal sustitutivo (TRR)', [
    {...bobrek, ad: 'Sin indicación definida', yol: 1, metin: 'Cuando la sepsis o el shock séptico se acompañan de lesión renal aguda, si no hay una indicación definida se recomienda no iniciar el tratamiento renal sustitutivo (condicional, evidencia moderada). [[L08 s. 56]]'},
    {...bobrek, ad: 'TRR necesario', yol: 0, metin: 'Si la lesión renal aguda requiere tratamiento renal sustitutivo, puede usarse un método continuo o intermitente (condicional, evidencia baja). [[L08 s. 56]]'}
  ]);

  VIZ.lt03_iyilesme = (el) => SEKIL.cizim(el, {
    baslik: 'Ejercicio de marcha supervisado tras el alta',
    giris: 'Se recomienda ofrecer rehabilitación física tras el alta a los supervivientes que recibieron ventilación mecánica invasiva durante más de 48 horas en el ingreso por sepsis (condicional, evidencia baja). [[L08 s. 62]]',
    gorunumler: [{ad: 'Ejercicio de marcha', resim: '../img/literatur/03-rehabilitasyon.webp', en: 1024, boy: 683, noktalar: [
      {x: 617, y: 606, ad: 'Ejercicio de pasos', metin: 'El ejercicio de marcha es un ejemplo de rehabilitación física. La forma y la intensidad del programa pueden variar según las necesidades del paciente. [[L08 s. 62]]'},
      {x: 269, y: 180, ad: 'Fisioterapeuta', metin: 'La duración y la modalidad de la rehabilitación se determinan en función de los recursos locales y de las características del paciente. [[L08 s. 62]]'}
    ]}]
  });
})();
