(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt03_tarama = (el) => SEKIL.grafik(el, {
    baslik: 'Relationship between body weight and the minimum recommended crystalloid volume in the first three hours',
    vb: [640, 285], vbDar: [360, 260],
    x: {min: 40, max: 120, ad: 'Weight used in the calculation (kg)', adimlar: [40, 60, 80, 100, 120]},
    y: {min: 0, max: 4, ad: 'Crystalloid (L)', adimlar: [0, 1, 2, 3, 4]},
    param: [{id: 'kg', ad: 'Weight', min: 40, max: 120, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [{f: kg => kg * 0.030, renk: 'basic', ad: '30 mL/kg', adYer: 0.72}],
    noktalar: p => [{x: p.kg, y: p.kg * 0.030, renk: 'clin'}],
    ek: (S, p, X, Y) => S.cizgi([ [X(40), Y(p.kg * 0.030)], [X(p.kg), Y(p.kg * 0.030)], [X(p.kg), Y(0)] ], {renk: 'clin', kesik: true, w: 1.5}),
    okuma: p => 'In sepsis-induced hypoperfusion or septic shock, for ' + p.kg + ' kg, the recommended initial volume in the first 3 hours is at least <b>' + (p.kg * 0.030).toLocaleString('en-GB') + ' L</b> of crystalloid (conditional recommendation). [[L08 s. 18]] Actual weight is used. If BMI is >30 kg/m², ideal or adjusted weight may also be chosen. The fluid requirement is reassessed at frequent intervals. [[L08 s. 18]]'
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
      svg += S.t(x + (i ? -9 : 9), 181, i ? 'No' : 'Yes', {a: i ? 'end' : 'start', c: 'k', renk});
      svg += S.kutu(x - gen / 2, sonuc, gen, 58, {renk, dolgu: secili ? 'clin-soft' : 'paper', yazi: etiket, yc: 'b k'});
    });
    return svg;
  }

  function kararSekli(el, baslik, olgular) {
    return SEKIL.adim(el, {baslik, vb: [640, 275], vbDar: [360, 275], oto: false,
      adimlar: olgular.map(o => ({ad: o.ad, metin: o.metin, ciz: S => karar(S, o)}))});
  }

  const acil = {
    soru: ['Septic shock or', 'probable /', 'definite sepsis?'],
    evet: ['Start immediately', 'Ideal time ≤1 hour'], hayir: ['Assess the likelihood', 'rapidly']
  };
  const kusku = {
    soru: ['In a patient without shock,', 'after rapid investigation', 'does suspicion persist?'],
    evet: ['From the first suspicion', '≤3 h'], hayir: ['If likelihood is low,', 'defer, monitor closely']
  };
  VIZ.lt03_enfeksiyon = (el) => kararSekli(el, 'Timing of antimicrobial therapy by likelihood of infection and presence of shock', [
    {...acil, ad: 'Septic shock', yol: 0, metin: 'In possible, probable or definite septic shock, antimicrobial therapy is started immediately, ideally within one hour of recognition. The same timing applies to probable or definite sepsis without shock. [[L08 s. 22–23]]'},
    {...acil, ad: 'Possible sepsis without shock', yol: 1, metin: 'If sepsis is only possible and there is no shock, infectious and non-infectious causes are rapidly investigated. [[L08 s. 22–23]]'},
    {...kusku, ad: 'Suspicion persists', yol: 0, metin: 'In possible sepsis without shock, if suspicion persists after rapid investigation, giving antimicrobials within three hours of the first suspicion of sepsis is suggested. [[L08 s. 22–23]]'},
    {...kusku, ad: 'Low likelihood', yol: 1, metin: 'If there is no shock and the likelihood of infection is low, antimicrobial therapy may be deferred under close monitoring. [[L08 s. 22–23]]'}
  ]);

  VIZ.lt03_dolasim = (el) => kararSekli(el, 'Adding drugs in septic shock according to the vasopressor requirement', [
    {ad: 'On noradrenaline,', soru: ['Noradrenaline', 'requirement', 'is it rising?'], evet: ['Add vasopressin'], hayir: ['Continue to monitor', 'MAP and perfusion'], yol: 0,
      metin: 'The first vasopressor is noradrenaline. If the required dose keeps rising, adding vasopressin is conditionally suggested. [[L08 s. 41]]'},
    {ad: 'On two vasopressors,', soru: ['Despite two drugs,', 'is MAP below', 'target?'], evet: ['Add adrenaline'], hayir: ['Continue to monitor', 'MAP and perfusion'], yol: 0,
      metin: 'If MAP is inadequate despite noradrenaline and vasopressin, adding adrenaline is conditionally suggested. If vasopressin is not available, adrenaline can be added directly to noradrenaline. [[L08 s. 41]]'}
  ]);

  VIZ.lt03_solunum = (el) => SEKIL.cizim(el, {
    baslik: 'Placement of the high-flow nasal cannula on the patient',
    giris: 'In sepsis-induced acute hypoxaemic respiratory failure, if PaO₂/FiO₂ is <200 or SpO₂/FiO₂ is <235, a high-flow nasal cannula is suggested rather than conventional oxygen. [[L08 s. 47]]',
    gorunumler: [{ad: 'Nasal interface', resim: '../img/literatur/03-kanul.webp', en: 1024, boy: 683, noktalar: [
      {x: 586, y: 279, ad: 'Nasal prongs', metin: 'The high-flow gas is delivered to the patient through a nasal cannula. [[L08 s. 47–48]]'},
      {x: 372, y: 493, ad: 'Gas delivery tubing', metin: 'A high-flow system can provide a higher flow and oxygen fraction than conventional oxygen therapy. [[L08 s. 48]]'}
    ]}]
  });

  const bobrek = {soru: ['In acute kidney injury,', 'is there a definite', 'indication for RRT?'],
    evet: ['Continuous or intermittent:', 'choose a method'], hayir: ['Do not start routine', 'RRT']};
  VIZ.lt03_destek = (el) => kararSekli(el, 'Acute kidney injury in sepsis: when to use renal replacement therapy (RRT)', [
    {...bobrek, ad: 'No definite indication', yol: 1, metin: 'In sepsis or septic shock with acute kidney injury, the guideline suggests against starting renal replacement therapy without a definite indication (conditional recommendation, moderate-certainty evidence). [[L08 s. 56]]'},
    {...bobrek, ad: 'RRT needed', yol: 0, metin: 'If acute kidney injury requires renal replacement therapy, either a continuous or an intermittent method may be used (conditional recommendation, low-certainty evidence). [[L08 s. 56]]'}
  ]);

  VIZ.lt03_iyilesme = (el) => SEKIL.cizim(el, {
    baslik: 'Supervised walking exercise after discharge',
    giris: 'Physical rehabilitation after discharge is suggested for survivors who received invasive mechanical ventilation for more than 48 hours during a sepsis admission (conditional recommendation, low-certainty evidence). [[L08 s. 62]]',
    gorunumler: [{ad: 'Walking exercise', resim: '../img/literatur/03-rehabilitasyon.webp', en: 1024, boy: 683, noktalar: [
      {x: 617, y: 606, ad: 'Step exercise', metin: 'Walking exercise is one example of physical rehabilitation. The format and intensity of the programme may vary according to the patient\'s needs. [[L08 s. 62]]'},
      {x: 269, y: 180, ad: 'Physiotherapist', metin: 'The duration and delivery of rehabilitation depend on local resources and the individual patient\'s needs. [[L08 s. 62]]'}
    ]}]
  });
})();
