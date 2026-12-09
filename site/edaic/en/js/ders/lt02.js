(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Üç olgudan biri seçildiğinde karar ağacının tamamı görünür kalır.
  function kararAgaci(el, veri) {
    return SEKIL.adim(el, {
      baslik: veri.baslik, vb: [640, 348], vbDar: [380, 360], oto: false,
      adimlar: veri.olgular.map(([ad, metin]) => ({ ad, metin })),
      ortak(S, secim) {
        const merkez = S.w / 2, sol = S.w * .245, sag = S.w - sol;
        const yari = S.dar ? 87 : 110, dy = 42;
        const ortala = { a: 'middle', c: 'b k', lh: 16 };
        function karar(x, y, satir, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.cizgi([ [x, y - dy], [x + yari, y], [x, y + dy], [x - yari, y], [x, y - dy] ],
            { renk, dolgu: etkin ? 'accent-soft' : 'paper' })
            + S.t(x, y - 3, satir, ortala);
        }
        function dal(x, y, hedef, bitis, ad, etkin) {
          const renk = etkin ? 'accent' : 'muted';
          return S.ok([ [x, y], [x, y + 13], [hedef, y + 13], [hedef, bitis] ],
            { renk, w: etkin ? 3.4 : 1.4 })
            + S.t(hedef + (hedef < x ? 10 : -10), y + 34, ad,
              { a: hedef < x ? 'start' : 'end', c: 'k', renk });
        }
        function sonuc(x, y, satir, etkin) {
          return S.kutu(x - yari, y, 2 * yari, 48, {
            yazi: satir, yc: 'b k', lh: 16, renk: etkin ? 'accent' : 'line',
            dolgu: etkin ? 'accent-soft' : 'paper', r: 16
          });
        }
        return karar(merkez, 50, veri.sorular[0], true)
          + dal(merkez, 92, sol, 150, veri.dallar[0], secim === 0)
          + dal(merkez, 92, sag, 138, veri.dallar[1], secim !== 0)
          + sonuc(sol, 151, veri.sonuclar[0], secim === 0)
          + karar(sag, 181, veri.sorular[1], secim !== 0)
          + dal(sag, 223, sol, 288, veri.dallar[2], secim === 1)
          + S.ok([ [sag, 223], [sag, 288] ], {renk: secim === 2 ? 'accent' : 'muted', w: secim === 2 ? 3.4 : 1.4})
          + S.t(sag + 10, 263, veri.dallar[3], {c:'k'})
          + sonuc(sol, 290, veri.sonuclar[1], secim === 1)
          + sonuc(sag, 290, veri.sonuclar[2], secim === 2);
      }
    });
  }

  VIZ.lt02_tani = (el) => kararAgaci(el, {
    baslik: 'Choosing between coronary angiography and CT after ROSC',
    sorular: [ ['Emergency CAG', 'indicated?'], ['Culprit lesion', 'on CAG?'] ],
    dallar: ['No', 'Yes', 'No', 'Yes'],
    sonuclar: [ ['Consider', 'head-to-pelvis CT'], ['Obtain CT from', 'head to pelvis and CTPA'], ['If needed,', 'perform PCI'] ],
    olgular: [
      ['Non-coronary cause', 'If pre-arrest findings suggest a non-coronary cause, examine from head to pelvis with a biphasic CT that includes pulmonary angiography. [[L02 s. 4–5]]'],
      ['No cause on CAG', 'Marked ST elevation or a high suspicion of acute coronary occlusion directs the patient to emergency CAG. If no culprit lesion is found, obtain head-to-pelvis CT and CTPA. [[L02 s. 4–5]]'],
      ['Culprit lesion', 'In a patient with persistent ST elevation and a suspected cardiac cause, emergency cardiac catheterisation laboratory assessment and, if required, primary percutaneous coronary intervention are performed. [[L02 s. 4–5]]']
    ]
  });

  VIZ.lt02_hemodinami = (el) => SEKIL.grafik(el, {
    baslik: 'Tidal volume range in protective ventilation',
    vb: [640, 310], vbDar: [380, 300],
    x: { min: 40, max: 100, ad: 'Ideal body weight (kg)', adimlar: [40, 60, 80, 100] },
    y: { min: 0, max: 900, ad: 'Tidal volume (mL)', adimlar: [0, 200, 400, 600, 800] },
    param: [{id: 'kg', ad: 'Example ideal weight', min: 40, max: 100, adim: 1, deger: 70, birim: 'kg'}],
    egriler: [
      { f: x => 6 * x, renk: 'basic', kesik: true },
      { f: x => 8 * x, renk: 'clin' }
    ],
    dikey: p => [{x: p.kg}],
    ek(S, p, X, Y) {
      return S.cizgi([ [X(40), Y(240)], [X(100), Y(600)], [X(100), Y(800)], [X(40), Y(320)] ],
        {renk: 'none', dolgu:'accent-soft', soluk:true})
        + S.t(X(60), Y(480) - 10, '8 mL/kg', {a:'end', c:'b k', renk:'clin'})
        + S.t(X(60), Y(360) + 24, '6 mL/kg', {c:'b k', renk:'basic'});
    },
    noktalar: p => [{x:p.kg, y:6*p.kg, renk:'basic'}, {x:p.kg, y:8*p.kg, renk:'clin'}],
    okuma: p => 'For an ideal weight of ' + p.kg + ' kg, the 6–8 mL/kg target in this example patient corresponds to a tidal volume of <b>' + 6*p.kg + '–' + 8*p.kg + ' mL</b> per breath. [[L02 s. 4, 6]]'
  });

  VIZ.lt02_prognoz = (el) => kararAgaci(el, {
    baslik:'Prognosis in a patient with GCS-M ≤5 at ≥72 h after confounders are excluded',
    sorular: [ ['≥2 negative', 'marker?'], ['≥1 positive', 'marker?'] ],
    dallar:['Yes','No','Yes','No'],
    sonuclar: [ ['Poor outcome', 'very likely'], ['Good outcome', 'likely'], ['Uncertain · monitor,', 'reassess'] ],
    olgular: [
      ['Unfavourable findings','If GCS-M is ≤5 at ≥72 h after confounders are excluded, the co-occurrence of at least two of the six unfavourable markers makes a poor neurological outcome very likely. If findings conflict, reassess the tests. [[L02 s. 8–9, 29–30]]'],
      ['Favourable finding','If fewer than two unfavourable markers are present, any of the following supports a good outcome: GCS-M 4–5, a continuous normal-voltage EEG or NSE ≤17 µg/L within the first 72 h, or no diffusion changes on MRI on days 2–7. [[L02 s. 9]]'],
      ['Insufficient findings','If two unfavourable markers are not present together and no favourable marker is found, the neurological outcome is uncertain. Monitoring and reassessment continue. [[L02 s. 9]]']
    ]
  });

  VIZ.lt02_uzun = (el) => kararAgaci(el, {
    baslik:'Pathways to organ donation assessment in coma after ROSC',
    sorular: [ ['Signs of', 'brain death?'], ['Independent', 'WLST decision?'] ],
    dallar:['Yes','No','No','Yes'],
    sonuclar: [ ['Confirm the diagnosis,', 'consider donation'], ['Continue clinical', 'monitoring'], ['After circulatory death,', 'consider donation'] ],
    olgular: [
      ['Suspected brain death','Once confounders are excluded, findings of brain death can be sought at any time. If death is confirmed after clinical observation and the required confirmatory tests according to local legislation, donation is considered. [[L02 s. 9, 34]]'],
      ['Life support continues','If there are no findings of brain death, neurological prognosis is assessed with its own algorithm. Withdrawal of life support is a separate decision. [[L02 s. 8–9, 34]]'],
      ['End-of-life care','If withdrawal of life support has been decided independently in a patient who does not meet neurological criteria for death, donation is considered according to local rules once circulatory death occurs. [[L02 s. 9, 34]]']
    ]
  });

  VIZ.lt02_yenilik = (el) => SEKIL.cizim(el, {
    baslik:'Fingertip probe pulse oximetry',
    giris:'Inspect the measurement site of the probe. Oxygen titration after ROSC requires a reliable SpO₂ measurement or an arterial blood gas. [[L02 s. 4]]',
    gorunumler:[{ad:'Finger probe', resim:'../img/literatur/02-oksimetre.webp', en:1024, boy:512, kirp:[370,86,595,315],
      noktalar:[
        {x:714,y:201,ad:'Light source',metin:'Until a reliable measurement is obtained, give 100% oxygen or the highest inspired oxygen concentration available. [[L02 s. 4]]'},
        {x:714,y:306,ad:'Sensor on the opposite surface',metin:'Low blood flow can reduce the quality of the oximeter signal. [[L02 s. 4]]'},
        {x:651,y:251,ad:'Finger under the probe',metin:'In people with dark skin, SpO₂ may read higher than the true arterial saturation. With a reliable measurement, the target is 94–98%. [[L02 s. 3–4]]'}
      ]}]
  });

  VIZ.lt02_sicaklik = (el) => SEKIL.cizim(el, {
    baslik:'Temperature control with a surface pad',
    giris:'Examine the feedback loop that extends from the temperature probe to the control unit and the surface pad. [[L02 s. 7, 18–19]]',
    gorunumler:[{ad:'Surface system',resim:'../img/literatur/02-sicaklik.webp',en:1024,boy:525,
      noktalar:[
        {x:522,y:486,ad:'Core temperature probe',metin:'Continuous measurement allows the device to track the difference between the target temperature and the patient\'s temperature. [[L02 s. 7, 18–19]]'},
        {x:161,y:120,ad:'Control unit',metin:'When a cooling device is used, a feedback system based on continuous temperature measurement is recommended. [[L02 s. 7]]'},
        {x:806,y:267,ad:'Surface pad',metin:'Surface temperature control is one of the methods that can be used to prevent fever in coma. [[L02 s. 7, 18–19]]'}
      ]}]
  });
})();
