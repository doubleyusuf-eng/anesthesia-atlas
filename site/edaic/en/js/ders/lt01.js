(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Chest seen from the front and left side with the anterolateral pad pair',
    giris: 'For the first shock, find the pad on the front of the chest and the lateral pad level with the left axilla. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: '../img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Right infraclavicular pad', metin: 'It lies on the patient\'s right, below the clavicle and lateral to the sternum. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Left mid-axillary pad', metin: 'The apical pad lies on the left lateral chest wall, on the mid-axillary line just below the axilla. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Bag-mask set-up showing the mask, patient valve and squeeze bag',
    giris: 'Starting from the mask, select the parts of the ventilation set-up. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Bag-mask', resim: '../img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Face mask', metin: 'A tight seal on the face and an open airway are needed for effective ventilation. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Patient valve', metin: 'In the two-person technique, one rescuer seats the mask with both hands and keeps the airway open. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Squeeze bag', metin: 'The other rescuer squeezes the bag, delivering each breath over about one second until the chest visibly rises. [[L01 s. 8, 25]]' }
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
    giris: 'Call for help and assess the patient',
    soru: ['Signs of life', 'present?'],
    yollar: [ ['No¹', ['Start CPR', 'Call the cardiac arrest team']], ['Yes', ['Assess using ABCDE', 'and treat']] ]
  };
  VIZ.lt01_onleme = (el) => kararAkisi(el, 'Initial in-hospital assessment', [
    { ...yasam, ad: 'Signs of life present', dal: 1, metin: 'In acute deterioration, recognise and treat problems using ABCDE, provide monitoring and call the emergency response team if needed. [[L01 s. 14]]' },
    { ...yasam, ad: 'Suspected arrest', dal: 0, metin: '¹ If there are no signs of life or you are in doubt, follow the arrest pathway. CPR, calling the team and bringing the defibrillator are done simultaneously. [[L01 s. 14]]' }
  ]);

  const ritim = {
    giris: 'Attach the defibrillator while CPR continues',
    soru: ['Shockable', 'rhythm?'],
    yollar: [ ['Yes', ['Give one shock', 'Resume CPR immediately for 2 min']], ['No', ['Resume CPR immediately for 2 min', 'Early adrenaline']] ]
  };
  VIZ.lt01_als = (el) => kararAkisi(el, 'During the arrest, the shock decision depends on the rhythm', [
    { ...ritim, ad: 'VF / pulseless VT', dal: 0, metin: 'After the shock, return to compressions without waiting to recheck the rhythm. Reassess the rhythm at the end of the two-minute CPR cycle. [[L01 s. 5, 7]]' },
    { ...ritim, ad: 'PEA / asystole', dal: 1, metin: 'Resume compressions immediately and give adrenaline 1 mg as soon as possible. During the arrest, look for and treat reversible causes in both pathways. [[L01 s. 5, 8]]' }
  ]);

  const sonuclar = [
    { ad: 'Sustained ROSC', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'With an IO-first strategy, the probability of sustained ROSC may be lower.' },
    { ad: '30-day survival', or: 0.99, alt: 0.84, ust: 1.17, yorum: 'Superiority of an IO-first strategy has not been shown for 30-day survival.' },
    { ad: 'Good neurological outcome', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'For survival with a good neurological outcome on the thirtieth day or at hospital discharge, the confidence interval includes 1.' }
  ];
  const sayi = (n) => n.toFixed(2);
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'Odds ratios and 95% confidence intervals for IO-first and IV-first access',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Review the result', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'Odds ratio (IO-first / IV-first)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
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
      return s.ad + ': OR ' + sayi(s.or) + ' (95% CI ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  const tasi = {
    giris: 'Peri-arrest tachyarrhythmia with a pulse',
    soru: ['Instability¹', 'present?'],
    yollar: [ ['Yes', ['Synchronised', 'cardioversion']], ['No', ['Assess the QRS width and', 'regularity']] ]
  };
  const bradi = {
    giris: 'Bradycardia · no instability, or instability resolved',
    soru: ['Risk of asystole', 'present?'],
    yollar: [ ['Yes', ['Temporary support', 'Call an expert for pacing']], ['No', ['Observe the patient']] ]
  };
  VIZ.lt01_aritmi = (el) => kararAkisi(el, 'Choosing the treatment pathway in peri-arrest arrhythmias', [
    { ...tasi, ad: 'Unstable tachyarrhythmia', dal: 0, metin: '¹ Follow the synchronised shock pathway in the presence of shock, syncope with severe or persistent hypotension, myocardial ischaemia or severe heart failure, or if the arrhythmia occurs immediately after ROSC. Provide sedation or anaesthesia in a conscious patient. [[L01 s. 37]]' },
    { ...tasi, ad: 'Stable tachyarrhythmia', dal: 1, metin: 'Follow the narrow-QRS pathway if the QRS duration is below 0.12 s, and the broad-QRS pathway if it is at or above this value. In both pathways, treatment differs for regular and irregular rhythms. [[L01 s. 37]]' },
    { ...bradi, ad: 'High-risk bradycardia', dal: 0, metin: 'Recent asystole, Mobitz II block, complete block with a broad QRS or a ventricular pause longer than 3 s carries a risk of asystole. While providing temporary support, ask an expert for help with transvenous pacing. [[L01 s. 38]]' },
    { ...bradi, ad: 'Low-risk bradycardia', dal: 1, metin: 'If there is no life-threatening feature or the response to initial treatment is adequate, assess the risk of asystole. If there are no risk features, observe the patient. [[L01 s. 38]]' }
  ]);
})();
